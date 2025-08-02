import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-charge-name',
  templateUrl: './charge-name.component.html',
  styleUrls: ['./charge-name.component.scss']
})
export class ChargeNameComponent implements OnInit {
  valForm: FormGroup;
  chargename: any;
  chargenametab: any;
  del_id: any;
  btn: string;
  @ViewChild('chrg') chrg: ElementRef;
  @ViewChild('one_f') one_f: ElementRef;
  @ViewChild('two_f') two_f: ElementRef;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,) {
    this.valForm = fb.group({
      'chargeTypeName': [null],
      'chargeName': [null],
      'hsnCode': [null],
      'oldChargeName': [null]
    })
  }

  ngOnInit() {
    this.btn = '2'
    this.get_name_tab();
    this.get_charge_tab();
  }
  get_name_tab() {
    this.service.get_charge_name().subscribe(data => {
      this.chargename = data

    })
  }
  get_charge_tab() {
    this.service.get_charge().subscribe(data => {
      this.chargenametab = data

    })
  }

  save(item) {
    if (this.valForm.value.chargeTypeName == " " || this.valForm.value.chargeTypeName == null) {
      this.toastr.warningToastr('please enter chargeTypeName')
      this.chrg.nativeElement.focus();
    }
    else if (this.valForm.value.chargeName == " " || this.valForm.value.chargeName == null) {
      this.toastr.warningToastr('please enter chargeName')
      this.one_f.nativeElement.focus();
    }
    else if (this.valForm.value.hsnCode == " " || this.valForm.value.hsnCode == null) {
      this.toastr.warningToastr('please enter hsnCode')
      this.two_f.nativeElement.focus();
    }
    else {
      this.service.insert_charge_name(item).subscribe(data => {
        console.log(data['message'][0])
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_name_tab();
          this.reset();
        }
        else {
          this.toastr.errorToastr('FAILED', data['message'][0]);
        }
      })
    }
  }
  update(id) {
    if (this.valForm.value.chargeTypeName == " " || this.valForm.value.chargeTypeName == null) {
      this.toastr.warningToastr('please enter chargeTypeName')
      this.chrg.nativeElement.focus();
    }
    else if (this.valForm.value.chargeName == " " || this.valForm.value.chargeName == null) {
      this.toastr.warningToastr('please enter chargeName')
      this.one_f.nativeElement.focus();
    }
    else if (this.valForm.value.hsnCode == " " || this.valForm.value.hsnCode == null) {
      this.toastr.warningToastr('please enter hsnCode')
      this.two_f.nativeElement.focus();
    }
    else {
      this.service.update_charge_name(id).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_name_tab();
          this.reset();

        }
        else {

          this.toastr.errorToastr('Failed', data['message'][0]);
        }

      });
    }
  }
  edit(id) {
    this.btn = '1'
    this.valForm.controls['chargeTypeName'].setValue(id.chargeTypeName);
    this.valForm.controls['chargeName'].setValue(id.chargeName);
    this.valForm.controls['hsnCode'].setValue(id.hsnCode);
    this.valForm.controls['oldChargeName'].setValue(id.chargeName);
    this.del_id = id.chargeName;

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

                this.service.delete_charge_name(this.del_id).subscribe(data => {
                  console.log(data['message'][0])
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_name_tab();
                    this.reset();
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
  reset() {
    this.btn = "2";
    this.valForm.reset();
  }



}
