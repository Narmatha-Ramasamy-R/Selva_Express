import { Component, Inject, OnInit } from '@angular/core';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { DatePipe } from '@angular/common';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import {ExcelService} from '../../../../excel.service'
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.component.html',
  styleUrls: ['./tracking.component.scss']
})
export class TrackingComponent implements OnInit {
  valForm: any;
  invoice_detail:any;
  invoiceNumber: any;
  delivery_area: any;
  status: any;
  invoice_date: any;
  origin: any;
  des_tination: any;
  totalcarton: any;
  totalweight: any;
  mode: any;
  sen_name: any;
  rece_name: any;
  rece_mbl: any;
  send_mbl: any;
  rec_add: any;
  carton_details: Object;
  sta: any;
  crnt_loc: any;
  scan_time: any;
  des: any;
  trns: any;
  ctn_no: any;
  src: any;
  volume_det: Object;
  serialNo: any;
  len: any;
  width: any;
  hei: any;
  vol_wei: any;
  payme_get: Object;
  payment_Mode: any;
  billing_Status: any;
  volume_Weight: any;
  transhipment: Object;
  ctntrack: Object;
  datas: any;
  totalbox:any;
  previewUrl:any = null;
  previewUrl1:any = null;
  forwarer_name: void;
  client_nameee: any;
  invoice_dateeee: any;
  receiver_name: any;
  isShow: boolean;
  isShowwn: any;
  forwarder_namee: any;
  dispatch_agent: any;
  imageurl: string;
  in_vb: any;
  extension:any;
  url: string;
  baseUrl: string;
  statusCode: number;
  previewUrll: string;
  user_details: any;
  constructor(public service:OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,  private sanitizer: DomSanitizer,
    public popupManager: PopupManager,private http: HttpClient, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) { 
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.valForm=fb.group({
        "invoiceNumber":[null],
        "invoiceStatus":[null],
        "deliveryArea":[null],
      })
    }

  ngOnInit() {
  
  }
  
submitForm() {
this.invoice_detail=null;
this.previewUrl=null;
this.previewUrl1=null;
  if(this.invoice_detail == undefined || this.invoice_detail == null){
    this.invoiceNumber=this.valForm.value.invoiceNumber;
    this.service.get_invoice_details(this.invoiceNumber).subscribe(get_data => {
        this.invoice_detail = get_data;
       
      
        // if(this.user_details[0].userId == this.invoice_detail[0].created_by){
          console.log('ui',this.invoice_detail[0].created_by )
          this.origin = this.invoice_detail[0].country;
          console.log('this.invoice_detail', this.invoice_detail)
          this.delivery_area=this.invoice_detail[0].delivery_area_name;
          this.status=this.invoice_detail[0].invoiceStatus;
          this.invoice_dateeee=this.invoice_detail[0].invoiceDate;
          
          this.des_tination=this.invoice_detail[0].destination;
          this.totalcarton=this.invoice_detail[0].totalCarton;
          this.totalweight=this.invoice_detail[0].totalWeight;
          this.mode=this.invoice_detail[0].transitMode;
          this.sen_name=this.invoice_detail[0].senderName;
          this.rece_name=this.invoice_detail[0].receiverName;
          this.rece_mbl=this.invoice_detail[0].receiverMobile;
          this.send_mbl=this.invoice_detail[0].senderMobile;
          this.rec_add=this.invoice_detail[0].receiverAddress;
         
          this.payment_Mode=get_data[0].paymentMode;
          this.billing_Status=get_data[0].billingStatus;
          this.volume_Weight=get_data[0].volumeWeight;
          this.totalbox=get_data[0].totalbox;
          this.getcartondetails();
          this.getcartondetails();
        this.gettranshipment();
        this.getctntrack();
        this.status_del()
        // }
//      else{
//  this.toastr.warningToastr('THIS INVOICE NOT BELONGS TO YOURS')
// }
    
       
    });
  }


  }

  toggleStatus() {
    // this.isShow = true;
    this.service.get_invoice_details(this.invoiceNumber).subscribe(get_data => {
      this.invoiceNumber = this.in_vb
      this.invoice_detail = get_data;
      this.receiver_name=get_data[0].receivingCustomer;
      if(this.invoice_detail[0].deliveryStatus = 'Delivered'){
        this.isShow = true;
      }
     
    });
  }
  getcartondetails(){
    this.carton_details=null;
    this.service.get_carton_details(this.invoiceNumber).subscribe(get_data => {
      this.carton_details = get_data;
     console.log('this.carton_details', this.carton_details)
     this.ctn_no=this.carton_details[0].cartonNumber;
     this.invoice_date=this.carton_details[0].transitDate;
     this.scan_time=this.carton_details[0].scanTime;
     this.src=this.carton_details[0].source;
     this.des=this.carton_details[0].destination;
     this.crnt_loc=this.carton_details[0].currentLocation;
     this.sta=this.carton_details[0].deliveryStatus;
    
     
  });
  }
  
  gettranshipment(){
    this.transhipment=null;
    this.service.get_transhipment(this.invoiceNumber).subscribe(get_data => {
      this.transhipment = get_data;
     console.log('this.transhipment', this.transhipment)
   
  });
  }
  getctntrack(){
    this.ctntrack=null;
    this.service.get_ctn_track(this.invoiceNumber,1).subscribe(get_data => {
      console.log('ghhh',get_data)
      this.ctntrack = get_data;
      this.forwarer_name=get_data[0].dispatch_agent_name;
    this.client_nameee=get_data[0].client_name;
    this.forwarder_namee=get_data[0].forwarder_Name;
    console.log('this.forwarder_namee',  this.forwarder_namee)
    this.dispatch_agent=get_data[0].dispatch_agent_name
     console.log('this.ctntrack', this.ctntrack)
     
  });
  }
  get_pod_image(){
    this.service.get_pod_image(this.invoiceNumber).subscribe(get_data => {
      // let dpicon = 'data:image/jpg;base64,'+get_data['data'];
      // console.log('dpicon', dpicon)
      // console.log('data',get_data['data'])
      // this.previewUrl=this.sanitizer.bypassSecurityTrustUrl(dpicon);
      // console.log('this.previewUrl', this.previewUrl) 
      this.previewUrll=get_data['data']
// {
//   window.open(this.previewUrll);
// }

    })
  }
 


 status_del(){
  this.service.get_invoice_details(this.invoiceNumber).subscribe(get_data => {
    this.invoice_detail = get_data;
    this.receiver_name=get_data[0].receivingCustomer;
    console.log('receiver_name', this.receiver_name)
    
   
  });

 
 }
 showfun(){
   if(this.invoice_detail[0].deliveryStatus = 'Delivered'){
      this.isShow = true;
    }
 }

 

}
