import Chart from "./chart"
import Table from "./table"

export default interface ReportFactory {
    createTable(): Table
    createChart(): Chart
}