import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchScanHistory,
  saveScanRecord,
  deleteScanRecord,
  clearAllScanHistory,
} from '../services/historyService';
import { useAuth } from './AuthContext';

const ScanHistoryContext = createContext(null);

export function ScanHistoryProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchScanHistory(user?.id || null);
      setRecords(data);
    } catch (err) {
      setError(err.message || 'Unable to load scan history.');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!authLoading) {
      refreshHistory();
    }
  }, [authLoading, refreshHistory]);

  const addScan = useCallback(
    async ({ scanType, analysisResult, saveRawContent = false, rawContent = '' }) => {
      const saved = await saveScanRecord({
        userId: user?.id || null,
        scanType,
        analysisResult,
        saveRawContent,
        rawContent,
      });
      setRecords((prev) => [saved, ...prev]);
      return saved;
    },
    [user?.id]
  );

  const removeScan = useCallback(
    async (recordId) => {
      await deleteScanRecord({ userId: user?.id || null, recordId });
      setRecords((prev) => prev.filter((item) => item.id !== recordId));
    },
    [user?.id]
  );

  const clearHistory = useCallback(async () => {
    await clearAllScanHistory(user?.id || null);
    setRecords([]);
  }, [user?.id]);

  return (
    <ScanHistoryContext.Provider
      value={{
        records,
        loading,
        error,
        refreshHistory,
        addScan,
        removeScan,
        clearHistory,
      }}
    >
      {children}
    </ScanHistoryContext.Provider>
  );
}

export function useScanHistory() {
  const ctx = useContext(ScanHistoryContext);
  if (!ctx) throw new Error('useScanHistory must be used within ScanHistoryProvider');
  return ctx;
}
