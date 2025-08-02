import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
// import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../.../../../excel.service';
import * as XLSX from 'xlsx';
import { HttpClient, HttpHeaders } from '@angular/common/http';


@Component({
  selector: 'app-bulkstimports',
  templateUrl: './bulkstimports.component.html',
  styleUrls: ['./bulkstimports.component.scss']
})
export class BulkstimportsComponent implements OnInit {

  valForm: FormGroup;
  excel_type: any;
  get_alpha: any;
  excel_report:any;
  // input: { newKey: string; }[];

  constructor(public http :HttpClient,public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager,private excelService: ExcelService) {
    this.valForm = fb.group({
      'from_date': [new Date().toISOString().split('T')[0]],
      'to_date': [new Date().toISOString().split('T')[0]],
      'client_name':[null],
    
    })
   }

  ngOnInit() {
    this.get_wantalpha();
    this.get_excel();
  }
  get_excel() {
    this.excel_report ={
      from_date:this.valForm.value.from_date,
      to_date:this.valForm.value.to_date,
      client_name:this.valForm.value.client_name,
      
    }

    this.service.get_excel(this.excel_report).subscribe(data => {
      this.excel_type = data;
      console.log(' this.excel_type', this.excel_type)
    
  
    })
  }
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }
  exportToExcel() {
    if (this.excel_type == null || this.excel_type === undefined || this.excel_type.length === 0) {
      this.toastr.errorToastr('No Report Found!');
    } else {
      // Replace empty strings with '-' and prepare modified data
      const modifiedData = this.excel_type.map(item => {
        return {
          "AWB NO": item.awbNo.trim() === '' ? '-' : item.awbNo,
          "REF. NO": item.ref_no.trim() === '' ? '-' : item.ref_no,
          "DIVISION": item.division.trim() === '' ? '-' : item.division,
          "TO NAME": item.to_name.trim() === '' ? '-' : item.to_name,
          "ADD1": item.add1.trim() === '' ? '-' : item.add1,
          "ADD2": item.add2.trim() === '' ? '-' : item.add2,
          "CITY": item.city.trim() === '' ? '-' : item.city,
          "PINCODE": item.pincode.trim() === '' ? '-' : item.pincode,
          "MOBILE": item.mobile.trim() === '' ? '-' : item.mobile,
          
          // Conditionally update the value of D.TYPE
          "D.TYPE": item.d_type.trim() == 'DOCUMENTS' ? 'D' : item.d_type.trim() == 'NON_DOCUMENTS' ? 'N' : item.d_type,
  
          "QTY": item.qty.trim() === '' ? '-' : item.qty,
          "WEIGHT": item.weight.trim() === '' ? '-' : item.weight,
          "VOL. WGT": item.vol_wgt.trim() === '' ? '-' : item.vol_wgt,
          "GOODS NAME": item.goods_name.trim() === '' ? '-' : item.goods_name,
          "GOODS VALUE": item.goods_value.trim() === '' ? '-' : item.goods_value,
          "COD AMT": item.cod_amt.trim() === '' ? '-' : item.cod_amt,
          "TOPAY AMT": item.topay_amt.trim() === '' ? '-' : item.topay_amt,
          "OTP": item.otp.trim() === '' ? '-' : item.otp,
          "HIDDEN MOBILE NO": item.hidden_mobile_no.trim() === '' ? '-' : item.hidden_mobile_no,
        };
      });
  
      // Create a worksheet from the modified data
      const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(modifiedData);
  
      // Create a new workbook and add the worksheet to it
      const workbook: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  
      // Export the workbook to a file
      XLSX.writeFile(workbook, 'data.xls');
    }
  }
  exportToExcel1(): void {
    // Create a worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.excel_type);

    // Create a workbook and add the worksheet
    const workbook: XLSX.WorkBook = {
      Sheets: { 'data': worksheet },
      SheetNames: ['data']
    };

    // Generate Excel file and trigger download
    XLSX.writeFile(workbook, 'exported_data.xls');
  }
  exportToExcel2(): void {
    // Preprocess the data to update 'd_type' values
    const transformedData = this.excel_type.map((item: any) => ({
      ...item,
      d_type: item.d_type == 'DOCUMENTS' ? 'D' : item.d_type == 'NON_DOCUMENTS' ? 'N' : item.d_type,
      city: 0,
      weight: item.weight ? parseFloat(item.weight).toFixed(3) : item.weight

    }));
  
    // Log the transformed data for debugging
    console.log(transformedData[0]);
  
    // Create a worksheet from the transformed JSON data
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(transformedData);
  
    // Create a new workbook and append the worksheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  
    // Export the workbook to Excel (.xlsx format)
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xls', type: 'array' });
  
    // Trigger the download of the Excel file
    this.saveAsExcelFile(excelBuffer, 'data');
  }
  

// Helper function to trigger download
private saveAsExcelFile(buffer: any, fileName: string): void {
    const blob: Blob = new Blob([buffer], { type: 'application/octet-stream' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${fileName}.xls`; // Changed to .xlsx
    link.click();
}

  
  export(){
    {
      if (this.excel_type == null || this.excel_type == undefined || this.excel_type.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
       
        const transformedData = this.transformKeysToUpperCaseAndReplaceHyphens(this.excel_type)
        console.log('this.excel_type',this.excel_type)
        this.excelService.exportAsExcelFile(transformedData,'');
      }
}
  }
//   transformKeysToUpperCase(arr: any[]): any[] {
//     return arr.map(item => {
//         const transformedItem: any = {};
//         Object.keys(item).forEach(key => {
//             transformedItem[key.toUpperCase()] = item[key];
//         });
//         return transformedItem;
//     });
// }
 transformKeysToUpperCaseAndReplaceHyphens(arr: any[]): any[] {
  return arr.map(item => {
      const transformedItem: any = {};
      Object.keys(item).forEach(key => {
          // Convert key to uppercase and replace hyphens with periods
          // const newKey = key.toUpperCase().replace(/_/g,'.',);
          const newKey = key.toUpperCase().replace(/TO_NAME/g,'TO NAME').replace(/GOODS\.NAME/g, 'GOODS NAME').replace(/REF_NO/g,'REF.NO').replace(/D_TYPE/g,'D.TYPE')
          .replace(/VOL_WGT/g,'VOL.WGT').replace(/GOODS_NAME/g,'GOODS NAME').replace(/GOODS_VALUE/g,'GOODS VALUE').replace(/COD_AMT/g,'COD AMT').replace(/TOPAY_AMT/g,'TOPAY AMT').replace(/HIDDEN_MOBILE_NO/g,'HIDDEN MOBILE NO').replace(/NON_DOCUMENTS/g,'N');
          transformedItem[newKey] = item[key];
          console.log('d', transformedItem[newKey] = item[key].replace(/NON_DOCUMENTS/g,'N'))
      });
      return transformedItem;
  });
}
httpOptions = {
  headers: new HttpHeaders({
    'content-type': 'application/json'
  })
}
expoetxls(){
  this.http.post('http://localhost:8081/balaji/sit/private/v1/prelogin/json-to-excel',this.excel_type,this.httpOptions).subscribe((response: Blob) => {
    const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a temporary <a> element to trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exported_file.xls'; // The name of the downloaded file
    document.body.appendChild(a);
    a.click();

    // Clean up and remove the temporary <a> element
    window.URL.revokeObjectURL(url);
    a.remove();
  }, error => {
    console.error('Error downloading the Excel file:', error);
  });
  

}


}

