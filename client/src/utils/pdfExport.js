import { jsPDF } from 'jspdf';
import { formatDateTime, getRiskMeta, getScanTypeLabel } from './formatters';

export function downloadReportAsPdf(report, analyzedAt, technicalAnalysis = null) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  const addParagraph = (text, fontSize = 10, color = [32, 36, 44], gap = 8) => {
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(text || ''), maxWidth);
    ensureSpace(lines.length * (fontSize * 1.45) + gap);
    doc.text(lines, margin, y);
    y += lines.length * (fontSize * 1.45) + gap;
  };

  const addSectionTitle = (title) => {
    ensureSpace(32);
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(71, 120, 232);
    doc.text(title.toUpperCase(), margin, y);
    y += 14;
    doc.setDrawColor(232, 235, 240);
    doc.line(margin, y - 8, pageWidth - margin, y - 8);
    doc.setFont('helvetica', 'normal');
  };

  // Header bar
  doc.setFillColor(71, 120, 232);
  doc.rect(0, 0, pageWidth, 82, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('ScamLens AI', margin, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(234, 241, 255);
  doc.text('Digital Safety Analysis Report  •  Detect. Understand. Stay Safe.', margin, 60);

  y = 112;

  // Risk summary card
  const riskMeta = getRiskMeta(report.riskLevel);
  doc.setFillColor(247, 248, 250);
  doc.setDrawColor(232, 235, 240);
  doc.roundedRect(margin, y, maxWidth, 64, 8, 8, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(32, 36, 44);
  doc.text(`${riskMeta.label}  —  Score: ${report.riskScore}/100`, margin + 16, y + 27);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(115, 123, 137);
  doc.text(
    `Type: ${getScanTypeLabel(report.scanType)}   |   Date: ${formatDateTime(
      analyzedAt || new Date().toISOString()
    )}`,
    margin + 16,
    y + 47
  );
  y += 84;

  // Summary
  addSectionTitle('Summary');
  addParagraph(report.summary, 10.5, [32, 36, 44], 10);

  // Detailed Explanation
  if (report.explanation) {
    addSectionTitle('Detailed Explanation');
    addParagraph(report.explanation, 9.8, [60, 66, 78], 10);
  }

  // URL Details
  if (technicalAnalysis?.parsedInfo) {
    const info = technicalAnalysis.parsedInfo;
    addSectionTitle('Extracted URL Structure (Offline Check)');
    addParagraph(
      `Registered Domain: ${info.registeredDomain}  |  Protocol: ${info.protocol}  |  Subdomains: ${info.subdomains}  |  TLD: ${info.tld}`,
      9.5,
      [60, 66, 78],
      10
    );
  }

  // Warning Signs
  if (report.indicators?.length) {
    addSectionTitle('Detected Warning Signs');
    report.indicators.forEach((ind, idx) => {
      ensureSpace(46);
      doc.setFont('helvetica', 'bold');
      addParagraph(`${idx + 1}. ${ind.title}`, 10, [32, 36, 44], 3);
      doc.setFont('helvetica', 'normal');
      if (ind.evidence) {
        addParagraph(`Evidence: "${ind.evidence}"`, 9.2, [190, 68, 68], 3);
      }
      if (ind.explanation) {
        addParagraph(ind.explanation, 9.5, [90, 98, 112], 8);
      }
    });
  }

  // Positive Indicators
  if (report.positiveIndicators?.length) {
    addSectionTitle('Reassuring Signs (Not Proof of Legitimacy)');
    report.positiveIndicators.forEach((item) => {
      addParagraph(`• ${item}`, 9.5, [35, 130, 88], 4);
    });
  }

  // Recommendations
  if (report.recommendations?.length) {
    addSectionTitle('Recommended Safety Actions');
    report.recommendations.forEach((item) => {
      addParagraph(`• ${item}`, 9.5, [32, 36, 44], 4);
    });
  }

  // Recruiter questions
  if (report.recruiterQuestions?.length) {
    addSectionTitle('Questions to Ask the Recruiter');
    report.recruiterQuestions.forEach((item) => {
      addParagraph(`• ${item}`, 9.5, [32, 36, 44], 4);
    });
  }

  // Disclaimer
  addSectionTitle('Responsible Use Disclaimer');
  addParagraph(
    report.disclaimer ||
      'ScamLens AI provides AI-generated heuristic guidance to help users recognize potential digital threats. It does not guarantee fraud detection or certify any message, sender, or website as safe. Always verify important communications independently.',
    8.8,
    [115, 123, 137],
    4
  );

  doc.save(`scamlens-report-${report.scanType || 'scan'}-${Date.now()}.pdf`);
}
