import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import {OperationServiceService}from '../../../../services/operation-service.service copy'
import {DatePipe } from '@angular/common';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import {ExcelService} from '../../../../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Component({
  selector: 'app-manifest-report',
  templateUrl: './manifest-report.component.html',
  styleUrls: ['./manifest-report.component.scss']
})
export class ManifestReportComponent implements OnInit {

  organization: any;
  org_na: any;
  valForm: any;
  desti: any;
  payment: any;
  table: any;
  tableget:any;
  exceldownload: boolean;
  date2:any;
  today=new Date();
  consignee: any;
  valFnn: any;
  valFn: any;
  clientccity: any;
  point_iddd: any;
  fest: Object;
  forwarder: Object;
  desti_value: any;
  transitttypee: any;
  date_t: any;
  org: string;
  fromdate_t: string;
  payment_modee: string;
  transit_ttype: any;
  user_details: any;
  // consignee=[];
 
  constructor(public service:OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,
    public ser:ReportServiceService,public excelService: ExcelService,private datep: DatePipe, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) { 
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.valForm=fb.group({
     "fromDate":[null],
     "toDate":[null],
     "organizationId":[null],
     "destinationpointId":[null],
     "paymentMode":[null],
     "connection":[null],
     "modeId":[null],
     "agentId":[null],
    })
  }

  ngOnInit() {
    this.getOrganizationName();
    // this.get_destination();
    this.getPaymentMode();
    this.valForm.controls['organizationId'].setValue(-1)
    this.valForm.controls['paymentMode'].setValue(-1)
    this.valForm.controls['connection'].setValue(-1)
    this.date2=this.datep.transform(this.today,'yyyy-MM-dd')
    this.valForm.controls['modeId'].setValue(-1)
    this.valForm.controls['agentId'].setValue(-1)
    this.valForm.controls['fromDate'].setValue(this.date2)
    this.valForm.controls['toDate'].setValue(this.date2)
    console.log(this.date2);
    this.Tobranch();
  this.getservicetype();
  this.getforwarder();
   
  }
  getOrganizationName(){
    this.service.get_OrganizationName().subscribe(getcoun=>{
      this.organization = getcoun;
      console.log("organization", this.organization)
      // this.org_na=this.valForm.value.organizationName;
  })
  }
  // get_destination(){
  //   this.service.getDestination().subscribe(getcoun=>{
  //     this.desti=getcoun;
  //     console.log('this.desti',this.desti)
  //   }
  //   )
  // }
  getPaymentMode(){
    this.ser.get_PaymentMode().subscribe(getcoun=>{
      this.payment=getcoun;
      console.log('this.payment',this.payment)
    }
    )
  }
  Tobranch() {
    this.service.get_consignor(this.user_details[0].branchId).subscribe(getcoun => {
    this.consignee = getcoun; 
    console.log('this.consignee',this.consignee)
    this.consignee.push('ALL')
    })
  }
  getreport_table(){
    
    if(this.valForm.value.destinationpointId == "ALL"){
      this.point_iddd = -1
    }
    this.tableget = {
      fromDate:this.valForm.value.fromDate,
      toDate:this.valForm.value.toDate,
      organizationId:this.valForm.value.organizationId,
      destinationpointId:this.point_iddd,
      connection:this.valForm.value.connection,
      paymentMode:this.valForm.value.paymentMode,
      modeId:this.valForm.value.modeId,
      agentId:this.valForm.value.agentId
          }
             
    this.ser.getmani_report_tab(this.tableget).subscribe(getcoun=>{
      console.log('this.tableget',this.tableget)
      this.table=getcoun;
     
     
    }
    )
  }

  print_val(){
    this.valFnn = this.table.filter(d=>d.maniest_Number== this.valFnn[0].maniest_Number)
    console.log('this.valFnn',this.valFnn)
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
  changeFn(value){
    console.log('value',value)
  this.valFnn = this.consignee.filter(d=>d.origin_name == value)
    console.log(this.valFnn,'hhbb')
    this.valFn = this.consignee.filter(d=>d.point_id ==this.valFnn[0].point_id)
    console.log(this.valFn,'hh')
    this.clientccity=this.valFn[0].consignor_city;
this.point_iddd=this.valFn[0].point_id;

  }
  

  // serve
  getservicetype() {
    this.service.getService_Type().subscribe(getcoun => {
      this.fest = getcoun;
      console.log('recevierCityFilter',this.fest)
    })
  }
  getforwarder() {
    this.service.get_forwarder().subscribe(getcoun => {
      this.forwarder = getcoun;
      console.log(' this.forwarder', this.forwarder)
    
      
    })
  }
  pdfdown(){

    this.transitttypee=this.valForm.value.modeId;
    this.transit_ttype=this.valForm.value.modeId
    this.date_t=this.date2 
    this.org='',
    this.fromdate_t='-1'
    this.payment_modee='-1'
    // this.organization_nameee='BLUEWINGS CARGO & LOGISTICS PVT LTD'
  
  
    this.service.cd_printt(this.date_t,this.transitttypee,this.valForm.value.manifest_no,this.transit_ttype,this.org,this.payment_modee).subscribe(getdata => {
      console.log('mani_rep',this.date_t,this.transitttypee,this.valForm.value.manifest_no,this.transit_ttype,this.org,this.payment_modee)
  console.log('bgh',getdata['file_url'])
      if (getdata['code']== '200') {
        window.open('http://13.202.251.155:81/Bluewings/bluewings_billing_php/reports_pdf/' +this.valForm.value.manifest_no+'.pdf')
       
      }
      else {
        this.toastr.errorToastr('PDF Not Generated')
      }
    })
  }
}