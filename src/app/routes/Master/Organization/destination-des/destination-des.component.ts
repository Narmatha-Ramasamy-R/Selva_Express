import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import{ReportServiceService}from '../../../../services/report-service.service'
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
@Component({
  selector: 'app-destination-des',
  templateUrl: './destination-des.component.html',
  styleUrls: ['./destination-des.component.scss']
})
export class DestinationDesComponent implements OnInit {

  valForm: any;
  desi:any;
  item:any;
  del_desigid:any;
  country: Object;
  btn: string;
  @ViewChild('chrg') chrg: ElementRef;
  constructor(public service:ReportServiceService,fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager) {
    this.valForm=fb.group({
      'designationName':[null,Validators.required],
'designationId':[null],


    })
   }

  ngOnInit() {
    this.btn='2';
    this.get_DesignationName();
  }
  get_DesignationName(){
    this.service.getDesignationName().subscribe(getcoun=>{
      this.country = getcoun;
     console.log(this.desi)
  })
  }
  insertDesignationName(item){
    console.log(item);
    if (this.valForm.value.designationName == " " || this.valForm.value.designationName == null) {
      this.toastr.warningToastr('please enter designationName')
      this.chrg.nativeElement.focus();
    }
   else{
    this.service.insert_DesignationName(item).subscribe(getcoun=>{ 
      console.log(getcoun['message'][0] == 'SUCCESS');
      if(getcoun['message'][0] == 'SUCCESS'){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.get_DesignationName(); 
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
    this.btn='1';
   console.log(country);
    this.valForm.controls['designationName'].setValue(country.designationName);
    this.valForm.controls['designationId'].setValue(country.designationId);
    this.del_desigid=country.designationId
  }
  updateDesignationName(item) {
    if (this.valForm.value.designationName == " " || this.valForm.value.designationName == null) {
      this.toastr.warningToastr('please enter designationName')
      this.chrg.nativeElement.focus();
    }
   else{
    this.service.update_DesignationName(item).subscribe(getcoun=> {
      console.log(getcoun);
      if(getcoun['message'][0] == 'SUCCESS'){
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.reset();
        this.get_DesignationName(); 
        
      }
      else {
        this.toastr.errorToastr('Failed',getcoun['message'][0]);
        
      }
    });
  }
}

  deleteDesignationName() {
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
                this.service.delete_DesignationName(this.del_desigid).subscribe(getcoun => {
                  console.log(getcoun['message'][0] == 'SUCCESS');
                  if (getcoun['messageCode'] == '0000') {
                    this.toastr.successToastr('Successfully Updated.', 'Success!');
                    this.reset()
                    this.get_DesignationName(); 
        
  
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
  this.btn='2';
  this.valForm.reset();
}

}
