import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportToPDF = (columns, rows, fileName = "report.pdf") => {
  const doc = new jsPDF();
  doc.autoTable({
    head: [columns],
    body: rows,
  });
  doc.save(fileName);
};

export const exportToCSV = (columns, rows, fileName = "report.csv") => {
  const csvContent = [
    columns.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
