  import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, } from '@angular/forms';
  import { OperationServiceService } from '../../../services/operation-service.service';
  import { ToastrManager } from 'ng6-toastr-notifications';
  import { PopupManager } from 'ng6-popup-boxes';
  import * as XLSX from 'xlsx';
  import { Router } from '@angular/router';
  import { error } from 'console';
  @Component({
    selector: 'app-vendorinvoicereport',
    templateUrl: './vendorinvoicereport.component.html',
    styleUrls: ['./vendorinvoicereport.component.scss']
  })
  export class VendorinvoicereportComponent implements OnInit {
    file: any;
    excelLength: number;
    arrayBuffer: any;
    hawbArray: any;
    excel_type: Object;
    valForm: FormGroup;
    excel_report: any;
   // tableget: { awb_type: any; };
    constructor(public router: Router,public service: OperationServiceService, private fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager) {
      this.valForm = fb.group({
        // 'from_date': [null],
        // 'to_date': [null],
        // 'awb_type':[null],



      })
    }

    ngOnInit() {
      this.getvendorget();
      this. getvendorget1()
    }
    function() {
      //window.open('assets/excel/SelvaExpress_bulk.xlsx')
      window.open('assets/excel/SelvaExpress_bulk.xlsx')
    }

    get_excel() {
      this.excel_report = {
        from_date: this.valForm.value.from_date,
        to_date: this.valForm.value.to_date,
        awb_type: this.valForm.value.awb_type

      }
      this.service.get_excel(this.excel_report).subscribe(data => {
        this.excel_type = data;
        console.log('this.excel_type', this.excel_type)


      })
    }
    ExcelData: any;
    awb_type1: string = ''; // Correctly declare the global variable
    jsonOutput: any[] = []; // Change to an array to hold multiple rows
    loading: boolean = false;
    uploadSuccess: boolean = false;
    
    Upload1() {
      if (this.ExcelData.length > 0) {
        this.loading = true; // Show the loader
        this.uploadSuccess = false; // Reset success animation
    
        this.service.Insertdes_Bulk(this.ExcelData).subscribe(
          (res) => {
            console.log("res", res);
            if (res["messageCode"] == "0000") {
              this.toastr.successToastr("Successfully Added.", "Success!");
              this.uploadSuccess = true; // Trigger success animation
            } else {
              this.toastr.errorToastr(res["data"], "Failed");
            }
          },
          (error) => {
            this.toastr.errorToastr("Failed");
          }
        );
    
        setTimeout(() => {
          this.loading = false; // Hide the loader
          this.Reset();
        }, 2000);
      } else {
        this.toastr.warningToastr("Please upload an Excel file.");
      }
    }
    
    formatDate(value: any): string {
      if (typeof value === 'number') {
        // Check if the number is within a reasonable range for Excel dates
        if (value > 0) {
          const date = new Date((value - 25569) * 86400 * 1000); // Convert Excel serial to JS date
          return date.toISOString().split('T')[0]; // Format as yyyy-mm-dd
        } else {
          console.error(`Invalid Excel date serial: ${value}`);
          return ''; // Return empty string for invalid numbers
        }
      } else if (typeof value === 'string') {
        // Handle string date in dd-mm-yyyy format
        const parts = value.split('-');
        if (parts.length === 3) {
          const [day, month, year] = parts.map(Number);
          if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
            // const date = new Date(year, month - 1, day);
            const date = new Date(year, month - 1, day);
            if (!isNaN(date.getTime())) {
              return date.toISOString().split('T')[0]; // Format as yyyy-mm-dd
            }
          }
        }
        console.error(`Invalid date string: ${value}`);
        return ''; // Return empty string for invalid strings
      }
      console.error(`Unsupported date value: ${value}`);
      return ''; // Return empty string for unsupported types
    }
    
    incomingfile(event: any) {
      console.log(this.awb_type1 + " fdsf");
    
      // Helper function for date conversion
     
      
    
      if (String(this.awb_type1).trim().toUpperCase() == 'BLUE DART EXPRESS') {
        const file = event.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    
            if (jsonData.length > 0) {
              const keys: any = jsonData[0];
              this.ExcelData = [];
    
              const headerMapping: { [key: string]: string } = {
                'CAWBNO': 'awb_no',
                'CPRODCODE': 'mod',
                'DBATCHDT': 'awb_date',
                'NWEIGHT': 'vendor_wt',
                'TOTAL': 'vendor_amt',
              };
    
              for (let i = 1; i < jsonData.length; i++) {
                const row = jsonData[i];
    
                if (!row[keys.indexOf('CAWBNO')]) {
                  console.warn(`Row ${i + 1} skipped: CAWBNO is null or undefined.`);
                  continue;
                }
    
                const rowObject: { [key: string]: any } = {};
    
                keys.forEach((key, index) => {
                  let value = row[index] !== undefined ? row[index] : null;
                  const newKey = headerMapping[key] || key;
    
                  if (newKey === 'mod') {
                    const cprodCodeValue = row[index];
                    switch (cprodCodeValue) {
                      case 'E':
                        rowObject[newKey] = 'Surface';
                        rowObject['prd'] = 'NON DOCUMENT';
                        break;
                      case 'A':
                        rowObject[newKey] = 'Air';
                        rowObject['prd'] = 'NON DOCUMENT';
                        break;
                      case 'D':
                        rowObject[newKey] = 'Air';
                        rowObject['prd'] = 'DOCUMENT';
                        break;
                      default:
                        rowObject[newKey] = row[index];
                        rowObject['prd'] = '';
                        break;
                    }
                  } else if (newKey === 'awb_date' && value) {
                    value = this.formatDate(value); // Convert date format
                    rowObject[newKey] = value;
                  } else {
                    rowObject[newKey] = value;
                  }
                });
    
                rowObject['awb_type'] = this.awb_type1;
                this.ExcelData.push(rowObject);
              }
              console.log(this.ExcelData);
            }
          };
    
          reader.readAsArrayBuffer(file);
        }
      } else if (String(this.awb_type1).trim().toUpperCase() == 'ST COURIER PVT LTD') {
        const file = event.target.files[0];
        const fileReader = new FileReader();
        fileReader.readAsBinaryString(file);
        fileReader.onload = (e) => {
          const workBook = XLSX.read(fileReader.result, { type: 'binary' });
          const sheetNames = workBook.SheetNames;
          const rawData: any = XLSX.utils.sheet_to_json(workBook.Sheets[sheetNames[0]], { header: 1 });
          let headers = rawData[0].map(header => header.trim().replace(/#/g, 'si no'));
          const data = rawData.slice(1);
    
          const renameMap: { [key: string]: string } = {
            'D.Type': 'prd',
            'Transit': 'mod',
            'Rwt': 'vendor_wt',
            'AWB No.': 'awb_no',
            'Date': 'awb_date',
            'Grs.Amt': 'vendor_amt',
          };
    
          const columnsToRemove = ['CAREA', 'OldName1', 'OldName2'];
          headers = headers.map((header: string) => renameMap[header] || header)
            .filter(header => !columnsToRemove.includes(header));
    
          this.ExcelData = data.map((row: any[], rowIndex: number) => {
            if (!row[headers.indexOf('awb_no')]) {
              console.warn(`Row ${rowIndex + 2} skipped: AWB No. is null or undefined.`);
              return null;
            }
            if (!row[headers.indexOf('awb_date')]) {
              console.warn(`Row ${rowIndex + 2} skipped: AWB No. is null or undefined.`);
              return null;
            }
    
            const obj: any = { awb_type: this.awb_type1 };
            headers.forEach((header: string, index: number) => {
              if (header === 'prd') {
                obj[header] = row[index] === 'D' ? 'DOCUMENT' :
                  row[index] === 'M' ? 'DOCUMENT' :
                    row[index] === 'N' ? 'NON DOCUMENT' :
                      row[index];
              } else if (header === 'awb_date') {
                const dateValue = row[index];
                if (dateValue) {
                  obj[header] =this. formatDate(dateValue); // Convert date format
                }
              } else {
                obj[header] = row[index] ? row[index].toString().trim() : '';
              }
            });
            return obj;
          }).filter(row => row !== null);
    
          console.log(this.ExcelData);
        };
      } else {
        const target: DataTransfer = <DataTransfer>event.target;

        if (target.files.length !== 1) {
          alert('Please select a single Excel file.');
          return;
        }
    
        const file: File = target.files[0];
        const reader: FileReader = new FileReader();
        reader.onload = (e: any) => {
          const binaryData = e.target.result;
          const workbook: XLSX.WorkBook = XLSX.read(binaryData, { type: 'binary' });
        
          // Get the first worksheet
          const sheetName: string = workbook.SheetNames[0];
          const sheet: XLSX.WorkSheet = workbook.Sheets[sheetName];
        
          // Convert the worksheet to JSON
          const rawData = XLSX.utils.sheet_to_json(sheet, { raw: true });
        
          // Convert Excel date serial numbers to readable format
          this.ExcelData = rawData.map((row: any) => {
            if (row.awb_date) {
              row.awb_date = this.formatDate(row.awb_date);
            }
            // if (row.awb_no) {
            //   row.awb_no = row.awb_no.toString().replace(/[^\d]/g, ''); // Retain only digits
            // }
            if (row.awb_no) {
              row.awb_no = row.awb_no.toString().replace(/[^a-zA-Z0-9]/g, ''); // Retain only letters and digits
          }
            return row;
          });
        
          console.log(this.ExcelData);
        };
    
        reader.readAsBinaryString(file);      }
    }
    
    
    // formatDate12(value: any): any {
    //   // Check if the value is a number and could be a date
    //   if (typeof value === 'number') {
    //     // Try to interpret it as a date and format as "dd-MM-yyyy"
    //     const date:any = XLSX.SSF.parse_date_code(value);
    //     if (date) {
    //       // Convert the parsed date to "dd-MM-yyyy" format
    //       const day = String(date.d).padStart(2, '0');
    //       const month = String(date.m).padStart(2, '0');
    //       const year = date.y;
    //       return `${year}-${month}-${day}`;
    //     }
    //   }
    //   return value;  // Return original value if not a date
    // }
    formatDate13(value: any): any {
      // Check if the value is a number and could be a date
      if (typeof value === 'number') {
        // Try to interpret it as a date and format as "dd-MM-yyyy"
        const date:any = XLSX.SSF.parse_date_code(value);
        if (date) {
          // Convert the parsed date to "dd-MM-yyyy" format
          const day = String(date.d).padStart(2, '0');
          const month = String(date.m).padStart(2, '0');
          const year = date.y;
          return `${year}-${day}-${month}`;
        }
      }
      return value;  // Return original value if not a date
    }

    awb_type2
    chackType(data){
      this.awb_type1=data;
    }
    Reset(){
      this.router.navigate(['/']).then(() => { this.router.navigate(['/vendorinvoicereport']); })

    }
    // Function to convert date from "MM/DD/YY" to "YYYY-MM-DD"
    private convertDate(dateString: string): string {
      const parts = dateString.split('/');
      const month = parseInt(parts[0], 10);
      const day = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);

      // If year is less than 100, adjust to 2000s
      const fullYear = year < 100 ? 2000 + year : year;

      // Create a new Date object
      const date = new Date(fullYear, month - 1, day); // Month is 0-based in JavaScript
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero
      const dd = String(date.getDate()).padStart(2, '0'); // Add leading zero

      return `${yyyy}-${mm}-${dd}`; // Return formatted date
    }


    getalphabet
    getvendorget() {

      // this.tableget = {
      //   awb_type:this.valForm.value.awbtype
      // }
      
      
      console.log('AWB Type:', this.valForm.value.awb_type1);
      this.service.get_alpha(this.valForm.value.awb_type1).subscribe(data => {
        this.getalphabet = data
        console.log('c', this.getalphabet)

      })
    }
    vendor_get
    getvendorget1(){
      this.service.get_table_name().subscribe(data => {
        this.vendor_get = data
        console.log('c',this.vendor_get)
      
    })
    }
  

    formatDate12(inputDate: string): string {
      if (!inputDate || typeof inputDate !== 'string') {
        console.warn("Invalid date input:", inputDate);
        return '';
      }
    
      // Split the date string into components
      const [day, month, year] = inputDate.split('-').map(Number);
    
      // Check if date components are valid
      if (!day || !month || !year || day > 31 || month > 12) {
        console.warn("Invalid date components:", inputDate);
        return '';
      }
    
      // Create a Date object and format it as yyyy-mm-dd
      const formattedDate = new Date(year, month - 1, day).toISOString().split('T')[0];
      return formattedDate;
    }
    
    

    incomingfile1(event: any) {
      this.excelLength = 0;
      this.file = event.target.files[0];
      console.log(this.file)
      if (this.file) {
        this.Upload();
      }
    }

    Upload() {
      let fileReader = new FileReader();
      fileReader.onload = (e) => {
        this.arrayBuffer = fileReader.result;
        var data = new Uint8Array(this.arrayBuffer);
        var arr = new Array();
        for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
        var bstr = arr.join("");
        var workbook = XLSX.read(bstr, { type: "binary" });
        var first_sheet_name = workbook.SheetNames[0];
        var worksheet = workbook.Sheets[first_sheet_name];
        this.hawbArray = XLSX.utils.sheet_to_json(worksheet, { raw: false });

        // Call function to format dates
        this.formatDates();
        this.uploadexcel();
      }
      fileReader.readAsArrayBuffer(this.file);
    }

    formatDates() {
      this.hawbArray.forEach((item: any) => {
        if (item.awb_date) {
          // Convert "dd/MMM/yy" to "yyyy-mm-dd"
          let dateParts = item.awb_date.split('/');
          let day = dateParts[0];
          let month = dateParts[1];
          let year = "20" + dateParts[2];  // Assuming 'yy' part as 20yy

          // Create a new date object
          let dateString = `${day} ${month} ${year}`;
          let formattedDate = new Date(dateString).toISOString().slice(0, 10);  // Convert to 'yyyy-mm-dd'

          item.awb_date = formattedDate;  // Replace the original date with the new format
        }
      });
    }

    uploadexcel() {
      // console.log(this.hawbArray);

      this.service.Insertdes_Bulk(this.hawbArray).subscribe(res => {
        console.log('res', res)
        if (res['messageCode'] == '0000') {
          //  this.get_excel();
          this.toastr.successToastr('Successfully Added.', 'Success!');
        }
        else {
          this.toastr.errorToastr(res['data'], "Failed");
        }
      });
    }

   

  }


