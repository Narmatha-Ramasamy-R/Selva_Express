import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-transit-type',
  templateUrl: './transit-type.component.html',
  styleUrls: ['./transit-type.component.scss']
})
export class TransitTypeComponent implements OnInit {
  transit: Object;
  valForm: FormGroup;
  del_code: any;
  btn: string;
  @ViewChild('transit_n') transit_n: any
  @ViewChild('code_des_f') code_des_f: any
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager) {
    this.valForm = fb.group({
      'transitTypeName': [null],
      'transitTypeCode': [null],
    'transitTypeId':[null]
 
      })
   }

  ngOnInit() {
    this.btn='2'
    this.get_transit_type()
  }
  get_transit_type(){
    this.service.get_transit_type_S().subscribe(data => {
      this.transit = data
  
  })
  }

  insert_transit(item) {
    if(this.valForm.value.transitTypeName == "" || this.valForm.value.transitTypeName ==  null || this.valForm.value.transitTypeName ==  undefined){
      this.toastr.warningToastr('Please enter transit type name');
      this.transit_n.nativeElement.focus();
    }else if(this.valForm.value.transitTypeCode == "" || this.valForm.value.transitTypeCode ==  null || this.valForm.value.transitTypeCode ==  undefined){
      this.toastr.warningToastr('Please enter transit type code');
      this.code_des_f.nativeElement.focus();
    }
    else{
    this.service.insert_transit(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_transit_type();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }
  }
  update_transit(item){
    if(this.valForm.value.transitTypeName == "" || this.valForm.value.transitTypeName ==  null || this.valForm.value.transitTypeName ==  undefined){
      this.toastr.warningToastr('Please enter transit type name');
      this.transit_n.nativeElement.focus();
    }else if(this.valForm.value.transitTypeCode == "" || this.valForm.value.transitTypeCode ==  null || this.valForm.value.transitTypeCode ==  undefined){
      this.toastr.warningToastr('Please enter transit type code');
      this.code_des_f.nativeElement.focus();
    }
    else{
    this.service.update_transit(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_transit_type();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }
  }
  edit(id){
    this.btn='1'
    this.valForm.controls['transitTypeName'].setValue(id.transitTypeName);
    this.valForm.controls['transitTypeCode'].setValue(id.transitTypeCode);
    this.valForm.controls['transitTypeId'].setValue(id.transitTypeId);
this.del_code=id.transitTypeId
  }
  reset(){
    this.btn="2";
    this.valForm.reset()
  }
  delete(){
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
   
              this.service.delete_transit(this.del_code).subscribe(data=>{
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_transit_type();
                this.reset();
              }
              else{
                this.toastr.errorToastr(data['message'][0],'Failed');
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
