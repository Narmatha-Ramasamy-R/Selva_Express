import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ExcelService } from '../../../excel.service';

import * as XLSX from 'ts-xlsx';
@Component({
  selector: 'app-service-availability',
  templateUrl: './service-availability.component.html',
  styleUrls: ['./service-availability.component.scss']
})
export class ServiceAvailabilityComponent implements OnInit {
  valForm: FormGroup;
  pincode: any;
  del_id: any;
  pincode_search: any;
  pincode_ava:any
  uploadArray={
    uploadingData:undefined
  }
  ftempArrayList: string;
  error_files: Object;
  hawbArray: any;
  arrayBuffer: any;
  file: Blob;
  btn: string;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager, private excelService: ExcelService) { 
    this.valForm = fb.group({
      'pincode': [null],
      'availablityStatus': [null],
      'oldPincode':[null]
    })
  }

  ngOnInit() {
    this.btn='2'
    this.get_pincode()
    this.valForm.controls['availablityStatus'].setValue('yes');
  }
get_pincode(){
  this.service.get_pincode().subscribe(data => {
    this.pincode = data

  })
}
get_pincode_search(){
  this.service.get_pincode_search(this.pincode_ava).subscribe(data => {
    this.pincode_search = data

  })
}
insert_aget(item)
  {
    
    this.service.insert_pincode(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_pincode();
       this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    })

  }
  update_pinode(item){
    this.service.updat_pincode(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_pincode();
        this.reset();
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }
    })
  }
  edit(id){
    this.btn='1'
      this.valForm.controls['pincode'].setValue(id.pincode);
      this.valForm.controls['availablityStatus'].setValue(id.availablityStatus);
      this.valForm.controls['oldPincode'].setValue(id.oldPincode); 
      this.del_id=id.pincode
  }
  
  reset() {
    this.btn='2'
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
  
                this.service.delete_pincode(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_pincode();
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
      //  console.log('arr',this.hawbArray)
      this.finalArray(this.hawbArray)
    }
    fileReader.readAsArrayBuffer(this.file);
  
  }
  finalArray(arrList) {
    this.ftempArrayList = ""
  for (var i = 0; i < arrList.length; i++) {
    // var tempArrayList = ""
   var tempArrayList =
      arrList[i]['PINCODE'] + '!' +
      arrList[i]['SERVICE AVAILABLITY(YES,NO)']   
    this.ftempArrayList +=tempArrayList
  
  }
  this.uploadArray.uploadingData=this.ftempArrayList
  this.service.upload_bulk_pincode(this.uploadArray).subscribe(
    resData => {
      this.refreshExcel();   
      this.get_pincode()
    }
  )
  
  }
  refreshExcel() {
    this.ftempArrayList = ""
    // this.singleinv.show()
  }
 
}
