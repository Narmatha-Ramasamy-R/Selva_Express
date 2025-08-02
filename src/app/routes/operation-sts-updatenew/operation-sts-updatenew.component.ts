import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { PopupManager } from 'ng6-popup-boxes';
import { ToastrManager } from 'ng6-toastr-notifications';
import { OperationServiceService } from '../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject } from '@angular/core';
// import { AwbService } from '../../../services/awb.service';
import { Router } from "@angular/router";

import * as XLSX from 'xlsx';

@Component({
  selector: 'app-operation-sts-updatenew',
  templateUrl: './operation-sts-updatenew.component.html',
  styleUrls: ['./operation-sts-updatenew.component.scss']
})
export class OperationStsUpdatenewComponent implements OnInit {
@ViewChild('InvNo') InvNo:any;
@ViewChild('classicModal') classicModal:any;
@ViewChild('fromnameModal') fromnameModal: any;
  countryList: Object;
  originByCountryList: Object;
  countryId: any
  filterByOrigin: any
  mawbByOriginList: any;
  hawbByCmList: any;
  operationTypeList: Object;
  today = new Date()
  date: any;
  trackingStatusList: any;

  updateStatus =
    {
      invoiceNumber: undefined,
      operationTypeId: undefined,
      manifestDate: undefined,
      destinationId: null,
      driverName: 'Seal & Sign',
      weightIdString: undefined,
      createdBy: undefined,
      customId: '1',
      getOperationTypeId: undefined,
      pod_img_url:undefined
    }
  time: any;
  update_btn_btn: boolean = true;
  destinationList: Object;
  rowClicked: any;
  rowClickedHawb: any;
  rowClickedStatus: any;
  rowsFilter: any;
  // checkInvList: any;
  // isChecked: boolean;
  clr: any[];
  data: any;
  chk: string;
  inv: any;
  user_details: any;
  details: any;
  rows: any;
  invoice_list: any;
  inv_date: any;
  getSearch:any;
  ope_status:any;
  poin_idd: any;
  locationId_id: any;
  invoiceNo: any;
  checkInvList: { isChecked: boolean }[] = [];
  uploadErrorMessage: any;
  uploadedFileUrl: any;
  

  constructor(public mSevice: OperationServiceService, public fb: FormBuilder, private datep: DatePipe,
   public popupManager: PopupManager,private router: Router,
    public toastr: ToastrManager, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
    // this.date = this.datep.transform(this.today, 'yyyy-MM-dd');
    this.time = this.datep.transform(this.today, 'HH:MM')   
    this.updateStatus.manifestDate = this.datep.transform(this.today, 'yyyy-MM-dd HH:MM')
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))

  }

  // getCountry() {
  //   this.mSevice.get_operationstatus().subscribe(resCountry => {
  //       this.ope_status = resCountry;
  //       console.log(' this.ope_status', this.ope_status)
        
        
  //     }
  //   )
  // }
  getCountry() {
    this.mSevice.get_operationstatus().subscribe(resCountry => {
      this.ope_status = resCountry;
      console.log(' this.ope_status', this.ope_status);
    });
  }
  
  // Function to enable the button when "DELIVERED" is selected
  onStatusChange() {
    const selectedStatus = this.ope_status.find(
      status => status.operationTypeId == this.updateStatus.operationTypeId
    );
  
    this.update_btn_btn = !(selectedStatus && selectedStatus.operationTypeName === 'DELIVERED');
  }
  // //  rowsFilter() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   return this.rowsFilter.slice(startIndex, endIndex);
  // }
  
  currentPage: number = 1;
pageSize: number = 50;
// rowsFilter: any[] = [];
totalPages: number = 0;

calculatePagination() {
  const startIndex = (this.currentPage - 1) * this.pageSize;
  const endIndex = startIndex + this.pageSize;
  this.rowsFilter = this.rowsFilter.slice(startIndex, endIndex);
  this.totalPages = Math.ceil(this.rowsFilter.length / this.pageSize);
}

goToNextPage() {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
    this.calculatePagination();
  }
}

goToPreviousPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
    this.calculatePagination();
  }
}
  // gettable(){
  //   this.mSevice.get_table(invoiceNumber).subscribe(resCountry => {
  //       this.ope_status = resCountry;
  //       console.log('this.ope_status', this.ope_status)
  //     }
  //   )
  // }
  // getDestination() {
  //   this.mSevice.getDestination().subscribe(
  //     resDestination => {
  //       this.destinationList = resDestination
  //     }
  //   )
  // }
  // getOperationType() {
  //   this.mSevice.getOperationType().subscribe(
  //     resOperationType => {
  //       this.operationTypeList = resOperationType
  //     }
  //   )
  // }
  // getOriginFilter(countryId) {
  //   this.mSevice.getOriginFilter(countryId).subscribe(
  //     resOriginByCountry => {
  //       this.originByCountryList = resOriginByCountry
  //     }
  //   )
  // }
  // getMawbBasedStatus(originId) {
  //   this.mSevice.getMawbBasedStatus(originId).subscribe(
  //     resMawbByOrigin => {
  //       this.mawbByOriginList = resMawbByOrigin
  //       this.rows = this.mawbByOriginList
  //     }
  //   )
  // }
  // filter(event) {
  //   const val = event.target.value.toLowerCase();
  //   const temp = this.mawbByOriginList.filter(function (data2) {
  //     return data2.consignmentNumber.toLowerCase().indexOf(val) !== -1 || !val;
  //   });
  //   this.rows = temp;
  // }
  // getHawbBasedStatus(mawbData) {
  //   this.updateStatus.customId = mawbData.customId
  //   this.mSevice.getHawbBasedStatus(mawbData.consignmentId).subscribe(
  //     resHawbByCm => {
  //       this.hawbByCmList = resHawbByCm;
  //       this.rowsFilter = this.hawbByCmList
  //       this.checkInvList = this.rowsFilter
  //       for (var i = 0; i < this.checkInvList.length; ++i) {
  //         this.checkInvList[i].isChecked = false;

  //       }
  //     }
  //   )
  // }
  getOperationStatus(invNo) {
    console.log('invNo',invNo)
    this.invoiceNo = invNo.invoice_no
    this.clr
    this.inv = invNo.invoice_no
    this.updateStatus.invoiceNumber = invNo.hawb_no
    this.updateStatus.weightIdString = invNo.total_weight
    this.mSevice.getOperationStatus(invNo.invoice_no).subscribe(
      resStatus => {
        this.trackingStatusList = resStatus;
        console.log(' this.trackingStatusList', this.trackingStatusList)
      
      }
    )
  }
  reset() {
    this.updateStatus.operationTypeId = [];
    this.trackingStatusList = []
    this.rowClickedHawb = []
    this.isChecked = false;
    this.rowClickedHawb = []
    for (var i = 0; i < this.checkInvList.length; i++) {
      this.checkInvList[i].isChecked = this.isChecked;
    }
    // this.isChecked = "";
  }
  resetNew(){
    this.router.navigate(['/']).then(() => { this.router.navigate(['/operationstatusNew']); })
  }
  ngOnInit() {
    //this.update_btn_btn = true;
    this.getCountry()
    // this.getOperationType()
    // this.getDestination()
    this.filterByOrigin = '';
    this.countryId = '';
    this.get_invoice();

    // this.initializeCheckInvList();

    console.log('this.user_details',this.user_details)
    this.InvNo.nativeElement.focus()
  }
  // initializeCheckInvList(): void {
  // }
  changeTableRowColor(idx: any) {
    this.rowClicked = idx;
  }
  changeTableRowColorHawb(idx: any) {
    this.rowClickedHawb = idx;
  }
  changeTableRowColorStatus(idx: any) {
    this.rowClickedStatus = idx;
  }
  updatefilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.hawbByCmList.filter(function (data2) {
      return data2.hawb_no.toLowerCase().indexOf(val) !== -1 || !val;

    });
    this.rowsFilter = temp;
  }
  selectedInvoices: string[] = [];
  isChecked: boolean = false;
  
  checkall(isChecked: boolean): void {
    // Only affect the current page's visible rows
    const currentRows = this.rowsFilter;
  
    // Add or remove the current page's invoices based on `isChecked`
    if (isChecked) {
      currentRows.forEach(item => {
        if (!this.selectedInvoices.includes(item.invoice_no)) {
          this.selectedInvoices.push(item.invoice_no);
        }
      });
    } else {
      this.selectedInvoices = this.selectedInvoices.filter(
        invoice => !currentRows.some(row => row.invoice_no === invoice)
      );
    }
  
    // Update the `isChecked` property for each row in the current page
    currentRows.forEach(item => {
      const rowIndex = this.checkInvList.findIndex(
        checkItem => checkItem['invoice_no'] === item.invoice_no
      );
      if (rowIndex !== -1) {
        this.checkInvList[rowIndex].isChecked = isChecked;
      }
    });
  
    // Join selected invoices for display
    this.inv = this.selectedInvoices.join(",");
    console.log("Selected Invoices after checkall:", this.selectedInvoices);
  }
  
  updateSelectedInvoices(row: any, isChecked: boolean): void {
    // Add or remove the row's invoice number from `selectedInvoices`
    if (isChecked) {
      if (!this.selectedInvoices.includes(row.invoice_no)) {
        this.selectedInvoices.push(row.invoice_no);
      }
    } else {
      this.selectedInvoices = this.selectedInvoices.filter(
        invoice => invoice !== row.invoice_no
      );
    }
  
    // Update the `isChecked` property for the specific row
    const rowIndex = this.checkInvList.findIndex(
      item => item['invoice_no'] === row.invoice_no
    );
    if (rowIndex !== -1) {
      this.checkInvList[rowIndex].isChecked = isChecked;
    }
  
    // Check if all rows in the current page are selected
    this.isChecked = this.rowsFilter.every(item =>
      this.selectedInvoices.includes(item.invoice_no)
    );
  
    // Join selected invoices for display
    this.inv = this.selectedInvoices.join(",");
    console.log("Selected Invoices after updateSelectedInvoices:", this.selectedInvoices);
  }
  
  
  get_invoice_search(searchTerm: string): void {
    console.log('Search term:', searchTerm);
    // Implement filtering logic
  }

  // reset_ser(event) {
  //   this.clr = []
  //   const val = event.target.value.toLowerCase();
  //   const temp = this.hawbByCmList.filter(function (data2) {
  //     return data2.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;
  //   });
  //   this.rowsFilter = temp;
  // }
  // checkhawb(i, event) {
  //   this.hawbByCmList[i].isChecked = true
  // }


  updateOperationStatus() {
    if (this.updateStatus.operationTypeId == "" || this.updateStatus.operationTypeId == null || this.updateStatus.operationTypeId == undefined) {
      this.toastr.warningToastr('Please select OPERATION STATUS')
    }
    else {
      var ivc_no2 = ""
      var tot_wet2 = ""
      for (let i = 0; i < this.hawbByCmList.length; i++) {
        if (ivc_no2 == "" && this.hawbByCmList[i].isChecked) {
          ivc_no2 = this.hawbByCmList[i].hawb_no
          tot_wet2 = this.hawbByCmList[i].total_weight
        }
        else {
          if (this.hawbByCmList[i].isChecked) {
            ivc_no2 = ivc_no2 + ',' + this.hawbByCmList[i].hawb_no
            tot_wet2 = tot_wet2 + ',' + this.hawbByCmList[i].total_weight
          }
        }
      }
      this.updateStatus.pod_img_url=  this.uploadedFileUrl
      this.updateStatus.invoiceNumber =  this.inv 
      this.updateStatus.weightIdString = tot_wet2
      this.updateStatus.createdBy = this.user_details[0].userId
      this.mSevice.updateOperationStatus(this.updateStatus).subscribe(
        resData => {
          
          if (resData['message'][0] == "SUCCESS") {
            this.toastr.successToastr(resData['message'][0], 'Update Success')
            this.updateStatus.operationTypeId = [];
        
            this.mSevice.getOperationStatus(this.inv).subscribe(
              resStatus => {
                this.trackingStatusList = resStatus
              }
            )
            this.resetNew();
          }
          else {
            this.toastr.errorToastr(resData['message'][0], 'Update Failed')
          }
        }
      )
    }
    
  }

  insertBulkInvoice(){
    if(this.ExcelData.length>0){
        for(let i=0; i<this.ExcelData.length;i++){
          const sendInv = {
            inv_no: this.ExcelData[i].hawb_no
          };
            this.mSevice.insert_m_opr_delivery_status(sendInv).subscribe(response => {
                if (response['code'] == 200) {
                  this.date = null;
                  this.toastr.successToastr("Inserted Successfully");
                //   this.resetNew();
                  // Navigate and re-navigate to refresh the view
                  // this.router.navigate(['/']).then(() => {
                  //   this.router.navigate(['/operationstatusNew']);
                  // });
                 
                } else {
                  this.date = null;
                  this.toastr.errorToastr('Failed');
          
                  this.toastr.errorToastr(response['data'][0]);
                  this.toastr.errorToastr('Failed');
                }
            
                // Reset the date regardless of success or failure
                this.date = null;
            
                // Ensure focus after response processing
             
              });
        }
        setTimeout(() => {
            if (this.InvNo.nativeElement) {
                this.MultimpleInvoice=''
              this.InvNo.nativeElement.focus();
            }
          }, 1);
    }else{
        this.toastr.errorToastr("No Data Found")
    }
  }
  MultimpleInvoice=''
  insert_invoice(data) {
    const sendInv = {
      inv_no: data
    };
  
    this.mSevice.insert_m_opr_delivery_status(sendInv).subscribe(response => {
      if (response['code'] == 200) {
        this.date = null;
        this.toastr.successToastr("Inserted Successfully");
        this.resetNew();
        // Navigate and re-navigate to refresh the view
        // this.router.navigate(['/']).then(() => {
        //   this.router.navigate(['/operationstatusNew']);
        // });
       
      } else {
        this.date = null;
        this.toastr.errorToastr('Failed');

        this.toastr.errorToastr(response['data'][0]);
        this.toastr.errorToastr('Failed');
      }
  
      // Reset the date regardless of success or failure
      this.date = null;
  
      // Ensure focus after response processing
      setTimeout(() => {
        if (this.InvNo.nativeElement) {
          this.InvNo.nativeElement.focus();
        }
      }, 1);
    });
  }
  
  get_invoice(){
   
       
          this.mSevice.get_m_opr_delivery_status(-1).subscribe(data=>{
            this.hawbByCmList=data['data']

            this.rowsFilter = this.hawbByCmList
            this.calculatePagination();

              this.checkInvList = this.rowsFilter
              this.checkInvList = this.rowsFilter.map(() => ({ isChecked: false }));

              if(this.checkInvList){
              for (var i = 0; i < this.checkInvList.length; ++i) {
                this.checkInvList[i].isChecked = false;
              }
            }
          })
        
      

      
    // this.mSevice.get_invoice_list(this.user_details[0].pointId,this.user_details[0].originId,'-1',this.date).subscribe(data=>{
 
  }
  // get_invoice_search(inv_no){
  //   this.mSevice.get_invoice_list_search(this.user_details.v_point_id,this.user_details.v_location_id,inv_no,this.date).subscribe(data=>{
  //   	this.hawbByCmList=data['data']
  //     this.rowsFilter = this.hawbByCmList
  //       this.checkInvList = this.rowsFilter
  //       if(this.checkInvList){
  //       for (var i = 0; i < this.checkInvList.length; ++i) {
  //         this.checkInvList[i].isChecked = false;
  //       }
  //     }
  //   })
  // }
  selectedAll: boolean = false;     // Initialize to false 
  selectedData: string[] = [];   // Initialize as an empty array
  selectAll11(event: any): void { 
    const isChecked = event.target.checked; 
    this.selectedAll = isChecked; 
 
    if (Array.isArray(this.trackingStatusList)) { 
      // Ensure InvoiceDetails is an array 
      this.trackingStatusList.forEach((detail) => (detail.isSelected = isChecked)); 
 
      if (isChecked) { 
        this.selectedData = this.trackingStatusList.map((detail) => detail.invoice_no); 
        console.log(this.selectedData) 
        console.log("selectedData") 
      } else { 
        this.selectedData = []; 
      } 
 
      this.inv=this.selectedData ; 
    } else { 
      console.error("InvoiceDetails is not properly initialized"); 
    } 
  } 
 
 
  selectRow(data, event: any): void { 
    console.log(data); 
    console.log("sssss") 
    const isChecked = event.target.checked; 
    console.log(isChecked); 
    console.log("isChecked") 
    if (this.selectedData && Array.isArray(this.selectedData)) { 
      if (isChecked) { 
        this.selectedData.push(data.invoice_no); 
        console.log(this.selectedData) 
        console.log("selectedData") 
 
       
      } else { 
        this.selectedData = this.selectedData.filter((L_R_NO) => L_R_NO !== data.L_R_NO); 
        
        this.selectedAll = false; // Deselect "select all" if a row is unchecked 
      } 
 
      this.inv=this.selectedData ; 
      this.inv=this.selectedData ; 
      console.log(this.selectedData) 
      console.log("LR_NO") 
    } else { 
      console.error("selectedData is not initialized or not an array"); 
    } 
 
 
  }
  selectAll: boolean = false;
  selectedHawbNos: string = '';
  toggleSelectAll(){
    this.hawbByCmList.forEach((row) => {
      row.selected = this.selectAll;
    });
    this.updateSelectedList();
  }



  updateSelectedList() {
    this.selectedHawbNos = this.hawbByCmList
      .filter((row) => row.selected)
      .map((row) => row.invoice_no)
      .join(', ');
      this.inv=this.hawbByCmList
      .filter((row) => row.selected)
      .map((row) => row.invoice_no)
      .join(', ');
  }
  updateSelected(row: any) {
    // Uncheck the "Select All" if any row is deselected
    if (!row.selected) {
      this.selectAll = false;
    }

    // Check "Select All" if all rows are selected
    this.selectAll = this.rowsFilter.every((row) => row.selected);

    this.updateSelectedList();
  }
  ExcelData
  onFileSelected(event: any): void {
    this.ExcelData=''
    let file = event.target.files[0];
    let fileReader = new FileReader();
    fileReader.readAsBinaryString(file);
    fileReader.onload = (e) => {
        var workBook = XLSX.read(fileReader.result, { type: 'binary' });
        var sheetNames = workBook.SheetNames;
        this.ExcelData = XLSX.utils.sheet_to_json(workBook.Sheets[sheetNames[0]]);

        // Convert date serial numbers to yyyy-mm-dd format
        // this.ExcelData = this.ExcelData.map((row: any) => {
        //     if (row.Hawb_date && !isNaN(row.Hawb_date)) {
        //         row.Hawb_date = this.ExcelDateToJSDate(row.Hawb_date);
        //     }
        //     return row;
        // });
        // this.ExcelData.forEach(d => {
        //   d.createdBy=this.userDetails['v_user_id']
        //   d.origin_Branch=this.userDetails['v_location_id']
        //   d.Booking_type=this.BookingBooking
        // });
        console.log(this.ExcelData);
    }
}


downloadTemplate(): void {
    // Replace the URL with the actual template file's URL
    const templateUrl = 'assets/templates/bulk-upload-template.xlsx';
    const link = document.createElement('a');
    link.href = templateUrl;
    link.download = 'bulk-upload-template.xlsx';
    link.click();
}
refreshPage(): void {
    window.location.reload(); // Reloads the entire page
}

// showfromname(){
    
//   this.fromnameModal.show();
 
// }
showfromname() {
  const selectedRows = this.hawbByCmList.filter((row) => row.selected);
  
  if (selectedRows.length > 1) {
    this.toastr.errorToastr('Please select only one row at a time.', 'Error');
    //this.toastr.errorToastr("Client Name Not Available");
  } else {
    this.fromnameModal.show();
    this.toastr.successToastr('Success', 'Success');
  
    
    // Your processing logic here
  }
}

 
  fileData: File = null;
  previewUrl: any = null;
  fileUploadProgress: number = null;
  uploadedFilePath: string = null;
    fileProgress(event: any) {
      this.fileData = <File>event.target.files[0];
      
      // Show image preview
      this.preview();

      // Upload the file using the service
      this.uploadFile();
    }

    preview() {
      if (!this.fileData) return;

      var mimeType = this.fileData.type;
      if (mimeType.match(/image\/*/) == null) {
        return;
      }

      var reader = new FileReader();
      reader.readAsDataURL(this.fileData);
      reader.onload = () => {
        this.previewUrl = reader.result;
      };
    }
    uploadFile() {
      this.mSevice.uploadFile(this.fileData).subscribe(
        (response: any) => {
          if (response.status === 'success') {
            this.uploadedFileUrl = response.url; 
            this.uploadErrorMessage = null;
    
         
            
          } else {
            this.uploadErrorMessage = response.message;
          }
        },
        (error) => {
          console.error('Upload failed', error);
          this.uploadErrorMessage = 'Upload failed. Please try again.';
        }
      );
    }

}