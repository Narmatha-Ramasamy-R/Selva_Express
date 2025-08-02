import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-delivery-state',
  templateUrl: './delivery-state.component.html',
  styleUrls: ['./delivery-state.component.scss']
})
export class DeliveryStateComponent implements OnInit {
  valForm: FormGroup;
  @ViewChild('country_f') country_f: any
  @ViewChild('state_codef') state_codef: any
  @ViewChild('state_namef') state_namef: any
  delivery: any;
  country: any;
  del_id: any;
  btn: any;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,) {
    this.valForm = fb.group({
      'deliveryStateName': [null, Validators.required],
      'countryId': [null, Validators.required],
      'stateCode': [null, Validators.required],
      'customStateCode': [null],
      'deliveryStateId': [null]

    })
  }

  ngOnInit() {
    this.btn = "2";
    this.get_delivery_tab();
    this.get_country();
  }





  get_delivery_tab() {
    this.service.get_dvl_state().subscribe(data => {
      this.delivery = data

    })
  }
  get_country() {
    this.service.get_cntry().subscribe(data => {
      this.country = data

    })
  }
  


  save(item) {
    if (this.valForm.value.countryId == " " || this.valForm.value.countryId == null || this.valForm.value.countryId == undefined) {
      this.toastr.warningToastr('please select Country Name')
      this.country_f.nativeElement.focus();
    }
    else if (this.valForm.value.deliveryStateName == " " || this.valForm.value.deliveryStateName == null) {
      this.toastr.warningToastr('please select deliveryStateName')
      this.state_namef.nativeElement.focus();
    } else if (this.valForm.value.stateCode == " " || this.valForm.value.stateCode == null) {
      this.toastr.warningToastr('please select stateCode')
      this.state_codef.nativeElement.focus();
    }
    else {
      this.service.inser_delv_state(item).subscribe(data => {
        console.log(data['message'][0])

        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_delivery_tab();
          this.reset();

        }
        else {

          this.toastr.errorToastr('Insert Failed', data['message'][0]);
        }


      })


    }
  }

  update_del(id) {
    if (this.valForm.value.countryId == " " || this.valForm.value.countryId == null || this.valForm.value.countryId == undefined) {
      this.toastr.warningToastr('please select Country Name')
      this.country_f.nativeElement.focus();
    }
    else if (this.valForm.value.deliveryStateName == " " || this.valForm.value.deliveryStateName == null) {
      this.toastr.warningToastr('please select deliveryStateName')
      this.state_namef.nativeElement.focus();
    } else if (this.valForm.value.stateCode == " " || this.valForm.value.stateCode == null) {
      this.toastr.warningToastr('please select stateCode')
      this.state_codef.nativeElement.focus();
    }
    else {
      this.service.update_delv_state(id).subscribe(data => {


        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_delivery_tab();
          this.reset();

        }
        else {

          this.toastr.errorToastr('Cannot Updated Failed', data['message'][0]);
        }

      });
    }
  }
  edit(id) {
    this.btn = "1";
    this.valForm.controls['deliveryStateName'].setValue(id.deliveryStateName);
    this.valForm.controls['countryId'].setValue(id.countryId);
    this.valForm.controls['stateCode'].setValue(id.stateCode);
    this.valForm.controls['customStateCode'].setValue(id.customStateCode);
    this.valForm.controls['deliveryStateId'].setValue(id.deliveryStateId);
    this.del_id = id.deliveryStateId;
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

                this.service.del_dvl_state(this.del_id).subscribe(data => {
                  console.log(data['message'][0])
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_delivery_tab();
                    this.reset();
                  }
                  else {
                    this.toastr.errorToastr('Deleted Failed', data['message'][0]);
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
    this.btn = "2";
    this.valForm.reset();
  }


}
