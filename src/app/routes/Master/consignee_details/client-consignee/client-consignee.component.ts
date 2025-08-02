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
  selector: 'app-client-consignee',
  templateUrl: './client-consignee.component.html',
  styleUrls: ['./client-consignee.component.scss']
})
export class ClientConsigneeComponent implements OnInit {
  consignee: any;
  btn: string;
  valForm: FormGroup;
  del_id: any;
  consignee_name: Object;
  client: Object;
  delvy_area: Object;
  @ViewChild('name_c_f') name_c_f: ElementRef;
  @ViewChild('country_cde') country_cde: ElementRef;
  @ViewChild('phe_cde') phe_cde: ElementRef;
  

  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, public route : ActivatedRoute,public router: Router) {
      this.valForm = fb.group({   
        'clientId':[null],
        'destinationId':[null],
        'consigneeId':[null],
        'mappingId':[null],
       
          });
         
     }

  ngOnInit() {
    this.btn="2";
        this.get_consignee_map()
        this.get_consigne_name()
        this.get_delivery_area()
        this.get_client()
  }
  get_consignee_map(){
    this.service.get_consignee_mapping().subscribe(data => {
      this.consignee = data;
    })
  }
  get_consigne_name(){
    this.service.get_consignee_name().subscribe(data => {
      this.consignee_name = data;
    })
  }
  get_delivery_area(){
    this.service.get_delvy_area().subscribe(data => {
      this.delvy_area = data;
    })
  }
  get_client(){
    this.service.get_client().subscribe(data => {
      this.client = data;
    })
  }
  insert_consignee(item){
    if(this.valForm.value.clientId == " " || this.valForm.value.clientId == null) {
      this.toastr.warningToastr('please enter ClientName')
      this.name_c_f.nativeElement.focus();
    }
    else if(this.valForm.value.destinationId == " " || this.valForm.value.destinationId == null) {
      this.toastr.warningToastr('please enter Destination')
      this.country_cde.nativeElement.focus();
    }
    else if(this.valForm.value.consigneeId == " " || this.valForm.value.consigneeId == null) {
      this.toastr.warningToastr('please enter Consignee Name')
      this.phe_cde.nativeElement.focus();
    }
    else {
      this.service.insert_consigee_map(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_consignee_map();
          this.reset()
        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0]);
        }
      })
    }
  }
  update_consignee(item){
    if (this.valForm.value.clientId == " " || this.valForm.value.clientId == null) {
      this.toastr.warningToastr('please enter ClientName')
      this.name_c_f.nativeElement.focus();
    }
    else if (this.valForm.value.destinationId == " " || this.valForm.value.destinationId == null) {
      this.toastr.warningToastr('please enter Destination')
      this.country_cde.nativeElement.focus();
    }
   else if (this.valForm.value.consigneeId == " " || this.valForm.value.consigneeId == null) {
      this.toastr.warningToastr('please enter Consignee Name')
      this.phe_cde.nativeElement.focus();
    }
   else{
    this.service.update_consignee_map(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
       this.get_consignee_map();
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
    this.get_client()
    this.valForm.controls['clientId'].setValue(id.clientId);
    this.get_delivery_area()
    this.valForm.controls['destinationId'].setValue(id.destinationId);
    this. get_consigne_name()
    this.valForm.controls['consigneeId'].setValue(id.consigneeId)
    this.valForm.controls['mappingId'].setValue(id.mappingId)
    this.del_id=id.mappingId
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
                this.service.delete_consignee_map(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_consignee_map();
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
