
import { Component, OnInit, ViewChild } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ExcelService } from '../../../services/../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router'
import { ActivatedRoute } from '@angular/router';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Console } from 'console';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-cd-view-and-modify',
  templateUrl: './cd-view-and-modify.component.html',
  styleUrls: ['./cd-view-and-modify.component.scss']
})
export class CDViewAndModifyComponent implements OnInit  {
  // @ViewChild('classicModal') classicModal:any
  @ViewChild('btn_print') btn_print: any
  @ViewChild('hawb_tab') hawb_tab: any;
  @ViewChild('classicModal') classicModal: any;
  @ViewChild('invoice') invoice: any;
  @ViewChild('charge_form') charge_form: any;
charge : any;
  pincode:any
  textBoxDisabled = true;
  disablestext = true;
  consignor_opt: any
  paymode: any;
  billing: any;
  desloc: any;
  valForm: FormGroup;
  volumeForm: FormGroup
  billingclient: any;
  servicetype: any;
  doc: any;
  consignor: any;
  hawbtab: any;
  hawbtable: any;
  branch
  fromdate: any;
  todate: any;
  billingbranch: any;
  user_details: any;
  billing_branch: any
  // billing_client = {
  //   pointId: undefined,
  //   orgId: undefined
  // }
  consignee = {
    clientId: undefined,
    destinationId: undefined
  }
  items = {
    invoiceNumber: undefined,
    clientId: undefined,
    branchId: undefined,
    createdBy: undefined,
  }
  item = {
    invoiceNumber: undefined,
    pointId: undefined,
    clientId: undefined,
    branchId: undefined,
    createdBy: undefined,
  }
  print_pdf = {
    invoiceNumber: undefined,
    mawb: -1
  }
  hawb_invs = {
    invoiceId: -1,
    invoiceNumber: undefined,
    flag: 2,
    pointId: undefined
  }
  hawb_auto = {
    clintId: undefined,
    // pointId:undefined
  }
  client_accno = {
    originCode: -1,
    originName: undefined,
    flag: 1
  }
  invoiceid_details = {
    invoiceId: undefined
  }

  rateperkg = {
    originId: undefined,
    clientId: undefined,
    deliveryAreaId: undefined,
    transitTypeId: undefined,
    documentTypeIdString: undefined,
    paymentMode: undefined,
  }
  flight = {
    shipmentCompanyId: undefined,
    originPort: undefined,
    customCode: undefined
  }
  auditing = {
    shipmentCompanyId: undefined,
    flightId: undefined,
    originPort: undefined,
    customCode: undefined,
    invoiceNumber: undefined,


  }
  organization: any;
  hawb_inv: any;
  searchType: any;
  value: any;
  val: string;
  toggles: boolean;
  searchData: any;
  accno: any;
  acc: any;
  volumetric: any;
  values: any;
  inv_id: any;
  radio: any;
  del_id: any;
  consignors: any;
  loc: any;
  consign: any
  // invoice: {};
  addcharge: any;
  delete_btn: any;
  ChargeForm: FormGroup;
  invoices: any;
  point: any;
  bill: any;
  rate: any;
  invForm: FormGroup;
  calcu: any;
  invdetail: any;
  volumteric: any;
  volume: number;
  manual: any;
  cal: number;
  update_btn: any
  greaters: number;
  valu: any;
  rate_perkg: any;
  invoiceId: any;
  clientid: any;
  locid: any;
  ser_id: any;
  ser_id_name: any;
  pay: any;
  btn: any;
  volumet_btn: boolean;
  rate_kg: any;
  data_hawb: any;
  fright: any;
  grand: any;
  transit_name: any;
  origin: any;
  origin_cal: any;
  book: any;
  print: any;
  type: string;
  orign_port: any;
  shipment: any;
  flights: any;
  origin_air: any;
  viewhawb: FormGroup;
  data_row: any;
  // charge: any;
  charge_btn: boolean;
  char: any;
  cals: number;
  client: any;
  org_name: any;
  billing_brn: any;
  client_br: any;
  paym: any;
  frienght: any;
  doc_ty: any;
  invoiceid: any;
  datas: Object;
  inv_id_manual: any;
  valuesd: any;
  invoice_no: any;
  currency: Object;
  charge_od: any;
  today = new Date();
  date: any
  client_nam: any;
  clinet_name: any;
  origin_split: any;
  cus_split: any;
  disAblenname:any;
  vol_wt: any;
  invoice_val: any;
  inv_ids: any;
  inv_num: any;
  dispatch: Object;
  rowFilter: any;
  inv_load: boolean;

  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router,public datepipe: DatePipe) {
    this.route.params.subscribe(data => {
      this.date = this.datepipe.transform(this.today, 'yyyy-MM-dd hh:mm');
    
      // console.log(data['type'])
      // this.flag = 0
      if (data['type'] == 'AWB-view-and-modify') {
        this.type = 'AWB-view-and-modify'

        this.router.routeReuseStrategy.shouldReuseRoute = () => false;
      }
      // else if (data['type'] == 'AWB-auditing') {
      //   this.type = 'AWB-auditing'
      //   this.router.routeReuseStrategy.shouldReuseRoute = () => false;

 // this.bill=data['data'].filter(d => d.pointId == this.valForm.value.originId)
      // }
      else if (data['type'] == 'regular') {
        this.type = 'regular'
        this.router.routeReuseStrategy.shouldReuseRoute = () => false;


      }

    })
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))

    this.valForm = fb.group({

      'invoiceNumber': [null], 'originId': [null], 'senderName': [null],'senderNames': [null], 'senderMobile': [null], 'senderAddress': [null],
      'receiverName': [null],'receiverNames': [null], 'receiverMobile': [null], 'receiverAddress': [null], 'invoiceDate': [this.date], 'invoiceValue': [null],
      'serviceType': [null], 'documentTypeIdString': [null], 'currencyId': [null], 'createdBy': [null], 'paymentMode': [null],
      'chargableWt': [null], 'fscAmt': [null], 'oriCountryId': ["1"], 'remarks': [null], 'holdReason': [null], 'holdStatus': [null],
      'senderState': [null], 'receiverState': [null], 'clientId': [Validators.required], 'transitTypeId': [null], 'cgst': [null],
      'sgst': [null], 'igst': [null], 'sender_pincode': [null], 'receiver_pincode': [null], 'insurancePercentage': [null],
      'dnNo': [null], 'ewayBillNo': [null], 'ratePerKg': [null], 'referenceNo': [null], 'insuranceAmt': [null],
      'totalBox': [null], 'totalBag': [null], 'deliveryType': [null], 'receiverMail': [null], 'senderMail': [null], 'freightAmount': [null], 'freightAmountString': [null],
      'itemName': [null], 'deliveryAreaId': [null], 'totalCarton': [null], 'bookingName': [null], 'totalWeight': [null], 'dutyAmt': [0],
      'otherCharge1': [0], 'grandTotal': [null], 'desCountryName': ['india'], 'manualWt': [0], 'trfZipCode': [null], 'forwarderNo': [null], 'forwarderName': [null],
      'vender': [null], 'item_invoice_no': [''], 'totalQty': [null], 'organizationId': [null], 'parentOriginId': [null], 'volumetricWt': [null],
      'dutyReason': [null], 'senderAccNo': [null], 'receiverAccNo': [null],
    });

    this.volumeForm = fb.group({
      'invoiceId': [null],
      'lenght': [null],
      'width': [null],
      'height': [null],
      'pcs': [null],
      'volWeight': [null],
      'volRadio': [null],
      'volID': [null],
      'hawb': [null]

    });
    this.ChargeForm = fb.group({
      'vehicleCharge': [null],
      'deliveryCharge': [null],
      'pickupCharge': [null],
      'odiCharge': [null],
      'extraCharge': [null],
      'awbCharge': [null],
      'invoiceId': [null],
      'createdBy': [null],
      'updatedBy': [null],
      'chargesId': [null]

    });
    this.invForm = fb.group({
      "invoiceId": [null],
      "invoiceValue": [null],
      "insurancePercentage": [null],
      "insuranceAmt": [null],
      "ewayBillNo": [null],
      "dnNo": [null],
      "consoleNo": [null],
      'hawbId': [null],
      'item_invoice_no': [null]

    })
    this.viewhawb = fb.group({
      "customCode": [null],
      "originPort": [null],
      "shipmentCompanyId": [null],
      "flightId": [null],

    })
  }

  reset_serch() {
    if (this.searchType == 'Manual_CD') {
      this.valForm.value.invoiceNumber =""
    }
    else if (this.searchType == 'Auto_CD') {
      this.valForm.value.invoiceNumber =""
      // if(this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined){
      //   this.valForm.value.invoiceNumber = ""
      // }
     
    }

  }

  ngOnInit() {
    this.valForm.controls['invoiceDate'].setValue(this.date)
    // this.cals
    this.btn="2";
    this.cus_split=this.user_details[0].clientId
    this.client_nam=this.user_details[0].clientName
    this.clinet_name=this.user_details[0].userType
    this.valForm.controls['originId'].setValue(this.user_details[0].originId +'$'+this.user_details[0].pointId)
    this.get_organization() 
    this.valForm.controls['clientId'].setValue(this.user_details[0].clientId+'$'+this.user_details[0].clientName)
    console.log(this.user_details[0].clientId,'cli')
    this.valForm.controls['currencyId'].setValue(2)
    this.valForm.controls['organizationId'].setValue(3)
    this.valForm.controls['parentOriginId'].setValue(1);
    this.valForm.controls['paymentMode'].setValue('CREDIT');
    this.cash()
    this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
    this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
    this.valForm.controls['deliveryType'].setValue('Go down')
    this.billingbranch = this.user_details[0].originId
    this.book = this.user_details[0].userName
    this.volumet_btn = false;
    this.searchType = 'Manual_CD'
    this.get_paymode();
    this.get_origin_port();
    this.charge_btn = false
    this.get_shipment_details()
    this.get_currency()
    this.get_country_billing();
    this.get_deslocation();
    this.get_service();
    this.get_doc_type();
    this.get_consignor_det();
    this.get_tab_hawb();
    this.get_billing_branch()
  this.get_dispatch();
  
  }

  /***GET METHODS***/


  get_paymode() {
    this.service.get_payment().subscribe(data => {
      this.paymode = data;


    })
  }
  get_dispatch() {
    this.service.get_dispatch().subscribe(data => {
      this.dispatch = data

    })
  }
  get_organization() {
    this.service.get_organization().subscribe(data => {
      this.organization = data;
    })
  }

  get_country_billing() {

    this.service.getpayment_country(this.user_details[0].pointId).subscribe(data => {
      this.billing = data;


    })
  }

  get_billing(id) {  
    // if(this.user_details[0].userType == 'Customer'){
    //   id=this.user_details[0].clientId 
    //   }
    // this.bill = this.user_details[0].pointId,this.valForm.value.organizationId
     this.bill = this.valForm.value.originId.split('$')[1]
id=this.valForm.value.organizationId
    this.service.get_billing_client(this.bill,id).subscribe(data => {
      this.billingclient = data;
      console.log('bbiling client',this.billingclient)
    })
   
  }


  get_billing_branch() {

    this.service.get_billing_branch(this.user_details[0].pointId).subscribe(data => {
      this.billingbranch = data;
      // this.valForm.controls['billingbranch'].setValue("-1");

    })
  }
  des_loc() {
    if (this.searchType = 'Auto_CD') {
      this.loc = this.valForm.value.deliveryAreaId.split('$')[1]
      this.valForm.controls['receiverMail'].setValue(this.loc);
    
      this.items.invoiceNumber = this.value
      this.items.clientId = this.valForm.value.clientId.split('$')[0]
      this.items.branchId = this.user_details[0].pointId
      this.items.createdBy = this.user_details[0].userId
      this.service.insert_desloc(this.items).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {

        }
        else {
          this.value = data['message'][0]
          console.log(data['message'][0], 'mess')
        }

      })
    }

  }

  des_manual() {
    if (this.searchType = 'Manual_CD') {
      this.loc = this.valForm.value.deliveryAreaId.split('$')[1]
      this.valForm.controls['receiverMail'].setValue(this.loc);
      this.item.invoiceNumber = this.valForm.value.invoiceNumber
      this.invoice_no = this.valForm.value.invoiceNumber
      console.log(this.invoice_no, 'inv')
      this.item.clientId = this.valForm.value.clientId.split('$')[0]
      this.item.branchId = this.user_details[0].pointId
      this.item.createdBy = this.user_details[0].userId
      this.item.pointId = this.user_details[0].pointId
      this.service.desloc_invoice(this.item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
        }
        this.invoiceid = data['message'][0]

      })
    }
  }
  consiggnee_based() {
    this.consignee.clientId = this.valForm.value.clientId.split('$')[0]
    this.consignee.destinationId = this.valForm.value.deliveryAreaId.split('$')[0]
    this.service.get_consignee_based(this.consignee).subscribe(data => {
      this.datas = data
    })
  }
  get_deslocation() {
    this.service.get_des_loc().subscribe(data => {
      this.desloc = data;
   

    })
  }


  get_hawb_auto() {

    if(this.user_details[0].userType == 'Customer'){
   
     this.cus_split=this.user_details[0].clientId 
      this.service.get_hawb_auto(this.cus_split,this.user_details[0].pointId).subscribe(data => {
        this.hawb_inv = data;
        this.value = this.hawb_inv[0].awbNo 
        this.invoiceid_details.invoiceId = this.hawb_inv[0].invoiceId
  
      })    
      }else if(this.user_details[0].userType == 'ORIGIN'){
  
        this.origin_split=this.valForm.value.clientId.split('$')[0]
        this.service.get_hawb_auto(this.origin_split,this.user_details[0].pointId).subscribe(data => {
          this.hawb_inv = data;
          this.value = this.hawb_inv[0].awbNo 
          this.invoiceid_details.invoiceId = this.hawb_inv[0].invoiceId  
        })    
      }
  }
  
  get_volumetric() {
    // this.insert_cal()
    this.volumeForm.value.volRadio = '5000'
      this.radio = this.volumeForm.value.volRadio
    this.inv_id = this.hawb_inv[0].invoiceId
    this.service.get_volumetric(this.inv_id).subscribe(data => {
      this.volumetric = data;
      
      this.transit_name = this.valForm.value.transitTypeId.split('$')[1]
      if (this.transit_name == 'SURFACE' || this.transit_name == 'BY VAN' || this.transit_name == 'NFO') {
        this.volumeForm.value.volRadio = '4500'
        this.radio = this.volumeForm.value.volRadio
      }
     
    })
  }
  get_volumetric_manual() {
    this.invoice_no = this.valForm.value.invoiceNumber
    this.invoice_val = this.inv_num
    this.inv_id = this.inv_ids
   
    this.service.get_volumetric(this.inv_id).subscribe(data => {
      this.volumetric = data;

    })    
  }

  vol_radio() {
    this.volumeForm.value.volRadio = '5000'
    this.radio = this.volumeForm.value.volRadio
    this.transit_name = this.valForm.value.transitTypeId.split('$')[1]
    if (this.transit_name == 'SURFACE' || this.transit_name == 'BY VAN' || this.transit_name == 'NFO') {
      this.volumeForm.value.volRadio = '4500'
      this.radio = this.volumeForm.value.volRadio
    }
  }
  get_service() {
    this.service.get_trasittype().subscribe(data => {
      this.servicetype = data;


    })
  }
  volumetric_enter(){
    this.valForm.value.chargableWt = this.valForm.value.totalWeight
      this.valu = this.valForm.value.chargableWt
    if(Number(this.valForm.value.totalWeight) > Number(this.valForm.value.volumetricWt)){
      this.valForm.value.chargableWt = this.valu
      this.valu = this.valForm.value.chargableWt
    }
    else{
      this.valForm.value.chargableWt = this.valForm.value.volumetricWt
          this.valu = this.valForm.value.chargableWt
    }
   
   }
  get_doc_type() {
    this.service.grt_doc().subscribe(data => {
      this.doc = data;
      // console.log('doc',this.doc)


    })
  }
  btnchange() {
    if (this.valForm.value.documentTypeIdString == 'DOCUMENTS') {
      this.volumet_btn = true
     
    }
    else {
      this.volumet_btn = false
     

    }
  }
  get_consignor_det() {
    this.service.get_consinor().subscribe(data => {
      this.consignor = data;
    })
  }

  get_consignor_dets() {
    this.service.get_consinor().subscribe(data => {
      this.consignors = data;
    })
  }

  get_tab_hawb() {
    this.inv_load = true;
    this.hawbtable = {
      branch: '-1',
      fromDate: '-1',
      toDate: '-1',
      hawbno: '-1'
      // 185134
    }
    this.service.get_hawb_table(this.hawbtable).subscribe(data => {
      this.inv_load = false;
      this.hawbtab = data;
      this.rowFilter= this.hawbtab
      // console.log(this.hawbtab)
    })
  }
  updatefilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.hawbtab.filter(function (data2) {
      return data2.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;
  
    });
    this.rowFilter = temp;
    
  }
  edit_hawb() {

    this.hawb_tab.hide()
    // })

  }

  invoice_valid_vol() {
   
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
     
    }
    else{
      this.classicModal.show()
    }
  
  }
  invoice_valid_vol_auto(){
    if(this.value == " " ||this.value == null|| this.value == undefined){
      this.toastr.warningToastr('Enter AWB No');
    }
    else{
      this.classicModal.show()
    }
  }

  add_invoice_popup(){
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
     
    }
    else{
      this.invoice.show()
    }
  }
  add_volmetric_auto(){
    if(this.value == " " ||this.value == null|| this.value == undefined){
      this.toastr.warningToastr('Enter AWB No');

    }
    else{
      this.invoice.show()
    }

  }
  add_charge_popup(){
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
     
    }
    else{
      this.charge_form.show()
    }
  }
  add_charge_auto(){
    if(this.value == " " ||this.value == null|| this.value == undefined){
      this.toastr.warningToastr('Enter AWB No');

    }
    else{
      this.charge_form.show()
    }

  }


  eidtable(id) {
    this.volumet_btn = false
    this.hawb_invs.pointId = this.user_details[0].pointId
    this.hawb_invs.invoiceNumber = id
    this.value = this.hawb_invs.invoiceNumber
    this.service.get_hawb_invoice(this.hawb_invs).subscribe(data => {
      const datas = data;  
       this.inv_ids = datas[0].invoiceId
      this.inv_num = datas[0].invoiceNumber
      this.get_organization()
      this.valForm.controls['organizationId'].setValue(datas[0].organizationId);  
      this.valForm.controls['invoiceNumber'].setValue(datas[0].invoiceNumber);
      this.valForm.controls['documentTypeIdString'].setValue(datas[0].documentTypeIdString);
      this.valForm.controls['invoiceDate'].setValue(datas[0].invoiceDate);
      this.valForm.controls['igst'].setValue(datas[0].igst);
      this.valForm.controls['cgst'].setValue(datas[0].cgst);
      this.valForm.controls['totalBag'].setValue(datas[0].totalBag);
      this.valForm.controls['totalBox'].setValue(datas[0].totalBox);
      this.valForm.controls['totalCarton'].setValue(datas[0].totalCarton);
      this.valForm.controls['totalWeight'].setValue(datas[0].totalWeight);
      this.valForm.controls['ratePerKg'].setValue(datas[0].ratePerKg);
      this.valForm.controls['chargableWt'].setValue(datas[0].chargableWt);
      this.valForm.controls['deliveryType'].setValue(datas[0].deliveryType);
      this.valForm.controls['desCountryName'].setValue(datas[0].desCountryName);
      this.valForm.controls['freightAmountString'].setValue(datas[0].freightAmountString);
      this.valForm.controls['freightAmount'].setValue(datas[0].freightAmount);
      this.valForm.controls['fscAmt'].setValue(datas[0].fscAmt);
      this.valForm.controls['grandTotal'].setValue(datas[0].grandTotal);
      this.valForm.controls['totalQty'].setValue(datas[0].totalQty);
      this.valForm.controls['itemName'].setValue(datas[0].itemName);
      this.valForm.controls['paymentMode'].setValue(datas[0].paymentMode);
      this.valForm.controls['referenceNo'].setValue(datas[0].referenceNo);
      this.valForm.controls['senderAddress'].setValue(datas[0].senderAddress);
      this.valForm.controls['senderMobile'].setValue(datas[0].senderMobile);
      this.valForm.controls['senderMail'].setValue(datas[0].senderMail);
      this.valForm.controls['senderName'].setValue(datas[0].senderName);
      this.valForm.controls['senderNames'].setValue(datas[0].senderName);   
      this.valForm.controls['senderState'].setValue(datas[0].senderState);
      this.valForm.controls['sender_pincode'].setValue(datas[0].sender_pincode);
      this.valForm.controls['receiverNames'].setValue(datas[0].receiverName);
      this.valForm.controls['receiverName'].setValue(datas[0].receiverName);
      this.valForm.controls['receiverAddress'].setValue(datas[0].receiverAddress);
      this.valForm.controls['receiverMobile'].setValue(datas[0].receiverMobile);
      this.valForm.controls['receiverMail'].setValue(datas[0].receiverMail);
      this.valForm.controls['receiverState'].setValue(datas[0].receiverState);
      this.valForm.controls['receiver_pincode'].setValue(datas[0].receiver_pincode);
      this.valForm.controls['sgst'].setValue(datas[0].sgst);
      this.valForm.controls['totalQty'].setValue(datas[0].totalQty);
      this.valForm.controls['parentOriginId'].setValue(datas[0].parentOriginId);
      this.valForm.controls['volumetricWt'].setValue(datas[0].volumetricWt);
      this.valForm.controls['originId'].setValue(datas[0].originId + '$' + datas[0].pointId);
      // this.get_billing(datas[0].clientId)
      // this.get_billing(1)
      this.service.get_billing_client(datas[0].pointId,datas[0].organizationId).subscribe(data => {
        this.billingclient = data;
        this.valForm.controls['clientId'].setValue(datas[0].clientId + '$' + datas[0].clientName)
      })

      console.log(datas[0].clientId +'$'+datas[0].clientName ,'client name')
      this.get_deslocation()
      this.valForm.controls['deliveryAreaId'].setValue(datas[0].deliveryAreaId + '$' + datas[0].deliveryArea)
      this.valForm.controls['transitTypeId'].setValue(datas[0].transitTypeId + '$' + datas[0].transitTypeName)
    })
  }


  get_invoice_details() {

    this.invoiceid_details.invoiceId = this.hawb_inv[0].invoiceId
    this.service.get_invoice_details(this.invoiceid_details).subscribe(data => {
      this.invdetail = data;

    })
  }
  get_invoice_detai() {
this.invoice_no=this.valForm.value.invoiceNumber
    this.invoiceid_details.invoiceId = this.inv_ids
    this.service.get_invoice_details(this.invoiceid_details).subscribe(data => {
      this.invdetail = data;

    })
  }
  get_add_charge() {

    this.charge = this.hawb_inv[0].invoiceId
    this.service.get_addcharge(this.charge).subscribe(data => {
      this.addcharge = data;
      if (this.addcharge.length > 0) {
        this.charge_btn = true
      }
      else {
        this.charge_btn = false
      }

    })
  }
  get_add_charge_manual() {
    this.invoice_no = this.valForm.value.invoiceNumber
    this.invoice_val = this.inv_num
    this.charge = this.inv_ids
    this.service.get_addcharge(this.charge).subscribe(data => {
      this.addcharge = data;
      if (this.addcharge.length > 0) {
        this.charge_btn = true
      }
      else {
        this.charge_btn = false
      }

    })
  }
  get_rate_perkg() {
    if (this.valForm.value.paymentMode == 'CASH') {
    this.rateperkg.originId = this.user_details[0].pointId
    this.rateperkg.clientId = this.valForm.value.clientId.split('$')[0]
    this.rateperkg.deliveryAreaId = this.valForm.value.deliveryAreaId.split('$')[0]
    this.rateperkg.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
    this.rateperkg.paymentMode = this.valForm.value.paymentMode
    this.rateperkg.documentTypeIdString = this.valForm.value.documentTypeIdString
    this.service.select_custom_tariff(this.rateperkg).subscribe(data => {
      this.rate_perkg = data;
      this.rate_kg = this.rate_perkg[0].ratePerKg
    
    })
  }
  else{
    this.valForm.value.ratePerKg=this.rate_kg
  }
  }

  get_origin_port() {
    this.service.get_orgin_port().subscribe(data => {
      this.orign_port = data;
    })
  }
  get_shipment_details() {
    this.service.get_shipment().subscribe(data => {
      this.shipment = data;
    })
  }
  get_flight_details() {
    this.flight.customCode = this.viewhawb.value.customCode
    this.flight.originPort = this.viewhawb.value.originPort
    this.flight.shipmentCompanyId = this.viewhawb.value.shipmentCompanyId
    this.service.get_flights(this.flight).subscribe(data => {
      this.flights = data;
    })
  }
  //** text box disabled with editable **//

  toggle() {
    this.textBoxDisabled = !this.textBoxDisabled;
  }
  toggle1() {
    this.disablestext = !this.disablestext;
  }

  clientaccno(id: any) {
    //  console.log('id',id)
    this.client_accno.originName = id
    // console.log('id', this.client_accno)
    this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
      const accno = data;
      this.valForm.controls['senderNames'].setValue(accno[0].senderName);
      this.valForm.controls['senderName'].setValue(accno[0].senderName);
      this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
      this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
      this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
      this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
      this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
    })
  }


  clientaccnos(id: any) {
    //  console.log('id',id)
    this.client_accno.originName = id
    // console.log('id', this.client_accno)
    this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
      const accno = data;
      this.valForm.controls['receiverNames'].setValue(accno[0].senderName);
      this.valForm.controls['receiverName'].setValue(accno[0].senderName);
      this.valForm.controls['receiverAddress'].setValue(accno[0].senderAddress);
      this.valForm.controls['receiver_pincode'].setValue(accno[0].sender_pincode);
      this.valForm.controls['receiverMail'].setValue(accno[0].sender_city);
      this.valForm.controls['receiverMobile'].setValue(accno[0].senderMobile);
      this.valForm.controls['receiverState'].setValue(accno[0].salesStatus);
    })
  }

  isdisabled: boolean =true;

  
  cash(){
    if(this.valForm.value.paymentMode == 'CREDIT'||this.valForm.value.paymentMode =='CASH' || this.valForm.value.paymentMode == 'TO_PAY_CASH' ){   
     this.disAblenname = false
     
 }
  else{
   this.disAblenname = true 
 } 
}

  cash_edit() {

    if (this.valForm.value.paymentMode == 'TO_PAY_CASH' || this.valForm.value.paymentMode == 'TO_PAY_CREDIT') {
      if (this.valForm.value.freightAmountString == 'CONSIGNEE') {
        this.client_accno.originName = this.valForm.value.clientId.split('$')[1]
        this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
          const accno = data;
          this.valForm.controls['receiverNames'].setValue(accno[0].senderName);
          this.valForm.controls['receiverName'].setValue(accno[0].senderName);
          this.valForm.controls['receiverAddress'].setValue(accno[0].senderAddress);
          this.valForm.controls['receiver_pincode'].setValue(accno[0].sender_pincode);
          this.valForm.controls['receiverMail'].setValue(accno[0].sender_city);
          this.valForm.controls['receiverMobile'].setValue(accno[0].senderMobile);
          this.valForm.controls['receiverState'].setValue(accno[0].salesStatus);
        })
      }
    }
    if (this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'CREDIT' || this.valForm.value.paymentMode == 'FOC') {
      this.valForm.controls['receiverNames'].setValue("");
      this.valForm.controls['receiverName'].setValue("");
      this.valForm.controls['receiverAddress'].setValue("");
      this.valForm.controls['receiver_pincode'].setValue("");
      this.valForm.controls['receiverMail'].setValue("");
      this.valForm.controls['receiverMobile'].setValue("");
      this.valForm.controls['receiverState'].setValue("");
    }
    if (this.valForm.value.paymentMode == 'TO_PAY_CASH' || this.valForm.value.paymentMode == 'TO_PAY_CREDIT' ) {
      if (this.valForm.value.freightAmountString == 'CONSIGNOR') {
        this.valForm.controls['receiverNames'].setValue("");
      this.valForm.controls['receiverName'].setValue("");
      this.valForm.controls['receiverAddress'].setValue("");
      this.valForm.controls['receiver_pincode'].setValue("");
      this.valForm.controls['receiverMail'].setValue("");
      this.valForm.controls['receiverMobile'].setValue("");
      this.valForm.controls['receiverState'].setValue("");
    }
  }
    if (this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'CREDIT') {
      if (this.valForm.value.freightAmountString == 'CONSIGNOR') {

        this.client_accno.originName = this.valForm.value.clientId.split('$')[1]
        this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
          const accno = data;
          this.valForm.controls['senderName'].setValue(accno[0].senderName);
          this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
          this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
          this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
          this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
          this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
        })
      }
    }
    if (this.valForm.value.paymentMode == 'TO_PAY_CASH' || this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'CREDIT') {
      if (this.valForm.value.freightAmountString == 'CONSIGNEE') {
        this.valForm.controls['senderName'].setValue("");
        this.valForm.controls['senderAddress'].setValue("");
        this.valForm.controls['sender_pincode'].setValue("");
        this.valForm.controls['senderMail'].setValue("");
        this.valForm.controls['senderMobile'].setValue("");
        this.valForm.controls['senderState'].setValue("");     
      }
    }

    if ( this.valForm.value.paymentMode == 'TO_PAY_CREDIT' || this.valForm.value.paymentMode == 'FOC' ||this.valForm.value.paymentMode == 'TO_PAY_CASH'  ) {
      if (this.valForm.value.freightAmountString == 'CONSIGNOR') {
        this.valForm.controls['senderName'].setValue("");
        this.valForm.controls['senderAddress'].setValue("");
        this.valForm.controls['sender_pincode'].setValue("");
        this.valForm.controls['senderMail'].setValue("");
        this.valForm.controls['senderMobile'].setValue("");
        this.valForm.controls['senderState'].setValue("");
        // this.disD()
        this.disAblenname = true
      }
    }
  }

  
  insert_hawb_manual(item) {
    if(this.valForm.value.originId ==" "|| this.valForm.value.originId == null){
      this.toastr.warningToastr('please select Billing Branch')
    }
    else if(this.valForm.value.clientId ==" "|| this.valForm.value.clientId == null){
      this.toastr.warningToastr('please select Billing Client')
    }
    else if(this.valForm.value.invoiceNumber ==" "|| this.valForm.value.invoiceNumber == null){
      this.toastr.warningToastr('please select AWB NO')
    }
    else if(this.valForm.value.parentOriginId ==" "|| this.valForm.value.parentOriginId == null){
      this.toastr.warningToastr('please select Origin')
    }
    else if(this.valForm.value.paymentMode ==" "|| this.valForm.value.paymentMode == null){
      this.toastr.warningToastr('please select paymentMode')
    }
    else if(this.valForm.value.deliveryAreaId ==" "|| this.valForm.value.deliveryAreaId == null){
      this.toastr.warningToastr('please select Deslocation')
    }
    else if(this.valForm.value.transitTypeId ==" "|| this.valForm.value.transitTypeId == null){
      this.toastr.warningToastr('please select Service Type')
    }
    
    else if(this.valForm.value.totalCarton ==" "|| this.valForm.value.totalCarton == null){
      this.toastr.warningToastr('please select Total Pcs')
    }
    else if(this.valForm.value.totalWeight ==" "|| this.valForm.value.totalWeight == null){
      this.toastr.warningToastr('please select Actual Wt ')
    }
  //   else if(this.valForm.value.senderName == "" || this.valForm.value.senderName == null ){
  //     this.toastr.warningToastr('please select Consignor Name')
  //   }
  //   else if(this.valForm.value.receiverName == "" || this.valForm.value.receiverName == null ){
  //     this.toastr.warningToastr('please select Consignee Name')       
  //   }
  // else if(this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null){
  //   this.toastr.warningToastr('please select Consignor City ')
  // }
  // else if(this.loc == "" || this.loc== null){
  //   this.toastr.warningToastr('please select Consignee City ')
  // }

    else{
      this.valForm.value.receiverNames=this.valForm.value.receiverName
      this.valForm.value.senderNames=this.valForm.value.senderName
      this.valForm.value.originId=this.valForm.value.originId.split('$')[0]
    this.valForm.value.deliveryAreaId = this.valForm.value.deliveryAreaId.split('$')[0]
    this.valForm.value.clientId = this.valForm.value.clientId.split('$')[0]
    this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
    this.valForm.value.grandTotal = this.grand
    this.valForm.value.createdBy = this.user_details[0].userId
    this.valForm.value.bookingName = this.book
    this.valForm.value.invoiceNumber = this.valForm.value.invoiceNumber
    this.valForm.value.chargableWt=this.valu;
    this.valForm.value.freightAmount=this.fright;
    this.valForm.value.grandTotal=this.grand;
    this.valForm.value.volumetricWt=this.valForm.value.volumetricWt
    console.log(this.valForm.value.volumetricWt ,"vol",this.cals)
    this.service.insert_hawb(item).subscribe(data => {

      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.popupManager.open('Alert', 'Do you want to take print',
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
                    this.btn_print.show()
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
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
}
  insert_hawb(item) {
    if(this.valForm.value.originId ==" "|| this.valForm.value.originId == null){
      this.toastr.warningToastr('please select Billing Branch')
    }
    else if(this.valForm.value.clientId ==" "|| this.valForm.value.clientId == null){
      this.toastr.warningToastr('please select Billing Client')
    }
    else if(this.valForm.value.invoiceNumber ==" "|| this.valForm.value.invoiceNumber == null){
      this.toastr.warningToastr('please select AWB NO')
    }
    else if(this.valForm.value.parentOriginId ==" "|| this.valForm.value.parentOriginId == null){
      this.toastr.warningToastr('please select Origin')
    }
    else if(this.valForm.value.paymentMode ==" "|| this.valForm.value.paymentMode == null){
      this.toastr.warningToastr('please select paymentMode')
    }
    else if(this.valForm.value.deliveryAreaId ==" "|| this.valForm.value.deliveryAreaId == null){
      this.toastr.warningToastr('please select Deslocation')
    }
    else if(this.valForm.value.transitTypeId ==" "|| this.valForm.value.transitTypeId == null){
      this.toastr.warningToastr('please select Service Type')
    }
    else if(this.valForm.value.totalCarton ==" "|| this.valForm.value.totalCarton == null){
      this.toastr.warningToastr('please select Total Pcs')
    }
    else if(this.valForm.value.totalWeight ==" "|| this.valForm.value.totalWeight == null){
      this.toastr.warningToastr('please select Actual Wt ')
    }
   
    // else if(this.valForm.value.senderName == "" || this.valForm.value.senderName == null ){
    //   this.toastr.warningToastr('please select Consignor Name')
    // }
    // else if(this.valForm.value.receiverName == "" || this.valForm.value.receiverName == null ){
    //   this.toastr.warningToastr('please select Consignee Name')       
    // }
  // else if(this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null){
  //   this.toastr.warningToastr('please select Consignor City ')
  // }
  // else if(this.loc == "" || this.loc== null){
  //   this.toastr.warningToastr('please select Consignee City ')
  // }
   
    else{
      this.valForm.value.receiverNames=this.valForm.value.receiverName
      this.valForm.value.senderNames=this.valForm.value.senderName
    this.valForm.value.deliveryAreaId = this.valForm.value.deliveryAreaId.split('$')[0]
    this.valForm.value.clientId = this.valForm.value.clientId.split('$')[0]
    this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
    this.valForm.value.grandTotal = this.grand
    this.valForm.value.createdBy = this.user_details[0].userId
    this.valForm.value.bookingName = this.book
    this.valForm.value.invoiceNumber = this.value
    this.valForm.value.chargableWt=this.valu;
    this.valForm.value.freightAmount=this.fright;
    this.valForm.value.grandTotal=this.grand;
    this.valForm.value.volumetricWt=this.valForm.value.volumetricWt
    console.log(this.valForm.value.volumetricWt ,"vol",this.cals)
    this.service.insert_hawb(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.popupManager.open('Alert', 'Do you want to take print',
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
                    this.btn_print.show()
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
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
}
// insert_cal(){
//   this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
//         this.cals = this.volume / this.radio
//         // this.cals = Number(this.cals.toFixed())
//         console.log("cals",this.cals)
// }
  //insert files//
  insert_volumetric(item) {
    if(this.volumeForm.value.lenght == "" || this.volumeForm.value.lenght == null){
this.toastr.warningToastr('please select length')
    }
    else if(this.volumeForm.value.width == "" || this.volumeForm.value.width== null){
      this.toastr.warningToastr('please select width')
    }
    else if(this.volumeForm.value.height == "" || this.volumeForm.value.height== null){
      this.toastr.warningToastr('please select height')
    }
    else if(this.volumeForm.value.pcs == "" || this.volumeForm.value.pcs== null){
      this.toastr.warningToastr('please select pcs')
    }
    else{
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.valForm.controls['volumetricWt'].setValue(this.cals)
    this.volumeForm.value.hawb = this.hawb_inv[0].awbNo
    this.volumeForm.value.volRadio = this.radio
    this.volumeForm.value.invoiceId = this.hawb_inv[0].invoiceId
    this.volumeForm.value.volWeight = this.cals
  //  this.vol_wt=this.cals
   console.log(this.vol_wt,'wtttt')
    this.service.insert_volumetric(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
    //  this.insert_cal()
        this.get_volumetric();
        this.reset_volume();
        this.save_grater()

      }
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
}
insert_volumetric_manual(item) {
  if(this.volumeForm.value.lenght == "" || this.volumeForm.value.lenght == null){
    this.toastr.warningToastr('please select length')
        }
        else if(this.volumeForm.value.width == "" || this.volumeForm.value.width== null){
          this.toastr.warningToastr('please select width')
        }
        else if(this.volumeForm.value.height == "" || this.volumeForm.value.height== null){
          this.toastr.warningToastr('please select height')
        }
        else if(this.volumeForm.value.pcs == "" || this.volumeForm.value.pcs== null){
          this.toastr.warningToastr('please select pcs')
        }
        else{
  this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
  this.cals = this.volume / this.radio
  this.valForm.controls['volumetricWt'].setValue(this.cals)
  this.volumeForm.value.hawb = this.valForm.value.invoiceNumber
  this.volumeForm.value.volRadio = this.radio
  this.volumeForm.value.invoiceId = this.inv_id
  this.volumeForm.value.volWeight = this.cals
  this.service.insert_volumetric(item).subscribe(data => {
    if (data['messageCode'] == '0000') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
      this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
      this.cals = this.volume / this.radio
      this.get_volumetric_manual();
      this.reset_volume()
      this.save_grater()
    }
    else {
      this.toastr.errorToastr('Failed');
    }
  })
}
}
  // cal_volumteric(){
  //   this.volumeForm.value.volWeight=this.volumeForm.value.lenght*this.volumeForm.value.width*this.volumeForm.value.height*this.volumeForm.value.pcs
  //   this.volume=this.volumeForm.value.volWeight/this.volumeForm.value.volRadio
  //   console.log('vvv',this.volume)
  // }
//  insert_invoice_details(item) {
//     if(this.invForm.value.item_invoice_no == "" || this.invForm.value.item_invoice_no == null ||  this.invForm.value.item_invoice_no == undefined){
// this.toastr.warningToastr('please select Invoice No')
//     }
//   else
// {  this.invForm.value.invoiceId = this.hawb_inv[0].invoiceId
//     // console.log('invoice item',  this.invForm.value.invoiceId)
//     this.service.insert_invoice_details(item).subscribe(data => {
//       if (data['messageCode'] == '0000') {
//         this.toastr.successToastr('Successfully Updated.', 'Success!');
//         this.get_invoice_details();
//         this.reset2()
//       }
//       else {
//         this.toastr.errorToastr('Failed');
//       }
//     })
// }
// }
  
  insert_invoice_details_manual(item) {

    this.invForm.value.invoiceId = this.inv_ids
    console.log('invoice item',   this.invForm.value.invoiceId)
    this.service.insert_invoice_details(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_invoice_detai();
        this.reset2()
      }
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
calculation() {
    this.invForm.value.insuranceAmt = this.invForm.value.invoiceValue * this.invForm.value.insurancePercentage / 100
    this.calcu = this.invForm.value.insuranceAmt
  }
  // volume_k(){
 
  // }
  rate_kg_c(){
    this.fright= Number(this.valu) * Number(this.valForm.value.ratePerKg)
      this.grand=this.fright 
      this.grand = this.fright + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  }
  // enter_ss(){
  //   this.fright= this.valForm.value.chargableWt *this.valForm.value.ratePerKg 
  //   this.grand=this.fright
  //   console.log(this.fright,'tot')
  //   this.grand = this.fright + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  //   if(this.valForm.value.totalWeight < this.cals){
  //     this.valForm.value.chargableWt= this.cals
  //     this.valu = this.valForm.value.chargableWt   
  //   }
  //   else{
  //     this.valForm.value.chargableWt = this.valForm.value.totalWeight
  //     this.valu = this.valForm.value.chargableWt
  //   }
  //    }

//  }

greaterthan() {
  this.valForm.value.chargableWt = this.valForm.value.totalWeight
  this.valu = this.valForm.value.chargableWt
 
    if (this.valForm.value.volumetricWt < this.valForm.value.totalWeight) {
      this.valForm.value.chargableWt = this.valu
      this.valu = this.valForm.value.chargableWt
    }
  
    else {
      this.valForm.value.chargableWt = this.valForm.value.totalWeight
      this.valu = this.valForm.value.chargableWt
    } 

}
save_grater() {
  
  if (this.valForm.value.totalWeight < this.cals ) {
    this.valForm.value.chargableWt = this.cals
    this.valu = this.valForm.value.chargableWt  
  }   
  else {
    this.valForm.value.chargableWt = this.valForm.value.totalWeight
    this.valu = this.valForm.value.chargableWt      
  }  
}

// greaterthan(){
//   this.valForm.value.chargableWt = this.valForm.value.totalWeight
//   this.valu = this.valForm.value.chargableWt
//     this.transit_name = this.valForm.value.transitTypeId.split('$')[1]
//     if (this.transit_name == 'SURFACE' || this.transit_name == 'BY VAN' || this.transit_name == 'NFO') {
//       if (this.valForm.value.totalWeight < 10) {
//         this.valForm.value.chargableWt = "10"
//         this.valu = this.valForm.value.chargableWt
//       } 
//       else {
//         this.valForm.value.chargableWt = this.valForm.value.totalWeight
//         this.valu = this.valForm.value.chargableWt
//       }
//     }
//       this.transit_name = this.valForm.value.transitTypeId.split('$')[1]
//       if (this.transit_name == 'AIR CARGO') {
//         this.origin_cal = this.valForm.value.clientId.split('$')[0]
//         if (this.origin_cal == '2568' || this.origin_cal == '2585' || this.origin_cal == '2586' || this.origin_cal == '2587' || this.origin_cal == '2588' || this.origin_cal == '2589' || this.origin_cal == '2590' || this.origin_cal == '2591' || this.origin_cal == '2592' || this.origin_cal == '2593' || this.origin_cal == '2594' || this.origin_cal == '2595' || this.origin_cal == '2684' || this.origin_cal == '2685' || this.origin_cal == '2688') {
//           if (this.valForm.value.totalWeight < 5) {
//             this.valForm.value.chargableWt = "5"
//             this.valu = this.valForm.value.chargableWt
//           }
//           else {
//             this.valForm.value.chargableWt = this.valForm.value.totalWeight
//             this.valu = this.valForm.value.chargableWt
//           }
//         }
  
//       }
//       this.origin_cal = this.valForm.value.clientId.split('$')[0]
//       if (this.origin_cal == '2481' || this.origin_cal == '2574') {
//         if (this.valForm.value.totalWeight < 10) {
//           this.valForm.value.chargableWt = "10"
//           this.valu = this.valForm.value.chargableWt
//         }
//           else {
//           this.valForm.value.chargableWt = this.valForm.value.totalWeight
//           this.valu = this.valForm.value.chargableWt
//         }
//     }    
  
// }

// odi_cal(){
//   this.origin_cal = this.valForm.value.clientId.split('$')[0]
//   if (this.origin_cal == '2481' || this.origin_cal == '2574') {
//     if (this.valForm.value.chargableWt < 100) {
//         this.ChargeForm.value.odiCharge = "150"
//         this.charge_od = this.ChargeForm.value.odiCharge
//         console.log('od',this.ChargeForm.value.odiCharge)
//       }
//      else if(this.valForm.value.chargableWt > 100){
//         this.ChargeForm.value.odiCharge=this.valForm.value.chargableWt-100
//         this.charge_od=this.ChargeForm.value.odiCharge * 3+200
//         console.log('2o',this.ChargeForm.value.odiCharge)
//       }
      
// }
// else {
//   this.valForm.value.chargableWt = this.valForm.value.totalWeight
//   this.valu = this.valForm.value.chargableWt
// } 
// }
  

  total_enter() {
    this.grand = this.fright + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  }
 
  insert_charge(item) {
    this.ChargeForm.value.createdBy = this.user_details[0].userId
    // console.log('iduser', this.ChargeForm.value.createdBy)
    this.ChargeForm.value.invoiceId = this.hawb_inv[0].invoiceId
    // console.log('item', this.ChargeForm.value.invoiceId)
    this.service.insert_charge(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_add_charge()
        this.reset()
        this.charge_btn = true
        this.value = ""
      }
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
  insert_charge_manual(item) {
    this.ChargeForm.value.createdBy = this.user_details[0].userId
    // console.log('iduser', this.ChargeForm.value.createdBy)
    this.ChargeForm.value.invoiceId = this.inv_ids
    // console.log('item', this.ChargeForm.value.invoiceId)
    this.service.insert_charge(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_add_charge_manual()
        this.reset()
        this.charge_btn = true
        this.value = ""
      }
      else {
        this.toastr.errorToastr('Failed');
      }
    })
  }
  //update files//
  update_inv_details(item) {
    this.service.update_invoice_details(item).subscribe(data => {
      if (data['messageCode'][0] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_invoice_details();
        this.reset2()
      }
      else {
        this.toastr.errorToastr('Failed',);
      }
    })
  }
  update_volumetric(item) {
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.volumeForm.value.hawb=this.hawb_inv[0].awbNo
    this.volumeForm.value.volRadio=this.radio
    this.volumeForm.value.invoiceId = this.hawb_inv[0].invoiceId
    this.volumeForm.value.volWeight = this.cals
    this.service.update_volumetric(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!')
        this.get_volumetric();
        this.reset_volume();
        this.save_grater();
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }
  update_volumetric_manual(item) {
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.volumeForm.value.hawb=this.valForm.value.invoiceNumber
    this.volumeForm.value.volRadio=this.radio
    this.volumeForm.value.invoiceId = this.invoiceid
    this.volumeForm.value.volWeight = this.cals
    this.service.update_volumetric(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_volumetric_manual();
        this.reset_volume();
        this.save_grater();
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }


  update_add_charge(item) {
    this.ChargeForm.value.updatedBy = this.user_details[0].userId
    this.service.update_add_charge(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_add_charge()
        this.reset()
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }

  //delete files //
  delete_volumetric() {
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
                this.service.delete_volumetric(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.volumeForm.controls['volWeight'].setValue('');
                    this.valForm.controls['volumetricWt'].setValue('');
                    this.get_volumetric_manual();
                    this.reset_volume()
                  }
                  else {
                    this.toastr.errorToastr(data['messageCode'], 'Failed');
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


  delete_charge() {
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
                this.service.delete_charge(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_add_charge();
                    this.charge_btn = false
                    this.reset()
                  }
                  else {
                    this.toastr.errorToastr(data['messageCode'], 'Failed');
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

  delete_inv() {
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
                this.service.delete_inv(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_invoice_details();
                    this.reset2()
                  }
                  else {
                    this.toastr.errorToastr(data['messageCode'], 'Failed');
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
  //edit
  edit_charge(id) {
    this.ChargeForm.controls['vehicleCharge'].setValue(id.vehicleCharge);
    this.ChargeForm.controls['deliveryCharge'].setValue(id.deliveryCharge);
    this.ChargeForm.controls['pickupCharge'].setValue(id.pickupCharge);
    this.ChargeForm.controls['odiCharge'].setValue(id.odiCharge);
    this.ChargeForm.controls['invoiceId'].setValue(id.invoiceId);
    this.ChargeForm.controls['extraCharge'].setValue(id.extraCharge);
    this.ChargeForm.controls['awbCharge'].setValue(id.awbCharge);
    this.ChargeForm.controls['chargesId'].setValue(id.chargesId);
    this.ChargeForm.controls['createdBy'].setValue(id.createdBy);
    this.ChargeForm.controls['updatedBy'].setValue(id.updatedBy);
    this.del_id = id.chargesId
  }
  edit_volumetric(id) {
    this.btn="1";
    this.volumeForm.controls['lenght'].setValue(id.lenght);
    this.volumeForm.controls['width'].setValue(id.width);
    this.volumeForm.controls['height'].setValue(id.height);
    this.volumeForm.controls['pcs'].setValue(id.pcs);
    // this.volumeForm.controls['volWeight'].setValue(id.volWeight);
    // this.volumeForm.controls['volRadio'].setValue(id.volRadio);
    this.volumeForm.controls['volID'].setValue(id.volID);
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.del_id = id.volID
  }
  edit_inv(id) {
    this.btn="1";
    this.invForm.controls['item_invoice_no'].setValue(id.invoiceNumber)
    this.invForm.controls['invoiceValue'].setValue(id.invoiceValue)
    this.invForm.controls['insurancePercentage'].setValue(id.insurancePercentage)
    this.invForm.controls['insuranceAmt'].setValue(id.insuranceAmt)
    this.invForm.controls['ewayBillNo'].setValue(id.ewayBillNo)
    this.invForm.controls['dnNo'].setValue(id.dnNo)
    this.invForm.controls['consoleNo'].setValue(id.consoleNo)
    this.invForm.controls['hawbId'].setValue(id.hawbId)
    this.del_id = id.hawbId
  }
  reset_volume() {
    this.btn="2";
    this.volumeForm.controls['lenght'].setValue('');
    this.volumeForm.controls['width'].setValue('');
    this.volumeForm.controls['height'].setValue('');
    this.volumeForm.controls['pcs'].setValue('');
  }
  reset_volume_form() {
   this.volumeForm.reset()
  }
  reset_all() {
     this.volumet_btn = true
    this.valForm.reset()
    this.valForm.controls['originId'].setValue(this.user_details[0].originId)
    this.valForm.controls['organizationId'].setValue(1)
    this.valForm.controls['parentOriginId'].setValue(1)
    // this.valForm.controls['paymentMode'].setValue('CREDIT')
    this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
    this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
    this.valForm.controls['currencyId'].setValue(2) 
    this.valForm.controls['deliveryType'].setValue('Go down')
    this.valForm.controls['invoiceDate'].setValue(this.date) 
    this.valForm.controls['invoiceNumber'].setValue("") 
    this.value="" 
  }
  //resert
  reset() {
    this.ChargeForm.reset()
  }
  reset2() {
    this.btn="2";
    this.invForm.reset()
  }
  print_hawb() {
    this.print_pdf.invoiceNumber = this.valForm.value.invoiceNumber
    this.service.print_hawb(this.print_pdf).subscribe(
      resGetWgt => {
        this.print = resGetWgt;
        if (resGetWgt['messageCode'] == '0000') {

          window.open('http://65.0.1.125:8081/ExportFiles/' + resGetWgt['message'][0])
        }
        else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
        }
      }
    )
  }
  label() {
    this.print_pdf.invoiceNumber = this.valForm.value.invoiceNumber
    this.service.label(this.print_pdf).subscribe(
      resGetWgt => {
        this.print = resGetWgt;
        if (resGetWgt['messageCode'] == '0000') {
          window.open('http://65.0.1.125:8081/ExportFiles/' + resGetWgt['message'][0])
        }
        else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
        }
      }
    )
  }

  flight_details() {
    this.auditing.shipmentCompanyId = this.viewhawb.value.shipmentCompanyId
    this.auditing.flightId = this.viewhawb.value.flightId
    this.auditing.customCode = this.viewhawb.value.customCode
    this.auditing.invoiceNumber = this.valForm.value.invoiceNumber
    this.service.view_auditing(this.auditing).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }
  get_pincode(){
    this.service.get_pincode_search(this.pincode).subscribe(data => {
      this.pincode = data;
    })
  }
  get_currency(){
    this.service.get_currency().subscribe(data => {
      this.currency = data;
    })
  }
  
}


