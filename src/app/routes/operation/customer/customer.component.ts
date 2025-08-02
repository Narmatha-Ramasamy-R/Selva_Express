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
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit {

  @ViewChild('btn_print') btn_print: any
  @ViewChild('hawb_tab') hawb_tab: any;
  @ViewChild('classicModal') classicModal: any;
  @ViewChild('invoice') invoice: any;
  @ViewChild('charge_fom') charge_fom: any;
  @ViewChild('des_f') des_f: any;
  @ViewChild('Billing_Branch') Billing_Branch: any;
  @ViewChild('Billing_Client') Billing_Client: any;
  @ViewChild('origin_f') origin_f: any;
  @ViewChild('Payment_Mode') Payment_Mode: any;
  @ViewChild('Billing_Branch_F') Billing_Branch_F: any;
  @ViewChild('actual_f') actual_f: any;
  @ViewChild('Total_wts') Total_wts: any;
  @ViewChild('Shipper_Name') Shipper_Name: any;
  @ViewChild('Shipper_Name_c') Shipper_Name_c: any;
  @ViewChild('mail_ss') mail_ss: any;
  @ViewChild('Address_1_c') Address_1_c: any;
  @ViewChild('cd_no_f') cd_no_f: any;
  save_spin: boolean;
  save_vol: boolean;
  pincode: any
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
  charge: any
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
  datas: any;
  inv_id_manual: any;
  valuesd: any;
  invoice_no: any;
  currency: Object;
  charge_od: any;
  today = new Date().getTime();
  date: any
  client_nam: any;
  clinet_name: any;
  origin_split: any;
  cus_split: any;
  disAblenname: any;
  vol_wt: any;
  update_vol: boolean;
  save_inv: boolean;
  update_inv: boolean;
  save_chr: boolean;
  update_chr: boolean;
  fsc: any;
  extra_am: string;
  value: any;
  vol_cal_length: number;
  vol_cal_width: number;
  vol_cal_height: number;
  tot_vol_wgt: number;
  dispatch: Object;
  dates: any;
  data: any;
  inv_ids: any;
  inv_num: any;
  rowFilter: any;
  inv_load: boolean;
  update_btn_btn: any;
  totchar: any;
  clientphp: any;
  get_m_point_origin_branch: any;
  check_bill: any;
  client_id: any;
  client_name: any;
  desloc_f: any;
  dest_id: any;
  dest_name: any;
  dispatch_f_: any;
  // update_btn1: boolean;

  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router, public datepipe: DatePipe) {
    this.route.params.subscribe(data => {
      this.date = this.datepipe.transform(this.today, 'yyyy-MM-dd HH:mm');
      this.dates = this.datepipe.transform(this.today, 'yyyy-MM-dd');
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
      'invoiceNumber': [null], 'originId': [null], 'senderName': [null], 'senderNames': [null],
      'senderMobile': [null], 'senderAddress': [null], 'receiverName': [null], 'receiverNames': [null],
      'receiverMobile': [null], 'receiverAddress': [null], 'invoiceDate': [this.date], 'invoiceValue': [null],
      'serviceType': [null], 'documentTypeIdString': [null], 'currencyId': [null], 'createdBy': [null],
      'paymentMode': [null], 'chargableWt': [null], 'fscAmt': [null], 'oriCountryId': ["1"], 'remarks': [null],
      'holdReason': [null], 'holdStatus': [null], 'senderState': [null], 'receiverState': [null],
      'clientId': [Validators.required], 'transitTypeId': [null], 'cgst': [null], 'sgst': [null],
      'igst': [null], 'sender_pincode': [null], 'receiver_pincode': [null], 'insurancePercentage': [null],
      'dnNo': [null], 'ewayBillNo': [null], 'ratePerKg': [null], 'referenceNo': [null], 'insuranceAmt': [null],
      'totalBox': [null], 'totalBag': [null], 'deliveryType': [null], 'receiverMail': [null],
      'senderMail': [null], 'freightAmount': [null], 'freightAmountString': [null], 'itemName': [null],
      'deliveryAreaId': [null], 'totalCarton': [null], 'bookingName': [null], 'totalWeight': [null],
      'dutyAmt': [0], 'otherCharge1': [0], 'grandTotal': [null], 'desCountryName': ['india'], 'manualWt': [0],
      'trfZipCode': [null], 'forwarderNo': [null], 'forwarderName': [null], 'vender': [null], 'ForwardTo': [null],
      'item_invoice_no': [''], 'totalQty': [null], 'organizationId': [null], 'parentOriginId': [null], 'edddate': [null],
      'volumetricWt': [null], 'dutyReason': [null], 'senderAccNo': [null], 'receiverAccNo': [null], 'manifest_date': [null], 'manifest_no': [null], 'netgrandTotal': [null], 'otherAmt': [null]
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
      'hawb': [null],
      // 'cft':[8]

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
      this.valForm.value.invoiceNumber = ""
    }
    else if (this.searchType == 'Auto_CD') {
      this.valForm.value.invoiceNumber = ""
      // if(this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined){
      //   this.valForm.value.invoiceNumber = ""
      // }
    }
  }

  ngOnInit() {
    this.update_btn_btn = true;
    this.searchType = 'Auto_CD'
    this.get_hawb_auto()
    this.valForm.controls['invoiceDate'].setValue(this.date);
    // this.valForm.controls['manifest_date'].setValue(this.date);
    this.btn = "2";
    this.cus_split = this.user_details[0].clientId
    this.client_nam = this.user_details[0].clientName
    this.clinet_name = this.user_details[0].userType
    this.valForm.controls['clientId'].setValue(this.user_details[0].clientName)
    this.valForm.controls['originId'].setValue(this.user_details[0].originId)
    this.valForm.controls['currencyId'].setValue(2)
    this.get_billing(3);
    this.valForm.controls['organizationId'].setValue(3)
    this.get_country_billing();
    this.valForm.controls['parentOriginId'].setValue(1)
    this.valForm.controls['paymentMode'].setValue('CREDIT');
    this.get_CLIENTPHP();
    this.cash();
    this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
    this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
    this.valForm.controls['deliveryType'].setValue('Door delivery')
    this.billingbranch = this.user_details[0].originId
    this.book = this.user_details[0].userName
    this.volumet_btn = false;
    this.update_btn = false;
    // this.update_btn1=true;
    this.inv_id = ""
    this.get_paymode();
    this.get_origin_port();
    this.charge_btn = false
    this.get_shipment_details()
    this.get_currency()
    this.get_deslocation();
    this.get_service();
    this.get_doc_type();
    this.get_dispatch();
    this.get_consignor_det();
    this.get_tab_hawb();
    this.get_billing_branch()
    this.get_organization()
    this.commercial_get_m_point_origin_branch();
    // this.get_add_charge()
    // this.get_volumetric()
    // this.get_invoice_details();
    // this.vol_radio();
  }

  /***GET METHODS***/

  get_billing(id) {

    this.bill = this.user_details[0].pointId, this.valForm.value.organizationId
    this.service.get_billing_client(this.bill, id).subscribe(data => {
      this.billingclient = data;
      // this.check_bill = this.billingclient.filter(d=>d.originName == id)
    })
  }
  client_bill_search(id) {
    if (id) {
      this.check_bill = this.billingclient.filter(d => d.originName == id)
    }

    // this.client_id=this.check_bill[0].originId
    // this.client_name=this.check_bill[0].originName

  }
  get_billing_branch() {
    this.service.get_billing_branch(this.user_details[0].pointId).subscribe(data => {
      this.billingbranch = data;
      console.log(this.billingbranch,'branch')
      // this.valForm.controls['billingbranch'].setValue("-1");
    })
  }

 
  des_manual() {
    if (this.searchType == 'Auto_CD') {
      this.client_id=this.user_details[0].clientId
      this.loc =  this.dest_name
      this.valForm.controls['receiverMail'].setValue(this.loc);
      this.items.invoiceNumber = this.valForm.value.invoiceNumber
      this.items.clientId = this.client_id
      this.items.branchId = this.user_details[0].pointId
      this.items.createdBy = this.user_details[0].userId
      this.service.insert_desloc(this.items).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
        }
        else { 
          // this.valForm.controls['invoiceNumber'].setValue(data['message'][0]);
          // this.value = data['message'][0];
          // this.invoiceid=this.value;
        }
      })
    }
    else if (this.searchType == 'Manual_CD') {
      this.client_id=this.user_details[0].clientId
      this.loc =  this.dest_name
      this.valForm.controls['receiverMail'].setValue(this.loc);
      this.item.invoiceNumber = this.valForm.value.invoiceNumber
      this.invoice_no = this.valForm.value.invoiceNumber
      this.item.clientId = this.client_id
      this.item.branchId = this.user_details[0].originId
      this.item.createdBy = this.user_details[0].userId
      this.item.pointId = this.user_details[0].pointId
      this.service.desloc_invoice(this.item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
        }
        this.invoiceid = data['message'][0]
        this.inv_id = this.invoiceid
        this.value = this.valForm.value.invoiceNumber
      })
    }
  }

  get_hawb_auto() {
    // this.client_id = this.user_details[0].clientId
    var awb_type = ""
      awb_type = this.user_details[0].clientId
    // if (this.searchType == 'Auto_CD') {
      this.service.get_hawb_auto(awb_type, this.user_details[0].pointId).subscribe(data => {
        this.hawb_inv = data;
        this.value = this.hawb_inv[0].awbNo
        this.valForm.controls['invoiceNumber'].setValue(this.hawb_inv[0].awbNo);
        this.invoiceid_details.invoiceId = this.hawb_inv[0].invoiceId
        this.inv_id = this.hawb_inv[0].invoiceId
        this.invoiceid = this.hawb_inv[0].invoiceId
      })
  }


  // get_volumetric() {
  //   this.volumeForm.value.volRadio = '1728'
  //   this.radio = this.volumeForm.value.volRadio



  //   this.service.get_volumetric(this.inv_id).subscribe(data => {
  //     this.volumetric = data;
  //     if(this.volumetric)
  //     {
  //       this.tot_vol_wgt=0;
  //       for (let i = 0; i < this.volumetric.length; i++) {
  //         this.tot_vol_wgt = 1 * this.tot_vol_wgt + this.volumetric[i].volWeight
  //       }
  //       this.save_grater()
  //     }
  //   })
  // }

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
  commercial_get_m_point_origin_branch() {
    this.service.commercial_get_m_point_origin_branch().subscribe(data => {
      this.get_m_point_origin_branch = data['data'];
    })
  }
  edit_hawb() {
    this.hawb_tab.hide()
  }
  invoice_valid_vol() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.classicModal.show();
    }
  }
  invoice_valid_vol_auto() {
    if (this.value == " " || this.value == null || this.value == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.classicModal.show();
    }
  }

  add_invoice_popup() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.invoice.show();
    }
  }

  // add_volmetric_auto() {
  //   if (this.value == " " || this.value == null || this.value == undefined) {
  //     this.toastr.warningToastr('Enter AWB No');
  //   }
  //   else {
  //     this.invoice.show();
  //   }
  // }
  add_volmetric_auto() {
    if (this.value == " " || this.value == null || this.value == undefined) {
      this.toastr.warningToastr('Enter AWB No');

    }
    else {
      this.invoice.show()
    }

  }
  add_charge_popup() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.charge_fom.show();
    }
  }

  add_charge_auto() {
    if (this.value == " " || this.value == null || this.value == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.charge_fom.show();
    }
  }


  //auto
  get_invoice_details() {
    this.invoiceid_details.invoiceId = this.invoiceid
    this.service.get_invoice_details(this.invoiceid_details).subscribe(data => {
      this.invdetail = data;
    })
  }

  //man
  get_invoice_detai() {
    this.invoiceid_details.invoiceId = this.inv_id
    this.service.get_invoice_details(this.invoiceid_details).subscribe(data => {
      this.invdetail = data;
    })
  }
 
  reset_chr(){
    this.ChargeForm.reset()
    this.totchar=''
  }
  get_add_charge() {
    this.charge = this.hawb_inv[0].invoiceId
    this.service.get_addcharge(this.charge).subscribe(data => {
      this.addcharge = data;
      if (this.addcharge) {
        this.valForm.controls['otherAmt'].setValue(this.addcharge[0].vehicleCharge + this.addcharge[0].deliveryCharge + this.addcharge[0].pickupCharge + this.addcharge[0].odiCharge + this.addcharge[0].extraCharge + this.addcharge[0].awbCharge)
        this.totchar = this.addcharge[0].vehicleCharge + this.addcharge[0].deliveryCharge + this.addcharge[0].pickupCharge + this.addcharge[0].odiCharge + this.addcharge[0].extraCharge + this.addcharge[0].awbCharge;
      }
      if (this.addcharge.length > 0) {
        this.charge_btn = true
      }
      else {
        this.charge_btn = false
      }
    })
  }
  get_dispatch() {
    this.service.get_dispatch().subscribe(data => {
      this.dispatch = data

    })
  }

  get_add_charge_manual() {
    this.charge = this.inv_ids
    this.service.get_addcharge(this.charge).subscribe(data => {
      this.addcharge = data;
      if (this.addcharge.length > 0) {
        this.charge_btn = true
      }
      else {
        this.charge_btn = false
      }
      if (this.addcharge) {
        this.valForm.controls['otherAmt'].setValue(this.addcharge[0].vehicleCharge + this.addcharge[0].deliveryCharge + this.addcharge[0].pickupCharge + this.addcharge[0].odiCharge + this.addcharge[0].extraCharge + this.addcharge[0].awbCharge)
        this.totchar = this.addcharge[0].vehicleCharge + this.addcharge[0].deliveryCharge + this.addcharge[0].pickupCharge + this.addcharge[0].odiCharge + this.addcharge[0].extraCharge + this.addcharge[0].awbCharge;
      }
    })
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

  // clientaccno(id: any) {
  //   this.client_accno.originName = id
  //   this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
  //     const accno = data;
  //     this.valForm.controls['senderNames'].setValue(accno[0].senderName);
  //     this.valForm.controls['senderName'].setValue(accno[0].senderName);
  //     this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
  //     this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
  //     this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
  //     this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
  //     this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
  //   })
  // }

  isdisabled: boolean = true;

  cash() {
    if (this.valForm.value.paymentMode == 'CREDIT' || this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'TO_PAY_CASH') {

      this.disAblenname = false

    }
    else {
      this.disAblenname = true
    }
  }
  // clientAssign() {
  //   this.client_name=this.user_details[0].clientName
  //   this.client_accno.originName = this.client_name
  //   // this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
  //   //   const accno = data;
  //   //   this.valForm.controls['receiverNames'].setValue(accno[0].senderName);
  //   //   this.valForm.controls['receiverName'].setValue(accno[0].senderName);
  //   //   this.valForm.controls['receiverAddress'].setValue(accno[0].senderAddress);
  //   //   this.valForm.controls['receiver_pincode'].setValue(accno[0].sender_pincode);
  //   //   this.valForm.controls['receiverMail'].setValue(accno[0].sender_city);
  //   //   this.valForm.controls['receiverMobile'].setValue(accno[0].senderMobile);
  //   //   this.valForm.controls['receiverState'].setValue(accno[0].salesStatus);
  //   // })
  //   this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
  //     const accno = data;
  //     this.valForm.controls['senderNames'].setValue(accno[0].senderName);
  //     this.valForm.controls['senderName'].setValue(accno[0].senderName);
  //     this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
  //     this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
  //     this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
  //     this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
  //     this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
  //   })



  // }
  cash_edit() {
    // this.client_name = this.check_bill[0].originName
  if (this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'CREDIT') {
      if (this.valForm.value.freightAmountString == 'CONSIGNOR') {
        this.client_accno.originName = this.client_nam
        this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
          const accno = data;
          // this.valForm.controls['senderNames'].setValue(accno[0].senderName);
          this.valForm.controls['senderName'].setValue(accno[0].senderName);
          this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
          this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
          this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
          this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
          this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
        })
      }
     
    }
    else if (this.valForm.value.paymentMode == 'TO_PAY_CASH' || this.valForm.value.paymentMode == 'TO_PAY_CREDIT') {
      if (this.valForm.value.freightAmountString == 'CONSIGNEE') {
        this.client_accno.originName = this.client_nam
        this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
          const accno = data;
          // this.valForm.controls['receiverNames'].setValue(accno[0].senderName);
          this.valForm.controls['receiverName'].setValue(accno[0].senderName);
          this.valForm.controls['receiverAddress'].setValue(accno[0].senderAddress);
          this.valForm.controls['receiver_pincode'].setValue(accno[0].sender_pincode);
          this.valForm.controls['receiverMail'].setValue(accno[0].sender_city);
          this.valForm.controls['receiverMobile'].setValue(accno[0].senderMobile);
          this.valForm.controls['receiverState'].setValue(accno[0].salesStatus);
        })
      }
     
    }    

  
  }

  insert_hawb_manual(item) {
    this.loc =  this.dest_name
    if (this.valForm.value.originId == " " || this.valForm.value.originId == null) {
      this.toastr.warningToastr('please select Billing Branch')
      this.Billing_Branch.nativeElement.focus();
    }
    else if (this.value == " " || this.value == null) {
      this.toastr.warningToastr('please select AWB NO')
    }
    else if (this.valForm.value.clientId == " " || this.valForm.value.clientId == null) {
      this.toastr.warningToastr('please select Billing Client')
      this.Billing_Client.nativeElement.focus();
    }

    else if (this.valForm.value.parentOriginId == " " || this.valForm.value.parentOriginId == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('please select Origin')
      this.origin_f.nativeElement.focus();
    }
    else if (this.valForm.value.paymentMode == " " || this.valForm.value.paymentMode == null) {
      this.toastr.warningToastr('please select paymentMode')
      this.Payment_Mode.nativeElement.focus();
    }
    else if (this.valForm.value.deliveryAreaId == " " || this.valForm.value.deliveryAreaId == null) {
      this.toastr.warningToastr('please select Deslocation')
      this.des_f.nativeElement.focus();
    }
    else if (this.valForm.value.transitTypeId == " " || this.valForm.value.transitTypeId == null) {
      this.toastr.warningToastr('please select Service Type')
      this.Billing_Branch_F.nativeElement.focus();
    }
    else if (this.valForm.value.totalCarton == " " || this.valForm.value.totalCarton == null) {
      this.toastr.warningToastr('please select Total Pcs')
      this.Total_wts.nativeElement.focus();
    }
    else if (this.valForm.value.totalWeight == " " || this.valForm.value.totalWeight == null) {
      this.toastr.warningToastr('please select Actual Wt ')
      this.actual_f.nativeElement.focus();
    }
    else if (this.valForm.value.senderName == "" || this.valForm.value.senderName == null) {
      this.toastr.warningToastr('please select Consignor Name')
      this.Shipper_Name.nativeElement.focus();
    }
    // else if (this.valForm.value.receiverName == "" || this.valForm.value.receiverName == null) {
    //   this.toastr.warningToastr('please select ConsigneeName')
    // }

    else if (this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null) {
      this.toastr.warningToastr('please select Consignor City ')
      this.mail_ss.nativeElement.focus();
    }
    else if (this.loc == "" || this.loc == null) {
      this.toastr.warningToastr('please select Consignee City ')
      this.Address_1_c.nativeElement.focus();
    }

    else {
      this.client_id = this.user_details[0].clientId
      // this.client_name=this.check_bill[0].originName
      this.save_spin = true
      this.valForm.value.insuranceAmt = this.calcu
      this.valForm.value.insurancePercentage = this.invForm.value.insurancePercentage
      this.valForm.value.remarks = this.valForm.value.remarks
      this.valForm.value.itemName = this.valForm.value.itemName
      this.valForm.value.invoiceValue = this.invForm.value.invoiceValue
      this.valForm.value.receiverNames = this.valForm.value.receiverName
      this.valForm.value.receiverMail = this.valForm.value.receiverMail
      this.valForm.value.senderNames = this.valForm.value.senderName
      this.valForm.value.deliveryAreaId = this.dest_id
      this.valForm.value.clientId = this.client_id
      this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
      this.valForm.value.grandTotal = this.grand
      this.valForm.value.createdBy = this.user_details[0].userId
      this.valForm.value.bookingName = this.book
      this.valForm.value.invoiceNumber = this.valForm.value.invoiceNumber
      this.valForm.value.chargableWt = this.valu;
      this.valForm.value.freightAmount = this.fright;
      this.valForm.value.grandTotal = this.grand;
      this.valForm.value.totalBag = ''
      // this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
      this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
      this.service.insert_hawb(item).subscribe(data => {
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.save_spin = false;
          // this.reset_all();
          this.get_tab_hawb();
          this.cd_no_f.nativeElement.focus();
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
                      this.reset_all()
                      return false;
                    }
                  }
                ],
            });
        }
        else {
          this.toastr.errorToastr('Failed');
          this.save_spin = false
        }
      })
    }
  }
  insert_hawb(item) {
    this.loc =  this.dest_name
    if (this.value == " " || this.value == null || this.value == undefined) {
      this.toastr.warningToastr('please select AWB NO')
    }
    else if (this.valForm.value.originId == " " || this.valForm.value.originId == null) {
      this.toastr.warningToastr('please select Billing Branch')
      this.Billing_Branch.nativeElement.focus();
    }
    else if (this.valForm.value.clientId == " " || this.valForm.value.clientId == null) {
      this.toastr.warningToastr('please select Billing Client')
      this.Billing_Client.nativeElement.focus();
    }

    else if (this.valForm.value.parentOriginId == " " || this.valForm.value.parentOriginId == null) {
      this.toastr.warningToastr('please select Origin')
      this.origin_f.nativeElement.focus();
    }
    else if (this.valForm.value.paymentMode == " " || this.valForm.value.paymentMode == null) {
      this.toastr.warningToastr('please select paymentMode')
      this.Payment_Mode.nativeElement.focus();
    }
    else if (this.valForm.value.deliveryAreaId == " " || this.valForm.value.deliveryAreaId == null) {
      this.toastr.warningToastr('please select Deslocation')
      this.des_f.nativeElement.focus();
    }
    else if (this.valForm.value.transitTypeId == " " || this.valForm.value.transitTypeId == null) {
      this.toastr.warningToastr('please select Service Type')
      this.Billing_Branch_F.nativeElement.focus();
    }
    else if (this.valForm.value.totalCarton == " " || this.valForm.value.totalCarton == null) {
      this.toastr.warningToastr('please select Total Pcs')
      this.Total_wts.nativeElement.focus();
    }
    else if (this.valForm.value.totalWeight == " " || this.valForm.value.totalWeight == null) {
      this.toastr.warningToastr('please select Actual Wt ')
      this.actual_f.nativeElement.focus();
    }
    else if (this.valForm.value.senderName == "" || this.valForm.value.senderName == null) {
      this.toastr.warningToastr('please select Consignor Name')
      this.Shipper_Name.nativeElement.focus();
    }
    else if (this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null) {
      this.toastr.warningToastr('please select Consignor City ')
      this.mail_ss.nativeElement.focus();
    }
    else if (this.loc == "" || this.loc == null) {
      this.toastr.warningToastr('please select Consignee City ')
      this.Address_1_c.nativeElement.focus();
    }

    else {
      this.client_id = this.user_details[0].clientId
      this.save_spin = true
      this.valForm.value.insuranceAmt = this.calcu
      this.valForm.value.ewayBillNo = this.invForm.value.ewayBillNo
      this.valForm.value.dnNo = this.invForm.value.dnNo
      this.valForm.value.insurancePercentage = this.invForm.value.insurancePercentage
      this.valForm.value.remarks = this.valForm.value.remarks
      this.valForm.value.iteremarksmName = this.valForm.value.itemName
      this.valForm.value.invoiceValue = this.invForm.value.invoiceValue
      this.valForm.value.receiverNames = this.valForm.value.receiverName
      this.valForm.value.receiverMail = this.valForm.value.receiverMail
      this.valForm.value.senderNames = this.valForm.value.senderName
      this.valForm.value.deliveryAreaId = this.dest_id
      this.valForm.value.clientId = this.client_id
      this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
      this.valForm.value.grandTotal = this.grand
      this.valForm.value.createdBy = this.user_details[0].userId
      this.valForm.value.bookingName = this.book
      this.valForm.value.invoiceNumber = this.value
      this.valForm.value.chargableWt = this.valu;
      this.valForm.value.freightAmount = this.fright;
      this.valForm.value.grandTotal = this.grand;
      this.valForm.value.totalBag = ''
      // this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
      this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
      this.service.insert_hawb(item).subscribe(data => {
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.save_spin = false;
          // this.reset_all();
          this.get_tab_hawb();
         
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
                      this.get_hawb_auto();
                      this.reset_all()
                      return false;
                    }
                  }
                ],
            });
        }
        else {
          this.toastr.errorToastr('Failed');
          this.save_spin = false
        }
      })
    }
  }

  insert_volumetric(item) {
    if (this.volumeForm.value.lenght == "" || this.volumeForm.value.lenght == null) {
      this.toastr.warningToastr('please select length')
    }
    else if (this.volumeForm.value.width == "" || this.volumeForm.value.width == null) {
      this.toastr.warningToastr('please select width')
    }
    else if (this.volumeForm.value.height == "" || this.volumeForm.value.height == null) {
      this.toastr.warningToastr('please select height')
    }
    else if (this.volumeForm.value.pcs == "" || this.volumeForm.value.pcs == null) {
      this.toastr.warningToastr('please select pcs')
    }
    else {
      this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
      this.cals = this.volume / this.radio
      this.valForm.controls['volumetricWt'].setValue(this.cals)
      console.log(this.cals,'cals')
      this.volumeForm.value.hawb = this.hawb_inv[0].awbNo
      this.volumeForm.value.volRadio = this.radio
      this.volumeForm.value.invoiceId = this.invoiceid
      this.volumeForm.value.volWeight = this.cals
    
      //  this.vol_wt=this.cals
      console.log(this.vol_wt, 'wtttt')
      this.service.insert_volumetric(item).subscribe(data => {
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          //  this.insert_cal()
          this.get_volumetric();
          this.reset_volume();
          this.save_grater();
        }
        else {
          this.toastr.errorToastr('Failed');
        }
      })
    }
  }
// total_volumetric(){
//   for(let i=0;i<this.volumetric.length;i++)
//         { 
       
//         }
// }
  insert_volumetric_manual(item) {
    if (this.volumeForm.value.lenght == "" || this.volumeForm.value.lenght == null) {
      this.toastr.warningToastr('please select length')
    }
    else if (this.volumeForm.value.width == "" || this.volumeForm.value.width == null) {
      this.toastr.warningToastr('please select width')
    }
    else if (this.volumeForm.value.height == "" || this.volumeForm.value.height == null) {
      this.toastr.warningToastr('please select height')
    }
    else if (this.volumeForm.value.pcs == "" || this.volumeForm.value.pcs == null) {
      this.toastr.warningToastr('please select pcs')
    }
    else {
      this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
      this.cals = this.volume / this.radio
      this.valForm.controls['volumetricWt'].setValue(this.cals)
      console.log(this.cals,'cals')
      this.volumeForm.value.hawb = this.valForm.value.invoiceNumber
      this.volumeForm.value.volRadio = this.radio
      this.volumeForm.value.invoiceId = this.invoiceid
      this.volumeForm.value.volWeight = this.cals  
      // this.vol_wt=this.cals
      this.service.insert_volumetric(item).subscribe(data => {
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          // this.insert_cal()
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

  insert_invoice_details(item) {
    if (this.invForm.value.item_invoice_no == "" || this.invForm.value.item_invoice_no == null || this.invForm.value.item_invoice_no == undefined) {
      this.toastr.warningToastr('please select Invoice No')
    }
    else {
      this.invForm.value.invoiceId = this.invoiceid
      // item.hawbId=this.invoiceId;
      // console.log('invoice item',  this.invForm.value.invoiceId)
      this.service.insert_invoice_details(item).subscribe(data => {
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_invoice_details();
          this.reset2()
        }
        else {
          this.toastr.errorToastr('Failed');
        }
      })
    }
  }

  insert_invoice_details_manual(item) {
    if (this.invForm.value.item_invoice_no == "" || this.invForm.value.item_invoice_no == null || this.invForm.value.item_invoice_no == undefined) {
      this.toastr.warningToastr('please select Invoice No')
    }
    else {
      this.invForm.value.invoiceId = this.invoiceid
      // console.log('invoice item',  this.invForm.value.invoiceId)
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
  }

  calculation() {
    this.invForm.value.insuranceAmt = this.invForm.value.invoiceValue * this.invForm.value.insurancePercentage / 100
    this.calcu = this.invForm.value.insuranceAmt
  }

  calculation_billing() {
    this.fsc = this.valForm.value.freightAmount * this.valForm.value.fscAmt / 100
  }
  grand_cl() {
    this.grand = Number(this.valForm.value.chargableWt) + Number(this.valForm.value.freightAmount) + Number(this.fsc) + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  }

  odi_cal() {

    this.origin_cal = this.client_id
    if (this.origin_cal == '2481' || this.origin_cal == '2574') {
      if (this.valForm.value.chargableWt < 100) {
        this.ChargeForm.value.odiCharge = "150"
        this.charge_od = this.ChargeForm.value.odiCharge
      }
      else if (this.valForm.value.chargableWt > 100) {
        this.ChargeForm.value.odiCharge = this.valForm.value.chargableWt - 100
        this.charge_od = this.ChargeForm.value.odiCharge * 3 + 200
      }
    }
    else {
      this.valForm.value.chargableWt = this.valForm.value.totalWeight
      this.valu = this.valForm.value.chargableWt
    }
  }

  total_enter() {
    this.grand = this.fright + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  }

  insert_charge(item) {
    this.save_chr = true
    this.ChargeForm.value.createdBy = this.user_details[0].userId
    this.ChargeForm.value.invoiceId = this.inv_id
    this.service.insert_charge(item).subscribe(data => {
      if (data['messageCode'] == '0000') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.save_chr = false;
        this.get_add_charge();
        this.reset()
        this.charge_btn = true
        this.value = ""
      }
      else {
        this.toastr.errorToastr('Failed');
        this.save_chr = false;
      }
    })
  }
  insert_charge_manual(item) {
    this.ChargeForm.value.createdBy = this.user_details[0].userId
    // console.log('iduser', this.ChargeForm.value.createdBy)
    this.ChargeForm.value.invoiceId = this.invoiceid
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
    console.log('inv', item)
    this.service.update_invoice_details(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_invoice_details();
        this.reset2()
      }
      else {
        this.toastr.errorToastr('Failed',);
      }
    })
  }
  update_volumetric_manual(item) {
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.valForm.controls['volumetricWt'].setValue(this.cals)
    this.volumeForm.value.hawb = this.hawb_inv[0].awbNo
    this.volumeForm.value.volRadio = this.radio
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
  update_volumetric(item) {
    this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
    this.cals = this.volume / this.radio
    this.valForm.controls['volumetricWt'].setValue(this.cals)
    this.volumeForm.value.hawb = this.value
    this.volumeForm.value.volRadio = this.radio
    this.volumeForm.value.invoiceId =  this.inv_id
    this.volumeForm.value.volWeight = this.cals
    this.service.update_volumetric(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_volumetric();
        this.reset_volume();
        this.save_grater();
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }
  update_add_charge(item) {
    this.update_chr = true;
    this.ChargeForm.value.updatedBy = this.user_details[0].userId
    this.service.update_add_charge(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.update_chr = false;
        this.get_add_charge()
        this.reset()
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
        this.update_chr = false;
      }
    })
  }
  update_add_charge_manual(item) {
    this.update_chr = true;
    this.ChargeForm.value.updatedBy = this.user_details[0].userId
    this.service.update_add_charge(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.update_chr = false;
        this.get_add_charge_manual()
        this.reset()
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
        this.update_chr = false;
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
                    this.get_volumetric();
                    this.reset_volume()
                    this.valu = ""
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
  delete_volumetric_man() {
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
                    this.valu = ""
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

  delete_charge_man() {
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
                  
                    this.valForm.controls['otherAmt'].setValue('');
                    this.charge_btn = false
                    this.update_btn = true
                    this.delete_btn = true
                    this.get_add_charge_manual();
                    this.reset()
                    this.totchar=''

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
                    this.valForm.controls['otherAmt'].setValue('');
                    this.charge_btn = false
                    this.update_btn = true
                    this.delete_btn = true
                    this.reset()
                    this.totchar=''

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
                    this.toastr.errorToastr(data['message'][0], 'Failed');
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
  delete_inv_man() {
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
                    this.get_invoice_detai();
                    this.reset2()
                  }
                  else {
                    this.toastr.errorToastr(data['message'][0], 'Failed');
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
    this.update_btn=false
    this.delete_btn=false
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
    this.btn = "1";
    this.volumeForm.controls['lenght'].setValue(id.lenght);
    this.volumeForm.controls['width'].setValue(id.width);
    this.volumeForm.controls['height'].setValue(id.height);
    this.volumeForm.controls['pcs'].setValue(id.pcs);
    this.volumeForm.controls['volID'].setValue(id.volID);
    this.del_id = id.volID
  }

  edit_inv(id) {
    this.btn = "1";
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
    this.btn = "2";
    this.volumeForm.controls['lenght'].setValue('');
    this.volumeForm.controls['width'].setValue('');
    this.volumeForm.controls['height'].setValue('');
    this.volumeForm.controls['pcs'].setValue('');
    
  }

  reset_volume_form() {
    this.volumeForm.reset();
    this.volumeForm.controls['volRadio'].setValue(this.radio);  
  }

  reset_all() {
    this.update_btn = false;
    this.update_btn_btn = true;
  
    // this.update_btn1=true;

    this.valForm.reset();
  
    this.valForm.controls['originId'].setValue(this.user_details[0].originId)
    this.valForm.controls['organizationId'].setValue(3)
    this.valForm.controls['parentOriginId'].setValue(1)
    this.disAblenname = false
    this.valForm.controls['paymentMode'].setValue('CREDIT');
    this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
    this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
    this.valForm.controls['currencyId'].setValue(2)
    this.valForm.controls['deliveryType'].setValue('Go down')
    this.valForm.controls['invoiceDate'].setValue(this.date)
    this.valForm.controls['bookingName'].setValue(this.book) 
    this.valForm.controls['oriCountryId'].setValue("1")
    this.valForm.controls['dutyAmt'].setValue(0)
    this.valForm.controls['otherCharge1'].setValue(0)
    this.valForm.controls['desCountryName'].setValue("india")
    this.valForm.controls['manualWt'].setValue(0)
    this.valForm.controls['item_invoice_no'].setValue("");
    this.valForm.controls['receiverMail'].setValue("");
    this.valForm.controls['manifest_date'].setValue(this.dates);
    this.cash_edit();
    
    
  this.dest_name=""
    this.valForm.controls['clientId'].setValue(this.user_details[0].clientName)
    // this.valForm.controls['clientId'].setValue('');
    this.extra_am = ""
    this.inv_id = ""
    
    if(this.searchType == 'Manual_CD'){
      this.cd_no_f.nativeElement.focus();
    }
    this.des_manual();
  }
  //resert
  reset() {
    this.ChargeForm.controls['vehicleCharge'].setValue('')
    this.ChargeForm.controls['deliveryCharge'].setValue('')
    this.ChargeForm.controls['pickupCharge'].setValue('')
    this.ChargeForm.controls['odiCharge'].setValue('')
    this.ChargeForm.controls['extraCharge'].setValue('')
    this.ChargeForm.controls['awbCharge'].setValue('')
  }
  reset2() {
    this.btn = "2";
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

  consigneeAssign(consigneData) {
    var tempData = []
    tempData = this.datas.filter(d =>
      d.consigneeId == consigneData
    )
    this.valForm.controls['receiverNames'].setValue(tempData[0].consigneeId);
    this.valForm.controls['receiverName'].setValue(tempData[0].consigneeName);
    this.valForm.controls['receiverAddress'].setValue(tempData[0].address);
    this.valForm.controls['receiver_pincode'].setValue(tempData[0].pincode);
    this.valForm.controls['receiverMail'].setValue(tempData[0].city);
    this.valForm.controls['receiverMobile'].setValue(tempData[0].senderMobile);
    this.valForm.controls['receiverState'].setValue(tempData[0].state);
  }

  consiggnee_based() {
    this.client_id = this.user_details[0].clientId
    this.consignee.clientId = this.client_id
    this.consignee.destinationId =  this.dest_id
    this.service.get_consignee_based(this.consignee).subscribe(data => {
      this.datas = data;
      if (this.datas[0] != undefined) {
        this.valForm.controls['receiverNames'].setValue(this.datas[0].consigneeId);
        this.valForm.controls['receiverName'].setValue(this.datas[0].consigneeName);
        this.valForm.controls['receiverAddress'].setValue(this.datas[0].address);
        this.valForm.controls['receiver_pincode'].setValue(this.datas[0].pincode);
        this.valForm.controls['receiverMail'].setValue(this.datas[0].city);
        this.valForm.controls['receiverMobile'].setValue(this.datas[0].senderMobile);
        this.valForm.controls['receiverState'].setValue(this.datas[0].state);
      }
      else {
        this.valForm.controls['receiverNames'].setValue('');
        this.valForm.controls['receiverName'].setValue('');
        this.valForm.controls['receiverAddress'].setValue('');
        this.valForm.controls['receiver_pincode'].setValue('');
        // this.valForm.controls['receiverMail'].setValue('');
        this.valForm.controls['receiverMobile'].setValue('');
        this.valForm.controls['receiverState'].setValue('');
      }
    })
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
  get_pincode() {
    this.service.get_pincode_search(this.pincode).subscribe(data => {
      this.pincode = data;
    })
  }
  get_currency() {
    this.service.get_currency().subscribe(data => {
      this.currency = data;
    })
  }
  get_paymode() {
    this.service.get_payment().subscribe(data => {
      this.paymode = data;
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
  get_service() {
    this.service.get_trasittype().subscribe(data => {
      this.servicetype = data;
    })
  }
  get_doc_type() {
    this.service.grt_doc().subscribe(data => {
      this.doc = data;
    })
  }

  get_deslocation() {
    this.service.get_des_loc().subscribe(data => {
      this.desloc = data;
      // this.loc = this.valForm.value.deliveryAreaId.split('$')[1]
    })
  }
des_id(id){
  if(id){
    this.desloc_f = this.desloc.filter(d => d.locationName == id)
    this.dest_id=this.desloc_f[0].locationId
    this.dest_name=this.desloc_f[0].locationName
    this.valForm.controls['receiverMail'].setValue(this.dest_name);
    console.log('loc',this.desloc_f[0].locationId)
  }

}

eidtable(id) {
  this.volumet_btn = false
  this.update_btn=true;
  // this.update_btn1=false;
  this.hawb_invs.pointId = this.user_details[0].pointId
  this.hawb_invs.invoiceNumber = id
  this.value = this.hawb_invs.invoiceNumber;
  this.service.get_hawb_invoice(this.hawb_invs).subscribe(data => {  
    const datas = data; 
    if(datas[0] == '' || datas[0] == undefined){
      // this.Billing_Client.nativeElement.focus();
      this.update_btn=false;
    }    
   else if(datas[0]){
      this.update_btn_btn=false;
      this.inv_id = this.invoiceid
      this.inv_ids = datas[0].invoiceId
      this.inv_num = datas[0].invoiceNumber
      this.get_organization()
      if (datas[0].organizationId == 0 || datas[0].organizationId == '' || datas[0].organizationId == null) {
        this.valForm.controls['organizationId'].setValue(3);
      }
      else {
        this.valForm.controls['organizationId'].setValue(datas[0].organizationId);
      }
      if (datas[0].documentTypeIdString == 0 || datas[0].documentTypeIdString == '' || datas[0].documentTypeIdString == null) {
        this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS');
      }
      else {
        this.valForm.controls['documentTypeIdString'].setValue(datas[0].documentTypeIdString);
      }
      if (datas[0].documentTypeIdString == 0 || datas[0].documentTypeIdString == '' || datas[0].documentTypeIdString == null) {
        this.valForm.controls['deliveryType'].setValue('Door delivery');
      }
      else {
        this.valForm.controls['deliveryType'].setValue(datas[0].deliveryType);
      }
      this.valForm.controls['invoiceNumber'].setValue(datas[0].invoiceNumber);
      this.valForm.controls['invoiceDate'].setValue(datas[0].invoiceDate);
      this.valForm.controls['manifest_date'].setValue(datas[0].manifest_date);
      this.valForm.controls['igst'].setValue(datas[0].igst);
      this.valForm.controls['cgst'].setValue(datas[0].cgst);
      this.valForm.controls['totalBox'].setValue(datas[0].totalBox);
      this.valForm.controls['totalBag'].setValue(datas[0].totalBag);
      this.valForm.controls['totalCarton'].setValue(datas[0].totalCarton);
      this.valForm.controls['totalWeight'].setValue(datas[0].totalWeight);
      this.valForm.controls['ratePerKg'].setValue(datas[0].ratePerKg);
      this.valForm.controls['chargableWt'].setValue(datas[0].chargableWt);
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
      this.valForm.controls['senderName'].setValue(datas[0].senderName);
      // this.valForm.controls['senderNames'].setValue(datas[0].senderName);
      this.valForm.controls['senderState'].setValue(datas[0].senderState);
      this.valForm.controls['sender_pincode'].setValue(datas[0].sender_pincode);
      // this.valForm.controls['receiverNames'].setValue(datas[0].receiverName);
      this.valForm.controls['receiverName'].setValue(datas[0].receiverName);
      this.valForm.controls['receiverAddress'].setValue(datas[0].receiverAddress);
      this.valForm.controls['receiverMobile'].setValue(datas[0].receiverMobile);
      this.valForm.controls['receiverState'].setValue(datas[0].receiverState);
      this.valForm.controls['receiver_pincode'].setValue(datas[0].receiver_pincode);
      this.valForm.controls['sgst'].setValue(datas[0].sgst);
      this.valForm.controls['totalQty'].setValue(datas[0].totalQty);
      this.valForm.controls['parentOriginId'].setValue(datas[0].parentOriginId);
      this.valForm.controls['volumetricWt'].setValue(datas[0].volumetricWt);
      this.valForm.controls['edddate'].setValue(datas[0].edddate);
      this.valForm.controls['ForwardTo'].setValue(datas[0].branchid);
      this.valForm.controls['senderMail'].setValue(datas[0].senderMail);
      this.valForm.controls['receiverMail'].setValue(datas[0].receiverMail);      
  this.cals=datas[0].volumetricWt;
      if (datas[0].totalBag == 0 || datas[0].totalBag == '') {
        this.valForm.controls['totalBag'].setValue(datas[0].forwarderName);
      }
      else {
        this.valForm.controls['totalBag'].setValue(datas[0].forwarderName);
      }
      this.netTotAmt();
      // this.valForm.controls['originId'].setValue(datas[0].originId + '$' + datas[0].pointId);
      // this.get_billing(datas[0].clientId)
      // this.get_billing(1)
      this.service.get_billing_client(datas[0].pointId, datas[0].organizationId).subscribe(data => {
        this.billingclient = data;
        this.valForm.controls['clientId'].setValue(datas[0].clientName)
      })
      this.get_deslocation()
      this.valForm.controls['deliveryAreaId'].setValue( datas[0].deliveryArea)
      this.valForm.controls['transitTypeId'].setValue(datas[0].transitTypeId + '$' + datas[0].transitTypeName)
    }
    else {
      this.update_btn_btn = true;
      this.update_btn = false;
      this.inv_id = null
      this.inv_ids = null
      this.inv_num = null
      // this.Billing_Client.nativeElement.focus();
      this.valForm.controls['clientId'].setValue('');
      // this.valForm.controls['organizationId'].setValue('');
      // this.valForm.controls['invoiceNumber'].setValue('');
      // this.valForm.controls['documentTypeIdString'].setValue('');
      // this.valForm.controls['invoiceDate'].setValue('');
      this.valForm.controls['igst'].setValue('');
      this.valForm.controls['cgst'].setValue('');
      this.valForm.controls['totalBag'].setValue('');
      this.valForm.controls['totalBox'].setValue('');
      this.valForm.controls['totalCarton'].setValue('');
      this.valForm.controls['totalWeight'].setValue('');
      this.valForm.controls['ratePerKg'].setValue('');
      this.valForm.controls['chargableWt'].setValue('');
      // this.valForm.controls['deliveryType'].setValue('');
      this.valForm.controls['desCountryName'].setValue('');
      // this.valForm.controls['freightAmountString'].setValue('');
      this.valForm.controls['freightAmount'].setValue('');
      this.valForm.controls['fscAmt'].setValue('');
      this.valForm.controls['grandTotal'].setValue('');
      this.valForm.controls['totalQty'].setValue('');
      this.valForm.controls['itemName'].setValue('');
      // this.valForm.controls['paymentMode'].setValue('');
      this.valForm.controls['referenceNo'].setValue('');
      this.valForm.controls['senderAddress'].setValue('');
      this.valForm.controls['senderMobile'].setValue('');
      this.valForm.controls['senderMail'].setValue('');
      this.valForm.controls['senderName'].setValue('');
      // this.valForm.controls['senderNames'].setValue('');
      this.valForm.controls['senderState'].setValue('');
      this.valForm.controls['sender_pincode'].setValue('');
      // this.valForm.controls['receiverNames'].setValue('');
      this.valForm.controls['receiverName'].setValue('');
      this.valForm.controls['receiverAddress'].setValue('');
      this.valForm.controls['receiverMobile'].setValue('');
      this.valForm.controls['receiverMail'].setValue('');
      this.valForm.controls['receiverState'].setValue('');
      this.valForm.controls['receiver_pincode'].setValue('');
      this.valForm.controls['sgst'].setValue('');
      this.valForm.controls['totalQty'].setValue('');
      this.valForm.controls['parentOriginId'].setValue('');
      this.valForm.controls['volumetricWt'].setValue('');
      this.valForm.controls['deliveryAreaId'].setValue(null)
      this.valForm.controls['transitTypeId'].setValue(null + '$' + null)
    }
  })

  this.searchType='Manual_CD';
}
get_volumetric_manual() {
  // this.insert_cal()
 
  this.volumeForm.value.volRadio = '5000'
  this.radio = this.volumeForm.value.volRadio
  this.inv_ids = this.invoiceid
  this.service.get_volumetric(this.inv_ids).subscribe(data => {
    this.volumetric = data;
    this.cals=0;
    for (let i = 0; i < this.volumetric.length; i++) {
      this.cals += Number(this.volumetric[i]['volWeight']); 
      this.valForm.controls['volumetricWt'].setValue(this.cals)    
    }
    this.valForm.controls['volumetricWt'].setValue(this.cals)
    // this.transit_name = this.valForm.value.transitTypeId.split('$')[1]
    // if (this.transit_name == 'SURFACE' || this.transit_name == 'BY VAN' || this.transit_name == 'NFO') {
    //   this.volumeForm.value.volRadio = '4500'
    //   this.radio = this.volumeForm.value.volRadio
    // }


  })
}
get_volumetric() {
  // this.insert_cal()

 this.volumeForm.value.volRadio = '5000'
    this.radio = this.volumeForm.value.volRadio
  this.inv_id = this.invoiceid
  this.service.get_volumetric(this.inv_id).subscribe(data => {
    this.volumetric = data;  
      this.cals=0;
    for (let i = 0; i < this.volumetric.length; i++) {
      this.cals += Number(this.volumetric[i]['volWeight']);  
      this.valForm.controls['volumetricWt'].setValue(this.cals)  
    }
    this.valForm.controls['volumetricWt'].setValue(this.cals)
  })
}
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

    if (this.valForm.value.totalWeight < this.cals) {
      this.valForm.value.chargableWt = this.cals
      this.valu = this.valForm.value.chargableWt
    }
    else {
      this.valForm.value.chargableWt = this.valForm.value.totalWeight
      this.valu = this.valForm.value.chargableWt
    }
  }

  volumetric_enter() {
    this.valForm.value.chargableWt = this.valForm.value.totalWeight
    this.valu = this.valForm.value.chargableWt
    if (Number(this.valForm.value.totalWeight) > Number(this.valForm.value.volumetricWt)) {
      this.valForm.value.chargableWt = this.valu
      this.valu = this.valForm.value.chargableWt
    }
    else {
      this.valForm.value.chargableWt = this.valForm.value.volumetricWt
      this.valu = this.valForm.value.chargableWt
    }

  }
  rate_kg_c() {
    this.fright = Number(this.valu) * Number(this.valForm.value.ratePerKg)
    // this.valForm.value.freightAmount= this.fright;
    this.valForm.controls['freightAmount'].setValue(this.fright)
    this.grand = this.fright
    this.grand = this.fright + Number(this.valForm.value.igst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst)
  }
  updatefilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.hawbtab.filter(function (data2) {
      return data2.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;

    });
    this.rowFilter = temp;

  }

  get_tab_hawb() {
    this.inv_load = true;
    this.hawbtable = {
      branch: '-1',
      fromDate: '-1',
      toDate: '-1',
      hawbno: '-1',
      clientId:this.user_details[0].clientId
      // 185134
    }
    this.service.get_hawb_table(this.hawbtable).subscribe(data => {
      this.inv_load = false;
      this.hawbtab = data;
      this.rowFilter = this.hawbtab
      // console.log(this.hawbtab)
    })
  }
  netTotAmt() {
    // console.log(Number(this.valForm.value.freightAmount),Number(this.valForm.value.fscAmt),Number(this.valForm.value.otherAmt))
    this.valForm.controls['netgrandTotal'].setValue(Number(this.valForm.value.freightAmount) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherAmt))
  }
  get_CLIENTPHP() {
    this.service.get_CLIENTPHP().subscribe(data => {
      this.clientphp = data['data'];

    })
  }
  igstcgstsgstcal(id) {
    console.log(id, 'igstcgstsgstcal')
    if (id) {
      var statefil = this.clientphp.filter(d => d.origin_client_id == id)
      console.log(statefil, '11igstcgstsgstcal')
      console.log(this.clientphp[0].origin_client_id, 'clientphp')
      if (statefil.customer_state == 1) {
        this.valForm.controls['cgst'].setValue(this.valForm.value.netgrandTotal * 9 / 100)
        this.valForm.controls['sgst'].setValue(this.valForm.value.netgrandTotal * 9 / 100)
        this.valForm.controls['igst'].setValue('')
      }
      else {
        this.valForm.controls['igst'].setValue(this.valForm.value.netgrandTotal * 18 / 100)
        this.valForm.controls['cgst'].setValue('')
        this.valForm.controls['sgst'].setValue('')
      }
    }
  }


  delete_invoice() {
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
                this.update_btn_btn = true;
                this.service.delete_inv_c(this.inv_ids).subscribe(getcoun => {
                  if (getcoun['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');
                    this.update_btn_btn = false;
                    this.reset_all();
                    this.get_tab_hawb();
                  }
                  else {
                    this.toastr.errorToastr(getcoun['message'][0], 'Failed');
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
}