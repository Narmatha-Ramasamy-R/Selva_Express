import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import {ExcelService} from '../../../../excel.service'
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Component({
  selector: 'app-dispatch-delivery',
  templateUrl: './dispatch-delivery.component.html',
  styleUrls: ['./dispatch-delivery.component.scss']
})
export class DispatchDeliveryComponent implements OnInit {

  agenname: Object;
  valForm: FormGroup;
  org: Object;
  airlines: Object;
  table: any;
  tableget: any;
  exceldownload: boolean;
  date2:any;
  today=new Date();
  consignee: any;
  user_details: any;
  constructor(public service:OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,
    public popupManager: PopupManager,public excelService: ExcelService,private datep: DatePipe,@Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.valForm=fb.group({
        "fromDate":[null],
        "toDate":[null],
        "agentId":[null],
        "organizationId":[null],
        "shipmentCompanyId":[null],
        "connectionName":[null],
      })
     }

  ngOnInit() {
    this.getagentname();
    this.getOrganizationName();
    this.get_airlines();
    this.valForm.controls['organizationId'].setValue(-1)
    this.valForm.controls['agentId'].setValue(-1)
    this.valForm.controls['shipmentCompanyId'].setValue(-1)
    this.valForm.controls['connectionName'].setValue(-1)
    this.date2=this.datep.transform(this.today,'yyyy-MM-dd')
    this.valForm.controls['fromDate'].setValue(this.date2)
    this.valForm.controls['toDate'].setValue(this.date2)
    console.log(this.date2);
    this.Tobranch();
   
  }
  getagentname(){
    this.service.get_agentname().subscribe(getcoun=>{
      this.agenname = getcoun;
      console.log("agenname", this.agenname)
  })
  }
  getOrganizationName(){
    this.service.get_OrganizationName().subscribe(getcoun=>{
      this.org = getcoun;
      console.log("organization", this.org)
      // this.org_na=this.valForm.value.organizationName;
  })
  }
  get_airlines(){
    this.service.get_airlines().subscribe(getcoun=>{
      this.airlines = getcoun;
      console.log("airlines", this.airlines)
  })
  }
  Tobranch() {
    this.service.get_consignor(this.user_details[0].branchId).subscribe(getcoun => {
      this.consignee = getcoun['data'];  
     console.log('to branch',this.consignee)
      
    })
  }
  connectionmor(){
    if(this.valForm.value.connectionName='M'){
      this.table.connectionName='MORNING';
      console.log('this.table.connectionName',this.table.connectionName)
    }
  }
  connect_eve(){
    if(this.valForm.value.connectionName='E'){
      this.table.connectionName='EVENING';
      console.log('this.table.connectionName',this.table.connectionName)
    }
  }
  connect_sur(){
   if(this.valForm.value.connectionName='S'){
      this.table.connectionName='SURFACE';
      console.log('this.table.connectionName',this.table.connectionName)
    }
  } 
  getdispatch_table() {
    this.tableget = {
      fromDate:this.valForm.value.fromDate,
      toDate:this.valForm.value.toDate,
      agentId:this.valForm.value.agentId,
      organizationId:this.valForm.value.organizationId,
      shipmentCompanyId:this.valForm.value.shipmentCompanyId,
      connectionName:this.valForm.value.connectionName,
          }
    this.service.get_dispatch_table(this.tableget).subscribe(getcoun => {
      console.log("tab;egetcoun",getcoun)
      this.table = getcoun;
      console.log('this.table',this.table)
        
    })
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
