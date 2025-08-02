import Chart from "../../interface/chart";

export default class ExcelChart implements Chart {
    render(): void {
        console.log(`rendering Excel chart`)
    }
}