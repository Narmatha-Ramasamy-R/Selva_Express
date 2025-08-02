import { Component, OnInit, ViewChild } from '@angular/core';
import{ReportServiceService} from '../../../../services/report-service.service'
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent implements OnInit {
  company:any;
  valForm: FormGroup;
  del_pointid:any;
  btn: string;
  @ViewChild('name_f') name_f: any;
  @ViewChild('coe_f') coe_f: any;
  @ViewChild('year_f') year_f: any;
  constructor(public service:ReportServiceService,fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager) {
    this.valForm=fb.group({
      'organizationName':[null,Validators.required],
'address':[null],
'website':[null],
'organizationCode':[null],
'mailId':[null],
'logo':[null],
'phoneNumber':[null],
'tinNumber':[null],
'yearOfEstablishment':[null],
'panNumber':[null],
'bankName':[null],
'bankBranchName':[null],
'bankAccNo':[null],
'ifscCode':[null],
'swiftCode':[null],
'bankAddress':[null],
'pointId':[null],
  })
   }

  ngOnInit() {
    this.btn='2'
    this.getOrganization();
  }
  getOrganization(){
    this.service.get_Organization().subscribe(getcoun=>{
      this.company = getcoun;
     console.log(this.company,'org')
  })
  }
  insertOrganizationName(item){
    if(this.valForm.value.organizationName == "" || this.valForm.value.organizationName == null){
      this.toastr.warningToastr('Please Select Company Name')
      this.name_f.nativeElement.focus();
     }
     else if(this.valForm.value.organizationCode == "" || this.valForm.value.organizationCode == null ){
      this.toastr.warningToastr('Please Select Deparment Name')
      this.coe_f.nativeElement.focus();
     }else if(this.valForm.value.yearOfEstablishment == "" || this.valForm.value.yearOfEstablishment == null ){
      this.toastr.warningToastr('Please enter yearOfEstablishment')
      this.year_f.nativeElement.focus();
     }
     else{
    this.service.insert_OrganizationName(item).subscribe(getcoun=>{ 
      // console.log(getcoun['messageCode'] == '0000');
      if(getcoun['message'][0] == 'SUCCESS'){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.getOrganization(); 
        this.reset()
        } 
        else{
        this.toastr.errorToastr('Failed',getcoun['message'][0]);
        } 
  })
  
}
  }
  edit(country)
  {
   console.log( country);
   this.btn='1'
    this.valForm.controls['organizationName'].setValue( country.organizationName);
    this.valForm.controls['address'].setValue( country.address);
    this.valForm.controls['website'].setValue( country.website);
    this.valForm.controls['organizationCode'].setValue( country.organizationCode);
    this.valForm.controls['mailId'].setValue( country.mailId);
    this.valForm.controls['logo'].setValue( country.logo);
    this.valForm.controls['phoneNumber'].setValue( country.phoneNumber);
    this.valForm.controls['tinNumber'].setValue( country.tinNumber);
    this.valForm.controls['yearOfEstablishment'].setValue( country.yearOfEstablishment);
    this.valForm.controls['panNumber'].setValue( country.panNumber);
    this.valForm.controls['bankName'].setValue( country.bankName);
    this.valForm.controls['bankBranchName'].setValue( country.bankBranchName);
    this.valForm.controls['bankAccNo'].setValue( country.bankAccNo);
    this.valForm.controls['ifscCode'].setValue( country.ifscCode);
    this.valForm.controls['swiftCode'].setValue( country.swiftCode);
    this.valForm.controls['bankAddress'].setValue( country.bankAddress);
    this.valForm.controls['pointId'].setValue( country.pointId);
    this.del_pointid=country.pointId
  }
  updateOrganizationName(item) { 
    if(this.valForm.value.organizationName == "" || this.valForm.value.organizationName == null){
      this.toastr.warningToastr('Please Select Company Name')
      this.name_f.nativeElement.focus();
     }
     else if(this.valForm.value.organizationCode == "" || this.valForm.value.organizationCode == null ){
      this.toastr.warningToastr('Please Select Code')
      this.coe_f.nativeElement.focus();
     } else if(this.valForm.value.yearOfEstablishment == "" || this.valForm.value.yearOfEstablishment == null ){
      this.toastr.warningToastr('Please enter yearOfEstablishment')
      this.year_f.nativeElement.focus();
     }
     else{
    this.service.update_OrganizationName(item).subscribe(getcoun=> {   
      if (getcoun['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.reset();
        this.getOrganization();   
      }
      else {
        this.toastr.errorToastr(getcoun['message'][0], 'Failed');       
      }
    });
  }
}
  deleteOrganizationName() {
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
                this.service.delete_OrganizationName(this.del_pointid).subscribe(getcoun => {
                  console.log(getcoun['messageCode'] == '0000');
                  if (getcoun['messageCode'] == '0000') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');
                    this.reset()
                    this.getOrganization(); 
        
  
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
    this.btn='2'
    this.valForm.reset();
  }
}
