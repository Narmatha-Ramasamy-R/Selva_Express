import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-branch-inscan',
  templateUrl: './branch-inscan.component.html',
  styleUrls: ['./branch-inscan.component.scss']
})
export class BranchInscanComponent implements OnInit {

  @ViewChild('bb') bb: ElementRef;
  valForm:FormGroup;
  userid: any;
  table: any;
  date2:any;
  today = new Date();
  del:any;
  summary: any;
  valu: any;
  received: any;
  un: any;
  summaryget:any;
  awb_no: any;
  invoice_Number: any;
  searchtype: any;
  repdate: any;
  
  constructor( public service:OperationServiceService,fb: FormBuilder, public popupManager: PopupManager,
     public toastr: ToastrManager,private datep: DatePipe,) {
      this.userid  = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.date2 = this.datep.transform(this.today, 'dd-MM-yyyy');
    this.valForm = fb.group({
      'awbNo':[null],
  'cartonNumber':[null],   
  'date':[null],     
  "createby":[null],
  "weight":[null],		
  "operationType":"5",              
  "pointId":[null],
  "manifestId":[null], 
  "manifestNo":[null], 
    })
   }

  ngOnInit() {
    this.searchtype = 'auto'
    this.get_table2();
    this.date2=this.datep.transform(this.today,'yyyy-MM-dd')
    this.valForm.controls['date'].setValue(this.date2)
    console.log('date',this.date2);
  }
  // summary
  carton_summary()
  {
    this.summaryget ={
      flag:'3',
      invoiceNumber:this.valForm.value.awbNo, 
      destinationId:""
    }
    this.service.get_summary_invoice(this.summaryget).subscribe(get_data => {
    this.summary = get_data;
    this.valu=this.summary[0].totalcarton;
    console.log('this.valu',this.valu)
    this.received=this.summary[0].receivedCarton;
    console.log('this.valu',this.received)
    this.un=this.summary[0].nonReceivedCarton;
  });
  }
  

  get_table(){
    let tabelget={
      sourcePointId:this.userid[0].pointId,
    date:this.valForm.value.date,
    operationReasonId:'4',
       }
    this.service.get_branchtable(tabelget).subscribe(get_data => { 
         this.table = get_data;
  console.log('get_data',get_data)
         })
  
  }
  get_table2(){
    let tabelget={
      sourcePointId:this.userid[0].pointId,
    date:this.userid[0].currentDate,
    operationReasonId:'4',
       }
    this.service.get_branchtable(tabelget).subscribe(get_data => { 
         this.table = get_data;
  console.log('get_data',get_data)
         })
  
  }


  
  //insert
  insert_inscanBranch(value){
value.operationType=5;
this.valForm.value.createby=this.userid[0].userId;
this.valForm.value.pointId=this.userid[0].pointId;
value.awbNo=this.valForm.value.awbNo;
value.cartonNumber=this.valForm.value.cartonNumber;
value.weight=this.valForm.value.weight;
value.manifestNo=this.valForm.value.manifestNo;



   if(this.valForm.value.awbNo == '' || this.valForm.value.awbNo == null ){
    value.awbNo = -1
  }
  else if(this.valForm.value.manifestNo == '' || this.valForm.value.manifestNo == null ){
    value.manifestNo = -1
  }
this.service.insert_inscanBranch(value).subscribe(getdata=>{
      if(getdata['message'][0]=='SUCCESS'){
        this.toastr.successToastr('Success!');
        this.get_table(); 
        if(getdata['message'][0]=='SUCCESS'){
          this.valForm.controls['awbNo'].setValue(''); 
          this.valu='';
          this.received='';
          this.un=''
        }
        } 
        else{
        this.toastr.errorToastr('Failed',getdata['message'][0]);
        } 
    });
  
  }
  //edit
  edit(table){
    this.valForm.controls['awbNo'].setValue(table.invoiceNumber); 
  const datee=table.date;
  //  const splitted = datee.split(/;|,| /);
// this.repdate=splitted[0];
// console.log('this.repdate',this.repdate)
// this.valForm.controls['date'].setValue(this.repdate); 
this.valForm.controls['date'].setValue(this.valForm.value.date);
    this.valForm.controls['weight'].setValue(table.weight); 
    this.valForm.controls['cartonNumber'].setValue(table.cartonNumber);
    console.log('table.cartonNumber',table.cartonNumber) 
    this.valForm.controls['manifestId'].setValue(table.manifestId); 
    this.del=table.manifestId;
    console.log(' this.del', this.del)
  }
 
  //update
  update_Inscanbranch(value) {
  this.valForm.value.createby=this.userid[0].userId;
  this.valForm.value.pointId=this.userid[0].pointId;
  value.awbNo=this.valForm.value.awbNo;
    this.service.updateInscanbranch(value).subscribe(getdata=>{
      console.log('update',getdata)
      if (getdata['message'][0]== "SUCCESS") {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_table();
        this.reset(); 
      }
      else{
        this.toastr.errorToastr('Failed',getdata['message'][0]);
        } 
  })
  }

  //delete
  delete_Inscanbranch() {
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
                this.service.deleteInscanbranch(this.del).subscribe(getdata => {
              
                  if (getdata['message'][0]== "SUCCESS") {
                    this.toastr.successToastr('Successfully deleted.', 'Success!');
                    this.get_table();
                    this.reset()
                    
                  }
                  else {
                    this.toastr.errorToastr('Cannot Delete ', 'Failed');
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
  //reset
  reset(){ 
    this.valForm.controls['awbNo'].setValue(''); 
    this.valu='';
    this.received='';
    this.un=''
  }
 
} 
