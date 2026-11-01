import PDFDocument from "pdfkit";
import { Response } from "express";

export const generateExpensePdf = (
  expenses: any[],
  ammountTotal: number,
  month: string,
  year: number,
  res: Response,
) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });
  doc.pipe(res);

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(n);

  doc.fontSize(16).text("Laporan Pengeluaran", { align: "center" });
  doc.fontSize(16).text(`${month}/${year}`, { align: "center" });
  doc.moveDown();

  const cols = {
    no: 40,
    date: 75,
    name: 165,
    amount: 400,
  };

  const drawHeader = () => {
    const y = doc.y;
    doc.fontSize(10).font("Helvetica-Bold");
    doc.text("No", cols.no, y, { width: 30 });
    doc.text("Tanggal", cols.date, y, { width: 85 });
    doc.text("Nama", cols.name, y, { width: 230 });
    doc.text("Jumlah", cols.amount, y, { width: 115, align: "right" });
    doc
      .moveTo(40, y + 15)
      .lineTo(555, y + 15)
      .stroke();
    doc.y = y + 22;
    doc.font("Helvetica");
  };

  drawHeader();

  expenses.forEach((e, i) => {
    if (doc.y > 760) {
      doc.addPage();
      drawHeader();
    }
    const y = doc.y;
    doc.text(String(i + 1), cols.no, y, { width: 30 });
    doc.text(new Date(e.date).toLocaleDateString("id-ID"), cols.date, y, {
      width: 85,
    });
    doc.text(e.expenseName, cols.name, y, { width: 230 });
    doc.text(rupiah(e.ammount), cols.amount, y, { width: 115, align: "right" });
    doc.y = y + 18;
  });

  doc.moveDown();
  doc
    .font("Helvetica-Bold")
    .text(`Total: ${rupiah(ammountTotal)}`, { align: "right" });

  doc.end();
};
