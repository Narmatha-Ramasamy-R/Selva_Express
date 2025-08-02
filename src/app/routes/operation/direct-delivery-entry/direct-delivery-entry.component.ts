import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { OperationServiceService } from '../../../services/operation-service.service';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-direct-delivery-entry',
  templateUrl: './direct-delivery-entry.component.html',
  styleUrls: ['./direct-delivery-entry.component.scss']
})
export class DirectDeliveryEntryComponent implements OnInit {
  direct_delivery: any;
  valForm: FormGroup;
inv={
  invoiceNumber:undefined
}
  detailForm: FormGroup;
  starus: Object;
  mode: string;
  user_details: any;
  data2: Object;
  data1: Object;
  dates: string;
  today = new Date();
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public datepipe: DatePipe,public popupManager: PopupManager, @Inject(LOCAL_STORAGE) private storage: WebStorageService, ) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.dates = this.datepipe.transform(this.today, 'yyyy-MM-dd');
    this.valForm = fb.group({
"invoiceNumber":[null],
"pointId" :[null],
"operationTypeId" :[null],
"manifest_date":[this.dates],
"manifest_time":[null],
"scan_by":[null],
"receiverName" :[null],
'manifest_no':[null]
    });
    this.detailForm = fb.group({
    'receiverDistrictName':[null],
    'receiverAddress':[null],
    'invoiceDate':[null],
    'address':[null],
    'consignor_city':[null],
    'clientName':[null],
    'paymentAmount':[null],
    'paymentMode':[null],
    'totalWeight':[null],
    'totalCarton':[null],
    'transit_type_name':[null]
     });
         
   }

  ngOnInit() {
    this.get_status_f();
    this.valForm.controls['manifest_date'].setValue(this.dates);
  }
get_direct_flagone(){
   this.mode='SURFACE'
   this.inv.invoiceNumber=this.valForm.value.invoiceNumber
   this.service.get_delivery_entry(this.inv).subscribe(data => {
   this.data1 = data;
   this.detailForm.controls['receiverDistrictName'].setValue(this.data1[0].receiverDistrictName);
   this.detailForm.controls['receiverAddress'].setValue(this.data1[0].receiverAddress);
   this.detailForm.controls['invoiceDate'].setValue(this.data1[0].invoiceDate);
   this.detailForm.controls['address'].setValue(this.data1[0].address);
   this.detailForm.controls['consignor_city'].setValue(this.data1[0].consignor_city);
   this.detailForm.controls['transit_type_name'].setValue(this.data1[0].transit_type_name);
   this.detailForm.controls['clientName'].setValue(this.data1[0].clientName);
   this.detailForm.controls['paymentAmount'].setValue(this.data1[0].paymentAmount);
   this.detailForm.controls['paymentMode'].setValue(this.data1[0].paymentMode);
   this.detailForm.controls['totalWeight'].setValue(this.data1[0].totalWeight);
   this.detailForm.controls['totalCarton'].setValue(this.data1[0].totalCarton); 
  })
    this.service.get_delivery_entry_flag(this.inv).subscribe(data => {
    this.data2 = data;
    this.valForm.controls['manifest_no'].setValue(this.data2[0].manifest_no);
    this.valForm.controls['manifest_date'].setValue(this.data2[0].manifest_date);
    this.valForm.controls['manifest_time'].setValue(this.data2[0].manifest_time);
    this.valForm.controls['receiverName'].setValue(this.data2[0].remark);
    this.valForm.controls['operationTypeId'].setValue(this.data2[0].operation_reason_id);
  })
  
}
get_status_f(){ 
    this.service.get_status().subscribe(data => {
     this.starus = data;   
    })
  }
  update_direct_delivery(id){
    console.log(id,'update')
    id.pointId=this.user_details[0].pointId
    id.scan_by=this.user_details[0].userId
    this.service.update_d_d(id).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.inv.invoiceNumber=this.valForm.value.invoiceNumber
        this.service.get_delivery_entry(this.inv).subscribe(data => {
        this.data1 = data;           
        })
          this.service.get_delivery_entry_flag(this.inv).subscribe(data => {
          this.data2 = data;        
        })     
          this.reset()
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);      
      }
    })
  }
  reset(){
    this.valForm.reset();
    this.detailForm.reset();
    this.mode=''
  }
}
