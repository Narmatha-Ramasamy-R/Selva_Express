import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ExcelService } from '../../../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
@Component({
  selector: 'app-booking-datewise-report',
  templateUrl: './booking-datewise-report.component.html',
  styleUrls: ['./booking-datewise-report.component.scss']
})
export class BookingDatewiseReportComponent implements OnInit {
  valForm: FormGroup;
  delivery: Object;
acc_id={
  pointId:undefined
}

  acc_no: Object;
  booking_date: any;
  user_details: any;
  consignee: any;
  servicetype: Object;
  paymode: Object;
  billing: any;
  whole_data: any;
  org_nameee: any;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, 
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,public popupManager: PopupManager, private excelService: ExcelService) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({

      "branchId": [null],
      "operationReasonId": [null],
      "client_id": [null],
      "fromDate": [null],
      "toDate": [null],
      "billStatus": [null],
      // 'destination':[null]

    })
   }

  ngOnInit() {
    this.get_delivery();
    this.get_country_billing();
    this.get_paymode();
    // this.Tobranch();
    this.org_nameee = this.user_details[0].originName;
    console.log('jjjj',this.org_nameee)
  }
search_booking_wise(item){
  // item.branchId=this.user_details[0].branchId
  this.service.get_book_datewise(item).subscribe(data => {
    this.booking_date = data
    
  })
}
get_delivery() {
  this.service.get_del_area().subscribe(data => {
    this.delivery = data

  })
}
Tobranch() {
  this.service.get_consignor().subscribe(getcoun => {
    this.consignee = getcoun['data'];  
   
   
  })



}
get_country_billing() {
  this.service.getpayment_country(this.user_details[0].pointId).subscribe(data => {
    this.billing = data;
   
    console.log('tobranch', this.billing);
    if(this.user_details[0].originId == 1){
      this.billing = data;
    }
    else{
     
      this.billing = "this.org_nameee" ;
      console.log('else', this.user_details[0].originName)
    }
   
  })
}
get_paymode() {
  this.service.get_payment().subscribe(data => {
    this.paymode = data;
  })
}
get_acc(){
  this.acc_id.pointId=this.valForm.value.destination
  console.log('consigen', this.acc_id.pointId)
  this.service.get_get_acc(this.acc_id).subscribe(data => {
    this.acc_no = data

  })
}

export() 
{
      if (this.booking_date == null || this.booking_date == undefined || this.booking_date.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
        this.excelService.exportAsExcelFile(this.booking_date, 'Booking Datewise Report');
      }
}
}
