import { Component, OnInit ,ViewChild,ElementRef} from '@angular/core';
import{ReportServiceService}from '../../../../services/report-service.service'
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.scss']
})
export class DepartmentComponent implements OnInit {
  @ViewChild("com") com: ElementRef;
  @ViewChild('dept') dept: any;
valForm: any;
  ment:any;
  del_depart:any
  btn: string;
  constructor(public service:ReportServiceService,fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager) { 
    this.valForm=fb.group({
      'companyName':[null,Validators.required],
      'departmentName':[null],
 'departmentId':[null],
     })
  }

  ngOnInit() {
    this.btn='2'
    this.getDepartmentName();

  }
  getDepartmentName(){
    this.service.get_DepartmentName().subscribe(getcoun=>{
      this.ment = getcoun;
     console.log(this.ment)
  })
  }
  insertDepartmentName(item){
        
        if(this.valForm.value.companyName == "" || this.valForm.value.companyName == null){
          this.toastr.warningToastr('Please Select Company Name')
          this.com.nativeElement.focus();
         }
         else if(this.valForm.value.departmentName == "" || this.valForm.value.departmentName == null ){
          this.toastr.warningToastr('Please Select Deparment Name')
          this.dept.nativeElement.focus();
             } 
         else{
    console.log(item);
    this.service.insert_DepartmentName(item).subscribe(getcoun=>{ 
      console.log(getcoun['message'][0] == 'SUCCESS');
      if (getcoun['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.getDepartmentName(); 
        this.reset()
        } 
        else{
        this.toastr.errorToastr('Failed',getcoun['message'][0]);
        } 
  })
  }
}
  edit(deptpart)
  {
    this.btn='1'
   console.log(deptpart);
    this.valForm.controls['companyName'].setValue(deptpart.companyName);
    this.valForm.controls['departmentName'].setValue(deptpart.departmentName);
    this.valForm.controls['departmentId'].setValue(deptpart.departmentId);
    this.del_depart=deptpart.departmentId
  }
  updateDepartmentName(item) {
    if(this.valForm.value.companyName == "" || this.valForm.value.companyName == null){
      this.toastr.warningToastr('Please Select Company Name')
      this.com.nativeElement.focus();
     }
     else if(this.valForm.value.departmentName == "" || this.valForm.value.departmentName == null ){
      this.toastr.warningToastr('Please Select Deparment Name')
      this.dept.nativeElement.focus();
         } 
     else{
    console.log(item);
    this.service.update_DepartmentName(item).subscribe(getcoun=> {
      console.log(getcoun);
      if (getcoun['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.reset()
        this.getDepartmentName(); 
        
      }
      else {
        this.toastr.errorToastr(getcoun['message'][0], 'Failed');
        
      }
    });
  }
  }
  deleteDepartmentName() {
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
                this.service.delete_DepartmentName(this.del_depart).subscribe(getcoun => {
                  console.log(getcoun['message'][0] == 'SUCCESS');
                  if (getcoun['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');
                    this.reset()
                    this.getDepartmentName();  
        
  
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
