import { Component, Inject, OnInit } from '@angular/core';
import { OperationServiceService } from '../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';


@Component({
  selector: 'app-auditing',
  templateUrl: './auditing.component.html',
  styleUrls: ['./auditing.component.scss']
})
export class AuditingComponent implements OnInit {
  valForm: FormGroup;
  user_details: any;
  constructor(public service: OperationServiceService, public toastr: ToastrManager,fb: FormBuilder , @Inject(LOCAL_STORAGE) private storage: WebStorageService,) { 
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
      'oldInvoiceNo' :[null],
      'invoiceNumber' :[null],
      'createdBy' :[null],
    })
  }

  ngOnInit() {
  }
  update(item) {
    if(this.valForm.value.oldInvoiceNo == "" || this.valForm.value.oldInvoiceNo == null ){
      this.toastr.warningToastr('please enter OLDCD no')
          }
        else  if(this.valForm.value.invoiceNumber == "" || this.valForm.value.invoiceNumber == null ){
            this.toastr.warningToastr('please enter NEWCD no')
                }
          else{
  this.valForm.value.createdBy=this.user_details[0].userId
    this.service.update_oldcd(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.reset()
      }
      else {
        this.toastr.errorToastr('Failed', data['message'][0]);
      }
    })
  }
  }
  update_cd(item) {
    if(this.valForm.value.invoiceNumber == "" || this.valForm.value.invoiceNumber == null ){
this.toastr.warningToastr('please enter CD no')
    }
    else{
      this.service.update_cd(item).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.reset()
        }
        else {
          this.toastr.errorToastr('Failed', data['message'][0]);
        }
      })
    }
  }
    reset(){
      this.valForm.reset()
    }
}
