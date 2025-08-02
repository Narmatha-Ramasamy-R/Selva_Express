import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';

import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { Router} from '@angular/router'
import { ActivatedRoute } from '@angular/router';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
  selector: 'app-origin-cus-details',
  templateUrl: './origin-cus-details.component.html',
  styleUrls: ['./origin-cus-details.component.scss']
})
export class OriginCusDetailsComponent implements OnInit {
  consignee: any;
  valForm: FormGroup;
  del_id: any;
  btn: string;
  @ViewChild('name_f') name_f: ElementRef;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, public route : ActivatedRoute,public router: Router) {
      this.valForm = fb.group({   
    'consigneeName':[null],
    'address':[null],
    'city':[null],
    'state':[null],
    'pincode':[null],
    'mobileNumber':[null],
    'consigneeId':[null]
      });
     }

  ngOnInit() {
    this.btn="2";
    this.get_consignee()
  }
get_consignee(){
  this.service.get_consignee().subscribe(data => {
    this.consignee = data;
  })
}
insert_consignee(item){
  if (this.valForm.value.consigneeName == " " || this.valForm.value.consigneeName == null) {
    this.toastr.warningToastr('please enter consigneeName')
    this.name_f.nativeElement.focus();
  }
  
  else{
  this.service.insert_consigee(item).subscribe(data => {
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
     this.get_consignee();
     this.reset()
    }
    else {
      this.toastr.errorToastr('Failed',data['message'][0]);
    }
  })
}
}
update_consignee(item){
  if (this.valForm.value.consigneeName == " " || this.valForm.value.consigneeName == null) {
    this.toastr.warningToastr('please enter consigneeName')
    this.name_f.nativeElement.focus();
  }
  
  else{
  this.service.update_consignee(item).subscribe(data => {
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
     this.get_consignee();
     this.reset()
    }
    else {
      this.toastr.errorToastr('Failed',data['message'][0]);
    }
  })
}
}
edit(id){
  this.btn="1";
  this.valForm.controls['consigneeName'].setValue(id.consigneeName)
  this.valForm.controls['address'].setValue(id.address)
  this.valForm.controls['city'].setValue(id.city)
  this.valForm.controls['state'].setValue(id.state)
  this.valForm.controls['pincode'].setValue(id.pincode)
  this.valForm.controls['mobileNumber'].setValue(id.mobileNumber)
  this.valForm.controls['consigneeId'].setValue(id.consigneeId)
  this.del_id=id.consigneeId
}
delete_consignee() {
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
              this.service.delete_consignee(this.del_id).subscribe(data => {
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                  this.get_consignee();
                  this.reset()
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
reset(){
  this.btn="2";
  this.valForm.reset()
}
}
