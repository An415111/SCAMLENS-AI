import { getSupabaseClient, getIsSupabaseConfigured } from '../config/supabase';

const GUEST_STORAGE_KEY = 'scamlens_guest_scan_history_v1';

function readGuestHistory() {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGuestHistory(items) {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export async function fetchScanHistory(userId) {
  const supabase = getSupabaseClient();
  if (getIsSupabaseConfigured() && supabase && userId) {
    const { data, error } = await supabase
      .from('scan_history')
      .select('id, scan_type, risk_level, risk_score, summary, analysis_result, content_saved, raw_content, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message || 'Could not load scan history.');
    return data || [];
  }

  return readGuestHistory();
}

export async function saveScanRecord({
  userId,
  scanType,
  analysisResult,
  saveRawContent = false,
  rawContent = '',
}) {
  const payload = {
    scan_type: scanType,
    risk_level: analysisResult.riskLevel || 'low',
    risk_score: Number(analysisResult.riskScore) || 0,
    summary: (analysisResult.summary || '').slice(0, 600),
    analysis_result: analysisResult,
    content_saved: Boolean(saveRawContent && rawContent),
    raw_content: saveRawContent && rawContent ? String(rawContent).slice(0, 6000) : null,
  };

  const supabase = getSupabaseClient();
  if (getIsSupabaseConfigured() && supabase && userId) {
    const { data, error } = await supabase
      .from('scan_history')
      .insert([{ ...payload, user_id: userId }])
      .select()
      .single();

    if (error) throw new Error(error.message || 'Could not save scan to history.');
    return data;
  }

  const localRecord = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...payload,
    created_at: new Date().toISOString(),
  };
  const current = readGuestHistory();
  writeGuestHistory([localRecord, ...current]);
  return localRecord;
}

export async function deleteScanRecord({ userId, recordId }) {
  const supabase = getSupabaseClient();
  if (getIsSupabaseConfigured() && supabase && userId) {
    const { error } = await supabase
      .from('scan_history')
      .delete()
      .eq('id', recordId)
      .eq('user_id', userId);

    if (error) throw new Error(error.message || 'Could not delete scan record.');
    return true;
  }

  const updated = readGuestHistory().filter((item) => item.id !== recordId);
  writeGuestHistory(updated);
  return true;
}

export async function clearAllScanHistory(userId) {
  const supabase = getSupabaseClient();
  if (getIsSupabaseConfigured() && supabase && userId) {
    const { error } = await supabase
      .from('scan_history')
      .delete()
      .eq('user_id', userId);

    if (error) throw new Error(error.message || 'Could not clear scan history.');
    return true;
  }

  writeGuestHistory([]);
  return true;
}
