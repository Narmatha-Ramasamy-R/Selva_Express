import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
import { ExcelService } from '../../../../excel.service';
import{ReportServiceService} from '../../../../services/report-service.service'

@Component({
  selector: 'app-origin-branch',
  templateUrl: './origin-branch.component.html',
  styleUrls: ['./origin-branch.component.scss']
})
export class OriginBranchComponent implements OnInit {
  @ViewChild('branch_country') branch_country: any;
  @ViewChild('branch_name_f') branch_name_f: any;
  @ViewChild('branch_code_f') branch_code_f: any;
  @ViewChild('paymode_f') paymode_f: any;
  @ViewChild('contact_no_f') contact_no_f: any;
  @ViewChild('company_name') company_name: any;
  
  country: any;
  state: any;
  valForm: FormGroup;
  valForms: FormGroup;
  pay: any;
  branch: any;
  del_id: any;
  btn:any;
  paymode: Object;

  constructor(public service1:ReportServiceService,public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager, private excelService: ExcelService) {
    this.valForm = fb.group({
      'countryId': [null],
      'stateId': [null],
      'originName': [null],
      'address': [null],
      'originCode': [null],
      'originPrefix': [null],
      'contactNo': [null],
      'emailId': [null],
      'contactPerson': [null],
      'panNo': [null],
      'gstNo': [null],
      'creditLimit': [null],
      'creditDays': [null],
      'openingBalance': [null],
      'paymentMode': [null],
      'pointId': [null],
      'originId': [null],
      'consignor_city':[null],
      'userName':[null],
      'password':[null],
      'organizationId':[null]

    })
    this.valForms = fb.group({
      'branchId':['1'],  'operationMail':[null],
      'originName':[null],  'csMail':[null],
      'countryId':[null],  'billingMail':[null],
      'originCode':[null],  'creditDays':[null],
      'stateId':[null],  'contactPerson':[null],
      'clientCity':[null],  'address2':[null],
      'panNo':[null],'openingBalance':[null],
      'gstNo':[null],'lefAmt':[null],
      'address':[null],'userName':['test5'],
      'pincode':[null],'password':['test5'],
      'emailId':[null],'originPrefix':[null],
      'contactNo':[null],'gstStatus':[null],'totCreditAmt':[null],
      'activeStatus':[null],'webStatus':[null],'address3':[null],
      'organizationId':['3'],'paymentMode':[null],'creditLimit':[null],
      'userId':[null],'contractCopy':[null],'employeeId':[null],'parentOriginId':[null],'pointId':[null],'originId':[null],

    })
  }

  ngOnInit() {
    this.btn="2";
    this.get_country();
    this.get_branch();
    this.get_paymode();
    this.getOrganization()
  }

  get_country() {
    this.service.get_orgin_country().subscribe(data => {
      this.country = data

    })
  }
  get_state(value) {
    this.service.get_state_clr(value).subscribe(data => {
      this.state = data
      console.log('s', this.state)

    })
  }
  // get_pay() {
  //   this.service.get_payment().subscribe(data => {
  //     this.pay = data
  //     console.log('s', this.pay)

  //   })
  // }
  get_branch() {
    this.service.get_origin_branch().subscribe(data => {
      this.branch = data
      console.log('s', this.branch)

    })
  }
  get_paymode() {
    this.service.get_payment().subscribe(data => {
      this.paymode = data;


    })
  }

  save(item) {
    if(this.valForm.value.countryId ==" "|| this.valForm.value.countryId == null){
      this.toastr.warningToastr('please select Branch Country')
      this.branch_country.nativeElement.focus();
    }
    else if(this.valForm.value.originName ==" " || this.valForm.value.originName == null){

      this.toastr.warningToastr('please select Branch name')
      this.branch_name_f.nativeElement.focus();
    }
    else if(this.valForm.value.originCode ==" " || this.valForm.value.originCode == null){
      this.toastr.warningToastr('please enter Branch code')
      this.branch_code_f.nativeElement.focus();
    }
    else if(this.valForm.value.organizationId ==" " || this.valForm.value.organizationId == null){
      this.toastr.warningToastr('please enter Organization Name')
      this.company_name.nativeElement.focus();
    }
    else if(this.valForm.value.consignor_city ==" " || this.valForm.value.consignor_city == null){
      this.toastr.warningToastr('please enter City Name')
      this.contact_no_f.nativeElement.focus();
    }
    else if(this.valForm.value.paymentMode ==" " || this.valForm.value.paymentMode == null){
      this.toastr.warningToastr('please enter paymentMode')
      this.paymode_f.nativeElement.focus();
    }
    else{
    this.service.insert_branch(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_branch();
        this.reset();
      }          
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }
      console.log(data)
    })
  }
  

}
insert_client_n(item){  
  this.valForms.value.originName=this.valForm.value.originName
  this.valForms.value.userName=this.valForm.value.originName
  this.valForms.value.originCode=this.valForm.value.originCode+'C'
  this.valForms.value.countryId=this.valForm.value.countryId
  this.valForms.value.stateId=this.valForm.value.stateId
  this.service.insert_client(item).subscribe(getcoun=>{ 
    if(getcoun['message'][0] == 'SUCCESS'){
      this.toastr.successToastr('Successfully Added.', 'Success!');   
      } 
      else{
      this.toastr.errorToastr('Failed',getcoun['message'][0]);
      } 
})
  
}
  update_branch(id) {
    this.service.update_branch(id).subscribe(data => {
      if (data['message'][0] == 'SUCCESS')  {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_branch();
        this.reset();
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    });
  }
  edit(id) {
    this.btn="1";
    this.valForm.controls['countryId'].setValue(id.countryId);
    this.get_state(id.countryId);
    this.valForm.controls['stateId'].setValue(id.stateId);
    this.valForm.controls['originName'].setValue(id.originName);
    this.valForm.controls['address'].setValue(id.address);
    this.valForm.controls['originCode'].setValue(id.originCode);
    this.valForm.controls['originPrefix'].setValue(id.originPrefix);
    this.valForm.controls['contactNo'].setValue(id.contactNo);
    this.valForm.controls['emailId'].setValue(id.emailId);
    this.valForm.controls['contactPerson'].setValue(id.contactPerson);
    this.valForm.controls['panNo'].setValue(id.panNo);
    this.valForm.controls['gstNo'].setValue(id.gstNo);
    this.valForm.controls['creditLimit'].setValue(id.creditLimit);
    this.valForm.controls['creditDays'].setValue(id.creditDays);
    this.valForm.controls['openingBalance'].setValue(id.openingBalance);
    this.valForm.controls['paymentMode'].setValue(id.paymentMode);
    this.valForm.controls['pointId'].setValue(id.pointId);
    this.valForm.controls['originId'].setValue(id.originId);   
    this.valForm.controls['consignor_city'].setValue(id.consignor_city);
    this.valForm.controls['userName'].setValue(id.userName);
    this.valForm.controls['password'].setValue(id.password);
    this.valForm.controls['organizationId'].setValue(id.organizationId);
    
    this.del_id = id.pointId;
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

                this.service.delete_branch(this.del_id).subscribe(data => {
                  console.log(data['message'][0])
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_branch();
                    this.reset();
                  }
                  else {
                    this.toastr.errorToastr('Deleted FAILED',data['message'][0]);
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

  reset() {
    this.btn="2";
    this.valForm.reset();
  }
  export() {
    if (this.branch == null || this.branch == undefined || this.branch.length == 0) {
      this.toastr.errorToastr('No Bill here!')
    } else {
      this.excelService.exportAsExcelFile(this.branch, 'Sender & Recevier ');
    }
  }
  company:any;
  getOrganization(){
    this.service1.get_Organization().subscribe(getcoun=>{
      this.company = getcoun;
     console.log(this.company,'org')
  })
  }
}
