import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';

@Component({
  selector: 'app-clearance-location',
  templateUrl: './clearance-location.component.html',
  styleUrls: ['./clearance-location.component.scss']
})
export class ClearanceLocationComponent implements OnInit {
  valForm: FormGroup;
  transit: any;
  country_clr: any;
  state: any;
  transit_tab: any;
  del_id: any;
  btn:any;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,) {
    this.valForm = fb.group({
      'clearanceLocationName': [null, Validators.required],
      'clearanceLocationCode': [null, Validators.required],
      'stateName': [null],
      'countryId': [null, Validators.required],
      'transitTypeId': [null, Validators.required],
      'clearanceLocationId': [null]
    })
  }


  ngOnInit() {
    this.btn="2";
    this.get_transit();
    this.get_country();
    this.get_transit_tab();

  }
  get_transit() {
    this.service.get_transit_type().subscribe(data => {
      this.transit = data
      console.log('c', this.transit)

    })
  }
  get_transit_tab() {
    this.service.get_transit_table().subscribe(data => {
      this.transit_tab = data
      console.log('c', this.transit_tab)

    })
  }
  get_country() {
    this.service.get_country_clr().subscribe(data => {
      this.country_clr = data
      console.log('cl', this.country_clr)

    })
  }
  get_state(value) {
    this.service.get_state_clr(value).subscribe(data => {
      this.state = data
      console.log('s', this.state)

    })
  }
  save(item) {
    this.service.insert_clr(item).subscribe(data => {


      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_transit_tab();

      }
      else {

        this.toastr.errorToastr('FAILED',data['message'][0]);
      }


    })


  }

  update_clr1(id) {
    this.service.update_clr(id).subscribe(data => {


      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_transit_tab();
        this.reset();
      }
      else {

        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    });
  }

  edit(id) {
    this.btn="1";
    this.valForm.controls['clearanceLocationName'].setValue(id.clearanceLocationName);
    this.valForm.controls['clearanceLocationCode'].setValue(id.clearanceLocationCode);
    this.valForm.controls['countryId'].setValue(id.countryId);
    this.get_state(id.countryId);
    this.valForm.controls['stateName'].setValue(id.stateId);
    this.valForm.controls['transitTypeId'].setValue(id.transitTypeId);
    this.valForm.controls['clearanceLocationId'].setValue(id.clearanceLocationId);
    this.del_id = id.pointId;

  }

  reset() {
    this.btn="2";
    this.valForm.reset();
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

                this.service.delete_clr(this.del_id).subscribe(data => {
                  console.log(data['message'][0])
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_transit_tab();
                    this.reset();
                  }
                  else {
                    this.toastr.errorToastr(data['messageCode'], 'Failed');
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
