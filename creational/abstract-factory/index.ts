import PDFFactory from "./factories/pdf-factory";
import ExcelFactory from "./factories/excel-factory";

const excel = new ExcelFactory()
const pdf = new PDFFactory()

excel.createChart()
excel.createTable()

pdf.createChart()
pdf.createTable()