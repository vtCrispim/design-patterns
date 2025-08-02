import PDFChart from "../file-type/pdf/pdf-chart";
import PDFTable from "../file-type/pdf/pdf-table";
import ReportFactory from "../interface/report-factory";
import Table from "../interface/table";

export default class PDFFactory implements ReportFactory {
    createChart() {
        return new PDFChart()
    }

    createTable(): Table {
        return new PDFTable()
    }
}