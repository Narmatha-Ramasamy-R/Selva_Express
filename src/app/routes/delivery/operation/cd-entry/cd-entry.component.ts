import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
@Component({
  selector: 'app-cd-entry',
  templateUrl: './cd-entry.component.html',
  styleUrls: ['./cd-entry.component.scss']
})
export class CdEntryComponent implements OnInit {

  valForm: FormGroup;
  nation:any;
  origin: Object;
  point_id:any;
  userid: any;
  getpdf:any;
 
  constructor(public service:OperationServiceService,public popupManager: PopupManager, 
    public toastr: ToastrManager, fb: FormBuilder,@Inject(LOCAL_STORAGE) private storage: WebStorageService) { 
    this.userid  = JSON.parse(sessionStorage.getItem("balaji_data"))
    
    // console.log("usid",this.storage.get("balaji_data"));
    this.valForm = fb.group({
      'invoiceNo':[null],
      'destinationPointId':[null],
      'totalPcs':[null],
      'totalWgt':[null],
      'clientName':[null],
      'locationName':[null],
      'receiverName':[null],
      'receiverCity':[null],
      'clientId':[null],
     
     
    })
  }

  ngOnInit() {
this.getDestination();
this.getoriginclient();
console.log('this.userid ',this.userid[0].pointId)
this.valForm.controls['clientId'].setValue(this.userid[0].pointIdo);

  }
  getDestination() {
    this.service.get_Destination().subscribe(get_data => {
      this.nation = get_data;
      
    })
  }
  getoriginclient(){
      this.point_id=this.userid[0].pointId
    this.service.get_originclient(this.point_id).subscribe(getcoun=>{
      console.log('this.point_id',this.point_id)
      this.origin = getcoun;
      console.log('origin',this.origin)
  })
  }




  insertCdEntry(item){
    if (this.valForm.value.clientId == '' || this.valForm.value.clientId == null) {
      this.toastr.errorToastr('Please Select OriginCountry');
    }
    else if (this.valForm.value.invoiceNo == '' || this.valForm.value.invoiceNo == null) {
      this.toastr.errorToastr('Please Enter invoiceNo');
    }
    else if (this.valForm.value.destinationPointId == '' || this.valForm.value.destinationPointId == null) {
      this.toastr.errorToastr('Please Select Destination');
    }
   else{
    
    this.service.insert_CdEntry(item).subscribe(getcoun=>{ 
      if(getcoun['message'][0]== "SUCCESS"){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        // this.reset()
        } 
        else{
        this.toastr.errorToastr('Failed');
        } 
  })
}
  }
  get_pdf(){
    this.getpdf={
      mAWB : "-1",
      invoiceNumber :this.valForm.value.invoiceNo
    }
      this.service.cd_print(this.getpdf).subscribe(getdata=>{ 
        if(getdata['messageCode']=='0000'){
          window.open('http://65.0.1.125:8081/ExportFiles/'+ getdata['message'][0])
          }
          else{
            this.toastr.errorToastr('PDF Not Generated',getdata['message'][0])
          }
    })
  }
 
 
  reset() {
   
    this.valForm.reset();
  }


}
