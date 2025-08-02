  import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
  import { FormBuilder, FormGroup, Validators } from '@angular/forms';
  import { ToastrManager } from 'ng6-toastr-notifications';
  import { PopupManager } from 'ng6-popup-boxes';
  import { OperationServiceService } from '../../services/operation-service.service';
  import { ExcelService } from '../../excel.service';
  import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
  import { Inject, Injectable } from '@angular/core';
  import { Router } from '@angular/router'
  import { ActivatedRoute } from '@angular/router';
  import swal from 'sweetalert';
  import { DatePipe } from '@angular/common';
  import{ReportServiceService}from '../../services/report-service.service'

  @Component({
    selector: 'app-samplesales',
    templateUrl: './samplesales.component.html',
    styleUrls: ['./samplesales.component.scss']
  })
  export class SamplesalesComponent implements OnInit {
    @ViewChild('clientModal') clientModal: any;
  @ViewChild('fromnameModal') fromnameModal: any;
  @ViewChild('tonameModal') tonameModal: any;
   @ViewChild('AddClient') AddClient: any;
    @ViewChild('classicModal') classicModal: any;
    @ViewChild('classic') classic: any;
    @ViewChild('charge') charge: any;
    @ViewChild('invoice') invoice: any;
    @ViewChild('btn_print') btn_print: any
    @ViewChild('Billing_Client') Billing_Client: any;
    @ViewChild('des_f') des_f: any;
    @ViewChild('unit_name1') unit_name1: any;
    @ViewChild('blling_branch_f') blling_branch_f: any;
    @ViewChild('blling_client_f') blling_client_f: any;
    @ViewChild('del_t_f') del_t_f: any;
    @ViewChild('payment_f') payment_f: any;
    @ViewChild('ciy_f') ciy_f: any;
    @ViewChild('consi_f') consi_f: any;
    @ViewChild('del_ty') del_ty: any;
    @ViewChild('ser_f') ser_f: any;
    @ViewChild('consor_f') consor_f: any;
    @ViewChild('cityy_ff') cityy_ff: any;
    @ViewChild('cd_no_f') cd_no_f: ElementRef;
    @ViewChild('wwantStickers') wwantStickers: ElementRef;
    @ViewChild('rec_pin_ff') rec_pin_ff: ElementRef;
    @ViewChild('rec_mbl_ff') rec_mbl_ff: ElementRef;
    
    organization: any;
    billingbranch: any;
    billing: any
    paymode: any
    desloc: any;
    servicetype: any;
    doc: any;
    valForm: FormGroup;
    tonameForm:FormGroup;
    user_details: any;
    bill: any;
    billingclient: any=[];
    currency: any;
    searchType: string;
    awb_no: any;
    awbType:any;
    disAblenname: boolean;
    isAdmin: boolean = false;
    CheckOneTimeCustomer:string='credit';
    ClientSetUpName=''
    client_accno = {
      originCode: -1,
      originName: undefined,
      flag: 1
    }
    item = {
      invoiceNumber: undefined,
      pointId: undefined,
      clientId: undefined,
      branchId: undefined,
      createdBy: undefined,
    }
    hawb_invs = {
      invoiceId: -1,
      invoiceNumber: undefined,
      flag: 2,
      pointId: undefined
    }
    invoiceid_details = {
      invoiceId: undefined
    }
    print_pdf = {
      invoiceNumber: undefined,
      mawb: -1,
      flag1:0
    }
    print_pdf1 = {
      invoiceNumber: undefined,
      mawb:-1,
      client_id:undefined,
 
     


}
  
    volumet_btn: boolean;
    transit_name: any;
    origin_cal: any;
    volumeForm: FormGroup;
    btn: string;
    volumetric: any;
    volumetric_invoiceid: any;
    inv_id: any;
    invoicenumber: any;
    volume: any;
    vol_total: any;
    del_id: any;
    invdetail: any;
    invForm: FormGroup;
    addcharge: any;
    charge_btn: boolean;
    ChargeForm: FormGroup;
    chargr_cal: number;
    rate_kg: any;
    grand_amt: number;
    frieht_amt: number;
    loc: any;
    today = new Date();
    date: any
    inv_ids: any;
    inv_num: any;
    get_m_point_origin_branch: any;
    check_bill: any;
    client_name: any;
    client_id: any;
    desloc_f: any;
    dest_id: any;
    dest_name: any;
    bill_fil: any;
    origin_id: any;
    total_amt: number;
    inv_load: boolean;
    hawbtab: any;
    rowFilter: any;
    clientphp: any;
    rate_per_k: number;
    fsc: any;
    totchar: any;
    save_spin: boolean;
    update_btn_btn: boolean;
    update_spin: boolean;
    update_btn: boolean;
    rate_get_kg: Object;
    fsc_fuel: any;
    dispatch: Object;
    hawbtable:{ branch: any; fromDate: string; toDate: string; hawbno: string; clientId: string; };
    dup_inv: any;
    want_alphabet: any;
    staffdata: any;
    client_namee:any;
    billing_det: any;
    print_pdff_st: any;
    unit_name: any;
    clientt: any;
    getalphabet: Object;
    get_alpha: Object;
    network_type:string='other';
    country: Object;
   // country: any[] = [];
    total_volWeight: any=0;
    clientSelected: boolean;
    senderName: any;
    senderMobile: any;
    originName: any;
    userType: any;
    userName: any;
    clientId: any;
    billingClientValue: any;
    mobileno_fetch:any;
    ph_no: any;
    tempclient: any;
    client_id_from_select: any;
    user_details_1: any;
    organization_id: any;
    ip_origin_country: any;
    ip_destination_country: any;
    deslocdd: Object;
    deslocddSS: any;
    filteredBillingClient: any;
    billing_client_cash: any;
    bill_client: any;
    rowFilterr: any;
   
    rowFilterrr: Object;
    receiver_details: any;
    
  
    constructor(public service: OperationServiceService,public Rservice: ReportServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
      @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router, public datepipe: DatePipe) {
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.SelectedUserDetails=JSON.parse(sessionStorage.getItem("balaji_data"))


      this.date = this.datepipe.transform(this.today, 'yyyy-MM-dd');
      this.valForm = fb.group({
        
        'invoiceNumber': [null], 'originId': [null], 'senderName': [null],
        'senderMobile': [null], 'senderAddress': [null], 'receiverName': [null],
        'receiverMobile': [null], 'receiverAddress': [null], 'invoiceDate': [this.date], 'invoiceValue': [null],
        'serviceType': [null], 'documentTypeIdString': [null], 'currencyId': [null], 'createdBy': [null],
        'paymentMode': [null], 'chargableWt': [0], 'fscAmt': [0], 'oriCountryId': [null], 
        'holdReason': [null], 'holdStatus': [null], 'senderState': [null], 'receiverState': [null],
        'clientId': [Validators.required], 'transitTypeId': [null], 'cgst': [0], 'sgst': [0],
        'igst': [0], 'sender_pincode': [null], 'receiver_pincode': [null], 'insurancePercentage': [null],
        'dnNo': [null], 'ewayBillNo': [null], 'ratePerKg': [0], 'referenceNo': [null], 'insuranceAmt': [null],
        'totalBox': [null], 'totalBag': [null], 'deliveryType': [null], 'receiverMail': [null],
        'senderMail': [null], 'freightAmount': [0], 'freightAmountString': [null], 
        'deliveryAreaId': [null], 'totalCarton': [null], 'bookingName': [null], 'totalWeight': [null],
        'dutyAmt': [0], 'otherCharge1': [0], 'grandTotal': [0], 'desCountryName': [null], 'manualWt': [0],
        'trfZipCode': [null], 'forwarderNo': [null], 'forwarderName': [null], 'vender': [null], 'ForwardTo': [null],
        'item_invoice_no': [''], 'totalQty': [null], 'organizationId': [null], 'parentOriginId': [null], 'edddate': [null],
        'volumetricWt': [0], 'dutyReason': [null], 'senderAccNo': [null], 'receiverAccNo': [null], 'manifest_date': [this.date], 
        'manifest_no': [null], 'otherAmt': [null], 'fscAm': [null],
        'staff_Name': [null],'tariff_pickup_from': [null],'shipping_inv_1':[null],
        'shipping_inv_2':[null],'weight_to_add':[null],'want_sticker':['NO'],
        'receiver_department':[null],'receiver_company_name':[null],
       'payment_date':[null],'parentOriginId1':[null],
        'fromDate':[''],
        'toDate':[''],
        'from_Awb':[''],
        'to_Awb':[''],
        'client_id':[''],
        'awb_type':[null],
        'vendor_name': [null],
        //'awb_type':[''],
        'itemName': ['', [Validators.maxLength(100)]],
       'remarks':['', [Validators.maxLength(300)]],
       'senderemail':[null],
       'receiveremail':[null],
       'ph_no':[null],
       'name':[null],
       'Billing_Client_data':[''],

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
      this.get_clientttt()

    }
    reset_serch() {
      if (this.searchType == 'Manual_CD') {
        if (this.awb_no == 0) {
          this.valForm.controls['invoiceNumber'].setValue(this.awb_no[0].awbNo)
        }

      }
      else if (this.searchType == 'Auto_CD') {
        this.valForm.controls['invoiceNumber'].setValue('')
      }
    }
    isCashSelected = false;
    isCreditSelected = false;
    ngOnInit() {
    
      //this.userType =this.SelectedUserDetails[0].userType || 'customer';
      this.userType = this.SelectedUserDetails[0].userType; // 'ORIGIN' or 'Customer'
this.userName = this.SelectedUserDetails[0].clientName;
this.originName = this.SelectedUserDetails[0].originName;
this.clientId = this.SelectedUserDetails[0].clientId; // For Customer, this is relevant
this.user_details_1=JSON.parse(sessionStorage.getItem('balaji_data'))


       this.get_table_name();
       this.get_country();
      // this.getduplicate();
      this.update_btn_btn = true;
      this.btn = "2";
      this.searchType = 'Manual_CD'
      this.valForm.controls['invoiceDate'].setValue(this.date);
      this.valForm.controls['manifest_date'].setValue(this.date);
      // this.valForm.controls['organizationId'].setValue(1);
      this.valForm.controls['originId'].setValue(this.SelectedUserDetails[0].originId)
      this.valForm.controls['currencyId'].setValue(2)
      // this.valForm.controls['organizationId'].setValue(3)
      this.valForm.controls['paymentMode'].setValue('CREDIT');
      this.valForm.controls['payment_date'].setValue(new Date().toISOString().split('T')[0]);
      // this.valForm.get('oriCountryId').setValue("1")
      this.valForm.get('transitTypeId').setValue("20$SURFACE")
     // this.valForm.get('chargableWt').setValue(0)
      this.valForm.get('fscAmt').setValue(0)
      this.valForm.get('sgst').setValue(0)
      this.valForm.get('cgst').setValue(0)
      this.valForm.get('igst').setValue(0)
      this.valForm.get('dutyAmt').setValue(0)
      this.valForm.get('ratePerKg').setValue(0)
      this.valForm.get('freightAmount').setValue(0)
      this.valForm.get('otherCharge1').setValue(0)
      this.valForm.get('totalWeight').setValue('0.250')
      this.valForm.get('totalWeight').setValue('0.250')
      
      this.valForm.get('grandTotal').setValue(0)
      this.valForm.get('manualWt').setValue(0)
      this.valForm.get('manifest_date').setValue(this.date)
      // this.valForm.get('clientId').setValue(this.ClientSetUpName)
      // console.log(this.ClientSetUpName + " ClientSetUpName")
      this.disAblenname = true
      this.charge_btn = false
      this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
      this.valForm.controls['documentTypeIdString'].setValue('DOCUMENTS')
      
      this.valForm.controls['deliveryType'].setValue('AT SITE')
      this.valForm.controls['bookingName'].setValue(this.SelectedUserDetails[0].userName)
      this.valForm.get('parentOriginId').setValue(this.SelectedUserDetails[0].originId)
      this.valForm.get('parentOriginId1').setValue(this.SelectedUserDetails[0].originId)
      
      this.get_billing(-1,-1);
      setTimeout(() => {
        this.cd_no_f.nativeElement.focus();
      }, 1000);

      this.get_organization();
      this.get_billing_branch(this.SelectedUserDetails[0].pointId);
      this.get_country_billing(this.SelectedUserDetails[0].pointId);
      this.get_paymode();
    //  this.get_deslocation();
      this.get_service();
      this.get_doc_type();
      this.get_currency();
      this.get_tab_hawb();
      this.get_dispatch();
      this.commercial_get_m_point_origin_branch();
      this.getstaff();
      this.get_branch();
      if (this.userType === 'ORIGIN') {
        // For 'ORIGIN' (Admin), show all billing clients and use `originName`
       // this.billingClientValue = this.userName;  // Set the input value to originName for admins
        this.billingclient = this.getAllBillingClients(); 
       // this.billing_client_cash=this.getAllBillingClients(); 
         // Show all clients
      } else if (this.userType === 'Customer') {
        // For 'Customer', show only the client associated with the `clientId` and use `userName`
        this.billingClientValue = this.userName;  // Set the input value to userName for customers
        this.billingclient = this.getFilteredBillingClientsByClientId(this.clientId);

        this.clientId = this.SelectedUserDetails[0].clientId; 
        this.tempclient=this.clientId;
        console.log(this.tempclient)
        console.log('this.tempclient')
        
      
         // Show the respective client only
      }
    
      console.log(this.billingclient)
      console.log('billingclient')
      this.update_btn = false;
    }


    // Function to get all billing clients
getAllBillingClients() {
  return this.billingclient;  // Assuming billingclient contains the list of all clients
}
getUserType() {
  // Simulating an API response (replace with actual API call)
  setTimeout(() => {
    this.userType = 'customer';  // Set dynamically from API
    console.log('User Type:', this.userType);  // Debugging
  }, 1000);
}
// Function to filter billing clients by clientId for customers
getFilteredBillingClientsByClientId(clientId: number) {
  if(this.billingclient.length>0){
    return this.billingclient.filter(client => client.clientId === clientId);

  }
  else{
    return [];
  }
}


// onBillingClientChange() {
 

//  this.client_bill_search(this.billingClientValue);
    
//   this.get_AWB_no_manual();
//   this.get_client_details();
//  //this.get_country_billing(pointid)

// }

  // onBillingClientChange() {
  //   if (this.Billing_Client === '1') {
    
  //     this.billingclient = this.billingclient.filter(client => client.clientId === 'CASHBOOKING');
  //     console.log('hhxhchzcjzjcjcjkjkcnvjnkcv',this.billingclient)
  //   } else {

  //     this.billingclient =[];
  //     console.log('uuuuuuuuuuuuuuuuuuuuuuu',this.billingclient)
  //   }
  // }


populateSenderFields() {
  if (this.billing_det && this.billing_det.length > 0) {
    const clientData = this.billing_det[0];
    this.valForm.controls['senderName'].setValue(clientData.senderName);
    this.valForm.controls['senderMail'].setValue(clientData.sender_city);
    this.valForm.controls['senderAddress'].setValue(clientData.senderAddress);
    this.valForm.controls['senderMobile'].setValue(clientData.senderMobile);
    this.valForm.controls['sender_pincode'].setValue(clientData.sender_pincode);
    
    // Optionally, populate receiver fields as well if needed:
    // this.valForm.controls['receiverName'].setValue(clientData.senderName);
    // this.valForm.controls['receiverMail'].setValue(clientData.sender_city);
    // this.valForm.controls['receiverAddress'].setValue(clientData.senderAddress);
    // this.valForm.controls['receiverMobile'].setValue(clientData.senderMobile);
    // this.valForm.controls['receiver_pincode'].setValue(clientData.sender_pincode);
  }
}

    get_table_name(){
      this.service.get_table_name().subscribe(data => {
        this.clientt = data;
        console.log(' this.clientt', this.clientt)
      
           
    })
    }
    // get_wantalpha() {
    //   // this.bill = this.user_details[0].pointId
    //   this.service.get_alpha(this.valForm.value.vendor_name).subscribe(data => {
        
    //     this.get_alpha = data;
    //     console.log('this.get_alpha',this.get_alpha)
  
    //   })
    // }
    get_wantalpha() {
      this.valForm.patchValue({ awb_type: '' }); 
    
      this.service.get_alpha(this.valForm.value.vendor_name).subscribe(data => {
        this.get_alpha = data;
        console.log('AWB Type Options:', this.get_alpha);
      });
    }
    
    // getstaff() {
    //   this.service.get_staff().subscribe(getcoun => {
    //     this.staffdata = getcoun;
        

    //   })
    // }
      getstaff() {
      this.Rservice.getEmployee().subscribe(getcoun => {
        this.staffdata = getcoun;
        

      })
    }
    
    focusChange(){
      if(this.ClientSetUpName==''){
        setTimeout(() => {
          this.valForm.controls['clientId'].setValue('')
        }, 100);
      }
    
    }
    //get
    get_organization() {
      this.service.get_organization().subscribe(data => {
        this.organization = data;
      })
    }
    rowclick=-1;
    ChangeColor(inx){
      this.rowclick=inx
    }
  

    branch:any;
    get_branch() {
      this.service.get_origin_branch().subscribe(data => {
        this.branch = data
        console.log('s', this.branch)

      })
    }
    get_billing_branch(pointid) {
      this.service.get_billing_branch(pointid).subscribe(data => {
        this.billingbranch = data;
        
      })
    }
    get_country_billing(pointid) {
      this.service.getpayment_country(this.SelectedUserDetails[0].pointId).subscribe(data => {
        this.billing = data;
      

      })
    }
  
    id_bill(id) {
      if (id) {
        this.bill_fil = this.billing.filter(d => d.originName == id)
        this.origin_id = this.bill_fil[0].originId
        console.log(this.origin_id + "this.origin_id")
      }
    }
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
    // get_deslocation() {
    //   this.service.get_des_loc().subscribe(data => {
    //     this.desloc = data;
    //   })
    // }
    get_deslocation() {
      //this.valForm.patchValue({ awb_type: '' }); 
    
    
      this.service.get_des_loca(this.valForm.value.oriCountryId).subscribe(data => {
        console.log("fffffffffffff",this.valForm.value.oriCountryId)
        this.deslocdd = data;
        console.log('AWB Type Options:', this.desloc);
      });
    }
    get_deslocationSS() {
    
      const selectedCountryName = this.valForm.value.desCountryName;
      console.log('Selected country name from form:', selectedCountryName);
    
      if (!this.country || !Array.isArray(this.country)) {
        console.error('Country list is not initialized or not an array:', this.country);
        return;
      }
    
      const selectedCountry = this.country.find(
        c => c.countryName === selectedCountryName
      );
      console.log('Matched country object:', selectedCountry);
    
      if (selectedCountry && selectedCountry.oriCountryId) {
        const oriCountryId = selectedCountry.oriCountryId;
    
        this.service.get_des_loca(oriCountryId).subscribe({
          next: data => {
            this.deslocddSS = data;
            console.log('AWB Type Options:', this.deslocddSS);
          },
          error: err => {
            console.error('Error fetching destination locations:', err);
          }
        });
      } else {
        console.warn('Selected country not found or oriCountryId is missing');
      }
    }
    
    

 
  
   
    get_country() {
      this.service.get_country_sel().subscribe(data => {
        this.country = data;
        console.log(data)
        this.valForm.controls['oriCountryId'].setValue(this.country[0].oriCountryId);
        this.get_deslocation();
        console.log('country1111111')
      })
    }
    // get_country() { 
    //   this.service.get_country_sel().subscribe(response => {
    //     console.log("API Response:", response);
   
      
    //     if (Array.isArray(response) && response.length > 0) {  
    //       this.country = response;
    //       console.log("Country List:", this.country);
    
  
    //       this.valForm.controls['oriCountryId'].setValue(this.country[0].oriCountryId);
    //     } else {
    //       console.warn("No country data received");
    //       this.country = []; 
    //     }
    //   }, error => {
    //     console.error("Error fetching country data:", error);
    //     this.country = [];
    //   });
    // }
    
    
    des_id(id) {
      if (id) {
        this.desloc_f = this.deslocddSS.filter(d => d.locationId == id)
        console.log(this.desloc_f)
        if(this.desloc_f.length>0){
          this.dest_id = this.desloc_f[0].locationId
          this.dest_name = this.desloc_f[0].locationName
          this.valForm.controls['receiverMail'].setValue(this.desloc_f[0].locationName);

         
        }
      
      }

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
    get_billing(point,organization) {
      // this.bill = this.SelectedUserDetails[0].pointId, this.valForm.value.organizationId
      this.service.get_billing_client(point, organization).subscribe(data => {
        this.billingclient = data;
      })
    }
    // get_billingClient(point,) {
    //   // this.bill = this.SelectedUserDetails[0].pointId, this.valForm.value.organizationId
    //   this.service.get_billing_client(this.SelectedUserDetails[0].pointId, this.SelectedUserDetails[0].organizationId).subscribe(data => {
    //     this.billingclient = data;
    //   })
    // }
    MasterPaymentModeOfCLient:any;

    client_bill_search(id) {
      this.ClientSetUpName = id;
      console.log("Selected ID:", id); // Improved console log
  
      if (id && this.billingclient.length >0) {
        // Filter billingclient to match the provided ID
        this.check_bill = this.billingclient.filter(d => String(d.originName).trim().toLowerCase() == String(id).trim().toLowerCase());
        console.log('Filtered Bill:', this.check_bill);
  
        if (this.check_bill.length > 0) {
          // Extract data from the first match
          this.client_id = this.check_bill[0].originId;
          this.client_name = this.check_bill[0].originName;
          this.fsc = this.check_bill[0].fsc_amt;
          this.unit_name = this.check_bill[0].originNameCli;
  
          // Update the form control with the unit_name value
          this.valForm.controls['parentOriginId'].setValue(this.unit_name);
        } else {
          console.log("No matching billing client found.");
        }
      } else {
        console.log("No ID provided.");
      }
      if (this.AllMasterClient) {
        const choosenClient = this.AllMasterClient.filter(d => String(d.originName).trim().toLowerCase() == String(id).trim().toLowerCase())
        console.log(choosenClient)
        console.log('choosenClient')
        if (choosenClient.length > 0) {
          console.log("fdsfsd")
          this.getClientBasedOnUnitName(choosenClient[0].branchName)
          this.client_id_from_select=choosenClient[0].originId;
          this.valForm.get('parentOriginId').setValue(choosenClient[0].branchName)
          this.valForm.get('organizationId').setValue(choosenClient[0].organizationId)
          const checkdesloc = this.desloc.filter(d => String(d.locationName).toLowerCase().trim() == String(choosenClient[0].clientCity).toLowerCase().trim())
          console.log(checkdesloc)
          console.log("checkdesloc")
          if (checkdesloc.length > 0) {
            // this.valForm.get('deliveryArea/Id').setValue(checkdesloc[0].locationName)
          }
  
        } else {
          console.log("fdsfsd1" + "123")
  
        }
        // }else{
        //   this.valForm.get('parentOriginId').setValue("")
        //   this.valForm.get('deliveryAreaId').setValue("")
        // }
      }
  

    }

    get_client_assign(id){
     console.log(id)
     console.log('111')
     if (id && this.billing_client_cash.length >0) {
      // Filter billingclient to match the provided ID
      this.bill_client= this.billing_client_cash.filter(d => String(d.originName).trim().toLowerCase() == String(id).trim().toLowerCase());
      console.log('Filtered Bill:', this.check_bill);

      if (this.bill_client.length > 0) {
        // Extract data from the first match
        this.client_id = this.bill_client[0].originId;
        this.client_name = this.bill_client[0].originName;
    
      } else {
        console.log("No matching billing client found.");
      }
    } else {
      console.log("No ID provided.");
    }
    if (this.AllMasterClient) {
      const choosenClient = this.AllMasterClient.filter(d => String(d.originName).trim().toLowerCase() == String(id).trim().toLowerCase())
      console.log(choosenClient)
      console.log('choosenClient')
      if (choosenClient.length > 0) {
        console.log("fdsfsd")
        this.getClientBasedOnUnitName(choosenClient[0].branchName)
        this.client_id_from_select=choosenClient[0].originId;
        this.valForm.get('parentOriginId').setValue(choosenClient[0].branchName)
        this.valForm.get('organizationId').setValue(choosenClient[0].organizationId)
        const checkdesloc = this.desloc.filter(d => String(d.locationName).toLowerCase().trim() == String(choosenClient[0].clientCity).toLowerCase().trim())
        console.log(checkdesloc)
        console.log("checkdesloc")
        if (checkdesloc.length > 0) {
          // this.valForm.get('deliveryArea/Id').setValue(checkdesloc[0].locationName)
        }

      } else {
        console.log("fdsfsd1" + "123")

      }
      // }else{
      //   this.valForm.get('parentOriginId').setValue("")
      //   this.valForm.get('deliveryAreaId').setValue("")
      // }
    }

    }
    get_currency() {
      this.service.get_currency().subscribe(data => {
        this.currency = data;
      })
    }
    rate_get() {
      const gotwt1:number = Number(this.valForm.value.totalWeight)
      const gotwt2:number = Number(this.valForm.value.volumetricWt)
      const gotwt:number  =Math.max(gotwt1,gotwt2)
      // const gotwt:number = Number(this.valForm.value.volumetricWt)


      if(this.valForm.value.parentOriginId=='SHAKTHI COURIER'){
        // if(gotwt<=3 && String(this.valForm.value.awb_type).toUpperCase().trim().includes('DTDC')){
        //   this.valForm.get('documentTypeIdString').setValue('DOCUMENTS')

        // }else{
        //   this.valForm.get('documentTypeIdString').setValue('NON_DOCUMENTS')

        // }
      }
      // else{
      //   if(gotwt<=2){
      //     this.valForm.get('documentTypeIdString').setValue('DOCUMENTS')

      //   }else{
      //     this.valForm.get('documentTypeIdString').setValue('NON_DOCUMENTS')

      //   }
      // }
      if(this.valForm.value.transitTypeId){
        this.service.rate_get(this.client_id, this.origin_id, this.dest_id, this.valForm.value.transitTypeId.split('$')[0], this.valForm.value.documentTypeIdString, this.valForm.value.paymentMode, Number(this.valForm.value.chargableWt),this.valForm.value.awb_type,this.valForm.value.oriCountryId,this.valForm.value.desCountryName,this.valForm.value.senderMail).subscribe(data => {
          this.rate_get_kg = data['data'];
          if(data['data']){
            if(data['data'].length >0){
    
          
              if(this.rate_get_kg[0][0] == '0'){
                this.fsc_fuel = 0
                // this.valForm.controls['ratePerKg'].setValue(0);
                if(Number(this.valForm.value.chargableWt)>2){
                  this.frieht_amt = Math.ceil(Number(this.valForm.value.chargableWt))  * Number(this.valForm.value.ratePerKg)

                }else{
                  this.frieht_amt = Number(this.valForm.value.chargableWt)  * Number(this.valForm.value.ratePerKg)

                }
                this.valForm.controls['freightAmount'].setValue(this.frieht_amt);
             
                //shipment_weight this.valForm.controls['fscAmt'].setValue(Number(this.frieht_amt) * Number(this.fsc_fuel / 100))
                this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherCharge1)
                this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
                this.valForm.controls['cgst'].setValue(Number(this.total_amt*0.09).toFixed(2));
                this.valForm.controls['sgst'].setValue(Number(this.total_amt*0.09).toFixed(2));
                this.grand_amt = Number(this.total_amt) + Number(this.valForm.value.cgst) + Number(this.valForm.value.sgst) + Number(this.valForm.value.igst)
                if(this.valForm.value.billingclient=='1129' || this.valForm.value.billingclient=='1197' ){
                  this.valForm.controls['grandTotal'].setValue(Math.round(this.grand_amt));
                }else{
                  this.valForm.controls['grandTotal'].setValue(this.grand_amt.toFixed(2));
                }
              }
              else{
                if(data['data'][0]['slap_rate_type_UOM']=='KGS'){
                  
                  console.log("check check "+data['data'][0]['slap_rate_type_UOM'] )
                  this.fsc_fuel = this.rate_get_kg[0].fsc
                  this.valForm.controls['ratePerKg'].setValue(this.rate_get_kg[0].min_rate_per_shipment);
                  this.frieht_amt = Number(this.valForm.value.ratePerKg)
                  this.valForm.controls['freightAmount'].setValue(this.frieht_amt);
                  this.valForm.controls['fscAmt'].setValue(Number(this.frieht_amt) * Number(this.fsc_fuel / 100))
                  this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherCharge1)
                   this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
                  this.grand_amt = Number(this.total_amt) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst) + Number(this.valForm.value.igst)
                  if(this.valForm.value.billingclient=='1129' || this.valForm.value.billingclient=='1197'){
                    this.valForm.controls['grandTotal'].setValue(Math.round(this.grand_amt));
                  }else{
                    this.valForm.controls['grandTotal'].setValue(this.grand_amt.toFixed(2));
                  }
              
                  if (this.rate_get_kg[0].state_id == 1) {
                    this.valForm.controls['cgst'].setValue((this.valForm.value.dutyAmt * 9 / 100).toFixed(2))
                    this.valForm.controls['sgst'].setValue((this.valForm.value.dutyAmt * 9 / 100).toFixed(2))
                    this.valForm.controls['igst'].setValue('')
                  }
                  else {
                    this.valForm.controls['igst'].setValue((this.valForm.value.dutyAmt * 18 / 100).toFixed(2))
                    this.valForm.controls['cgst'].setValue('')
                    this.valForm.controls['sgst'].setValue('')
                  }
                }else if(data['data'][0]['slap_rate_type_UOM']=='PER'){
                  this.fsc_fuel = this.rate_get_kg[0].fsc
                  this.valForm.controls['ratePerKg'].setValue(this.rate_get_kg[0].min_rate_per_shipment);
                  if(Number(this.valForm.value.chargableWt)>2){
                    this.frieht_amt = Math.ceil(Number(this.valForm.value.chargableWt))  * Number(this.valForm.value.ratePerKg)
  
                  }else{
                    this.frieht_amt = Number(this.valForm.value.chargableWt) * Number(this.valForm.value.ratePerKg)
  
                  }
                  this.valForm.controls['freightAmount'].setValue(this.frieht_amt);
                  this.valForm.controls['fscAmt'].setValue(Number(this.frieht_amt) * Number(this.fsc_fuel / 100))
                  this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherCharge1)
                   this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
                  this.grand_amt = Number(this.total_amt) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst) + Number(this.valForm.value.igst)
                  if(this.valForm.value.billingclient=='1129' || this.valForm.value.billingclient=='1197'){
                    this.valForm.controls['grandTotal'].setValue(Math.round(this.grand_amt));
                  }else{
                    this.valForm.controls['grandTotal'].setValue(this.grand_amt.toFixed(2));
                  }
                  if (this.rate_get_kg[0].state_id == 1) {
                    this.valForm.controls['cgst'].setValue((this.valForm.value.dutyAmt * 9 / 100).toFixed(2))
                    this.valForm.controls['sgst'].setValue((this.valForm.value.dutyAmt * 9 / 100).toFixed(2))
                    this.valForm.controls['igst'].setValue('')
                  }
                  else {
                    this.valForm.controls['igst'].setValue((this.valForm.value.dutyAmt * 18 / 100).toFixed(2))
                    this.valForm.controls['cgst'].setValue('')
                    this.valForm.controls['sgst'].setValue('')
                  }
                }else{
                  this.valForm.controls['igst'].setValue((this.valForm.value.dutyAmt * 18 / 100).toFixed(2))
                  this.valForm.controls['cgst'].setValue('')
                  this.valForm.controls['sgst'].setValue('')
                }
              
              } 
            }
          }
        
        })
      }
  
    
    }
   

    get_AWB_NO() {
      if (this.searchType = 'Auto_CD') {
        this.service.get_hawb_auto(this.SelectedUserDetails[0].pointId, this.client_id).subscribe(data => {
          this.awb_no = data;
          this.valForm.controls['invoiceNumber'].setValue(this.awb_no[0].awbNo)
          this.inv_id = this.awb_no[0].invoiceId
          
        })
      }

    }
    get_AWB_no_manual() {
      console.log(this.SelectedUserDetails[0])
      console.log("this.SelectedUserDetails[0]")
      if (this.searchType = 'Manual_CD') {
        if(this.valForm.value.invoiceNumber &&  this.client_id){
          this.item.invoiceNumber = this.valForm.value.invoiceNumber
          this.item.clientId = this.client_id
          this.item.branchId =this.SelectedUserDetails[0].originId
          this.item.createdBy = Number(this.SelectedUserDetails[0].userId)
          this.item.pointId = this.SelectedUserDetails[0].pointId
          this.service.desloc_invoice(this.item).subscribe(data => {
            if (data['message'][0] == 'SUCCESS') {
            }
            this.inv_id = data['message'][0]
          })
        }
      
      }
    }
  
    commercial_get_m_point_origin_branch() {
      this.service.commercial_get_m_point_origin_branch().subscribe(data => {
        this.get_m_point_origin_branch = data['data'];
      })
    }
    //disable_trxt
    disabled_billing() {
      if (this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'TO_PAY_CASH') {
        this.disAblenname = false
      }
      else {
        this.disAblenname = true
      }
    }

    //volumetric button disable
    volume_btn() {
      if (this.valForm.value.documentTypeIdString == 'DOCUMENTS') {
        this.volumet_btn = true
        this.valForm.value.volumetricWt.disable()
      }
      else {
        this.volumet_btn = false
        this.valForm.value.volumetricWt.enable()

      }
    }
    btnchange() {
      if (this.valForm.value.documentTypeIdString == 'DOCUMENTS') {
        this.volumet_btn = true
      }
      else {
        this.volumet_btn = false
      }
    }


    //consinor 
    // cash_edit() {
    //   if (this.valForm.value.paymentMode == 'CASH' || this.valForm.value.paymentMode == 'CREDIT') {
    //     if (this.valForm.value.freightAmountString == 'CONSIGNOR') {
    //       this.client_accno.originName = this.client_name
    //       this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
    //         const accno = data;
          
    //         this.valForm.controls['senderName'].setValue(accno[0].senderName);
    //         this.valForm.controls['senderAddress'].setValue(accno[0].senderAddress);
    //         this.valForm.controls['sender_pincode'].setValue(accno[0].sender_pincode);
    //         this.valForm.controls['senderMail'].setValue(accno[0].sender_city);
    //         this.valForm.controls['senderMobile'].setValue(accno[0].senderMobile);
    //         this.valForm.controls['senderState'].setValue(accno[0].salesStatus);
    //       })
    //     }
    //     else {
        
    //     }
    //   }
    //   else if (this.valForm.value.paymentMode == 'TO_PAY_CASH' || this.valForm.value.paymentMode == 'TO_PAY_CREDIT') {
    //     if (this.valForm.value.freightAmountString == 'CONSIGNEE') {
    //       this.client_accno.originName = this.client_name
    //       this.service.getClientAccNoBasedPayment(this.client_accno).subscribe(data => {
    //         const accno = data;
            
    //         this.valForm.controls['receiverName'].setValue(accno[0].senderName);
    //         this.valForm.controls['receiverAddress'].setValue(accno[0].senderAddress);
    //         this.valForm.controls['receiver_pincode'].setValue(accno[0].sender_pincode);
    //         this.valForm.controls['receiverMail'].setValue(accno[0].sender_city);
    //         this.valForm.controls['receiverMobile'].setValue(accno[0].senderMobile);
    //         this.valForm.controls['receiverState'].setValue(accno[0].salesStatus);
    //       })
    //     }
        
    //   }


    // }

    // actual wegt charge wt greaterthan calculation

  //validation
  invoice_valid_vol() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.classicModal.show();
      this.invoicenumber = this.valForm.value.invoiceNumber
    }
  }
  invoice_details_inv() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.invoice.show();
      this.invoicenumber = this.valForm.value.invoiceNumber
    }
  }
  invoice_charge_inv() {
    if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
      this.toastr.warningToastr('Enter AWB No');
    }
    else {
      this.charge.show();
      this.invoicenumber = this.valForm.value.invoiceNumber
    }
  }

    //volumteric wt cal 
    volm_cal_greater() {
      // Determine initial value for chargableWt based on totalWeight and volumetricWt
      if (Number(this.valForm.value.totalWeight) > Number(this.valForm.value.volumetricWt)) {
        this.valForm.controls['chargableWt'].setValue(this.valForm.value.totalWeight);
        if(this.valForm.value.awb_type != 'BLUE DART'){
          const chargableWt = Number(this.valForm.controls['totalWeight'].value);
          if (chargableWt > 2) {
            // Update chargableWt to the ceiling of volumetricWt
            // this.valForm.controls['chargableWt'].setValue(Math.ceil(this.valForm.value.totalWeight));
          }else{
            // this.valForm.controls['chargableWt'].setValue(Math.round(this.valForm.value.totalWeight));
  
          }
        }
       
      } else {
        this.valForm.controls['chargableWt'].setValue(this.valForm.value.volumetricWt);
        if(this.valForm.value.awb_type != 'BLUE DART'){

        const chargableWt = Number(this.valForm.controls['volumetricWt'].value);
        if (chargableWt > 2) {
          // Update chargableWt to the ceiling of volumetricWt
          // this.valForm.controls['chargableWt'].setValue(Math.ceil(this.valForm.value.volumetricWt));
        }else{
          // this.valForm.controls['chargableWt'].setValue(Math.round(this.valForm.value.volumetricWt));

        }
      }
      }
    
      // Check if chargableWt is set and meets the condition for recalculation
    
    }
    

    // volumetric
    get_volumetric() {
      this.volumeForm.controls['volRadio'].setValue('5000');
      this.service.get_volumetric(this.inv_id).subscribe(data => {
        this.total_volWeight = 0;
        this.volumetric = data;
       
        for(let i = 0; i < this.volumetric.length; i++){
          this.total_volWeight+=this.volumetric[i].volWeight;
         }
        this.invoicenumber = this.valForm.value.invoiceNumber
        this.volumeForm.controls['volWeight'].setValue(this.total_volWeight);
        this.valForm.controls['volumetricWt'].setValue(this.total_volWeight);
      })
    }
 
    insert_volumetric(item) {
      if (this.volumeForm.value.lenght == "" || this.volumeForm.value.lenght == null) {
        this.toastr.warningToastr('please select lenght')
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
        this.vol_total = this.volume / this.volumeForm.value.volRadio
        this.volumeForm.value.hawb = this.invoicenumber
        this.volumeForm.value.volRadio = this.volumeForm.value.volRadio
        this.volumeForm.value.invoiceId = this.inv_id
        this.volumeForm.value.volWeight = this.vol_total
        this.service.insert_volumetric(item).subscribe(data => {
          if (data['messageCode'] == '0000') {
            this.toastr.successToastr('Successfully Updated.', 'Success!');
            this.volumeForm.controls['volWeight'].setValue(this.vol_total);
            this.get_volumetric();
            this.reset_volume();
          }
          else {
            this.toastr.errorToastr('Failed');
          }
        })
      }
    }

    update_volumetric(item) {
      this.volume = this.volumeForm.value.lenght * this.volumeForm.value.width * this.volumeForm.value.height * this.volumeForm.value.pcs
      this.vol_total = this.volume / this.volumeForm.value.volRadio
      this.volumeForm.value.hawb = this.invoicenumber
      this.volumeForm.value.volRadio = this.volumeForm.value.volRadio
      this.volumeForm.value.invoiceId = this.inv_id
      this.volumeForm.value.volWeight = this.vol_total
      this.service.update_volumetric(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!')
          this.volumeForm.controls['volWeight'].setValue(this.vol_total);
          this.get_volumetric();
          this.reset_volume();
        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0]);
        }
      })
    }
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
                      this.vol_total = ''
                      this.get_volumetric();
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

    edit_volumetric(id) {
      this.btn = "1";
      this.volumeForm.controls['lenght'].setValue(id.lenght);
      this.volumeForm.controls['width'].setValue(id.width);
      this.volumeForm.controls['height'].setValue(id.height);
      this.volumeForm.controls['pcs'].setValue(id.pcs);
      this.volumeForm.controls['volID'].setValue(id.volID);
      this.del_id = id.volID
    }

    reset_volume() {
      this.btn = "2";
      this.volumeForm.controls['lenght'].setValue('');
      this.volumeForm.controls['width'].setValue('');
      this.volumeForm.controls['height'].setValue('');
      this.volumeForm.controls['pcs'].setValue('');
    }
    reset_volume_form() {
      this.btn = "2";
      this.volumeForm.reset()
      this.valForm.controls['volumetricWt'].setValue(this.total_volWeight);
      this.volm_cal_greater()
    }
    //volumetric

    // Invoice
    get_invoice_details() {
      this.invoiceid_details.invoiceId = this.inv_id
      this.service.get_invoice_details(this.invoiceid_details).subscribe(data => {
        this.invdetail = data;
        this.invoicenumber = this.valForm.value.invoiceNumber
      })
    }
    calculation() {
      this.invForm.value.insuranceAmt = this.invForm.value.invoiceValue * this.invForm.value.insurancePercentage / 100
      this.invForm.controls['insuranceAmt'].setValue(this.invForm.value.insuranceAmt)
    }
    insert_invoice_details(item) {
      this.invForm.value.invoiceId = this.inv_id
      this.service.insert_invoice_details(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_invoice_details();
          this.reset_invoice()
        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0],);
        }
      })
    }
    update_inv_details(item) {
      this.invForm.value.invoiceId = this.inv_id
      this.service.update_invoice_details(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_invoice_details();
          this.reset_invoice()
        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0],);
        }
      })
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
                      this.reset_invoice()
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
    reset_invoice() {
      this.btn = "2";
      this.invForm.reset()
    }
    // Invoice
  resett(){
    this.valForm.reset()
  }

    //CHARGE
    get_add_charge() {
      this.service.get_addcharge(this.inv_id).subscribe(data => {
        this.addcharge = data;
        this.invoicenumber = this.valForm.value.invoiceNumber
        if (this.addcharge) {
          this.valForm.controls['otherCharge1'].setValue(this.addcharge[0].vehicleCharge + this.addcharge[0].deliveryCharge + this.addcharge[0].pickupCharge + this.addcharge[0].odiCharge + this.addcharge[0].extraCharge + this.addcharge[0].awbCharge)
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
    insert_charge(item) {
      this.ChargeForm.value.createdBy = this.SelectedUserDetails[0].userId
      this.ChargeForm.value.invoiceId = this.inv_id
      this.service.insert_charge(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_add_charge()
          this.reset()
          this.charge_btn = true

        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0],);
        }
      })
    }
    update_add_charge(item) {
      this.ChargeForm.value.updatedBy = this.SelectedUserDetails[0].userId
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
    reset() {
      this.ChargeForm.reset()
    }
    //CHARGE

    get_CLIENTPHP() {
      this.service.get_CLIENTPHP().subscribe(data => {
        this.clientphp = data['data'];
      })
    }
    previous_staff_Name=''
    //billing details calculation
    //hawb insert 
    @ViewChild('doc_f')doc_f:ElementRef;
    
    insert_hawb(item) {
     
      
      console.log(this.valForm.value.staff_Name)
      this.previous_staff_Name=this.valForm.value.staff_Name
      // if(String(this.valForm.value.clientId).trim()=="COUNTER BOOKING" || String(this.valForm.value.clientId).trim()=="SHAKTHI-CASH BOOKING"){
      //   if (this.valForm.value.staff_Name == "" ||this.valForm.value.staff_Name == " " || this.valForm.value.staff_Name == null || this.valForm.value.staff_Name == undefined) {
      //     this.toastr.warningToastr('please select Staff Name')
      //     this.doc_f.nativeElement.focus();

      //     return;
      //   }
      // }
      if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
        this.toastr.warningToastr('please select AWB NO')
      }
      // else if (this.valForm.value.originId == " " || this.valForm.value.originId == null) {
      //   this.toastr.warningToastr('please select Billing Branch')
      //   this.blling_branch_f.nativeElement.focus();
      // }
      else if (this.valForm.value.clientId == "" || this.valForm.value.clientId == null) {
        this.toastr.warningToastr('please select Billing Client')
        this.blling_client_f.nativeElement.focus();
      }
      // else if (this.valForm.value.vendor_name == " " || this.valForm.value.vendor_name == null) {
      //   this.toastr.warningToastr('please select vendor Name')
      //  // this.blling_client_f.nativeElement.focus();
      // }
      
      // else if (this.valForm.value.awb_type == " " || this.valForm.value.awb_type == null) {
      //   this.toastr.warningToastr('please select AWB_Type')
      //  // this.blling_client_f.nativeElement.focus();
      // }
      else if (!this.valForm.value.vendor_name || this.valForm.value.vendor_name.trim() === "") {
        this.toastr.warningToastr('Please select Vendor Name');
        return;
      }
    
      else if (!this.valForm.value.awb_type || this.valForm.value.awb_type.trim() === "") {
        this.toastr.warningToastr('Please select AWB Type');
        return;
      }
    
      
      else if (this.valForm.value.want_sticker == " " || this.valForm.value.want_sticker == null) {
        this.toastr.warningToastr('please select Want Sticker')
        this.wwantStickers.nativeElement.focus();
      }
      else if (this.valForm.value.receiver_pincode == " " || this.valForm.value.receiver_pincode == null) {
        this.toastr.warningToastr('please select Receiver Pincode')
        this.rec_pin_ff.nativeElement.focus();
      }else if(String(this.valForm.value.receiver_pincode).length!=6){
        this.rec_pin_ff.nativeElement.focus();
        this.toastr.warningToastr('Receiver Pincode is not Correct')
      }
      else if (this.valForm.value.receiverMobile == " " || this.valForm.value.receiverMobile == null) {
        this.toastr.warningToastr('please select Receiver Mobile')
        this.rec_mbl_ff.nativeElement.focus();
      }else if(String(this.valForm.value.receiverMobile).length!=10){
        this.rec_mbl_ff.nativeElement.focus();
        this.toastr.warningToastr('Receiver Mobile is not Correct')
      }
      else if (this.valForm.value.parentOriginId1 == " " || this.valForm.value.parentOriginId == null) {
        this.toastr.warningToastr('please select Origin')
        this.unit_name1.nativeElement.focus();
      }
      else if (this.valForm.value.paymentMode == " " || this.valForm.value.paymentMode == null) {
        this.toastr.warningToastr('please select paymentMode')
        this.payment_f.nativeElement.focus();
      }
      else if (this.valForm.value.deliveryAreaId == " " || this.valForm.value.deliveryAreaId == null) {
        this.toastr.warningToastr('please select Deslocation')
        this.des_f.nativeElement.focus();
      }
      else if (this.valForm.value.transitTypeId == " " || this.valForm.value.transitTypeId == null) {
        this.toastr.warningToastr('please select Service Type')
        this.ser_f.nativeElement.focus();
      }
      else if (this.valForm.value.totalCarton == " " || this.valForm.value.totalCarton == null) {
        this.toastr.warningToastr('please select Total Pcs')
        this.del_ty.nativeElement.focus();
      }
      else if (this.valForm.value.totalWeight == " " || this.valForm.value.totalWeight == null) {
        this.toastr.warningToastr('please select Actual Wt ')
        this.del_t_f.nativeElement.focus();
      }
      else if (this.valForm.value.senderName == "" || this.valForm.value.senderName == null) {
        this.toastr.warningToastr('please select Consignor Name')
        this.consi_f.nativeElement.focus();
      }
      else if (this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null) {
        this.toastr.warningToastr('please select Consignor City ')
        this.ciy_f.nativeElement.focus();
      }
      else if (this.valForm.value.senderMobile == "" || this.valForm.value.senderMobile == null) {
        this.toastr.warningToastr('please Enter senderMobile ')
        this.ciy_f.nativeElement.focus();
      }
      else if (this.valForm.value.sender_pincode == "" || this.valForm.value.sender_pincode == null) {
        this.toastr.warningToastr('please Enter sender_pincode ')
        this.ciy_f.nativeElement.focus();
      }
      else if (this.valForm.value.receiverMail == "" || this.valForm.value.receiverMail == null) {
        this.toastr.warningToastr('please select Consignee City ')
        this.cityy_ff.nativeElement.focus();
      }
      else {
        this.save_spin = true
        this.valForm.value.deliveryAreaId = this.dest_id
       
        if(this.user_details_1[0].userType=='ORIGIN'){
          item.clientId=this.client_id_from_select;
         
         }
         else{
          this.valForm.value.clientId = this.tempclient;
        
       
         }
         item.organizationId=this.user_details_1[0].organizationId;
        // this.valForm.value.grandTotal = this.grand_amt
        this.valForm.value.createdBy = this.SelectedUserDetails[0].userId
        this.valForm.value.bookingName = this.SelectedUserDetails[0].userName
        this.valForm.value.deliveryAreaId = this.valForm.value.deliveryAreaId
        this.valForm.value.invoiceNumber = this.valForm.value.invoiceNumber
        this.valForm.value.chargableWt = this.valForm.value.chargableWt
        this.valForm.value.freightAmount = this.valForm.value.freightAmount
       // this.valForm.value.remarks = this.valForm.value.remarks
        this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
        this.valForm.value.totalBag = this.valForm.value.totalBag
        this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
        this.valForm.value.itemName = this.valForm.value.itemName
        this.valForm.value.insurancePercentage = this.invForm.value.insurancePercentage
        this.valForm.value.receiverMail = this.valForm.value.receiverMail
        this.valForm.value.senderNames = this.valForm.value.senderName
        this.valForm.value.remarks = this.valForm.value.remarks
        this.valForm.value.itemName = this.valForm.value.itemName
        this.valForm.value.sendermail = this.valForm.value.senderMail
      //  this.valForm.value.receivermail = this.valForm.value.receiverMail

        // console
        
        this.valForm.value.grandTotal = this.valForm.get('grandTotal').value
        this.valForm.value.createdBy = this.SelectedUserDetails[0].userId
        this.valForm.value.parentOriginId = this.origin_id
        
        this.valForm.controls['parentOriginId'].setValue(this.unit_name);
        this.service.insert_hawb(item).subscribe(data => {
          if (data['messageCode'] == '0000') {
            this.toastr.successToastr('Successfully Inserted.', 'Success!');
            this.save_spin = false;
            // this.reset_all();
            this.reset_all_clear();
            this.get_tab_hawb();
          }
          else {
            this.toastr.errorToastr('Failed');
            this.save_spin = false
          }
        },error=>{
          this.toastr.errorToastr(error['message'][0]);

        })
      }
    }
  
    update_hawb(item) {
      if(String(this.valForm.value.clientId).trim()=="COUNTER BOOKING" || String(this.valForm.value.clientId).trim()=="SHAKTHI-CASH BOOKING"){
        if (this.valForm.value.staff_Name == " " || this.valForm.value.staff_Name == null || this.valForm.value.staff_Name == undefined) {
          this.toastr.warningToastr('please select Staff Name')
          this.doc_f.nativeElement.focus();

          return;
        }
      }
      if (this.valForm.value.invoiceNumber == " " || this.valForm.value.invoiceNumber == null || this.valForm.value.invoiceNumber == undefined) {
        this.toastr.warningToastr('please select AWB NO')
      }
      else if (this.valForm.value.originId == " " || this.valForm.value.originId == null) {
        this.toastr.warningToastr('please select Billing Branch')
        this.blling_branch_f.nativeElement.focus();
      }
      else if (this.valForm.value.clientId == " " || this.valForm.value.clientId == null) {
        this.toastr.warningToastr('please select Billing Client')
        this.blling_client_f.nativeElement.focus();
      }
      else if (!this.valForm.value.vendor_name || this.valForm.value.vendor_name.trim() === "") {
        this.toastr.warningToastr('Please select Vendor Name');
        return;
      }
    
      else if (!this.valForm.value.awb_type || this.valForm.value.awb_type.trim() === "") {
        this.toastr.warningToastr('Please select AWB Type');
        return;
      }
      else if (this.valForm.value.want_sticker == " " || this.valForm.value.want_sticker == null) {
        this.toastr.warningToastr('please select Want Sticker')
        this.wwantStickers.nativeElement.focus();
      }
      else if (this.valForm.value.receiver_pincode == " " || this.valForm.value.receiver_pincode == null) {
        this.toastr.warningToastr('please select Receiver Pincode')
        this.rec_pin_ff.nativeElement.focus();
      }else if(String(this.valForm.value.receiver_pincode).length!=6){
        this.rec_pin_ff.nativeElement.focus();
        this.toastr.warningToastr('Receiver Pincode is not Correct')
      }
      else if (this.valForm.value.receiverMobile == " " || this.valForm.value.receiverMobile == null) {
        this.toastr.warningToastr('please select Receiver Mobile')
        this.rec_mbl_ff.nativeElement.focus();
      }else if(String(this.valForm.value.receiverMobile).length!=10){
        this.rec_mbl_ff.nativeElement.focus();
        this.toastr.warningToastr('Receiver Mobile is not Correct')
      }
      else if (this.valForm.value.parentOriginId == " " || this.valForm.value.parentOriginId == null) {
        this.toastr.warningToastr('please select Origin')
        this.unit_name.nativeElement.focus();
      }
      else if (this.valForm.value.paymentMode == " " || this.valForm.value.paymentMode == null) {
        this.toastr.warningToastr('please select paymentMode')
        this.payment_f.nativeElement.focus();
      }
      else if (this.valForm.value.deliveryAreaId == " " || this.valForm.value.deliveryAreaId == null) {
        this.toastr.warningToastr('please select Deslocation')
        this.des_f.nativeElement.focus();
      }
      else if (this.valForm.value.transitTypeId == " " || this.valForm.value.transitTypeId == null) {
        this.toastr.warningToastr('please select Service Type')
        this.ser_f.nativeElement.focus();
      }
      else if (this.valForm.value.totalCarton == " " || this.valForm.value.totalCarton == null) {
        this.toastr.warningToastr('please select Total Pcs')
        this.del_ty.nativeElement.focus();
      }
      else if (this.valForm.value.totalWeight == " " || this.valForm.value.totalWeight == null) {
        this.toastr.warningToastr('please select Actual Wt ')
        this.del_t_f.nativeElement.focus();
      }
      else if (this.valForm.value.senderName == "" || this.valForm.value.senderName == null) {
        this.toastr.warningToastr('please select Consignor Name')
        this.consi_f.nativeElement.focus();
      }
      else if (this.valForm.value.senderMail == "" || this.valForm.value.senderMail == null) {
        this.toastr.warningToastr('please select Consignor City ')
        this.ciy_f.nativeElement.focus();
      }
      // else if (this.valForm.value.receiverMail == "" || this.valForm.value.receiverMail == null) {
      //   this.toastr.warningToastr('please select Consignee City ')
      //   this.cityy_ff.nativeElement.focus();
      // }
      else {
      
        this.update_spin = true
        this.valForm.value.deliveryAreaId = this.dest_id
        this.valForm.value.clientId = this.client_id
        // this.valForm.value.grandTotal = this.grand_amt
        this.valForm.value.createdBy = this.SelectedUserDetails[0].userId
        this.valForm.value.bookingName = this.SelectedUserDetails[0].userName
        this.valForm.value.deliveryAreaId = this.valForm.value.deliveryAreaId

        this.valForm.value.invoiceNumber = this.valForm.value.invoiceNumber
        this.valForm.value.chargableWt = this.valForm.value.chargableWt
        this.valForm.value.freightAmount = this.valForm.value.freightAmount
        this.valForm.value.remarks = this.valForm.value.remarks
        this.valForm.value.transitTypeId = this.valForm.value.transitTypeId.split('$')[0]
        this.valForm.value.totalBag = this.valForm.value.totalBag
        this.valForm.value.volumetricWt = this.valForm.value.volumetricWt
        this.valForm.value.itemName = this.valForm.value.itemName
        this.valForm.value.insurancePercentage = this.invForm.value.insurancePercentage
        this.valForm.value.receiverMail = this.valForm.value.receiverMail
        this.valForm.value.senderNames = this.valForm.value.senderName
        this.valForm.value.grandTotal = this.valForm.get('grandTotal').value
        this.valForm.value.createdBy = this.SelectedUserDetails[0].userId
        this.valForm.value.parentOriginId = this.origin_id
        this.valForm.value.sendermail = this.valForm.value.senderMail
        this.valForm.value.receivermail = this.valForm.value.receiverMail
        this.service.insert_hawb(item).subscribe(data => {
          if (data['messageCode'] == '0000') {
            this.toastr.successToastr('Successfully Updated.', 'Success!');
        
            this.update_spin = false;
            // this.reset_all();          
            this.reset_all_clear();
            this.get_tab_hawb();
          }
          else {
            this.toastr.errorToastr('Failed');
            
            this.update_spin = false;
          }
        },error=>{
          this.toastr.errorToastr(error['error']['message'][0]);

        })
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
                      this.reset_all_clear();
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
    reset_all() {
      this.update_btn = false;
      this.update_btn_btn = true;
      this.router.navigate(['/']).then(() => { this.router.navigate(['/samplesales']); })
      // this.valForm.reset();
      // this.valForm.controls['originId'].setValue(this.SelectedUserDetails[0].originId)
      // this.valForm.controls['clientId'].setValue('');
      // this.valForm.controls['organizationId'].setValue(3)
      // this.valForm.controls['parentOriginId'].setValue('')
      // this.disAblenname = false
      // this.valForm.controls['paymentMode'].setValue('CREDIT');
      // this.valForm.controls['freightAmountString'].setValue('CONSIGNOR');
      // this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
      // this.valForm.controls['currencyId'].setValue(2)
      // this.valForm.controls['deliveryType'].setValue('AT SITE')
      // this.valForm.controls['invoiceDate'].setValue(this.date)
      // this.valForm.controls['bookingName'].setValue(this.SelectedUserDetails[0].userName)
      // this.valForm.controls['invoiceNumber'].setValue(null)
      // this.valForm.controls['oriCountryId'].setValue("1")
      // this.valForm.controls['dutyAmt'].setValue(0)
      // this.valForm.controls['otherCharge1'].setValue(0)
      // this.valForm.controls['desCountryName'].setValue("india")
      // this.valForm.controls['manualWt'].setValue(0)
      // this.valForm.controls['item_invoice_no'].setValue("");
      // this.valForm.controls['item_invoice_no'].setValue("");
      // this.valForm.controls['receiverMail'].setValue('');
      // this.valForm.controls['remarks'].setValue('')
      // this.valForm.controls['manifest_date'].setValue(this.date);



    }
    //print label
    print_hawb(flag) {
      this.print_pdf.invoiceNumber = this.valForm.value.invoiceNumber
      this.print_pdf.flag1 = flag
      this.service.print_hawb(this.print_pdf).subscribe(
        resGetWgt => {
          if (resGetWgt['messageCode'] == '0000') {

            window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
          }
        }
      )
    }
    st_lable(){
      this.print_pdf.invoiceNumber = this.valForm.value.invoiceNumber
      this.service.print_stLable(this.print_pdf).subscribe(
        resGetWgt => {
          if (resGetWgt['messageCode'] == '0000') {

            window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
          }
        }
      )
    }
    label() {
      this.print_pdf.invoiceNumber = this.valForm.value.invoiceNumber
      this.service.label(this.print_pdf).subscribe(resGetWgt => {
          if (resGetWgt['messageCode'] == '0000') {
            window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
          }
        }
      )
    }
    st_print() {
      this.print_pdff_st = {
        invoiceNumber:this.valForm.value.invoiceNumber,
        mawb: -1
      } ;
    
      this.service.get_st_print(this.print_pdff_st).subscribe(resGetWgt => {
          if (resGetWgt['messageCode'] == '0000') {
            window.open('http://45.118.160.218:8081/ExportFiles/' + resGetWgt['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
          }
        }
      )
    }
    updatefilter(event) {
      const val = event.target.value.toLowerCase();
      const temp = this.hawbtab.filter(function (data2) {
        return data2.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;

      });
      this.rowFilter = temp;

    }
    get_m_receiver_details_based_on_search(){
      
      
       
        this.service.get_m_receiver_details_based_on_search().subscribe(
          data =>{
           this.receiver_details=data['data'];
           this.rowFilterrr=this.receiver_details;
          });
    
      
        
    }
    updatemobile(event) {
      const val = event.target.value.toLowerCase();
      const temp = this.mobileno_fetch.filter(function (data3) {
        return data3.mobile_no.toLowerCase().indexOf(val) !== -1 || !val;

      });
      this.rowFilterr = temp;

    }
    updaterecmobile(event) {
      const val = event.target.value.toLowerCase();
      const temp = this.receiver_details.filter(function (data3) {
        return data3.receiver_mobile.toLowerCase().indexOf(val) !== -1 || !val;

      });
      this.rowFilterrr = temp;

    }
    // updaterecmobile(event) {
    //   const val = event.target.value.toLowerCase();
    //   const temp = this.mobilenodata.filter(function (data4) {
    //     return data4.receiver_mobile.toLowerCase().indexOf(val) !== -1 || !val;

    //   });
    //   this.rowFilterrr = temp;

    // }
    //updaterecmobile get_tab_hawb() {   
    //   this.inv_load = true;
    //   this.hawbtable = {
    //     // this.SelectedUserDetails[0].pointId
    //     branch:'-1',
    //     fromDate: '-1',
    //     toDate: '-1',
    //     hawbno: '-1',
    //     clientId: '-1'
    //     // 185134
    //   }
    //   this.service.get_hawb_table(this.hawbtable).subscribe(data => {
        
    //     this.inv_load = false;
    //     this.hawbtab = data;
    //     this.rowFilter = this.hawbtab
    //     // console.log(this.hawbtab)
    //   })
    // }

   
  
    get_tab_hawb() {
      this.inv_load = true;
      if (this.user_details && this.user_details.length > 0) {
        
        const clientId = this.user_details[0].clientId;
        const isAdmin = clientId === 0; 
 
      this.hawbtable = {
        //this.user_details[0].pointId
        branch:'-1' ,
        fromDate: '-1',
        toDate: '-1',
        hawbno: '-1',
        clientId: isAdmin ? '-1' :clientId
        // 185134
      }
   
    this.service.get_hawb_table(this.hawbtable).subscribe(data => {
        
          this.inv_load = false;
          this.hawbtab = data;
          this.rowFilter = this.hawbtab
          // console.log(this.hawbtab)
        })
      }
  }
    InvoiceNumberForAutoHAWB:any;
    reset_all_clear() {
      this.InvoiceNumberForAutoHAWB=this.valForm.get('invoiceNumber').value;
      this.update_btn_btn = true;
      this.btn = "2";
      this.searchType = 'Manual_CD'
      this.valForm.controls['invoiceDate'].setValue(this.date);
      this.valForm.controls['manifest_date'].setValue(this.date);
      // this.valForm.controls['organizationId'].setValue(1);
      this.valForm.controls['originId'].setValue(this.SelectedUserDetails[0].originId)
      this.valForm.controls['currencyId'].setValue(2)
      // this.valForm.controls['organizationId'].setValue(3)
      this.valForm.controls['paymentMode'].setValue('CREDIT');
      // this.valForm.get('oriCountryId').setValue("1")
      this.valForm.get('oriCountryId').setValue("")
      this.valForm.get('transitTypeId').setValue("20$SURFACE")
      this.valForm.get('chargableWt').setValue(0)
      this.valForm.get('fscAmt').setValue(0)
      this.valForm.get('sgst').setValue(0)
      this.valForm.get('cgst').setValue(0)
      this.valForm.get('igst').setValue(0)
      this.valForm.get('dutyAmt').setValue(0)
      this.valForm.get('ratePerKg').setValue(0)
      this.valForm.get('freightAmount').setValue(0)
      this.valForm.get('otherCharge1').setValue(0)
      this.valForm.get('grandTotal').setValue(0)
      this.valForm.get('manualWt').setValue(0)
      this.valForm.get('manifest_date').setValue(this.date)
      // this.valForm.get('clientId').setValue(this.ClientSetUpName)
      // console.log(this.ClientSetUpName + " ClientSetUpName")
      this.disAblenname = true
      this.charge_btn = false
      this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
      this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
      this.valForm.controls['deliveryType'].setValue('AT SITE')
      this.valForm.controls['bookingName'].setValue(this.SelectedUserDetails[0].userName)
      this.valForm.get('parentOriginId').setValue(this.SelectedUserDetails[0].originName)


      this.valForm.get('invoiceNumber').setValue(null);
  this.valForm.get('senderName').setValue(null);
  this.valForm.get('senderMobile').setValue(null);
  this.valForm.get('senderAddress').setValue(null);
  this.valForm.get('receiverName').setValue(null);
  this.valForm.get('receiverMobile').setValue(null);
  this.valForm.get('receiverAddress').setValue(null);
  this.valForm.get('invoiceDate').setValue(null);
  this.valForm.get('invoiceValue').setValue(null);
  this.valForm.get('serviceType').setValue(null);
  this.valForm.get('documentTypeIdString').setValue(null);
  this.valForm.get('currencyId').setValue(null);
  this.valForm.get('createdBy').setValue(null);

  this.valForm.get('paymentMode').setValue(null);
  this.valForm.get('payment_date').setValue(null);
  this.valForm.get('chargableWt').setValue(null);
  this.valForm.get('fscAmt').setValue(null);
  this.valForm.get('oriCountryId').setValue(null);
  this.valForm.get('remarks').setValue(null);
  this.valForm.get('holdReason').setValue(null);
  this.valForm.get('holdStatus').setValue(null);
  this.valForm.get('senderState').setValue(null);
  this.valForm.get('receiverState').setValue(null);
  this.valForm.get('clientId').setValue(this.ClientSetUpName);
  this.valForm.get('transitTypeId').setValue(null);
  this.valForm.get('cgst').setValue(null);
  this.valForm.get('sgst').setValue(null);
  this.valForm.get('igst').setValue(null);
  this.valForm.get('sender_pincode').setValue(null);
  this.valForm.get('receiver_pincode').setValue(null);
  this.valForm.get('insurancePercentage').setValue(null);
  this.valForm.get('dnNo').setValue(null);
  this.valForm.get('ewayBillNo').setValue(null);
  this.valForm.get('ratePerKg').setValue(null);
  this.valForm.get('referenceNo').setValue(null);
  this.valForm.get('insuranceAmt').setValue(null);
  this.valForm.get('totalBox').setValue(null);
  this.valForm.get('totalBag').setValue(null);
  this.valForm.get('deliveryType').setValue(null);
  this.valForm.get('receiverMail').setValue(null);
  this.valForm.get('senderMail').setValue(null);
  this.valForm.get('freightAmount').setValue(null);
  this.valForm.get('freightAmountString').setValue(null);
  this.valForm.get('itemName').setValue(null);
  this.valForm.get('deliveryAreaId').setValue(null);
  this.valForm.get('totalCarton').setValue(null);
  this.valForm.get('bookingName').setValue(null);
  this.valForm.get('totalWeight').setValue(null);
  this.valForm.get('dutyAmt').setValue(null);
  this.valForm.get('otherCharge1').setValue(null);
  this.valForm.get('grandTotal').setValue(null);
  this.valForm.get('desCountryName').setValue(null);
  this.valForm.get('oriCountryId').setValue(null);
  this.valForm.get('vendor_name').setValue(null);
  this.valForm.get('awb_type').setValue(null);
  this.valForm.get('manualWt').setValue(null);
  this.valForm.get('trfZipCode').setValue(null);
  this.valForm.get('forwarderNo').setValue(null);
  this.valForm.get('forwarderName').setValue(null);
  this.valForm.get('vender').setValue(null);
  this.valForm.get('ForwardTo').setValue(null);
  this.valForm.get('item_invoice_no').setValue(null);
  this.valForm.get('totalQty').setValue(null);
  this.valForm.get('organizationId').setValue(null);
  this.valForm.get('parentOriginId').setValue(null);
  this.valForm.get('edddate').setValue(null);
  this.valForm.get('volumetricWt').setValue(null);
  this.valForm.get('dutyReason').setValue(null);
  this.valForm.get('senderAccNo').setValue(null);
  this.valForm.get('receiverAccNo').setValue(null);
  this.valForm.get('manifest_date').setValue(null);
  this.valForm.get('manifest_no').setValue(null);
  this.valForm.get('otherAmt').setValue(null);
  this.valForm.get('fscAm').setValue(null);
  this.valForm.get('tariff_pickup_from').setValue(null);
  this.valForm.get('shipping_inv_1').setValue(null);
  this.valForm.get('shipping_inv_2').setValue(null);
  this.valForm.get('weight_to_add').setValue(null);
  this.valForm.get('want_sticker').setValue(null);
  this.valForm.get('receiver_department').setValue(null);
  this.valForm.get('receiver_company_name').setValue(null);
  this.valForm.get('awb_type').setValue(null);


  this.valForm.controls['invoiceDate'].setValue(this.date);
  this.valForm.controls['manifest_date'].setValue(this.date);
  // this.valForm.controls['organizationId'].setValue(1);
  this.valForm.controls['originId'].setValue(this.SelectedUserDetails[0].originId)
  this.valForm.controls['currencyId'].setValue(2)
  // this.valForm.controls['organizationId'].setValue(3)
  this.valForm.controls['paymentMode'].setValue('CREDIT');
  this.valForm.controls['payment_date'].setValue(new Date().toISOString().split('T')[0]);
  this.valForm.get('oriCountryId').setValue("")
  this.valForm.get('transitTypeId').setValue("20$SURFACE")
  this.valForm.get('chargableWt').setValue(0)
  this.valForm.get('fscAmt').setValue(0)
  this.valForm.get('sgst').setValue(0)
  this.valForm.get('cgst').setValue(0)
  this.valForm.get('igst').setValue(0)
  this.valForm.get('dutyAmt').setValue(0)
  this.valForm.get('ratePerKg').setValue(0)
  this.valForm.get('freightAmount').setValue(0)
  this.valForm.get('otherCharge1').setValue(0)
  this.valForm.get('grandTotal').setValue(0)
  this.valForm.get('manualWt').setValue(0)
  this.valForm.get('manifest_date').setValue(this.date)
  // this.valForm.get('clientId').setValue(this.ClientSetUpName)
  // console.log(this.ClientSetUpName + " ClientSetUpName")
  this.disAblenname = true
  this.charge_btn = false
  this.valForm.controls['freightAmountString'].setValue('CONSIGNOR')
  this.valForm.controls['documentTypeIdString'].setValue('NON_DOCUMENTS')
  this.valForm.controls['deliveryType'].setValue('AT SITE')
  this.valForm.controls['bookingName'].setValue(this.SelectedUserDetails[0].userName)
  this.valForm.get('parentOriginId').setValue(this.SelectedUserDetails[0].originName)
  this.valForm.get('want_sticker').setValue('NO')
  this.valForm.get('totalWeight').setValue('0.250')
  // this.valForm.get('staff_Name').setValue(this.previous_staff_Name);

      // this.router.navigate(['/']).then(() => { this.router.navigate(['/samplesales']); })
  this.GetAutoAlocateHawbNo(this.awbType,this.InvoiceNumberForAutoHAWB)
  this.cd_no_f.nativeElement.focus()
    }
  
    eidtable(gotdata) {
      console.log(gotdata)
      console.log("gotdata")
      const id=gotdata.invoiceNumber
      if(gotdata.branchName){
      this.getClientBasedOnUnitName(gotdata.branchName)

    }
      console.log('editid',id)
      this.update_btn_btn = true;
      this.hawb_invs.pointId = this.SelectedUserDetails[0].pointId
      this.hawb_invs.invoiceNumber = id;

    
      this.service.get_hawb_invoice(this.hawb_invs).subscribe(data => {
        const datas = data;
        // if(this.SelectedUserDetails[0].userId == datas[0].created_by){
      
      
        // if(this.SelectedUserDetails[0].pointId == data[0].pointId){
        
        if (datas[0] == '' || datas[0] == undefined) {
          this.Billing_Client.nativeElement.focus();
          this.update_btn = false;
        }
        else if (datas[0]) {
          this.update_btn_btn = false;
          this.inv_ids = datas[0].invoiceId
          this.inv_id = datas[0].invoiceId
          this.inv_num = datas[0].invoiceNumber
          this.get_organization();
        
          // if (data[0].clientId)
            if (datas[0].clientId == 0 || datas[0].clientId == '' || datas[0].clientId == null) {
              this.toastr.errorToastr("Somting went wrong Client Not available")
            }
          if (datas[0].organizationId == 0 || datas[0].organizationId == '' || datas[0].organizationId == null) {
            const choosenClient=this.AllMasterClient.filter(d =>String(d.originId).trim().toLowerCase()==String(datas[0].clientId).trim().toLowerCase())
            if(choosenClient.length > 0){
              this.valForm.controls['organizationId'].setValue(choosenClient[0].clientId)
            }
              
             
            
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
          if (datas[0].clientId =='1203') {
            this.valForm.controls['Billing_Client_data'].setValue('CASH');  // uppercase
            console.log('CASH set');
          } else {
            this.valForm.controls['Billing_Client_data'].setValue('CREDIT');  // uppercase
            console.log('CREDIT set');
          }
          
          
          setTimeout(() => {
            this.valForm.controls['invoiceNumber'].setValue(datas[0].invoiceNumber);
           // this.awbType = datas[0].awb_type;
          
         
           this.valForm.controls['clientId'].setValue(datas[0].senderName);
        
        
            this.valForm.controls['invoiceDate'].setValue(datas[0].invoiceDate);
            this.valForm.controls['staff_Name'].setValue(datas[0].staff_Name);
            this.valForm.controls['manifest_date'].setValue(datas[0].manifest_date);
            this.valForm.controls['igst'].setValue(Number(datas[0].igst).toFixed(2));
            this.valForm.controls['cgst'].setValue(Number(datas[0].cgst).toFixed(2));
            this.valForm.controls['totalBox'].setValue(datas[0].totalBox);
            this.valForm.controls['totalBag'].setValue(datas[0].totalBag);
            this.valForm.controls['totalCarton'].setValue(datas[0].totalCarton);
            this.valForm.controls['totalWeight'].setValue(datas[0].totalWeight);
            this.valForm.controls['ratePerKg'].setValue(datas[0].ratePerKg);
            this.valForm.controls['chargableWt'].setValue(datas[0].chargableWt);
            this.valForm.controls['desCountryName'].setValue(datas[0].desCountryName);
            //this.valForm.controls['senderName'].setValue(datas[0].senderName);
            this.valForm.controls['oriCountryId'].setValue(datas[0].oriCountryId);
             this.valForm.controls['vendor_name'].setValue(datas[0].vendor_name);
            
            this.valForm.controls['freightAmountString'].setValue(datas[0].freightAmountString);
            this.valForm.controls['freightAmount'].setValue(datas[0].freightAmount);
            this.valForm.controls['grandTotal'].setValue(datas[0].grandTotal);
            this.valForm.controls['otherCharge1'].setValue(datas[0].otherCharge1);
            this.valForm.controls['dutyAmt'].setValue(Number(datas[0].dutyAmt).toFixed(2));
          
            this.valForm.controls['totalQty'].setValue(datas[0].totalQty);
            this.valForm.controls['itemName'].setValue(datas[0].itemName);
          
            this.valForm.controls['payment_date'].setValue(datas[0].payment_date);
            this.valForm.controls['paymentMode'].setValue(datas[0].paymentMode);
            this.valForm.controls['referenceNo'].setValue(datas[0].referenceNo);
            this.valForm.controls['senderAddress'].setValue(datas[0].senderAddress);
          // this.valForm.controls['senderemail'].setValue(datas[0].senderAddress);
            this.valForm.controls['senderMobile'].setValue(datas[0].senderMobile);
            this.valForm.controls['senderName'].setValue(datas[0].senderName);
            this.valForm.controls['senderState'].setValue(datas[0].senderState);
            this.valForm.controls['sender_pincode'].setValue(datas[0].sender_pincode);
            this.valForm.controls['receiverName'].setValue(datas[0].receiverName);
            this.valForm.controls['receiverAddress'].setValue(datas[0].receiverAddress);
            this.valForm.controls['receiverMobile'].setValue(datas[0].receiverMobile);
            this.valForm.controls['receiverState'].setValue(datas[0].receiverState);
            this.valForm.controls['receiver_pincode'].setValue(datas[0].receiver_pincode);
            this.valForm.controls['sgst'].setValue(Number(datas[0].sgst).toFixed(2));
            this.valForm.controls['cgst'].setValue((Number(datas[0].dutyAmt)*0.09).toFixed(2))

            this.valForm.get('sgst').setValue((Number(datas[0].dutyAmt)*0.09).toFixed(2))
            this.valForm.controls['totalQty'].setValue(datas[0].totalQty);
            this.valForm.controls['parentOriginId'].setValue(datas[0].parentOriginName);
            this.valForm.controls['parentOriginId1'].setValue(datas[0].parentOriginName);
            this.valForm.controls['volumetricWt'].setValue(datas[0].volumetricWt);
            this.valForm.controls['edddate'].setValue(datas[0].edddate);
            this.valForm.controls['ForwardTo'].setValue(datas[0].branchid);
            this.get_deslocation()
            this.valForm.controls['senderMail'].setValue(datas[0].senderMail);
            this.valForm.controls['receiverMail'].setValue(datas[0].receiverMail);
            this.valForm.controls['originId'].setValue(datas[0].originId);
            this.valForm.controls['currencyId'].setValue(datas[0].currencyId);
            this.valForm.controls['want_sticker'].setValue(datas[0].want_sticker);
            this.valForm.controls['shipping_inv_1'].setValue(datas[0].shipping_inv_1);
            this.valForm.controls['shipping_inv_2'].setValue(datas[0].shipping_inv_2);
            this.valForm.controls['receiver_company_name'].setValue(datas[0].receiver_company_name);
            this.valForm.controls['receiver_department'].setValue(datas[0].receiver_department);
           this.get_wantalpha()
          this.valForm.controls['awb_type'].setValue(datas[0].awb_type);
  
        
          this.valForm.controls['desCountryName'].setValue(datas[0].desCountryName);
           this.valForm.controls['senderemail'].setValue(datas[0].senderemail);
           this.valForm.controls['receiveremail'].setValue(datas[0].receiveremail);
            
            this.valForm.controls['bookingName'].setValue(datas[0].bookingName);
            this.valForm.controls['remarks'].setValue(datas[0].remarks);
            this.valForm.controls['totalBox'].setValue(datas[0].totalBox)
              this.valForm.controls['awb_type'].setValue(datas[0].awb_type);
            if(datas[0].receiverMail == "" || datas[0].receiverMail == null ||  datas[0].receiverMail == undefined ) {
              this.valForm.controls['receiverMail'].setValue(datas[0].deliveryArea);
            }
              else{
                this.valForm.controls['receiverMail'].setValue(datas[0].receiverMail);
              }
            if (datas[0].totalBag == 0 || datas[0].totalBag == '') {
              this.valForm.controls['totalBag'].setValue(datas[0].forwarderId);
            }
            else {
              this.valForm.controls['totalBag'].setValue(datas[0].totalBag);
            }
          }, 500);
          this.client_id=data[0].clientId
          this.ClientSetUpName=data[0].clientName
        }
        if(datas[0]){
          this.service.get_billing_client(-1, -1).subscribe(data => {
            this.billingclient = data;
            this.valForm.controls['clientId'].setValue(datas[0].clientName)
            this.valForm.controls['fscAmt'].setValue(datas[0].fscAmt);
          })
    
          this.get_deslocationSS()
          this.valForm.controls['deliveryAreaId'].setValue(datas[0].deliveryAreaId);
        
          this.valForm.controls['transitTypeId'].setValue(datas[0].transitTypeId + '$' + datas[0].transitTypeName)
        
        }
        
        
      //   }

    

      // else{

      //   this.toastr.warningToastr('THIS INVOICE NOT BELONGS TO YOURS')
      //   this.reset_all();
      // }
      })

    }
   
    getduplicate() {
    
      
      this.service.get_duplicate(this.valForm.value.invoiceNumber).subscribe(data => {
      
        this.dup_inv = data;
        if (data['message'][0] == 'Invoice Number already booked') {
          this.valForm.get('invoiceNumber').setValue(null)
          this.toastr.errorToastr(data['message'][0])
          this.cd_no_f.nativeElement.focus()
        }
        // else if (data['message'][0] == 'Invoice Number not available') {
        //   this.valForm.get('invoiceNumber').setValue(null)
        //   this.cd_no_f.nativeElement.focus()

        //   swal({
        //     title: "Error!",
        //     // text: data['message'][0] + " Please Allocate the HAWB Number",
        //     icon: "error",
        //     // buttons: "OK",
        //     content: {
        //       element: "div",
        //       attributes: {
        //         innerHTML: `<div style="text-align: center;">${data['message'][0]} Please Allocate the HAWB Number</div>`
        //       },
        //     },
        //   });
          
          
        //   // this.toastr.errorToastr(data['message'][0])
        // }
        else {
          this.awbType=data['message'][0]
         //this.valForm.get('awb_type').setValue(data['message'][0])
          // this.toastr.successToastr(data['message'][0])
          this.want_alphabet = data['message'][0]
        }

        

      
      })
    }
    
    SetDGstForCounterBooking(data){
      console.log(this.valForm.value.clientId)
      if(String(this.valForm.value.clientId).trim()=="COUNTER BOOKING" || String(this.valForm.value.clientId).trim()=="SHAKTHI-CASH BOOKING" ){
        let rate:number=data;
        let gstamt:number=data*(18/100);
        let total_amt=rate+gstamt
        console.log(rate+" rate")
        console.log(gstamt+ " gst")


        this.frieht_amt = Number(this.valForm.value.chargableWt) * Number(this.valForm.value.ratePerKg)
        this.valForm.controls['freightAmount'].setValue(this.frieht_amt);
        this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherCharge1)
         this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
        this.grand_amt = Number(this.total_amt)
        this.valForm.get('grandTotal').setValue(Math.round(Number(rate)+Number(gstamt)));
        this.valForm.get('cgst').setValue(18)
        this.valForm.get('sgst').setValue(18)
      }
      if(data==null || data==undefined || data==''){
        this.valForm.get('cgst').setValue('')
        this.valForm.get('sgst').setValue('')
        this.valForm.controls['freightAmount'].setValue(0)
      }
    }
    fright_new(){
      if(String(this.valForm.value.clientId).trim()!="COUNTER BOOKING" || String(this.valForm.value.clientId).trim()=="SHAKTHI-CASH BOOKING"){
        console.log("check")
      this.frieht_amt = Number(this.valForm.value.chargableWt |0) * Number(this.valForm.value.ratePerKg |0)
      this.valForm.controls['freightAmount'].setValue(this.frieht_amt |0);
      this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt |0) + Number(this.valForm.value.otherCharge1|0)
      this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
      console.log(this.total_amt)
      this.valForm.get('cgst').setValue(Number(this.total_amt*0.09).toFixed(2))
      this.valForm.get('sgst').setValue(Number(this.total_amt*0.09).toFixed(2))
      this.grand_amt = Number(this.total_amt|0) + Number(this.valForm.value.getDeliveryBill|0) + Number(this.valForm.value.cgst|0) +Number(this.valForm.value.sgst|0)+ Number(this.valForm.value.igst|0)
      this.valForm.controls['grandTotal'].setValue(Number(this.grand_amt|0).toFixed(2));
      }
    }
    fright(){

      this.rate_per_k = (Number(this.valForm.value.freightAmount) / Number(this.valForm.value.chargableWt))
      this.valForm.controls[' '].setValue(this.rate_per_k | 0);
      this.total_amt = Number(this.frieht_amt) + Number(this.valForm.value.fscAmt) + Number(this.valForm.value.otherCharge1)
      this.valForm.controls['dutyAmt'].setValue(Number(this.total_amt).toFixed(2));
      this.grand_amt = Number(this.total_amt) + Number(this.valForm.value.sgst) + Number(this.valForm.value.cgst) + Number(this.valForm.value.igst)
      this.valForm.controls['grandTotal'].setValue(this.grand_amt | 0);
    
  }
  
  AllMasterClient:any;
  PaymentModeOfClient:any;
  get_clientttt(){
    this.service.get_clientttt().subscribe((res:any)=>{
      if(this.userType=='Customer')
      {
        if(res.length >0){
          this.AllMasterClient=res.filter(d => d.userId == this.user_details[0].userId)
         this.assignCustomerDate();
        }else{
          this.AllMasterClient=[]
        }

      }else{
        this.AllMasterClient=res;
      }
    })
  }
  assignCustomerDate()
{
  this.valForm.get('senderAddress').setValue(this.AllMasterClient[0].address)
  this.valForm.get('oriCountryId').setValue(this.AllMasterClient[0].countryName)
  this.valForm.get('senderName').setValue(this.AllMasterClient[0].originName)
  this.valForm.get('senderMobile').setValue(this.AllMasterClient[0].contactNo)
  this.valForm.get('senderMail').setValue(this.AllMasterClient[0].clientCity)
  this.valForm.get('senderemail').setValue(this.AllMasterClient[0].emailId)
  this.valForm.get('sender_pincode').setValue(this.AllMasterClient[0].pincode)
  //this.valForm.get('senderMail').setValue(matchingClient.clientCity)
  // this.valForm.get('senderAddress').setValue(this.AllMasterClient[0].emailId)
  // this.valForm.get('senderAddress').setValue(this.AllMasterClient[0].address)

} 
 validateNumber(event: any): void {
    const inputValue = event.target.value;

    // Replace any non-numeric characters
    event.target.value = inputValue.replace(/[^0-9]/g, '');
  }

  SelectedUserDetails:any;
  getClientBasedOnUnitName(data) {
    console.log(data);
    console.log("data");
  
    if (String(data).length > 0) {
      const GotUnitName = this.billingbranch.filter(a => String(a.originName).trim() == String(data).trim());
      console.log(GotUnitName);
  
      if (GotUnitName.length > 0) {
        this.SelectedUserDetails = GotUnitName;
        this.get_billing_branch(GotUnitName[0].pointId);
        this.get_country_billing(GotUnitName[0].pointId);
      } else {
        this.toastr.errorToastr("No Client is in this branch. Please add clients to continue.");
      }
    }
  
    if (data ) {
      console.log(this.valForm.value.clientId + " this.valForm.value.clientId");
      console.log(data + " this.valForm.value.clientId");
  
      
    }
  }
  
  GetAutoAlocateHawbNo(awb_type,Inv_no){
    this.service.getAutoHawbNew(awb_type,Inv_no).subscribe(data=>{
      if(data['data'].length > 0){
        this.valForm.get('invoiceNumber').setValue(data['data'][0]['INV_NO'])
        this.awb_no = data['data'];
        // this.valForm.controls['invoiceNumber'].setValue(this.awb_no[0].awbNo)
        this.inv_id = data['data'][0]['INV_ID']
        this.getduplicate()
      }
    })
  }

  print_hawb1() {

  this.print_pdf1.invoiceNumber=  this.valForm.value.invoiceNumber
   this.print_pdf1.client_id='-1';
  // this.print_pdf1.mawb='-1';
    console.log("pdf"+this.print_pdf1)
    this.service.print_hawb1(this.print_pdf1).subscribe(
      resGetWgt => {
        if (resGetWgt['messageCode'] == '0000') {

          window.open('http://13.202.251.155:8080/ExportFiles/' + resGetWgt['message'][0])
        }
        else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0])
        }
      }
    )
  }
  print_hawb13() {
    const item = {
      invoice_no: this.valForm.value.invoiceNumber,
     
    };
   
      console.log("pdf",item)
      this.service.print_hawb13(item).subscribe(
        resGet => {
          if (resGet['messageCode'] == '0000') {

  
            window.open('http://13.202.251.155:8080/ExportFiles/' + resGet['message'][0])
          }
          else {
            this.toastr.errorToastr('PDF Not Generated', resGet['message'][0])
          }
        }
      )
    }
  print_hawb12() {
    const item = {
      invoiceNumber: this.valForm.value.invoiceNumber,
      flag1: "2",
      flag: "1"
    };
  
    console.log("PDF Payload:", item);
  
    this.service.print_hawb12(item).subscribe(
      resGetWgt => {
        if (resGetWgt['messageCode'] == '0000') {
          window.open('http://13.202.251.155:8080/ExportFiles/' + resGetWgt['message'][0]);
        } else {
          this.toastr.errorToastr('PDF Not Generated', resGetWgt['message'][0]);
        }
      },
     
    );
  }
  
  network_type_select(network){
   console.log(network)
   console.log('network')
   if(network=='self'){
    this.valForm.get('want_sticker').setValue('YES')
   }
   else if(network=='other'){
    this.valForm.get('want_sticker').setValue('NO')
   }
  }
  clearSenderFields(controlName: string) {
    this.valForm.get(controlName).setValue(null);
    this.valForm.get('senderMobile').setValue(null);
    this.valForm.get('senderMail').setValue(null);
    this.valForm.get('senderAddress').setValue(null);
    this.valForm.get('sender_pincode').setValue(null);
    this.valForm.get('clientId').setValue(null);
  }
  CheckClient(controlName: string, enteredValue: any) {
    if (this.valForm.value.senderName) {
      // Run only if the clientSelected flag is false (i.e., manual entry)
      if (!this.clientSelected) {
        const matchingClient = this.AllMasterClient.find(
          (d) => d.originName === this.valForm.value.senderName
        );

        if (!matchingClient) {
          this.toastr.errorToastr("Client Name Not Available");
          this.clearSenderFields(controlName);
          this.AddClient.show(); // Show the client add modal if needed
        }
      }
      // Reset the flag for the next change event
      this.clientSelected = false;
    } else {
      // this.toastr.warningToastr("please select From Client")
    }

  }
  edit_fromname(item: any) {
  
     if (item) {
      
      //this.name = item.senderName; 
      this.ph_no = item.mobile_no; // Assign selected row value to input field
      //this.valForm.controls['senderName'].setValue(item.originName) pincode;
      this.valForm.controls['senderMobile'].setValue(item.mobile_no);
      this.valForm.controls['clientId'].setValue(item.consignee_name);
 
      this.valForm.controls['senderAddress'].setValue(item.receiverAddress);
      this.valForm.controls['senderMail'].setValue(item.state);
      this.valForm.controls['sender_pincode'].setValue(item.pincode);

      //this.AssignFromName(item);
    
    this.fromnameModal.hide(); 
     } 
  }
  edit_toname(datas: any) {
  
    if (datas) {
     
     //this.name = item.senderName; 
     this.ph_no = datas.receiverMobile; // Assign selected row value to input field
     //this.valForm.controls['senderName'].setValue(item.originName) pincode;
     this.valForm.controls['receiverName'].setValue(datas.receiver_name);
     this.valForm.controls['receiverMobile'].setValue(datas.receiver_mobile);
  
     this.valForm.controls['receiverAddress'].setValue(datas.receiver_address);
     this.valForm.controls['receiveremail'].setValue(datas.receiver_email);
     this.valForm.controls['receiver_pincode'].setValue(datas.pin_code);
    this. get_deslocationSS()
     this.valForm.controls['deliveryAreaId'].setValue(datas.delivery_area_id);
     this.valForm.controls['desCountryName'].setValue(datas.destination_country);
     //this.AssignFromName(item);
   
   this.fromnameModal.hide(); 
    } 
 }
  AssignFromName(selectedData: any) {
    const matchingClient = this.AllMasterClient.find(
      (d) => d.originName === selectedData.originName
    );

    if (matchingClient) {
      // Set the form fields with client data
      this.valForm.get('senderName').setValue(selectedData.originName);
      this.valForm.get('clientId').setValue(selectedData.originName);
      //this.valForm.get('senderMobile').setValue(selectedData.phone_no);
      this.valForm.get('senderMail').setValue(matchingClient.clientCity);
      this.valForm.get('senderAddress').setValue(matchingClient.address);
      this.valForm.get('sender_pincode').setValue(matchingClient.pincode);
      this.valForm.get('senderemail').setValue(matchingClient.emailId)
      //this.valForm.get('sender_pincode').setValue(matchingClient.pincode)
      this.valForm.get('senderMail').setValue(matchingClient.clientCity)
      //this.valForm.get('senderMail').setValue(matchingClient.sender_city);

     
      this.clientSelected = true;
    } else {
      // Show error if no matching client
      this.toastr.errorToastr("Client Name Not Available");
      this.clearSenderFields('senderName');
      //this.AddClient.show(); 
    }
  }
  selectClient(item: any) {
 
    this.originName = item.originName;  
    this.valForm.controls['clientId'].setValue(item.originName);
    this.clientModal.hide(); 
  }
  mobileno(){
  const item = {
    name: '',
    ph_no: '',
      
    };
  
    console.log("items", item);
    this.service.mobileno(item).subscribe(
      resGetWgt =>{
       this.mobileno_fetch=resGetWgt;
       this.rowFilterr=this.mobileno_fetch;
      });

  
    
}
  printopen(){
    this.classic.show();
  }

  ShowCliet() {
    this.AddClient.show()

  }
  showclient(){
    this.clientModal.show();
  }
  showfromname(){
    
    this.fromnameModal.show();
   
  }
  showtoname(){
    
    this.tonameModal.show();
   
  }
  // CheckClient(controlName: string, enteredValue: any) {
  //   if (this.valForm.value.senderName) {
  //     // Run only if the clientSelected flag is false (i.e., manual entry)
  //     if (!this.clientSelected) {
  //       const matchingClient = this.AllMasterClient.find(
  //         (d) => d.originName === this.valForm.value.senderName
  //       );

  //       if (!matchingClient) {
  //         this.toastr.errorToastr("Client Name Not Available");
  //         this.clearSenderFields(controlName);
  //         this.AddClient.show(); // Show the client add modal if needed
  //       }
  //     }
  //     // Reset the flag for the next change event
  //     this.clientSelected = false;
  //   } else {
  //     // this.toastr.warningToastr("please select From Client")
  //   }

  // }
  Cash_booking_check(value){
   
    if(value=='CASH'){
    const client_id=  this.billingclient.filter(data=>data.originName=='CASH BOOKING');
    console.log(client_id)
    console.log('client_id')
    this.billing_client_cash=[];  
    this.client_id=client_id.originId;

    this.valForm.controls['senderName'].setValue('');
    
     this.valForm.controls['senderMail'].setValue('');
     this.valForm.controls['senderAddress'].setValue('');
     this.valForm.controls['senderMobile'].setValue('');
     this.valForm.controls['sender_pincode'].setValue('');
    // this.valForm.controls['oriCountryId'].setValue('');
    //  this.billingClientValue='';
    this.client_name='';
    this.client_id_from_select=client_id[0].originId;
//this.client_id_from_select=client_id[0].organizationId;
    this.valForm.controls['organizationId'].setValue(client_id[0].organizationId)
  //  this.client_id_from_select=this.user_details_1[0].organizationId;
   // this.client_id=client_id.organizationId;
    this.valForm.controls['clientId'].setValue('')
    
   
    }
    else{
      this.billing_client_cash=  this.billingclient.filter(data=>data.originName!='CASH BOOKING');
      
    }
   
  }
  get_client_details() {
    if(this.client_name){
      this.client_namee = 
      {
        originCode: -1,
        originName:this.client_name,
        flag: 1
      }
      this.service.get_client_details(this.client_namee).subscribe(data => {
        this.billing_det = data;
        console.log("dddddddddddddddd",data)
        console.log("dddddddddddddddd",this.billing_det[0].senderMobile)
        console.log("dddddddddddddddd",this.billing_det[0].sender_city)
        console.log("dddddddddddddddd",this.billing_det[0].senderName)
        this.valForm.controls['senderName'].setValue(this.billing_det[0].senderName);
       // this.valForm.controls['oriCountryId'].setValue(this.billing_det[0].countryName);
       this.get_deslocation()
        this.valForm.controls['senderMail'].setValue(this.billing_det[0].sender_city);
        this.valForm.controls['senderAddress'].setValue(this.billing_det[0].senderAddress);
        this.valForm.controls['senderMobile'].setValue(this.billing_det[0].senderMobile);
        this.valForm.controls['sender_pincode'].setValue(this.billing_det[0].sender_pincode);
       // this.valForm.controls['receiverName'].setValue(this.billing_det[0].senderName);
        // this.valForm.controls['receiverMail'].setValue(this.billing_det[0].sender_city);
        // this.valForm.controls['receiverAddress'].setValue(this.billing_det[0].senderAddress);
        // this.valForm.controls['receiverMobile'].setValue(this.billing_det[0].senderMobile);
        // this.valForm.controls['receiver_pincode'].setValue(this.billing_det[0].sender_pincode);
      
        

      })
    }


    }
  assign_sender_name(value){
     console.log(value)
  
     this.valForm.controls['senderName'].setValue(value);
     
    
  }
  

  }

