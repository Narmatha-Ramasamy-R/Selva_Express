import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';

@Injectable()


@Injectable({
  providedIn: 'root'
})
export class ExcelService {
	public exportAsExcelFile(json: any[], excelFileName: string): void {
  const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
  const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
  const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const excelBufferr: any = XLSX.write(workbook, { bookType: 'xls', type: 'array' });
  // this.saveAsExcelFile(excelBuffer, excelFileName);
  this.saveAsExcelFilee(excelBufferr, excelFileName)
}
private saveAsExcelFile(buffer: any, fileName: string): void {
   const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});
   FileSaver.saveAs(data, fileName + 'impotrpt' + EXCEL_EXTENSION);
}
private saveAsExcelFilee(buffer: any, fileName: string): void {
  const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
  const XLS_EXTENSION = '.xls'; // Desired extension

  // Create a Blob from the buffer
  const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });

  // Save the file with the desired name and extension
  FileSaver.saveAs(data, fileName +'impotrpt'+XLS_EXTENSION);
}
  constructor() { }
}
