export function getRiskMeta(level) {
  const normalized = String(level || 'low').toLowerCase();
  switch (normalized) {
    case 'critical':
      return {
        label: 'Critical Risk',
        shortLabel: 'Critical',
        textClass: 'text-[#C23B3B]',
        bgClass: 'bg-[#FDECEC]',
        borderClass: 'border-[#F7C6C6]',
        dotClass: 'bg-[#E05252]',
        stroke: '#C93A3A',
        track: '#FADCDC',
        barClass: 'bg-[#E05252]',
      };
    case 'high':
      return {
        label: 'High Risk',
        shortLabel: 'High',
        textClass: 'text-[#D04545]',
        bgClass: 'bg-[#FEF0F0]',
        borderClass: 'border-[#F8D0D0]',
        dotClass: 'bg-[#E05252]',
        stroke: '#E05252',
        track: '#FBE3E3',
        barClass: 'bg-[#E05252]',
      };
    case 'medium':
      return {
        label: 'Medium Risk',
        shortLabel: 'Medium',
        textClass: 'text-[#B8721D]',
        bgClass: 'bg-[#FEF5E7]',
        borderClass: 'border-[#F5DFB8]',
        dotClass: 'bg-[#E89A39]',
        stroke: '#E89A39',
        track: '#FBF0DC',
        barClass: 'bg-[#E89A39]',
      };
    default:
      return {
        label: 'Low Risk',
        shortLabel: 'Low',
        textClass: 'text-[#1D7E55]',
        bgClass: 'bg-[#DDF6EB]',
        borderClass: 'border-[#B8EBD5]',
        dotClass: 'bg-[#239B68]',
        stroke: '#239B68',
        track: '#DDF6EB',
        barClass: 'bg-[#239B68]',
      };
  }
}

export function getScanTypeLabel(type) {
  switch (String(type || '').toLowerCase()) {
    case 'url':
      return 'URL Check';
    case 'email':
      return 'Email & Job Offer';
    default:
      return 'Message Scan';
  }
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date);
}

export function formatReportAsText(report, analyzedAt, technicalAnalysis = null) {
  const lines = [
    'SCAMLENS AI — DIGITAL SAFETY REPORT',
    '===================================',
    `Scan Type: ${getScanTypeLabel(report.scanType)}`,
    `Risk Classification: ${getRiskMeta(report.riskLevel).label}`,
    `Heuristic Risk Score: ${report.riskScore}/100`,
    analyzedAt ? `Analyzed At: ${formatDateTime(analyzedAt)}` : '',
    '',
    'SUMMARY',
    report.summary || '—',
    '',
  ].filter((line) => line !== undefined);

  if (report.explanation) {
    lines.push('DETAILED EXPLANATION', report.explanation, '');
  }

  if (technicalAnalysis?.parsedInfo) {
    const info = technicalAnalysis.parsedInfo;
    lines.push(
      'EXTRACTED URL STRUCTURE (OFFLINE PARSING)',
      `- Registered Domain: ${info.registeredDomain}`,
      `- Protocol: ${info.protocol}`,
      `- Subdomains: ${info.subdomains}`,
      `- TLD: ${info.tld}`,
      `- Shortened Link: ${info.isShortened ? 'Yes' : 'No'}`,
      `- Raw IP Address: ${info.isIpBased ? 'Yes' : 'No'}`,
      ''
    );
  }

  if (report.indicators?.length) {
    lines.push('DETECTED WARNING SIGNS');
    report.indicators.forEach((ind, i) => {
      lines.push(`${i + 1}. ${ind.title}`);
      if (ind.evidence) lines.push(`   Evidence: "${ind.evidence}"`);
      if (ind.explanation) lines.push(`   Detail: ${ind.explanation}`);
      if (ind.whyItMatters && ind.whyItMatters !== ind.explanation) {
        lines.push(`   Why it matters: ${ind.whyItMatters}`);
      }
    });
    lines.push('');
  }

  if (report.positiveIndicators?.length) {
    lines.push('REASSURING SIGNS (NOT PROOF OF SAFETY)');
    report.positiveIndicators.forEach((p) => lines.push(`- ${p}`));
    lines.push('');
  }

  if (report.recommendations?.length) {
    lines.push('RECOMMENDED SAFETY ACTIONS');
    report.recommendations.forEach((r) => lines.push(`- ${r}`));
    lines.push('');
  }

  if (report.recruiterQuestions?.length) {
    lines.push('QUESTIONS TO ASK THE RECRUITER');
    report.recruiterQuestions.forEach((q) => lines.push(`- ${q}`));
    lines.push('');
  }

  lines.push(
    'DISCLAIMER',
    report.disclaimer ||
      'This is an AI-generated heuristic assessment and is not a definitive determination of safety or fraud.'
  );

  return lines.join('\n');
}

export function exportHistoryToCsv(records) {
  const headers = ['Date', 'Scan Type', 'Risk Level', 'Risk Score', 'Summary', 'Content Saved'];
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = records.map((r) => [
    formatDateTime(r.created_at),
    getScanTypeLabel(r.scan_type),
    getRiskMeta(r.risk_level).label,
    r.risk_score,
    r.summary,
    r.content_saved ? 'Yes' : 'No',
  ]);
  const csv = [headers.map(escape).join(','), ...rows.map((row) => row.map(escape).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `scamlens-history-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
