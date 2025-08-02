import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrManager } from 'ng6-toastr-notifications';
import * as XLSX from 'ts-xlsx';

@Component({
  selector: 'app-bulkupload-invoice',
  templateUrl: './bulkupload-invoice.component.html',
  styleUrls: ['./bulkupload-invoice.component.scss']
})
export class BulkuploadInvoiceComponent {
  exceldata: any[] = []; // This will hold the extracted data
  data1: any[] = []; // This will hold the extracted data
  awb_type2:any;
constructor(public http:HttpClient,public toastr :ToastrManager,){

}
onFileChange(event: any): void {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0]; // Get the first sheet name
      const worksheet = workbook.Sheets[firstSheetName];

      // Convert the sheet to JSON format
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      // Use the first row as header names (keys)
      const headers:any = jsonData[0]; // Get the keys from the first row

      // Clear the data array before populating
      this.exceldata = [];

      // Iterate through the remaining rows
      for (let i = 1; i < jsonData.length; i++) {
        const rowData = jsonData[i];
        const rowObject: any = {};
        headers.forEach((header: string, index: number) => {
          let value = rowData[index];
          
          // Check if the header is 'invoice_date' and format it
          // if (header.toLowerCase() === 'invoice_date' && typeof value === 'string') 
          //   {
          //     console.log(value)

          //   // const [month, day, year] = value.split('/'); // Assuming MM/DD/YYYY format
          //      value = this.formatDate(value);

          // }
          
          rowObject[header] = value; // Map header name to its corresponding value
        });
        this.exceldata.push(rowObject); // Add the row object to the data array
      }
      
      // for(let i = 51; i < 181; i++){
      //   // this.http.post('http://localhost/RK_Warehousing/index.php/sp_update_bulk_zone_bulk_for_dly_loc', this.data[i]).subscribe(data => {
      //   //   console.log(data['data']);
      //   // });
      //   this.http.post('http://localhost/RK_Warehousing/index.php/sp_update_bulk_zone_bulk_for_dly_loc', this.data[i]).subscribe(data => {
      //     console.log(data['data']);
      //   });
      // }
      
      console.log(this.exceldata); // Output the data to the console or handle it as needed
    };

    reader.readAsArrayBuffer(file); // Read the file as ArrayBuffer
  }
}


onFileChange1(event: any): void {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0]; // Get the first sheet name
      const worksheet = workbook.Sheets[firstSheetName];

      // Convert the sheet to JSON format
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      // Use the first row as header names (keys)
      const headers:any = jsonData[0]; // Get the keys from the first row
console.log(headers)
      // Clear the data array before populating
      this.exceldata = [];

      // Iterate through the remaining rows
      for (let i = 1; i < jsonData.length; i++) {
        const rowData = jsonData[i];
        const rowObject: any = {};
        headers.forEach((header: string, index: number) => {
          let value = rowData[index];
          
          // Check if the header is 'invoice_date' and format it
          if (header.toLowerCase() === 'invoice_date' && typeof value === 'string') {
            console.log(value)
            value = this.formatDate(value);
          }
          
          rowObject[header] = value; // Map header name to its corresponding value
        });
        this.data1.push(rowObject); // Add the row object to the data array
      }
      // for(let i=0;i<1;i++){
      //   this.http.put('http://localhost/RK_Warehousing/index.php/update_inv_date_and_payment_date',this.data1[i]).subscribe(data=>{
      //     console.log(data['data'])
      //   })
      // }
      console.log(this.data1); // Output the data to the console or handle it as needed
    };

    reader.readAsArrayBuffer(file); // Read the file as ArrayBuffer
  }
}
formatDate(value: any): string {
  if (typeof value === 'number') {
    if (value > 0) {
      const utcDays = value - 25569; // Days since 1970-01-01
      const milliseconds = utcDays * 86400 * 1000;
      const date = new Date(milliseconds);
      return date.toISOString().split('T')[0]; // yyyy-mm-dd
    } else {
      console.error(`Invalid Excel date serial: ${value}`);
      return '';
    }
  } else if (typeof value === 'string') {
    const parts = value.split('-');
    if (parts.length === 3) {
      const [day, month, year] = parts.map(Number);
      if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
        const date = new Date(Date.UTC(year, month - 1, day)); // Ensure UTC conversion
        if (!isNaN(date.getTime())) {
          return date.toISOString().split('T')[0]; // yyyy-mm-dd
        }
      }
    }
    console.error(`Invalid date string: ${value}`);
    return '';
  }

  console.error(`Unsupported date value: ${value}`);
  return '';
}

Upload1(){
  console.log(this.exceldata)
  if(this.exceldata.length >0){
    this.http.post('http://localhost/RK_Warehousing/index.php/insert_hawb_entry_bulk_upload',this.exceldata).subscribe(data=>{
      console.log(data)
    })
  }else{
    this.toastr.errorToastr("Plz Upload Files to Continue")
  }
}
}