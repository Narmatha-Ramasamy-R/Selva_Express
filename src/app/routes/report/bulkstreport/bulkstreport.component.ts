import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bulkstreport',
  templateUrl: './bulkstreport.component.html',
  styleUrls: ['./bulkstreport.component.scss']
})
export class BulkstreportComponent implements OnInit {
  valForm: FormGroup;
  get_alpha: Object;
  details: any;
  excel_report:any;
  client_namee: any;
  billing: Object;
  user_details: any;
  billingclient: any;
  bill:any;
  check_bill: any;
  client_id: any;
  client_name: any;
  fsc: any;
  pdf_bulk: {};
  details1533
  constructor(public router: Router,public http:HttpClient,public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = this.fb.group({
      fromDate: [new Date().toISOString().split('T')[0]],
      toDate: [new Date().toISOString().split('T')[0]],
      client_id: ["-1"],
      from_Awb: [null],
      to_Awb: [null],
      awb_type: [null],
      TypeOfPrint:[null],
      TypeOfSubPrint:[null],
      "flag": "no",
      "flag1":[1]


    });
   }

  ngOnInit() {
    this.get_wantalpha();
    this.get_billing();
    this.getvendorget()
  }
  refresh(){
        this.router.navigate(['/']).then(() => { this.router.navigate(['/bulkstreport']); })

  }
  // get_billing(point,organization) {
  //   // this.bill = this.SelectedUserDetails[0].pointId, this.valForm.value.organizationId
  //   this.service.get_billing_client(point, organization).subscribe(data => {
  //     this.billingclient = data;
  //   })
  // }
  filterType: string | null = null;
  actionType: string | null = null;
  filterChanged(type: 'datewise' | 'awbwise'): void {
    if (this.filterType !== type) {
      this.filterType = type;

      if (type === 'datewise') {
        // Reset AWB-related fields
        this.valForm.patchValue({ fromDate: new Date().toISOString().split('T')[0], toDate: new Date().toISOString().split('T')[0] });
        
        this.valForm.patchValue({ from_Awb: -1, to_Awb: -1 });
      } else if (type === 'awbwise') {
        this.valForm.patchValue({ from_Awb: null, to_Awb: null });

        // Reset Date-related fields
        this.valForm.patchValue({ fromDate: -1, toDate: -1 });
      }
    }
  }
  clientType: string | null = 'AllCustomers';

  ClientfilterChanged(type: 'AllCustomers' | 'selectCustomer'): void {
    if (this.clientType !== type) {
      this.clientType = type;
  
      // Additional logic can go here if needed for each case
      if (type === 'AllCustomers') {
        console.log(this.valForm.get('client_id').setValue('-1'))
        // this.valForm.get('client_id').setValue('-1')
        this.valForm.value.client_id="-1"
        // Handle the case when "All Customer" is selected
      } else if (type === 'selectCustomer') {
        // Handle the case when "Select Customer" is selected
      }
    }
  }
  

  actionChanged(type: string): void {
    this.actionType = type;
    if(type=='stPrint'){

    }
  }

  onPrint(): void {
    this.valForm.value.client_id=this.origin_id
    //  if (!this.valForm.get('client_id').value) {
    //   this.toastr.warningToastr('Customer is required.');
    //   return;
    // }
    if(this.valForm.value.awb_type==null || this.valForm.value.awb_type==undefined  ){
      this.toastr.warningToastr("Pla Select AWB TYPE");
      return;
    }
    if (this.filterType === 'datewise' && (!this.valForm.get('fromDate').value || !this.valForm.get('toDate').value)) {
      this.toastr.warningToastr('Please select both From Date and To Date.');
      return;
    }

    if (this.filterType === 'awbwise' && (!this.valForm.get('from_Awb').value || !this.valForm.get('to_Awb').value)) {
      this.toastr.warningToastr('Please enter both From AWB and To AWB.');
      return;
    }
    if(!this.valForm.value.TypeOfPrint){
      this.toastr.warningToastr("Pla Select Type of Print");
      return;
    }
    if(this.valForm.value.TypeOfPrint !='skydartPrint' ){
      if(!this.valForm.value.TypeOfSubPrint){
        this.toastr.warningToastr("Pla Select Type of Print");
        return;
      }
      
    }

   

    if(String(this.valForm.value.TypeOfPrint).trim()=='skydartPrint'){
       
      // if(this.valForm.value.TypeOfPrint){
        this.valForm.get('flag1').setValue('1')
        this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/AirwayBillPrint',this.valForm.value).subscribe(resGetWgt=>{
          if (resGetWgt['messageCode'] == '0000') {

            window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
          }
        })
      // }else{
      //   this.toastr.warningToastr("Plz Select Type")
      // }
     
     
    
    }
    else if(String(this.valForm.value.TypeOfPrint).trim().replace(" ","")=='stPrint'){

      if(this.valForm.value.TypeOfSubPrint){
        if(this.valForm.value.TypeOfSubPrint=='skeletonPrint'){
         const from_Awb =this.valForm.get('from_Awb').value;
         const to_Awb =this.valForm.get('to_Awb').value;

          const FromDate = this.valForm.get('fromDate').value;
  const ToDate = this.valForm.get('toDate').value;
  const CourierName = this.origin_names;
  // const CourierName = "SKYDART EXPRESS";
  const Mode = "NON_DOCUMENTS";
  const AwbType =this.valForm.get('awb_type').value;
const clientid=this.origin_id;
 
//   const payload123 = {
//     from_Awb : from_Awb,
//     to_Awb: to_Awb,
//     awb_type: AwbType,
//     fromDate: FromDate,
//     toDate: ToDate,
//     client_id: clientid,
     
//   };

// this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/operation/getBulkInvoiceee',payload123).subscribe(data =>{
//   this.details1533=data;
// })

          this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generate_ST_Data_Print',this.valForm.value).subscribe(resGetWgt=>{
            if (resGetWgt['messageCode'] == '0000') {

              window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
              console.log("ajay")
            }
            else {
              this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
            }
          })
        }else if(this.valForm.value.TypeOfSubPrint=='clrPrint'){

           
          this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generatePOD_NewPrint',this.valForm.value).subscribe(resGetWgt=>{
            if (resGetWgt['messageCode'] == '0000') {

              window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
            }
            else {
              this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
            }
          })
        }else{
          this.toastr.warningToastr("Invalid Type")
        }
        // this.valForm.get('flag1').setValue(this.valForm.value.TypeOfSubPrint)
       
      }
      else{
        this.toastr.warningToastr("Plz Select Type")
      }
    }
    else if(String(this.valForm.value.TypeOfPrint).trim().replace(" ","")=='stStickerPrint'){




      if(this.valForm.value.TypeOfSubPrint){
        if(this.valForm.value.TypeOfSubPrint=='skeletonPrint'){
          // ajay

         

          const FromDate = this.valForm.get('fromDate').value;
  const ToDate = this.valForm.get('toDate').value;
  const CourierName = this.origin_names;
  // const CourierName = "SKYDART EXPRESS";
  const Mode = "NON_DOCUMENTS";
  const AwbType =this.valForm.get('awb_type').value;
const clientid=this.origin_id;
          // const payload124 = {
  
          //   fromdate: FromDate,
          //   todate: ToDate,
          //   courier_name: "-1",
          //   mode: "",  
          // };
          
          // this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/operation/getOutgoingManifest',payload124).subscribe(data =>{
          // this.details1533=data;
          // })
          

          this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generateLabelData',this.valForm.value).subscribe(data=>{
            if (data['messageCode'] == '0000') {

              window.open('http://45.118.160.218:8081/ExportFiles/' + data['message'][0])
            }
            else {
              this.toastr.errorToastr('PDF Not Generated', data['message'][0])
            }
          })
        }else if(this.valForm.value.TypeOfSubPrint=='clrPrint'){
           
          this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generateLabelPrint',this.valForm.value).subscribe(data=>{
            if (data['messageCode'] == '0000') {

              window.open('http://45.118.160.218:8081/ExportFiles/' + data['message'][0])
            }
            else {
              this.toastr.errorToastr('PDF Not Generated', data['message'][0])
            }
          })
        }else{
          this.toastr.warningToastr("Invalid Type")
        }
        // this.valForm.get('flag1').setValue(this.valForm.value.TypeOfSubPrint)
       
      }else{
        this.toastr.warningToastr("Plz Select Type")
      }
    }
    console.log(this.valForm.value);
  }
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;

      console.log('this.get_alpha',this.get_alpha)

    })
  }
  

  get_bulkInvoice(item) {
    item.awb_type = this.valForm.value.client_id
    this.service.getBulkInvoice(item).subscribe(data => {
      this.details = data;
      console.log(' this.details', this.details)
    
  
    })
  }
  nation
  get_billing() {
    this.bill = this.user_details[0].pointId, 
    this.service.get_billing_client(-1,-1).subscribe(data => {
      this.nation=data
      this.billingclient = data;
      console.log('this.billingclient',this.billingclient)
    })
  }

  print_hawb1() {
    this.pdf_bulk = {
      fromDate: this.valForm.value.fromDate,
    toDate: this.valForm.value.toDate,
    client_id:this.valForm.value.client_id,
    flag:"yes"
    }
    this.service.get_pdfbulk(this.pdf_bulk).subscribe(
      resGetWgt => {
        if (resGetWgt['messageCode'] == '0000') {

          window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
        }
        else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
        }
      }
    )
  }
 
  print_hawb2() {
    this.pdf_bulk = {
      fromDate: this.valForm.value.fromDate,
    toDate: this.valForm.value.toDate,
    client_id:this.valForm.value.client_id,
    flag:"no"
    }
    this.service.get_pdfbulk(this.pdf_bulk).subscribe(
      resGetWgt => {
        if (resGetWgt['messageCode'] == '0000') {

          window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
        }
        else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
        }
      }
    )
  }
  PrintAll(){
    const data={
      "awb_type":"ST GENERAL",
      "fromDate":this.valForm.value.fromDate,
      "toDate":this.valForm.value.toDate
  }
    this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generate_ST_Data_Print',data).subscribe(res=>{
      if(res['messageCode']=='0000'){
        this.toastr.successToastr("printing")
        window.open('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
        this.printPDF('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
      }else{
        this.toastr.errorToastr('Failed')
      }
      console.log(res)
    },error=>{
      this.toastr.errorToastr("failed")
    })
  }
  PrintSticker(){
    const data={
      "awb_type":"ST GENERAL",
      "fromDate":this.valForm.value.fromDate,
      "toDate":this.valForm.value.toDate
  }
    this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generateLabelData',data).subscribe(res=>{
      if(res['messageCode']=='0000'){
        this.toastr.successToastr("printing")
        window.open('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
        this.printPDF('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
      }else{
        this.toastr.errorToastr('Failed')
      }
      console.log(res)
    },error=>{
      this.toastr.errorToastr("failed")
    })
  }
  PrintColorPrint(){
    const data={
      "awb_type":"ST GENERAL",
      "fromDate":this.valForm.value.fromDate,
      "toDate":this.valForm.value.toDate,
      "flag":"no"

  }
    this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generatePOD_NewPrint',data).subscribe(res=>{
      if(res['messageCode']=='0000'){
        this.toastr.successToastr("printing")
        window.open('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
        this.printPDF('http://45.118.160.218:8081/ExportFiles/' + res['message'][0])
      }else{
        this.toastr.errorToastr('Failed')
      }
      console.log(res)
    },error=>{
      this.toastr.errorToastr("failed")
    })
  }
  printPDF(url) {
    console.log(url)
    var iframe = document.createElement('iframe');
    iframe.style.visibility = 'hidden';  // Hide the iframe
    iframe.src = url;  // PDF file URL
    document.body.appendChild(iframe);

    iframe.onload = function() {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();  // Open the print dialog
    };
}
getalphabet
getvendorget() {

  // this.tableget = {
  //   awb_type:this.valForm.value.awb_type
  // }

  this.service.get_alpha(this.valForm.value.awb_type).subscribe(data => {
    this.getalphabet = data
    console.log('c', this.getalphabet)

  })
}
origin_id = -1
origin_names
Customer_search(id: string) {
  if (id) {
    this.check_bill = this.nation.filter(d => d.originName === id);

    if (this.check_bill.length > 0) {
      // If a match is found, safely access the properties
      this.origin_id = this.check_bill[0].originId;
      this.origin_names = this.check_bill[0].originName;
      console.log(this.origin_id, "vijay");
    } else {
        this.origin_id = -1;  
      this.origin_names = null; // or any default value
    }
  }  
}

details123
details1234
details12345
// get_excel1() {
//   const FromDate = this.valForm.get('fromDate').value;
//   const ToDate = this.valForm.get('toDate').value;
//   const CourierName = this.origin_names;
//   // const CourierName = "SKYDART EXPRESS";
//   const Mode = "NON_DOCUMENTS";
//   const AwbType =this.valForm.get('awb_type').value;

//   const payload = {
//     fromdate: FromDate,
//     todate: ToDate,
//     courier_name: CourierName,
//     mode: Mode
//   };
//   this.service.getOutgoingManifest(payload).subscribe(data => {
//     this.details123 = data;
     

//   })
//   const payload12 = {
//     fromdate: FromDate,
//     todate: ToDate,
//     "flag":"1",
//     mode:"",
//     awb_type: AwbType
//     //courier_name: CourierName,
//     // mode: Mode
//   };
//   this.service.getNonDeliveryStatus(payload12).subscribe(data => {
//     this.details1234 = data;
     

//   })
//   const payload123 = {
//     fromdate: FromDate,
//     todate: ToDate,
//     client_name: CourierName,
//     awb_type: AwbType,
//     "branch_name":"1",
//     "emp_name":"DHARUN"
     
//   };
//   this.service.getHawbSales123(payload123).subscribe(data => {
//     this.details12345 = data;
     

//   })
//   console.log(this.details123,"Ajaydtat")
// }

get_excel1(data123:any){
  console.log(data123,"ajaydfdf")
   
 console.log(this.origin_id)
  const from_Awb =this.valForm.get('from_Awb').value;
         const to_Awb =this.valForm.get('to_Awb').value;

          const FromDate = this.valForm.get('fromDate').value;
  const ToDate = this.valForm.get('toDate').value;
  const CourierName = this.origin_names;
  // const CourierName = "SKYDART EXPRESS";
  const Mode = "NON_DOCUMENTS";
  const AwbType =this.valForm.get('awb_type').value;
const clientid=this.valForm.get('client_id').value;
const Typeof =this.valForm.get('TypeOfPrint').value;
const Typeofsub= this.valForm.get('TypeOfSubPrint').value;
const payload123 = {
  from_Awb : from_Awb,
  to_Awb: to_Awb,
  awb_type: AwbType,
  fromDate: FromDate,
  toDate: ToDate,
  client_id: this.origin_id,
  TypeOfPrint: Typeof,
  TypeOfSubPrint: Typeofsub,
  flag: "no",
  flag1 : 1
};
// console.log(payload123)
this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generate_ST_Report',payload123).subscribe(data =>{
  const apiResponse = Array.isArray(data) ? data : [data]; // Assuming 'data' is the API response array
   
  const transformedData = apiResponse.map(item => ({
    ...item,
    ser_charge: "0.00",
    gst_percent: "18.00",
    gst_value: (Number(item.billCharge) + (Number(item.billCharge) * 18 / 100)).toFixed(2)    
  }));
  console.log(transformedData);
   
  this.details1533=transformedData;
})
// this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/operation/getBulkInvoiceee',payload123).subscribe(data =>{
// this.details1533=data;
// })

// const payload124 = {
  
//   fromdate: FromDate,
//   todate: ToDate,
//   courier_name: "-1",
//   mode: "",  
// };

// this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/operation/getOutgoingManifest',payload124).subscribe(data =>{
// this.details1533=data;
// })

 }
}
