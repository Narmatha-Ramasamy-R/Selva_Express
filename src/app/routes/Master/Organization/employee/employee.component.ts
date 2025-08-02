import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import{ReportServiceService}from '../../../../services/report-service.service'
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  coun: any;
  valForm: any;
  sation:any;
  desi:any;
  dept:any;
  type:any;
  loc:any;
  try:any;
  country:any;
  del_employee:any;
  user_details: any;
  point: any;
  btn: string;
  @ViewChild('emp_n') emp_n: any; 
  // @ViewChild('country_f') country_f: any; 
  @ViewChild('org_f') org_f: any;
  @ViewChild('work_f') work_f: any;
  @ViewChild('dest_f') dest_f: any;
  @ViewChild('gen_f') gen_f: any;
  @ViewChild('add_ff') add_ff: any;
  @ViewChild('depart_f') depart_f: any;
  @ViewChild('dob_f') dob_f: any;
  @ViewChild('loc_f') loc_f: any;
  @ViewChild('da_of_f') da_of_f: any;
  @ViewChild('us_f') us_f: any;
  @ViewChild('pas_f') pas_f: any;
  @ViewChild('id_type_f') id_type_f: any;
  @ViewChild('id_type_number_f') id_type_number_f: any;
  @ViewChild('id_type_image_f') id_type_image_f: any;
  @ViewChild('mob_f') mob_f: any;
  @ViewChild('fileInput') fileInput: ElementRef;


  dates: any;
  today = new Date();
  licence_upload: any;
  valForm22: FormGroup;
  img_path: any;

  constructor(public service:ReportServiceService,fb: FormBuilder,public datepipe: DatePipe,public toastr: ToastrManager,public popupManager: PopupManager,  @Inject(LOCAL_STORAGE) private storage: WebStorageService) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"));
    this.dates = this.datepipe.transform(this.today, 'yyyy-MM-dd');
    this.valForm=fb.group({
      'employeeName':[null,Validators.required],
      'gender':[null],
      'dateOfBitrh':[null],
      'dateOfJoin':[this.dates],
      'address':[null],
      'mobileNumber':[null],
      'emailId':[null],
      'designationId':[null],
      'departmentId':[null],
      'userName':[null],
      'password':[null],
      'organizationId':[null],
      'workLocationId':[null],
      'country':[null],
      'userId':[null],
      'pointTypeId':[null],
      'id_type':[null],
      'id_type_number':[null],
      'id_photo':[null],
    })
    this.valForm22=fb.group({
      'avatar':[null],
    })
   }

  ngOnInit() {
    this.btn='2'
    this.get_country();
    this.get_org();
    this.get_designation();
    this.get_DepartmentName();
    this.getPoint_Type();
    this.valForm.controls['dateOfJoin'].setValue(this.dates);
    // this.getwrk_location(1);
    this.get_Employee();
  }

  get_country(){
    this.service.getcountry().subscribe(getcoun=>{
      this.coun = getcoun;
     console.log(this.coun)
  })
  }
  get_org(){
    this.service.getorg().subscribe(getcoun=>{
      this.sation = getcoun;
     console.log(this.sation)
  })
  }
  get_designation(){
    this.service.getdesignation().subscribe(getcoun=>{
      this.desi = getcoun;
     console.log(this.desi)
  })
  }
  get_DepartmentName(){
    this.service.getDepartmentName().subscribe(getcoun=>{
      this.dept = getcoun;
     console.log(this.dept)
  })
  }
  getPoint_Type(){
    this.service.getPointType().subscribe(getcoun=>{
      this.type = getcoun;
     console.log(this.type)
  })
  }
  getwrk_location() {
    this.point=this.valForm.value.pointTypeId
    this.service.getwrklocation(this.point,'1').subscribe(getcoun=>{
      this.loc = getcoun;
     console.log(this.loc)
  })
  }
  get_Employee(){
    this.service.getEmployee().subscribe(getcoun=>{
      this.country = getcoun;
     console.log(this.country);
  })
  }
  submit(item){
    item.id_photo=this.licence_upload;
    console.log(item)
    console.log('item')
    if (this.valForm.value.employeeName == " " || this.valForm.value.employeeName == null) {
      this.toastr.warningToastr('please enter employeeName')
      this.emp_n.nativeElement.focus();
    }else if (this.valForm.value.organizationId == " " || this.valForm.value.organizationId == null) {
      this.toastr.warningToastr('please enter organization')
      this.org_f.nativeElement.focus();
    }
    else if (this.valForm.value.pointTypeId == " " || this.valForm.value.pointTypeId == null) {
      this.toastr.warningToastr('please enter location type')
      this.work_f.nativeElement.focus();
    }
    else if (this.valForm.value.workLocationId == " " || this.valForm.value.workLocationId == null) {
      this.toastr.warningToastr('please enter worklocation type')
      this.da_of_f.nativeElement.focus();
    }
    else if (this.valForm.value.mobileNumber == " " || this.valForm.value.mobileNumber == null) {
      this.toastr.warningToastr('Please Enter Mobile No')
      this.mob_f.nativeElement.focus();
    }
    else if (this.valForm.value.designationId == " " || this.valForm.value.designationId == null) {
      this.toastr.warningToastr('please enter designation')
      this.dest_f.nativeElement.focus();
    }else if (this.valForm.value.gender == " " || this.valForm.value.gender == null) {
      this.toastr.warningToastr('please choose gender')
      this.gen_f.nativeElement.focus();
    }else if (this.valForm.value.address == " " || this.valForm.value.address == null) {
      this.toastr.warningToastr('please enter address')
      this.add_ff.nativeElement.focus();
    }else if (this.valForm.value.departmentId == " " || this.valForm.value.departmentId == null) {
      this.toastr.warningToastr('please enter departmentId')
      this.depart_f.nativeElement.focus();
    }else if (this.valForm.value.dateOfBitrh == " " || this.valForm.value.dateOfBitrh == null) {
      this.toastr.warningToastr('please enter dateOfBitrh')
      this.dob_f.nativeElement.focus();
    }
    
    else if (this.valForm.value.dateOfJoin == " " || this.valForm.value.dateOfJoin == null) {
      this.toastr.warningToastr('please enter dateOfJoin')
      this.da_of_f.nativeElement.focus();
    }else if (this.valForm.value.userName == " " || this.valForm.value.userName == null) {
      this.toastr.warningToastr('please enter userName')
      this.us_f.nativeElement.focus();
    }else if (this.valForm.value.password == " " || this.valForm.value.password == null) {
      this.toastr.warningToastr('please enter password')
      this.pas_f.nativeElement.focus();
    }
    else if (this.valForm.value.id_type == " " || this.valForm.value.id_type == null) {
      this.toastr.warningToastr('Please Select Id Type')
      this.id_type_f.nativeElement.focus();
    }
    else if (this.valForm.value.id_type_number == " " || this.valForm.value.id_type_number == null) {
      this.toastr.warningToastr('Please Enter Id Type number')
      this.id_type_number_f.nativeElement.focus();
    }
    // else if (this.valForm.value.id_photo == " " || this.valForm.value.id_photo == null) {
    //   this.toastr.warningToastr('Please Select ID Type Image')
    //   this.id_type_image_f.nativeElement.focus();
    // }
   
    else{
    console.log('insrt',item);
    item.id_photo=this.licence_upload
    this.service.insert(item).subscribe(getcoun=>{ 
     
      if(getcoun['message'][0]== 'SUCCESS'){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.get_Employee(); 
        this.reset(); 
        } 
        else{
        this.toastr.errorToastr('Failed',getcoun['message'][0]);
        } 
  })
  
  }
  }
  edit(country)
  {
    this.btn='1'
   console.log(country);
    this.valForm.controls['employeeName'].setValue(country.employeeName);
    this.valForm.controls['gender'].setValue(country.gender);
    this.valForm.controls['dateOfBitrh'].setValue(country.dateOfBitrh);
    this.valForm.controls['dateOfJoin'].setValue(country.dateOfJoin);
    this.valForm.controls['address'].setValue(country.address);
    this.valForm.controls['mobileNumber'].setValue(country.mobileNumber);
    this.valForm.controls['emailId'].setValue(country.emailId);
    this.valForm.controls['designationId'].setValue(country.designationId);
    this.valForm.controls['departmentId'].setValue(country.departmentId);
    this.valForm.controls['userName'].setValue(country.userName);
    this.valForm.controls['password'].setValue(country.password);  
    this.valForm.controls['organizationId'].setValue(country.organizationId);  
    this.valForm.controls['workLocationId'].setValue(country.workLocationId); 
    this.valForm.controls['pointTypeId'].setValue(country.pointId);  
    this.valForm.controls['country'].setValue(country.countryCode);
    this.valForm.controls['userId'].setValue(country.userId);  
    this.valForm.controls['id_type'].setValue(country.id_type);  
    this.valForm.controls['id_type_number'].setValue(country.id_type_number);  
    this.licence_upload=country.id_photo;
    this.img_path=country.id_photo;
    this.del_employee=country.userId
    // this.valForm.controls['location_type'].setValue(country.location_type);
    // this.del_country_code=country.country_code
  }
  update_country(item) {
    item.id_photo=this.licence_upload;
    console.log(item)
    console.log('item')
    if (this.valForm.value.employeeName == " " || this.valForm.value.employeeName == null) {
      this.toastr.warningToastr('please enter employeeName')
      this.emp_n.nativeElement.focus();
    }else if (this.valForm.value.organizationId == " " || this.valForm.value.organizationId == null) {
      this.toastr.warningToastr('please enter organization')
      this.org_f.nativeElement.focus();
    }
    else if (this.valForm.value.pointTypeId == " " || this.valForm.value.pointTypeId == null || this.valForm.value.pointTypeId == undefined) {
      this.toastr.warningToastr('please enter location type')
      this.work_f.nativeElement.focus();
    }
    else if (this.valForm.value.workLocationId == " " || this.valForm.value.workLocationId == null) {
      this.toastr.warningToastr('please enter worklocation type')
      this.da_of_f.nativeElement.focus();
    }
    else if (this.valForm.value.mobileNumber == " " || this.valForm.value.mobileNumber == null) {
      this.toastr.warningToastr('Please Enter Mobile No')
      this.mob_f.nativeElement.focus();
    }
    else if (this.valForm.value.designationId == " " || this.valForm.value.designationId == null) {
      this.toastr.warningToastr('please enter designation')
      this.dest_f.nativeElement.focus();
    }else if (this.valForm.value.gender == " " || this.valForm.value.gender == null) {
      this.toastr.warningToastr('please choose gender')
      this.gen_f.nativeElement.focus();
    }else if (this.valForm.value.address == " " || this.valForm.value.address == null) {
      this.toastr.warningToastr('please enter address')
      this.add_ff.nativeElement.focus();
    }else if (this.valForm.value.departmentId == " " || this.valForm.value.departmentId == null) {
      this.toastr.warningToastr('please enter departmentId')
      this.depart_f.nativeElement.focus();
    }else if (this.valForm.value.dateOfBitrh == " " || this.valForm.value.dateOfBitrh == null) {
      this.toastr.warningToastr('please enter dateOfBitrh')
      this.dob_f.nativeElement.focus();
    }else if (this.valForm.value.dateOfJoin == " " || this.valForm.value.dateOfJoin == null) {
      this.toastr.warningToastr('please enter dateOfJoin')
      this.da_of_f.nativeElement.focus();
    }else if (this.valForm.value.userName == " " || this.valForm.value.userName == null) {
      this.toastr.warningToastr('please enter userName')
      this.us_f.nativeElement.focus();
    }else if (this.valForm.value.password == " " || this.valForm.value.password == null) {
      this.toastr.warningToastr('please enter password')
      this.pas_f.nativeElement.focus();
    }
    else if (this.valForm.value.id_type == " " || this.valForm.value.id_type == null) {
      this.toastr.warningToastr('Please Select Id Type')
      this.id_type_f.nativeElement.focus();
    }
    else if (this.valForm.value.id_type_number == " " || this.valForm.value.id_type_number == null) {
      this.toastr.warningToastr('Please Enter Id Type number')
      this.id_type_number_f.nativeElement.focus();
    }
    // else if (this.valForm.value.id_photo == " " || this.valForm.value.id_photo == null) {
    //   this.toastr.warningToastr('Please Select ID Type Image')
    //   this.id_type_image_f.nativeElement.focus();
    // }
    else{
    console.log(this.del_employee,item);
    item.id_photo=this.licence_upload;
    this.service.update_EmployeeDetails(item).subscribe(getcoun=> {
      console.log(getcoun);
      if(getcoun['message'][0]== 'SUCCESS'){
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.reset();
        this.get_Employee();  
        
      }
      else {
        this.toastr.errorToastr(getcoun['message'][0], 'Failed');
        
      }
    });
  }
}
  reset() {
    this.btn='2'
    this.valForm.reset();
    this.valForm.controls['dateOfJoin'].setValue(this.dates);
    this.fileInput.nativeElement.value = '';
    this.licence_upload='';


  }


  deleteemployee() {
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
                this.service.delete_employee(this.del_employee).subscribe(getcoun => {
                 
                  if (getcoun['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');                   
                    this.get_Employee();
                    this.reset();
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


  onFileSelect(event) { 
   
    if (event.target.files.length > 0) { 
      const file = event.target.files[0]; 
      this.valForm22.get('avatar').setValue(file); 
      this.onSubmit(); 
    } 
  }

  onSubmit() { 
 
    const formData = new FormData(); 
    formData.append('avatar', this.valForm22.get('avatar').value); 
    this.service.uploadFile(formData).subscribe( 
      (res) => { 
            // waybill_no:reference_no, 
            this.licence_upload=res.url 
          
      } 
     
      ); 
    }

}
