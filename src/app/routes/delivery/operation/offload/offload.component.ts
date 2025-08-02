import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { ExcelService } from '../../../../excel.service';
@Component({
  selector: 'app-offload',
  templateUrl: './offload.component.html',
  styleUrls: ['./offload.component.scss']
})
export class OffloadComponent implements OnInit {

  valForm: FormGroup;
  table: any;
  mawb_No: any;
  allChecked: boolean;
  check: any;
  check2: any;
  off_wgt: any;
  offload_Pcs: any;
  offload_Wgt: any;
  nextFlight_No: any;
  nextMawb_No: any;
  re_marks: any;
  exceldownload: boolean;
  invoice_Id: any;
  invoice_id: any;
  uploadingData: any;
  ftempArrayList: string;
  off_pcs: any;
  offloadPcs: any;
   _f_otherCharge: any;
  // uploadingData: void;
  _f_ins_otherCharges:[];


  off_load={
    invoiceId:undefined,
    offloadPcs:undefined,
    offloadWgt:undefined,
    nextFlightNo:undefined,
    nextMawbNo:undefined,
    remarks:undefined

  }
  masterSelected: boolean;
  constructor(public service:OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,
    public popupManager: PopupManager,@Inject(LOCAL_STORAGE) private storage: WebStorageService,
     public excelService: ExcelService) {
      this.masterSelected = false;
      this.valForm=fb.group({
        "mawbNo":[null],
        
        
      })
     }
    
  ngOnInit() {
    this.gettableoffload()
  }
  cheched(allchecked){
    for(var i=0;i < this.check.length;i++){
      this.check[i].allchecked =  allchecked;
    }
    allchecked=""; 
  }
  
  gettableoffload(){
    this.mawb_No=this.valForm.value.mawbNo;
    this.service.get_table_offload(this.mawb_No).subscribe(getcoun=>{
      this.table = getcoun;
      // this.off_pcs=this.table
      this.check=this.table;
      console.log("table", this.table)

  })
 
  }
 
  insertsave() {
    this.uploadingData='';
    this.offloadPcs=[];
    
    for (var i = 0; i < this.check.length; i++) {
      // console.log('this.check.length',this.check.length)
      var tempArrayList = " "
      tempArrayList=
      this.check[i]['invoiceId']+ '!' +
      this.check[i]['offloadPcs'] + '!' +
      this.check[i]['offloadWgt'] + '!' +
      this.check[i]['nextFlightNo'] + '!' +
      this.check[i]['nextMawbNo'] + '!' +
      this.check[i]['remarks'] + '!'+'^';
      this.uploadingData=this.uploadingData+tempArrayList;
      this.off_load.offloadPcs=this.check[i].offloadPcs;
      this.off_load.offloadWgt=this.check[i].offloadWgt;
      this.off_load.nextFlightNo=this.check[i].nextFlightNo;
      this.off_load.nextMawbNo=this.check[i].nextMawbNo;
      this.off_load.remarks=this.check[i].remarks+'^';
    }
    let dataUpload ={
      uploadingData:tempArrayList
    }
     this.service.insert_save(dataUpload).subscribe(data => {
              if (data['message'][0] == "SUCCESS"){
                this.toastr.successToastr('Insert Success');    
                this.gettableoffload();  
              }
              else {
                this.toastr.errorToastr(data['message'][0],'Failed');
              }
            });
      }
  
  reset(){
    this.valForm.reset();
  }
edit(i){
  console.log('i',i)
this.offload_Pcs=this.check[i].offloadPcs;
console.log('this.offload_Pcs',this.offload_Pcs)
    this.offload_Wgt=this.check[i].offloadWgt;
    this.nextFlight_No=this.check[i].nextFlightNo;
    this.nextMawb_No=this.check[i].nextMawbNo;
    this.re_marks=this.check[i].remarks;
    this.invoice_id=this.check[i].invoiceId;
    console.log('this.invoice_id',this.invoice_id)
}

export() {
  this.exceldownload =true;
  if (this.table == null || this.table == undefined || this.table.length == 0) {
    this.toastr.errorToastr('No Bill here!')
    this.exceldownload =false;
  } else {
    this.excelService.exportAsExcelFile(this.table, 'DateWise sales report');
    this.exceldownload =false;
  }
}

}
