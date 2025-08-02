import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
import * as XLSX from 'ts-xlsx';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { error } from 'console';
@Component({
  selector: 'app-destination',
  templateUrl: './destination.component.html',
  styleUrls: ['./destination.component.scss']
})
export class DestinationComponent implements OnInit {
  delivery: any;
  valForm: FormGroup;
  del_id: any;
  btn:any;
  @ViewChild('desti_f') desti_f: any
  @ViewChild('code_des_f') code_des_f: any
  @ViewChild('country_f') country_f: any
  @ViewChild('zonename') zonename: any
  
  arrayBuffer: any;
  hawbArray: any;
  file: any;
  deliverys: Object;
  UserDetails
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,) {
    this.UserDetails= JSON.parse(sessionStorage.getItem("balaji_data"))[0]

    this.valForm = fb.group({
      'locationName': [null],
      'codeName': [null],
      'state_id':[null],
      'pointId': [this.UserDetails['pointId']],
      'zone':[''],

    });
  }

  ngOnInit() {
    console.log(JSON.parse(sessionStorage.getItem("balaji_data"))[0])
    this.valForm.get('zone').setValue(1)
    //this.valForm.controls['zone'].setValue(1);
    this.btn="2";
    this.get_delivery();
    this.get_delivery_tab();
    this.GetZone()
  }

  get_delivery() {
    this.service.get_del_area().subscribe(data => {
      this.delivery = data

    })
  }
  get_delivery_tab() {
    this.service.get_dvl_state().subscribe(data => {
      this.deliverys = data

    })
  }
  save(item) {
    if (this.valForm.value.state_id == "" || this.valForm.value.state_id == null) {
      this.toastr.warningToastr('Please Select the State Name')
      this.country_f.nativeElement.focus();
    }
   else if (this.valForm.value.locationName == "" || this.valForm.value.locationName == null) {
      this.toastr.warningToastr('Please enter the Destination Name')
      this.desti_f.nativeElement.focus();
    }
    else if (this.valForm.value.codeName == "" || this.valForm.value.codeName == null) {
      this.toastr.warningToastr('Please enter the CodeName')
      this.code_des_f.nativeElement.focus();
    }
    // else if (this.valForm.value.zone == "" || this.valForm.value.zone == null) {
    //   this.toastr.warningToastr('Please enter the Zone Name')
    //   this.zonename.nativeElement.focus();
    // }
    else {
      this.service.insert_del_area(item).subscribe(data => {
        console.log(data['message'][0])
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_delivery();
          this.reset();
        }
        else {
          this.toastr.errorToastr('Insert Failed',data['message'][0]);
        }
      })

    }
  }

  update_del(id) {
    if (this.valForm.value.locationName == "" || this.valForm.value.locationName == null) {
      this.toastr.warningToastr('Please enter the Destination Name')
      this.desti_f.nativeElement.focus();
    }
    else if (this.valForm.value.codeName == "" || this.valForm.value.codeName == null) {
      this.toastr.warningToastr('Please enter the CodeName')
      this.code_des_f.nativeElement.focus();
    }
    // else if (this.valForm.value.zone == "" || this.valForm.value.zone == null) {
    //   this.toastr.warningToastr('Please enter the Zone Name')
    //   this.zonename.nativeElement.focus();
    // }
    else {
    this.service.update_del(id).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_delivery();
        this.reset();
      }
      else {

        this.toastr.errorToastr('Cannot Update',data['message'][0]);
      }

    },error=>{
      console.log(error)
      this.toastr.errorToastr('Cannot Update',error['error']['message'][0]);

    });
  }
}
  edit(id) {
    this.btn="1";
    this.valForm.controls['locationName'].setValue(id.locationName);
    this.valForm.controls['codeName'].setValue(id.codeName);
    this.valForm.controls['pointId'].setValue(id.pointId);
    this.valForm.controls['zone'].setValue(id.zone);
    
    this.valForm.controls['state_id'].setValue(id.state_id);
    this.del_id = id.pointId;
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

                this.service.delete_delv(this.del_id).subscribe(data => {
                  console.log(data['message'][0])
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_delivery();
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
  reset() {
    this.btn="2";
    this.valForm.reset();
  }
  incomingfile(event) {
    this.file = event.target.files[0];
    if (this.file) {
      this.Upload();

    }
  }
  Upload() {
    let fileReader = new FileReader();
    fileReader.onload = (e) => {
      this.arrayBuffer = fileReader.result;
      var data = new Uint8Array(this.arrayBuffer);
      var arr = new Array();
      for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
      var bstr = arr.join("");
      var workbook = XLSX.read(bstr, { type: "binary" });
      var first_sheet_name = workbook.SheetNames[0];
      var worksheet = workbook.Sheets[first_sheet_name];
      this.hawbArray = XLSX.utils.sheet_to_json(worksheet, { raw: true });
       console.log('arr',this.hawbArray)
       this.upload_files(this.hawbArray)
    }

    fileReader.readAsArrayBuffer(this.file);
 
  }
  upload_files(id){
    this.service.upload_destination(id).subscribe(data => {
      this.hawbArray =data;
    })
  }
  Zone
  GetZone(){
    this.service.GetZones().subscribe(data=>{
      this.Zone=data['data']
    })
  }
}
