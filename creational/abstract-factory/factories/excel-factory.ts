import ExcelChart from "../file-type/excel/excel-chart";
import ExcelTable from "../file-type/excel/excel-table";
import Chart from "../interface/chart";
import ReportFactory from "../interface/report-factory";
import Table from "../interface/table";

export default class ExcelFactory implements ReportFactory {
    createChart(): Chart {
        return new ExcelChart()
    }
    createTable(): Table {
        return new ExcelTable()
    }
}