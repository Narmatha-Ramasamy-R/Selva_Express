import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-airlines-details',
  templateUrl: './airlines-details.component.html',
  styleUrls: ['./airlines-details.component.scss']
})
export class AirlinesDetailsComponent implements OnInit {
  airlines: any;
  del_code: any;
  valForm: FormGroup;
  btn: string;
  transit: Object;

  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager) { 
    this.valForm = fb.group({
      'shipmentCompanyName': [null],
      'shipmentCompanyCode': [null],
    'shipmentCompanyEmailAddress':[null],
    'shipmentCompanyWebsite': [null],
    'shipmentCompanyPhoneNumber': [null],
  'shipmentCompanyAddress':[null],
  'shipmentCompanyId':[null],
  'transitTypeId': [null],
  'airlinesCode':[null]
 
      })
  }

  ngOnInit() {
    this.get_airlines_get()
    this.get_transit_type()
  }
  get_airlines_get(){
    this.service.get_airlines().subscribe(data => {
      this.airlines = data
  
  })
  }
  get_transit_type(){
    this.service.get_transit().subscribe(data => {
      this.transit = data
  
  })
  }

  insert_transit(item) {
    if(this.valForm.value.transitTypeId == '' || this.valForm.value.transitTypeId == null){
this.toastr.warningToastr('please select transit type')
    }
    else if(this.valForm.value.shipmentCompanyCode == '' || this.valForm.value.shipmentCompanyCode == null){
      this.toastr.warningToastr('please select Mawb code')
    }
    else if(this.valForm.value.shipmentCompanyName == '' || this.valForm.value.shipmentCompanyName == null){
      this.toastr.warningToastr('please select Company name')
    }
    else if(this.valForm.value.airlinesCode == '' || this.valForm.value.airlinesCode == null){
      this.toastr.warningToastr('please select airlinesCode')
    }
   else{
    this.service.insert_airlines(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_airlines_get();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }
  }
  update_transit(item){
    this.service.update_airlines(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_airlines_get();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }

  edit(id){
    this.btn='1'
    this.valForm.controls['shipmentCompanyName'].setValue(id.shipmentCompanyName);
    this.valForm.controls['shipmentCompanyCode'].setValue(id.shipmentCompanyCode);
    this.valForm.controls['shipmentCompanyEmailAddress'].setValue(id.shipmentCompanyEmailAddress);
    this.valForm.controls['shipmentCompanyWebsite'].setValue(id.shipmentCompanyWebsite);
    this.valForm.controls['shipmentCompanyPhoneNumber'].setValue(id.shipmentCompanyPhoneNumber);
    this.valForm.controls['shipmentCompanyAddress'].setValue(id.shipmentCompanyAddress);
    this.valForm.controls['shipmentCompanyId'].setValue(id.shipmentCompanyId);
    this.get_transit_type()
    this.valForm.controls['transitTypeId'].setValue(id.transitTypeId)
    this.valForm.controls['airlinesCode'].setValue(id.airlinesCode);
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
   
              this.service.delete_airlines(this.del_code).subscribe(data=>{
                if (data['messageCode'] == '0000') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_airlines_get();
                this.reset();
              }
              else{
                this.toastr.errorToastr(data['messageCode'],'Failed');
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
