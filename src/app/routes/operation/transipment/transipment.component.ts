import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-transipment',
  templateUrl: './transipment.component.html',
  styleUrls: ['./transipment.component.scss']
})
export class TransipmentComponent implements OnInit {
  @ViewChild('orgin_f') orgin_f: ElementRef;
  @ViewChild('des_f') des_f: ElementRef;
  @ViewChild('date_f') date_f: ElementRef;
  @ViewChild('op_name') op_name: ElementRef;
  destination: any;
  origin: any;
  invoice: any;
  valForm: FormGroup;
 
  today = new Date();
  user_details: any;
  del_code: any;
  date: string;
  save_chr: boolean;
  updte_chr: boolean;
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,public datepipe: DatePipe, public popupManager: PopupManager,   @Inject(LOCAL_STORAGE) private storage: WebStorageService) { 
    this.date = this.datepipe.transform(this.today, 'yyyy-MM-dd');
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
  
    this.valForm = fb.group({
      'invoiceNo': [null],
    'userId':[null],
    'operationName': [null],
    'date':[this.date],
    'connectionNo': [null],
    'connectionName':[null],
    'destinationId': [null],
    'originId':[null],
    'transhipmentId':[null]
    
      })
  }

  ngOnInit() {
    this.get_destination()
    this.get_origin()
  }
get_destination(){
  this.service.get_destination_get().subscribe(data => {
    this.destination = data

})
}
get_origin(){
  this.service.get_origin_name().subscribe(data => {
    this.origin = data
})
}
get_invoice_get(){
  this.service.get_invoice_get(this.valForm.value.invoiceNo).subscribe(data => {
    this.invoice = data
})
}
insert_invoice(item) {
  if(this.valForm.value.invoiceNo ==" "|| this.valForm.value.invoiceNo == null){
      this.toastr.warningToastr('please Enter Invoice No')
    }
    else if(this.valForm.value.originId ==" "|| this.valForm.value.originId == null){
      this.toastr.warningToastr('please select origin')
      this.orgin_f.nativeElement.focus();
}
else if(this.valForm.value.destinationId ==" "|| this.valForm.value.destinationId == null){
  this.toastr.warningToastr('please select destination')
  this.des_f.nativeElement.focus();
}
else if(this.valForm.value.date ==" "|| this.valForm.value.date == null){
  this.toastr.warningToastr('please select date')
  this.date_f.nativeElement.focus();
}
else if(this.valForm.value.operationName ==" "|| this.valForm.value.operationName == null){
  this.toastr.warningToastr('please select operationName')
  this.op_name.nativeElement.focus();
}
    else{
      this.save_chr=true;
  this.valForm.value.userId=this.user_details[0].userId
  this.service.insert_invoice(item).subscribe(data => {
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
      this.save_chr=false;
      this.get_invoice_get();
      this.reset()
    }
    else {
      this.toastr.errorToastr('FAILED', data['message'][0]);
      this.save_chr=false;
    }
  })
}
}
update_invoice(item){
  this.updte_chr=true;
  this.valForm.value.userId=this.user_details[0].userId
  this.service.update_invoice(item).subscribe(data => {
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
      this.updte_chr=false;
      this.get_invoice_get();
      this.reset()
    }
    else {
      this.toastr.errorToastr('FAILED', data['message'][0]);
      this.updte_chr=false;
    }
  })
}
edit(id){
 
  this.valForm.controls['invoiceNo'].setValue(id.invoiceNo);
  this.valForm.controls['userId'].setValue(id.userId);
  this.valForm.controls['operationName'].setValue(id.operationName);
  this.valForm.controls['date'].setValue(id.date);
  this.valForm.controls['connectionNo'].setValue(id.connectionNo);
  this.valForm.controls['connectionName'].setValue(id.connectionName);
  this.valForm.controls['destinationId'].setValue(id.destinationId);
  this.valForm.controls['originId'].setValue(id.originId);
  this.valForm.controls['transhipmentId'].setValue(id.transhipmentId);
this.del_code=id.transhipmentId
}
delete(){
  this.popupManager.open('Delete', 'Do you really want to this item?',
  {
    width: '300px',
    closeOnOverlay: false,
    animate: 'scale',
    actionButtons:
      [
        {
          text: 'Yes',
          buttonClasses: 'btn-ok',
          onAction: () => {
 
            this.service.delete_invoice(this.del_code).subscribe(data=>{
              if (data['messageCode'] == '0000') {
                this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_invoice_get();
             this.reset()
            }
            else{
              this.toastr.errorToastr(data['messageCode'],'Failed');
            }
            })
            return true;
          }
          
          
        },
        {
          text: 'No',
          buttonClasses: 'btn-cancel',
          onAction: () => {
            return false;
          }
        }
      ],
    });
  }
reset(){

  this.valForm.controls['invoiceNo'].setValue('');
  this.valForm.controls['operationName'].setValue('');
  this.valForm.controls['date'].setValue('');
  this.valForm.controls['connectionNo'].setValue('');
  this.valForm.controls['connectionName'].setValue('');
  this.valForm.controls['destinationId'].setValue('');
  this.valForm.controls['originId'].setValue('');

}
}
