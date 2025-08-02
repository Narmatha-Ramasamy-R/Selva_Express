import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
@Component({
  selector: 'app-manifest-creation',
  templateUrl: './manifest-creation.component.html',
  styleUrls: ['./manifest-creation.component.scss']
})
export class ManifestCreationComponent implements OnInit {
  @ViewChild("dest_foo") dest_foo: ElementRef;
  @ViewChild("consignor_fo") consignor_fo: ElementRef;
  @ViewChild("awbno") awbno: ElementRef;
  date2: any;
  today = new Date();
  valForm: FormGroup;
  awbForm:FormGroup
  nation: any;
  branchname: any;
  payment: any;
  fest: any;
  consignee: any;
  client: any;
  userid: any;
  tab: any;
  client_name: any;
  consignor: any;
  destination_id: any;
  bran_c: any;
  insertManifest: { connectionName: string; createdById: any; destinationPointId: any; driverMobileNumber: string; driverName: string; manifestDate: any; markedById: any; operationTypeid: string; organizationId: string; parentppmfno: string; scanById: any; scanTypeId: string; sourcePointId: any; transitTypeId: any; vehicleNumber: string; };
  des_point: any;
  senderCityFIlter: any;
  recevierCityFilter: any;
  manifestNumber: Object;
  createbagg: { date: any; pointId: any; destinationId: any; serviceTypeid: any; createby: any; shipmentCompanyId: number; flightId: number; };
  bagno: any;
  destinationvalue: any;
  servicemode: any;
  servicetyie_id: any;
  origin_name:any;
  pay_ment: any;
  paymentMode: any;
  clientccity: any;
  forwarder: any;
  destination_location: any;
  rowsFilter: any;
  const: any;
  manifest_nooo: any;
  del: any;
  check: any;
  isChecked: boolean;
  transitttype: any;
  consignees: any;
  transitttyp: any;
  @ViewChild("congne") congne: ElementRef;
  sorted: any;
  client_id: any;
  invoice_noo: any;
  transitttypee: any;
  transit_ttype: any;
  organization_nameee: any;
  org: string;
  pdf_prin: any;
  date_t: any;
  fromdate_t: string;
  payment_modee: string;
  point_iddd: any;
  valFn: any;
  valFnn: any;
  originIdddd: any;
  origin_nameee: any;
  invoice_nooo: any;
  paymenttmode: void;
  total: any=0;
  value: any;
  @Input() count: number = 0;
  total_pcs: any;
  totalpcs: any=0;
  fromdatemanifest:any;
  todatemanifest:any;
  get_manifest:any;
  originName:any;
  clientName:any;

  
  hawb_invs = {
    invoiceId: -1,
    invoiceNumber:undefined,
    flag: 2,
    pointId: undefined
  }
  branch_id: any;
  valFnorid: any;
  mailid: any;
  mail_gm_id: any;
  pd_ff: any;
  branch_iddd: any;
  constructor(private datep: DatePipe, fb: FormBuilder,
    public service: OperationServiceService, public servicee: ReportServiceService, public toastr: ToastrManager, public popupManager: PopupManager,) {
    this.userid = JSON.parse(sessionStorage.getItem("balaji_data"))

    this.valForm = fb.group({
      'datee': [null],
      'bookdatee': [null],
      'senderName': [null],
      'recevierName': [null],
      'destinationLocation': [null],
      'invoice_no': [null],
      'senderCity': [null],
      'totCarton': [null],
      'sealNumber': [null],
      'transitTypeId': [null],
      'totWeight': [null],
      'manifest_no':[null],
      'forwared_name':[null],
    })
    this.awbForm = fb.group({
      "invoiceNo":[null],
      "senderName":[null],
      "recevierName":[null],
      "destinationLocation":[null],
      "pinCode":[null],
      "totCarton":[null],
      "totWeight":[null],
      // "paymentMode":[null],
      "senderCity":[null],
      "recevierCity":[null],
      "clientId":[null],
      "createdBy":[null],
      "originPointId":[null],
     "origin_id":[null],
     "payment_mode":[null],
     "payment_amount":[null],
     'transitTypeId': [null],     
    })
  }



  ngOnInit() {
    this.valForm.valueChanges.subscribe(values => {
      // Convert all form control values to uppercase
      Object.keys(this.valForm.controls).forEach(key => {
        const currentValue = values[key];
        if (currentValue && typeof currentValue === 'string') {
          this.valForm.controls[key].setValue(currentValue.toUpperCase(), { emitEvent: false });
        }
      });
    });
    this.date2 = this.datep.transform(this.today, 'yyyy-MM-dd')
    this.valForm.controls['datee'].setValue(this.date2)
    this.fromdatemanifest=this.date2;
    this.todatemanifest=this.date2;
    this.SP1_O_get_manifest()
    // this.valForm.controls['bookdatee'].setValue(this.date2)
    console.log(this.date2);
    this.getDestination();
    this.getBranch();
    this.getPaymentMode();
    this.getservicetype();
    this.Tobranch();
    // this.popupmanifest_no();
    this.getforwarder();
    this.getconsignors();
    this.awbForm.controls['payment_mode'].setValue('CREDIT')
    console.log('this.userid[0].branchId',this.branch_iddd = this.userid[0].branchId)
   
  }






  getDestination() {
    this.service.get_Destination().subscribe(get_data => {
      this.nation = get_data;
      for(let i=0;i<this.nation.length;i++)
      { 
      this.destinationvalue=this.nation[i].destinationpointId;      
      }
      console.log('des', this.nation)
    })
  }
  getBranch() {
    this.servicee.get_Branch().subscribe(getcoun => {
      this.branchname = getcoun;
      console.log('branchname',this.branchname)
    })
  }
  getPaymentMode() {
    this.servicee.get_PaymentMode().subscribe(getcoun => {
      this.payment = getcoun;
      this.paymenttmode=this.payment[2].paymentMode
      console.log('paymentMode',this.payment[2].paymentMode)
      
    }
    )
  }
  getservicetype() {
    this.service.getService_Type().subscribe(getcoun => {
      this.fest = getcoun;
      this.recevierCityFilter = this.fest.filter(e=>e.consigneeId == this.awbForm.value.recevierName)
      console.log('recevierCityFilter',this.recevierCityFilter)
    })
  }
  Tobranch() {

    this.service.get_consignor(this.userid[0].branchId).subscribe(getcoun => {
      this.consignee = getcoun;  
      console.log('tobranch',this.consignee) 
      this.senderCityFIlter = this.consignee.filter(d=>d.origin_id == this.awbForm.value.senderName)

    })
  }
consignor_city(){
  this.clientccity=this.valForm.value.destinationLocation
}
key_dwn(){
  if(this.awbForm.value.senderName=='' || this.awbForm.value.senderName==null){
    this.toastr.errorToastr('Failed',"please select consignor name");
   
  }
  else{
    this.congne.nativeElement.focus();
  }

}
  getconsignors() {
  
    this.service.get_clientttt().subscribe(getcoun => {
      this.consignees = getcoun;  
      console.log('consignor', this.consignees)  
      // this.client_id=this.consignees.filter(e=>e.originIdd == this.awbForm.value.senderName)
      //  console.log('consiclient_idgnor', this.client_id) 
     

    })
  }
  changeFn(value){
    console.log('value',value)
  this.valFnn = this.consignee.filter(d=>d.origin_name == value)
  //   console.log(valFnn[0].origin_id,'hhbb')
    this.valFn = this.consignee.filter(d=>d.point_id ==this.valFnn[0].point_id)
    console.log(this.valFn,'hh')
    this.clientccity=this.valFn[0].consignor_city;
this.point_iddd=this.valFn[0].point_id;

  }
  // changeFnvv(value){
  //   console.log('value22',value)
  //   let valFnn = this.consignees.filter(d=>d.originId == value)
  //   console.log(valFnn,'hh')
  //   // this.clientccity=valFn[0].destinationId;
  // }
  changeFnvv(valuee){ 
  this.valFnn = this.consignees.filter(d=>d.originName == valuee)
  // this.originIdddd=this.valFnn[0].originId;
  this.originIdddd = this.valFnn[0].originId
  console.log('this.originIdddd',this.originIdddd)
  this.origin_nameee=this.valFnn[0].originName;
  console.log('this.origin_nameee',this.origin_nameee)
  }
  getforwarder() {
    this.service.get_forwarder().subscribe(getcoun => {
      this.forwarder = getcoun;
      console.log(' this.forwarder', this.forwarder)
    
      
    })
  }
  cheched(isChecked) {
    for (var i = 0; i < this.check.length; i++) {
      this.check[i].isChecked = isChecked;
      console.log('isChecked', isChecked)
    }
    isChecked = "";
  }

  insertAwb()
  {
    
    // this.changeFnvv(this.origin_name)
    this.valFnn;
     if(this.valForm.value.destinationLocation ==''||this.valForm.value.destinationLocation == null)
    {
      this.toastr.errorToastr('PLEASE SELECT TO BRANCH');
    }
    else if(this.valForm.value.transitTypeId ==''||this.valForm.value.transitTypeId == null){
      this.toastr.errorToastr('PLEASE SELECT MODE');
    }
    else if(this.valForm.value.forwared_name ==''||this.valForm.value.forwared_name == null){
      this.toastr.errorToastr('PLEASE SELECT FORWARDER');
    }
    else if(this.awbForm.value.senderName ==''||this.awbForm.value.senderName == null){
      this.toastr.errorToastr('PLEASE SELECT CONSIGNOR NAME');
    }
    else{
  //  console.log(this.awbForm.value.senderName.split('$')[1],)
    // console.log(this.senderCityFIlter,'1',this.awbForm.value.senderName,this.consignees)
   
    this.awbForm.controls['originPointId'].setValue(this.userid[0].pointId)
    this.awbForm.controls['createdBy'].setValue(this.userid[0].userId)
    this.awbForm.controls['senderName'].setValue(this.origin_nameee)
    // this.awbForm.controls['senderCity'].setValue(this.awbForm.value.senderName.split('$')[0])
    this.awbForm.controls['senderCity'].setValue(this.clientccity)
    this.awbForm.controls['origin_id'].setValue(this.userid[0].branchPointId)
    this.senderCityFIlter = this.consignees.filter(d=>d.originId == this.originIdddd)
    this.recevierCityFilter = this.fest.filter(e=>e.consigneeId == this.awbForm.value.recevierName)
    console.log(this.recevierCityFilter)
    console.log('this.awbForm.value.payment_mode',this.awbForm.value.payment_mode) 
    this.awbForm.controls['clientId'].setValue(this.valFnn[0].originId)
    this.originIdddd = this.valFnn[0].originId
    if(this.awbForm.value.payment_mode == 'CREDIT'){
      this.awbForm.controls['payment_amount'].setValue('0')
    }
    else{
      this.awbForm.value.payment_amount=this.awbForm.value.payment_amount
    }  
    this.awbForm.value.forwared_name=this.awbForm.value.forwared_name;
    this.awbForm.value.transitTypeId=this.valForm.value.transitTypeId.split('$')[0]
    let desLo = this.nation.filter(e=>e.destinationName == this.awbForm.value.destinationLocation)
   this.awbForm.value.destinationLocation=desLo[0].destinationId,
    this.service.cd_insert_with_carton(this.awbForm.value).subscribe(res=>{

      console.log('cd_',res['data'])
        if(res['code']=='200')
        {
          // setTimeout(() => {
            this.insertManifestDetails()
            // }, 500);
        }
        else{
          this.toastr.errorToastr(res['data']);         
        }
      }
      
    )
   
  }
  
  }
  create_bag() {
    this.createbagg = {
      date: this.valForm.value.datee,
      pointId: this.userid[0].pointId,
      destinationId:this.valFn[0].point_id,
      serviceTypeid:  this.valForm.value.transitTypeId.split('$')[0],
      createby: this.userid[0].userId,
      shipmentCompanyId: 0,
      flightId: 0,      
    }
    this.service.createbag(this.createbagg).subscribe(getcoun => {
      if (getcoun[0]) {
        this.bagno = getcoun[0].bagNo;
      }
      else {
        this.toastr.errorToastr('Failed', getcoun[0]);

      }
    })
  }

  insertManifestDetails() {
    let man_insersert = {
      noofbags: 1,
      createby: this.userid[0].userId,
      bagNo: this.bagno,
      manifestNumber: this.valForm.value.manifest_no,
      awbNo: this.awbForm.value.invoiceNo,
      forwared_name:this.valForm.value.forwared_name,
    }
    this.service.insertManifest_Details(man_insersert).subscribe(getdata => {
      console.log('getdatagfg',getdata)
      if (getdata["data"][0]['SUCCESS']) {
        this.toastr.successToastr(getdata["data"][0]['SUCCESS'],);
        this.popupmanifest_no();
        if (getdata["data"][0]['SUCCESS']) {
          this.awbForm.controls['invoiceNo'].setValue('');
          // this.awbForm.controls['senderName'].setValue(this.awbForm.value.senderName);
          this.awbForm.controls['recevierName'].setValue('');
          // this.awbForm.controls['destinationLocation'].setValue('');
          this.awbForm.controls['totCarton'].setValue('');
          this.awbForm.controls['totWeight'].setValue('');
          this.awbForm.controls['pinCode'].setValue('');   
          this.awbForm.controls['clientId'].setValue(this.originIdddd)
          this.awbno.nativeElement.focus();
            setTimeout(() => {
              this.awbno.nativeElement.focus();
              }, 200);
        }
       
      }
      else {
        this.toastr.errorToastr('Failed', getdata["data"][0]['CARTON_NUMBER_NOT_AVAILABLE_ALREADY_COMPLETED']);
      }
    })
  }

  popupmanifest_no(){
    this.service.popupmanifestno(this.valForm.value.manifest_no).subscribe(getcoun => {
      this.manifestNumber = getcoun['data'];
      if(getcoun['data']){
      this.valForm.controls['transitTypeId'].setValue(getcoun['data'][0]['transit_type']+'$'+getcoun['data'][0]['transit_type_name'])
      this.valForm.controls['destinationLocation'].setValue(getcoun['data'][0]['dest_name'])
      this.valForm.controls['forwared_name'].setValue(getcoun['data'][0]['agent_name'])
      this.check = this.manifestNumber;
      }
      else{
        this.check=null;
      }
      
      console.log('this.check',this.check)
      for(let i=0;i<this.check.length;i++)
      { 
      this.invoice_nooo=this.check[i].invoice_no; 
      console.log('this.invoice_nooo',this.invoice_nooo)
      }
      console.log('this.check',this.check)
      for (var i = 0; i < this.check; ++i) {
        this.check[i].isChecked = false;
      }
      this.findsum(this.check);  
     
    })
   
  }
  get_clientname() {
  let desLo = this.nation.filter(e=>e.destinationName == this.awbForm.value.destinationLocation)
    this.client_name = {
      clientId: this.originIdddd,
      destinationId: desLo[0].destinationId,

    }
    this.service.get_client(this.client_name).subscribe(getcoun => {
      this.fest = getcoun;
    })
  }
  insert() {
    this.insertManifest =
    {
      connectionName: 'm',
      createdById: this.userid[0].userId,
      destinationPointId:this.valFn[0].point_id,
      driverMobileNumber: '879542',
      driverName: "mkh",
      manifestDate: this.valForm.value.datee,
      markedById: this.userid[0].userId,
      operationTypeid: "3",
      organizationId: "3",
      parentppmfno: null,
      scanById: this.userid[0].userId,
      scanTypeId: "2",
      sourcePointId: this.userid[0].pointId,
      transitTypeId: this.valForm.value.transitTypeId.split('$')[0],
      vehicleNumber: "123"
    }
    this.destination_location=this.valForm.value.destinationLocation
    this.transitttype=this.valForm.value.transitTypeId.split('$')[1]
    if (this.transitttype && this.destination_location) 
    { 
      this.service.insert_manifest(this.insertManifest).subscribe(getcoun => {
        // console.log('mf',getcoun["message"][0].replace(/[aA-zZ]/gi,''))
        if (getcoun["message"][0]) {
       
          if(getcoun["message"][0] != "" || getcoun["message"][0] != "Insertion failed")
          {
          
            // this.valForm.controls['manifest_no'].setValue(getcoun["message"][0].replace(/[aA-zZ]/gi,''))
            this.valForm.controls['manifest_no'].setValue(getcoun["message"][0])
            this.create_bag();
            this.popupmanifest_no();
           
          }
          
          else
          {
            this.toastr.errorToastr(getcoun["message"][0]);
          }
        }
        else {
          this.toastr.errorToastr('Failed');
        }
      })
    }
  }
reset(){
  this.awbForm.reset();
  // this.valForm.controls['senderName'].setValue('')
  this.valForm.controls['recevierName'].setValue('')
  this.valForm.controls['destinationLocation'].setValue('')
  this.valForm.controls['invoice_no'].setValue('')
  // this.valForm.controls['senderCity'].setValue('')
  this.valForm.controls['totCarton'].setValue('')
  this.valForm.controls['sealNumber'].setValue('')
  this.valForm.controls['transitTypeId'].setValue('')
  this.valForm.controls['totWeight'].setValue('')
  this.valForm.controls['manifest_no'].setValue('')
  this.awbForm.controls['senderName'].setValue('')
  this.awbForm.controls['recevierName'].setValue('')
  this.awbForm.controls['destinationLocation'].setValue('')
  this.awbForm.controls['pinCode'].setValue('')
  this.awbForm.controls['totCarton'].setValue('')
  this.awbForm.controls['totWeight'].setValue('')
  this.awbForm.controls['payment_mode'].setValue('')
  this.awbForm.controls['totCarton'].setValue('')

 
  
}
// pdfdown() {

//   let pdf_insert = {
//     invoiceDate: this.valForm.value.datee,
//     fromDate: -1,
//     pointId:this.userid[0].userId,
//     destinationid:this.destinationvalue,
//     serviceType:this.valForm.value.transitTypeId.split('$')[0],
//     bagNo: this.valForm.value.manifest_no,
//     serviceTypeName:this.valForm.value.transitTypeId.split('$')[1],
//     organizationName:'BLUEWINGS CARGO & LOGISTICS PVT LTD',
//     paymentMode:this.paymentMode,
  
//   }


//   this.service.pdf_down(pdf_insert).subscribe(getdata => {
//     console.log('pdf_insert',pdf_insert)
//     if (getdata['message'][0]) {
//       window.open('http://65.0.1.125:8081/ExportFiles/' + getdata['message'][0])
//     }
//     else {
//       this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
//     }
//   })
// }
pdfdown(){

  this.transitttypee=this.valForm.value.transitTypeId.split('$')[0]
  this.transit_ttype=this.valForm.value.transitTypeId.split('$')[1]
  this.date_t=this.date2 
  this.org='',
  this.fromdate_t='-1'
  this.payment_modee='-1'
  // this.organization_nameee='BLUEWINGS CARGO & LOGISTICS PVT LTD'


  this.service.cd_printt(this.date_t,this.transitttypee,this.valForm.value.manifest_no,this.transit_ttype,this.org,this.payment_modee).subscribe(getdata => {
console.log('bgh',getdata['file_url'])
    if (getdata['code']== '200') {
      window.open('http://13.202.251.155:81/Bluewings/bluewings_billing_php/reports_pdf/' +this.valForm.value.manifest_no+'.pdf')
     
    }
    else {
      this.toastr.errorToastr('PDF Not Generated')
    }
  })
}

edit(manifestNumber){
  console.log('table',manifestNumber);
  this.awbForm.controls['invoiceNo'].setValue(manifestNumber.invoice_no);
  this.awbForm.controls['senderName'].setValue(manifestNumber.sender_name);
  this.awbForm.controls['recevierName'].setValue(manifestNumber.receiver_name);
  this.awbForm.controls['destinationLocation'].setValue(manifestNumber.delivery_area);
  this.valForm.controls['manifest_no'].setValue(manifestNumber.ptp_mf_no);
  this.awbForm.controls['pinCode'].setValue(manifestNumber.pin_code);
  this.awbForm.controls['totCarton'].setValue(manifestNumber.total_carton);
  this.awbForm.controls['totWeight'].setValue(manifestNumber.total_weight);
this.manifest_nooo=manifestNumber.ptp_mf_no;
  }
  deletemanifest() {
    this.popupManager.open('Delete', 'Do you really want to this item?',
      {
        width: '300px',
        closeOnOverlay: false,
        animate: 'scale',
        actionButtons:
          [{
            text: 'Yes',
            buttonClasses: 'btn-ok',
            onAction: () => {
              this.isChecked = null
              this.del = ''
              for(let i=0;i<this.check.length;i++)
              { 
               if(this.check[i].isChecked == true){
                 var invoiceid = this.check[i].invoice_id+','
                this.del = this.del+invoiceid

               }

              }
              this.del = this.del.substring(0, this.del.length - 1)
              this.service.delete_manifests(this.del).subscribe(getcoun => {
                if (getcoun['data'][0]['SUCCESS']== 'SUCCESS') {
                  this.toastr.successToastr('Delete Success', 'Success');
                  this.popupmanifest_no();
                // this.newmanifest()
                  
                }
                else {
                  this.toastr.errorToastr('Cannot Delete ', getcoun['data'][0]);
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
  newmanifest(){
    this.check = []
    this.valForm.controls['manifest_no'].setValue('')
    this.valForm.controls['forwared_name'].setValue('')
    this.awbForm.controls['destinationLocation'].setValue('')
    this.valForm.controls['recevierName'].setValue('')
  this.valForm.controls['destinationLocation'].setValue('')
  // this.valForm.controls['invoice_no'].setValue('')
  this.valForm.controls['senderCity'].setValue('')
  this.valForm.controls['totCarton'].setValue('')
  this.valForm.controls['sealNumber'].setValue('')
  this.valForm.controls['transitTypeId'].setValue('')
  this.valForm.controls['totWeight'].setValue('')
  this.valForm.controls['manifest_no'].setValue('')
  this.awbForm.controls['senderName'].setValue('')
  this.awbForm.controls['recevierName'].setValue('')
  this.awbForm.controls['destinationLocation'].setValue('')
  this.awbForm.controls['pinCode'].setValue('')
  this.awbForm.controls['totCarton'].setValue('')
  this.awbForm.controls['totWeight'].setValue('')
  // this.awbForm.controls['payment_mode'].setValue('')
  this.awbForm.controls['totCarton'].setValue('')
  this.clientccity='',
  this.awbForm.controls['payment_amount'].setValue('')
  this.awbForm.controls['invoiceNo'].setValue('')
  this.invoice_nooo=''
  this.total=0;
  this.totalpcs=0;
  
  }


findsum(data){  
  this.total=0;
  this.totalpcs=0  
console.log('data',data)  
  this.value=data    
  console.log(this.value);  
  for(let i=0;i<data.length;i++){   
       this.total +=Number(this.value[i].total_weight);
       this.totalpcs +=Number(this.value[i].total_carton)
       
} 
}
awbManifestFn(){
  this.service.SP_check_inv_duplicate(this.awbForm.value.invoiceNo, this.valForm.value.manifest_no).subscribe(params=>{
    if(params[0]['INVOICE_NUMBER_EXIST'] == 'INVOICE_NUMBER_EXIST'){
      this.toastr.errorToastr(params[0]['INVOICE_NUMBER_EXIST'])
    }
    else{
     
    }
  })
  this.consignor_fo.nativeElement.focus();
  setTimeout(() => {
// this.awbForm.controls['destinationLocation'].setValue(' ')
this.awbForm.controls['senderName'].setValue('')
}, 300);
}
SP1_O_get_manifest(){
  this.service.SP1_O_get_manifest(this.fromdatemanifest, this.todatemanifest).subscribe(params=>{
    this.get_manifest=params['data']
  })
}
assignmanifest(ptp_mf_no){
  this.service.popupmanifestno(ptp_mf_no).subscribe(getcoun => {
    this.manifestNumber = getcoun['data'];
    this.valForm.controls['transitTypeId'].setValue(getcoun['data'][0]['transit_type']+'$'+getcoun['data'][0]['transit_type_name'])
    this.valForm.controls['destinationLocation'].setValue(getcoun['data'][0]['dest_name'])
    this.valForm.controls['forwared_name'].setValue(getcoun['data'][0]['agent_name'])
    this.valForm.controls['manifest_no'].setValue(ptp_mf_no)
    this.check = this.manifestNumber;
    
    console.log('this.check',this.check)
    for(let i=0;i<this.check.length;i++)
    { 
    this.invoice_nooo=this.check[i].invoice_no; 
    console.log('this.invoice_nooo',this.invoice_nooo)
    }
    console.log('this.check',this.check)
    for (var i = 0; i < this.check; ++i) {
      this.check[i].isChecked = false;
    }
    this.findsum(this.check);  
   
  })
}
dest_fo(){
  this.dest_foo.nativeElement.focus();
  setTimeout(() => {
// this.awbForm.controls['destinationLocation'].setValue(' ')
this.awbForm.controls['destinationLocation'].setValue('')
}, 300);
}


manifest_detail() {
  this.hawb_invs.pointId = this.userid[0].pointId
    this.hawb_invs.invoiceNumber = this.awbForm.value.invoiceNo
  this.service.get_manifest_frombook(this.hawb_invs).subscribe(data => {  
    const datas = data;    
    console.log('hawbdata',data)

     this.awbForm.controls['invoiceNo'].setValue(datas[0].invoiceNumber);
     this.awbForm.controls['senderName'].setValue(datas[0].clientName);
     this.awbForm.controls['recevierName'].setValue(datas[0].receiverName);
     this.awbForm.controls['destinationLocation'].setValue(datas[0].deliveryArea);
     this.awbForm.controls['pinCode'].setValue(datas[0].receiver_pincode);
     this.awbForm.controls['totCarton'].setValue(datas[0].totalCarton);
     this.awbForm.controls['totWeight'].setValue(datas[0].totalWeight);
     this.awbForm.controls['payment_mode'].setValue(datas[0].paymentMode);
     this.awbForm.controls['payment_amount'].setValue(datas[0].cgst);
     console.log('transitTypeId',datas[0].transitTypeName)
  })

}
update(id){
  
id.transitTypeId=this.valForm.value.transitTypeId.split('$')[0],
  this.awbForm.value.forwared_name=this.awbForm.value.forwared_name;
  let desLo = this.nation.filter(e=>e.destinationName == this.awbForm.value.destinationLocation)
 this.awbForm.value.destinationLocation=desLo[0].destinationId,
id.clientId=this.originIdddd;
id.createdBy=this.userid[0].userId;
id.senderName=this.origin_nameee;
id.originPointId=this.userid[0].pointId;
id.senderCity=this.clientccity;
 id.origin_id=this.userid[0].branchPointId

    this.senderCityFIlter = this.consignees.filter(d=>d.originId == this.originIdddd)
    this.recevierCityFilter = this.fest.filter(e=>e.consigneeId == this.awbForm.value.recevierName)
  this.service.cd_update_with_carton(id).subscribe(data => {
    if(data['code']=='200'){
      this.toastr.successToastr('Successfully Updated.', 'Success!');
      // this.insertManifestDetails();
      this.popupmanifest_no();
    }
    else {
      this.toastr.errorToastr('Failed',);
    }
  })
}
get_dub(id){
this.service.SP1_O_get_invoice_count_duplicate(id).subscribe(data => {  
  console.log(data[0]['SUCCESS'])
    if(data[0]['SUCCESS']){
     
    }  
    else{
      this.toastr.warningToastr('ALREADY_MFD_EXIST_FOR_THIS_INV_NO')
    }
})
}



pdfmail(){

  this.transitttypee=this.valForm.value.transitTypeId.split('$')[0]
  this.transit_ttype=this.valForm.value.transitTypeId.split('$')[1]
  this.date_t=this.date2
  this.org='',
  this.fromdate_t='-1'
  this.payment_modee='-1'
  this.service.cd_printt(this.date_t,this.transitttypee,this.valForm.value.manifest_no,this.transit_ttype,this.org,this.payment_modee).subscribe(getdata => {
console.log('bg',getdata['file_url'])
this.pd_ff=getdata['file_url']
this.send_mail()
   
  })
}
mail_id(){
  // this.destinationlocation_id = this.destination_location
  this.service.mail_id(this.userid[0].pointId).subscribe(getcoun => {
    this.mailid = getcoun;
    this.mail_gm_id=this.mailid[0].email_ID;
    console.log('destination_idd',this.mailid[0].email_ID)
  })
}
send_mail(){
  console.log('pdf',this.pd_ff)
  this.service.send_mail(this.valForm.value.manifest_no,this.pd_ff,this.mail_gm_id).subscribe(getdata => {
if(getdata['code']=='200')
{
  this.toastr.successToastr('mail send', 'Success');
}
else{
  this.toastr.errorToastr(getdata['data']);         
}

  })
}

   
}