import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from './../../services/operation-service.service';
import { AnyTxtRecord } from 'dns';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { ExcelService } from '../../excel.service';

@Component({
  selector: 'app-vendormaster',
  templateUrl: './vendormaster.component.html',
  styleUrls: ['./vendormaster.component.scss']
})
export class VendormasterComponent implements OnInit {

  @ViewChild('branch_n') branch_n: any;
  @ViewChild('cli_name') cli_name: any;
  @ViewChild('cli_con') cli_con: any;
  @ViewChild('cli_cod') cli_cod: any;
  @ViewChild('cli_state') cli_state: any;
  @ViewChild('use_n') use_n: any;
  @ViewChild('pass_n') pass_n: any;
  @ViewChild('org_nam') org_nam: any;
  country: any;
  valForm: FormGroup;
  client: any;
  origin: any;
  state: any;
  branch: any;
  del_desigid: any;
  btn: string;
  del_desigid_id: any;
  user_details: any;
  paymode: Object;
code={
  pointCode:undefined
}
  rowFilter: any;
  clientt:any;

  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,private excelService: ExcelService, public popupManager: PopupManager,@Inject(LOCAL_STORAGE) private storage: WebStorageService) { 
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
      
      'branchId':[null],  'operationMail':[null],
      'originName':[null],  'csMail':[null],
      'countryId':[null],  'billingMail':[null],
      'originCode':[null],  'creditDays':[null],
      'stateId':[null],  'contactPerson':[null],
      'clientCity':[null],  'address2':[null],
      'panNo':[null],'openingBalance':[null],
      'gstNo':[null],'lefAmt':[null],
      'address':[null],'userName':[null],
      'pincode':[null],'password':[null],
      'emailId':[null],'originPrefix':[null],
      'contactNo':[null],'gstStatus':[null],'totCreditAmt':[null],
      'activeStatus':[null],'webStatus':[null],'address3':[null],
      'organizationId':[null],'paymentMode':[null],'creditLimit':[null],
      'userId':[null],'contractCopy':[null],'employeeId':[null],'parentOriginId':[null],'pointId':[null],'originId':[null],'fsc_amt':[null]
 
      })
  }
 

  ngOnInit() {
    this.btn="2";
    this.get_country();
    this.get_table_name();
    this.get_origin_name();
    this.get_state();
    this.get_branch_name();
    this.get_paymode();
    this.valForm.controls['paymentMode'].setValue('CREDIT');
    this.valForm.controls['activeStatus'].setValue('YES');
    this.valForm.controls['gstStatus'].setValue('YES');
    this.valForm.controls['webStatus'].setValue('YES');
    this.valForm.controls['countryId'].setValue(1)
  }
  get_country(){
    this.service.get_country().subscribe(data => {
      this.country = data
      console.log('c',this.country)
     
  })
  }
  get_state(){
    this.service.get_state().subscribe(data => {
      this.state = data
      console.log('c',this.country)
     
  })
  }
  get_table_name(){
    this.service.get_table_name().subscribe(data => {
      this.clientt = data;
      console.log(' this.clientt', this.clientt)
      this.rowFilter=this.clientt 
         
  })
  }
  get_origin_name(){
    this.service.get_origanization_get().subscribe(data => {
      this.origin = data    
  })
  }
  get_branch_name(){
    this.service.get_branch_get(this.user_details[0].pointId).subscribe(data => {
      this.branch = data    
  })
  }
  get_paymode() {
    this.service.get_payment().subscribe(data => {
      this.paymode = data;
    })
  }
insert_clint_code(){
  this.code.pointCode=this.valForm.value.originCode
  this.service. insert_client_map(this.code).subscribe(getcoun=>{ 
    if(getcoun['message'][0] == " "){
      this.cli_state.nativeElement.focus();
    }
    else{
      this.toastr.errorToastr(getcoun['message'][0],'Client Code Already Exits',);

    }
  })
}
 
  insert_client(item){
    if(this.valForm.value.branchId == "" || this.valForm.value.branchId == null ){
      this.toastr.warningToastr('Please Select Branch Name')
      this.branch_n.nativeElement.focus();
     }
     else if(this.valForm.value.originName == "" || this.valForm.value.originName == null){
      this.toastr.warningToastr('Please Select Client Name')
      this.cli_name.nativeElement.focus();
     }
     else if(this.valForm.value.countryId == "" || this.valForm.value.countryId == null){
      this.toastr.warningToastr('Please Select Client Country')
      this.cli_con.nativeElement.focus();
     }
     else if(this.valForm.value.originCode == "" || this.valForm.value.originCode == null){
      this.toastr.warningToastr('Please Select Client Code')
      this.cli_cod.nativeElement.focus();
     }
     else if(this.valForm.value.stateId == "" || this.valForm.value.stateId == null){
      this.toastr.warningToastr('Please Select Client State')
      this.cli_state.nativeElement.focus();
     }
    //  else if(this.valForm.value.organizationId == "" || this.valForm.value.organizationId == null){
    //   this.toastr.warningToastr('Please Select Organization Name')
    //   this.org_nam.nativeElement.focus();
    //  }
      else if(this.valForm.value.userName == "" || this.valForm.value.userName == null){
      this.toastr.warningToastr('Please Select userName')
      this.use_n.nativeElement.focus();
     }
     else if(this.valForm.value.password == "" || this.valForm.value.password == null){
      this.toastr.warningToastr('Please Select password')
      this.pass_n.nativeElement.focus();
     }
   else{
    this.service.insert_clientt(item).subscribe(getcoun=>{ 
      console.log('insert_item',item)
      if(getcoun['message'][0] == 'SUCCESS'){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.get_table_name(); 
        this.reset()
        } 
        else{
        this.toastr.errorToastr('Failed',getcoun['message'][0]);
        } 
  })
}
  }
//   editt(clientt){
// console.log('client',clientt)
//   }
 
  edit(clientt){
    console.log('edit',clientt)
    this.btn="1";
    this.valForm.controls['branchId'].setValue(clientt.branchId);
    this.valForm.controls['originName'].setValue(clientt.originName);
    this.valForm.controls['countryId'].setValue(clientt.countryId);
    this.valForm.controls['originCode'].setValue(clientt.originCode);
    this.valForm.controls['stateId'].setValue(clientt.stateId);
    this.valForm.controls['clientCity'].setValue(clientt.clientCity);
    this.valForm.controls['panNo'].setValue(clientt.panNo);
    this.valForm.controls['gstNo'].setValue(clientt.gstNo);
    this.valForm.controls['address'].setValue(clientt.address);
    this.valForm.controls['pincode'].setValue(clientt.pincode);
    this.valForm.controls['emailId'].setValue(clientt.emailId);
    this.valForm.controls['contactNo'].setValue(clientt.contactNo);
    this.valForm.controls['activeStatus'].setValue(clientt.activeStatus);
    this.valForm.controls['organizationId'].setValue(clientt.organizationId);
    this.valForm.controls['paymentMode'].setValue(clientt.paymentMode);
    this.valForm.controls['webStatus'].setValue(clientt.webStatus);
    this.valForm.controls['gstStatus'].setValue(clientt.gstStatus);
    this.valForm.controls['originPrefix'].setValue(clientt.originPrefix);
    this.valForm.controls['password'].setValue(clientt.password);
    this.valForm.controls['userName'].setValue(clientt.userName);
    this.valForm.controls['lefAmt'].setValue(clientt.lefAmt);
    this.valForm.controls['openingBalance'].setValue(clientt.openingBalance);
    this.valForm.controls['address2'].setValue(clientt.address2);
    this.valForm.controls['contactPerson'].setValue(clientt.contactPerson);
    this.valForm.controls['creditDays'].setValue(clientt.creditDays);
    this.valForm.controls['billingMail'].setValue(clientt.billingMail);
    this.valForm.controls['csMail'].setValue(clientt.csMail);
    this.valForm.controls['operationMail'].setValue(clientt.operationMail);
    this.valForm.controls['totCreditAmt'].setValue(clientt.totCreditAmt);
    this.valForm.controls['address3'].setValue(clientt.address3);
    this.valForm.controls['contractCopy'].setValue(clientt.contractCopy);
    this.valForm.controls['employeeId'].setValue(clientt.employeeId);
    this.valForm.controls['parentOriginId'].setValue(clientt.parentOriginId);
    this.valForm.controls['userId'].setValue(clientt.userId);
    this.valForm.controls['pointId'].setValue(clientt.pointId);
     this.valForm.controls['originId'].setValue(clientt.originId);
     this.valForm.controls['fsc_amt'].setValue(clientt.fsc_amt);
    this.del_desigid=clientt.pointId 
    this.del_desigid_id=clientt.userId
  }

  update_client(item) {      
    this.service.update_clientt(item).subscribe(getcoun=> { 
      if (getcoun['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_table_name(); 
        this.reset()       
      }
      else {
        this.toastr.errorToastr(getcoun['message'][0], 'Failed');      
      }
    });
  
  }
  delete() {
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
                this.service.delete_clientt(this.del_desigid_id,this.del_desigid).subscribe(getcoun => {                  
                  if (getcoun['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');
                    this.get_table_name(); 
                    this.reset()
        
  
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
  reset(){
    this.btn="2";
    this.valForm.reset();
    this.valForm.controls['paymentMode'].setValue('CREDIT');
    this.valForm.controls['activeStatus'].setValue('YES');
    this.valForm.controls['gstStatus'].setValue('YES');
    this.valForm.controls['webStatus'].setValue('YES');
    this.valForm.controls['countryId'].setValue(1)
  }
  updatefilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.clientt.filter(function (data2) {
      return data2.originName.toLowerCase().indexOf(val) !== -1 || !val;
  
    });
    this.rowFilter = temp;
    
  }
//   export() 
// {
//       if (this.client == null || this.client == undefined || this.client.length==0)
//       {
//         this.toastr.errorToastr('No Report Found!')
//       }
//       else
//       {
//         this.excelService.exportAsExcelFile(this.client, 'Client Report');
//       }
// }
}
