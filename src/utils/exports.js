import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function exportToCSV(rows, filename) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
}

export function exportToExcel(rows, filename) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

export function exportToPDF(rows, title, filename) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text('STAR ASSOCIATED GROUP OF COMPANIES', 14, 15);
  doc.setFontSize(11);
  doc.text(`STAR ATTENDANCE — ${title}`, 14, 22);

  if (rows.length > 0) {
    const headers = [Object.keys(rows[0])];
    const body = rows.map((r) => Object.values(r).map((v) => String(v ?? '')));
    doc.autoTable({
      head: headers,
      body,
      startY: 28,
      styles: { fontSize: 8 },
    });
  } else {
    doc.text('No records available for this report.', 14, 32);
  }
  doc.save(`${filename}.pdf`);
}
