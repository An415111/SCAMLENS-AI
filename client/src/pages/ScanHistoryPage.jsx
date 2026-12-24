import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  History,
  Search,
  Trash2,
  Eye,
  Download,
  X,
  ArrowUpDown,
  Lock,
} from 'lucide-react';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import RiskBadge from '../components/RiskBadge';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';
import AnalysisReport from '../components/AnalysisReport';
import { SkeletonTableRows } from '../components/LoadingSkeleton';
import {
  formatDateTime,
  getScanTypeLabel,
  exportHistoryToCsv,
} from '../utils/formatters';

export default function ScanHistoryPage() {
  const { records, loading, error, removeScan, clearHistory } = useScanHistory();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...records]
      .filter((r) => {
        if (typeFilter !== 'all' && r.scan_type !== typeFilter) return false;
        if (riskFilter !== 'all' && r.risk_level !== riskFilter) return false;
        if (q) {
          const hay = `${r.summary || ''} ${r.scan_type || ''} ${r.risk_level || ''} ${r.raw_content || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const ta = new Date(a.created_at).getTime();
        const tb = new Date(b.created_at).getTime();
        return sortOrder === 'newest' ? tb - ta : ta - tb;
      });
  }, [records, search, typeFilter, riskFilter, sortOrder]);

  const handleDeleteOne = async () => {
    if (!deleteTargetId) return;
    setBusy(true);
    try {
      await removeScan(deleteTargetId);
      if (selectedRecord?.id === deleteTargetId) setSelectedRecord(null);
      toast.success('Scan record deleted.');
    } catch (err) {
      toast.error(err.message || 'Could not delete scan record.');
    } finally {
      setBusy(false);
      setDeleteTargetId(null);
    }
  };

  const handleClearAll = async () => {
    setBusy(true);
    try {
      await clearHistory();
      setSelectedRecord(null);
      toast.success('All scan history cleared.');
    } catch (err) {
      toast.error(err.message || 'Could not clear history.');
    } finally {
      setBusy(false);
      setClearModalOpen(false);
    }
  };

  const handleExportCsv = () => {
    if (filteredRecords.length === 0) return;
    exportHistoryToCsv(filteredRecords);
    toast.success('Scan history exported as CSV.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-2.5">
            <History className="h-3.5 w-3.5" />
            Scan History
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Your Saved Safety Reports
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            {isAuthenticated
              ? 'Stored privately under your account with Row Level Security.'
              : 'Stored locally in your browser during Guest Mode.'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={handleExportCsv}
            className="sl-btn-secondary py-2 px-3.5 text-xs sm:text-sm"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button
            type="button"
            disabled={records.length === 0}
            onClick={() => setClearModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#F7C6C6] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-danger hover:bg-[#FEF4F4] transition-colors disabled:opacity-40"
          >
            <Trash2 className="h-4 w-4" />
            Clear History
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="sl-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search summaries…"
            className="sl-input pl-10 py-2.5"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="sl-input py-2.5"
          aria-label="Filter by scan type"
        >
          <option value="all">All scan types</option>
          <option value="message">Message Scans</option>
          <option value="url">URL Checks</option>
          <option value="email">Email &amp; Job Offers</option>
        </select>

        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
          className="sl-input py-2.5"
          aria-label="Filter by risk category"
        >
          <option value="all">All risk levels</option>
          <option value="critical">Critical Risk</option>
          <option value="high">High Risk</option>
          <option value="medium">Medium Risk</option>
          <option value="low">Low Risk</option>
        </select>

        <button
          type="button"
          onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
          className="sl-btn-secondary py-2.5 px-4 justify-between"
        >
          <span className="inline-flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-muted" />
            {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
          </span>
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-[14px] border border-[#F7C6C6] bg-[#FEF4F4] px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {/* List / Table */}
      <div className="sl-card overflow-hidden">
        {loading ? (
          <SkeletonTableRows rows={5} />
        ) : filteredRecords.length === 0 ? (
          <EmptyState
            icon={History}
            title={records.length === 0 ? 'No saved scans yet' : 'No matching scans'}
            description={
              records.length === 0
                ? 'When you analyze a message, URL, or email and click "Save to History", it will appear here.'
                : 'Try adjusting your search query or clearing your active filters.'
            }
            action={
              records.length === 0 ? (
                <Link to="/scanner/message" className="sl-btn-primary">
                  Run Your First Scan
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setTypeFilter('all');
                    setRiskFilter('all');
                  }}
                  className="sl-btn-secondary"
                >
                  Reset Filters
                </button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-line bg-canvas/70 text-[11.5px] font-semibold uppercase tracking-wider text-muted">
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Date &amp; Time</th>
                  <th className="py-3.5 px-4">Risk</th>
                  <th className="py-3.5 px-4">Score</th>
                  <th className="py-3.5 px-4">Summary</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {filteredRecords.map((item) => (
                  <tr key={item.id} className="hover:bg-canvas/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                      {getScanTypeLabel(item.scan_type)}
                      {item.content_saved && (
                        <span
                          title="Raw content saved by opt-in"
                          className="ml-2 inline-flex items-center rounded bg-brand-light px-1.5 py-0.5 text-[10px] font-medium text-brand"
                        >
                          Raw saved
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-muted whitespace-nowrap">
                      {formatDateTime(item.created_at)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <RiskBadge level={item.risk_level} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 font-bold text-ink tabular-nums whitespace-nowrap">
                      {item.risk_score}/100
                    </td>
                    <td className="py-3.5 px-4 text-xs text-muted max-w-xs">
                      <p className="line-clamp-2 leading-relaxed">{item.summary}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedRecord(item)}
                          className="h-8 w-8 rounded-[9px] border border-line bg-white flex items-center justify-center text-muted hover:text-brand hover:border-[#C9DCFF] transition-colors"
                          aria-label="View complete report"
                          title="View complete report"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTargetId(item.id)}
                          className="h-8 w-8 rounded-[9px] border border-line bg-white flex items-center justify-center text-muted hover:text-danger hover:border-[#F7C6C6] transition-colors"
                          aria-label="Delete scan"
                          title="Delete scan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Privacy footer note */}
      <p className="text-xs text-muted inline-flex items-center gap-1.5">
        <Lock className="h-3.5 w-3.5 text-success" />
        Raw message content is omitted by default unless you explicitly opt in while saving.
      </p>

      {/* Report Detail Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecord(null)}
              className="absolute inset-0 bg-[#20242C]/40 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-canvas border border-line rounded-[20px] shadow-elevated overflow-hidden"
            >
              <div className="bg-white border-b border-line px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
                <div>
                  <h2 className="text-base font-bold text-ink">
                    Saved {getScanTypeLabel(selectedRecord.scan_type)} Report
                  </h2>
                  <p className="text-xs text-muted">{formatDateTime(selectedRecord.created_at)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRecord(null)}
                  className="h-9 w-9 rounded-[10px] border border-line bg-white flex items-center justify-center text-muted hover:text-ink"
                  aria-label="Close report"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                {selectedRecord.content_saved && selectedRecord.raw_content && (
                  <div className="rounded-[14px] bg-white border border-line p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1">
                      Saved Submitted Content (Opt-In)
                    </p>
                    <p className="text-sm text-ink whitespace-pre-wrap break-words">
                      {selectedRecord.raw_content}
                    </p>
                  </div>
                )}
                <AnalysisReport
                  report={{
                    ...(selectedRecord.analysis_result || {}),
                    scanType: selectedRecord.scan_type,
                    riskLevel: selectedRecord.risk_level,
                    riskScore: selectedRecord.risk_score,
                    summary: selectedRecord.summary,
                  }}
                  analyzedAt={selectedRecord.created_at}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Single Confirm */}
      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete this scan record?"
        description="This report will be permanently removed from your scan history."
        confirmLabel="Delete"
        loading={busy}
        onConfirm={handleDeleteOne}
        onCancel={() => setDeleteTargetId(null)}
      />

      {/* Clear All Confirm */}
      <ConfirmModal
        open={clearModalOpen}
        title="Clear entire scan history?"
        description="All saved scan reports will be permanently deleted. This action cannot be undone."
        confirmLabel="Clear All History"
        loading={busy}
        onConfirm={handleClearAll}
        onCancel={() => setClearModalOpen(false)}
      />
    </div>
  );
}
