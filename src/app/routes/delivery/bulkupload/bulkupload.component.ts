import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';


@Component({
  selector: 'app-bulkupload',
  templateUrl: './bulkupload.component.html',
  styleUrls: ['./bulkupload.component.scss']
})
export class BulkuploadComponent implements OnInit {

  SERVER_URL: any;
  bulk_pp: any;
  valForm22: FormGroup;

  constructor(public service:OperationServiceService, fb: FormBuilder,private formBuilder: FormBuilder, private sanitizer: DomSanitizer,
    public popupManager: PopupManager, public toastr: ToastrManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,private datep: DatePipe){ 
      this.valForm22 = fb.group({ 
     'avatar':''
  
      })
    }

  ngOnInit() {
  }
 
   
  
  onFileSelect(event) {
    console.log('count '+event.target.files.length)
    // if (event.target.files.length > 0) { 
      for (let i = 0; i < event.target.files.length; i++) {
        const file = event.target.files[i];
        this.valForm22.get('avatar').setValue(file);
        this.onSubmit();
      }             
    // }
  }
  onSubmit() {
    const formData = new FormData();
    formData.append('avatar', this.valForm22.get('avatar').value);
        this.service.uploadFile(formData).subscribe(getcoun => {
          this.bulk_pp = getcoun;
        })
      }

//   fileChange(event,item) {
//     let fileList: FileList = event.target.files;
//     let fileListLength = fileList.length;
//     if(fileListLength > 0) {
//         let formData:FormData = new FormData();
//         for (var i = 0; i < fileListLength; i++) {
//             formData.append("uploadFile[]", fileList[i]);
//             this.onSubmit(item);
//         }
//         // let headers = new Headers();
//         // headers.append('Content-Type', 'multipart/form-data');
//         // headers.append('Accept', 'application/json');
//         // let options = new RequestOptions({ headers: headers });
//         // this.http.post(`${this.apiEndPoint}`, formData, options)
//         //     .map(res => res.json())
//         //     .catch(error => Observable.throw(error))
//         //     .subscribe(
//         //         data => console.log('success'),
//         //         error => console.log(error)
//         //     )
//     }
// }

// onSubmit(item) {
//   // const formData = new FormData();
//   // formData.append('avatar', this.valForm22.get('avatar').value); 
//       this.service.bulk_pod(item).subscribe(getcoun => {
//         this.bulk_pp = getcoun;
//       })
//     }
}
