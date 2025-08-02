import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';


@Component({
  selector: 'app-undelivered-manifest-report',
  templateUrl: './undelivered-manifest-report.component.html',
  styleUrls: ['./undelivered-manifest-report.component.scss']
})
export class UndeliveredManifestReportComponent implements OnInit {

  valForm: FormGroup;
  get_alpha: Object;
  excel_report: any;
  excel_type: Object;

  constructor(public service: OperationServiceService, private fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager) {
    this.valForm = fb.group({
      'fromdate': [new Date().toISOString().split('T')[0]],
      'todate': [new Date().toISOString().split('T')[0]],
      'client_name': [null],
      'awb_type': [null],
      'branch_name': [null],
      'emp_name': [null],
      'flag2': [null]

    })
  }


  ngOnInit() {
    this.get_wantalpha();
    this.get_branch();
    this.get_doc_type();
    this.getstaff()
  }
  doc
  get_doc_type() {
    this.service.grt_doc().subscribe(data => {
      this.doc = data;
    })
  }


  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha', this.get_alpha)

    })
  }
  billingclient
  get_billing(servicetype) {
    if(servicetype != '-1'){
      console.log(servicetype)
      const selectedBillingPointAndOrg = this.branch.filter(d => d.originName == servicetype)
      // this.bill = this.SelectedUserDetails[0].pointId, this.valForm.value.organizationId
      if (selectedBillingPointAndOrg.length > 0) {
        this.service.get_billing_client(selectedBillingPointAndOrg[0].pointId, selectedBillingPointAndOrg[0].organizationId).subscribe(data => {
          this.billingclient = data;
        })
      }
    }else{
      this.service.get_billing_client(-1,-1).subscribe(data => {
        this.billingclient = data;
      })
    }
   

  }
  staffdata
  getstaff() {
    this.service.get_staff().subscribe(getcoun => {
      this.staffdata = getcoun;


    })
  }
  get_excel() {
 
    this.service.getHawbSales(this.valForm.value).subscribe(data => {
      this.excel_type = data;
      console.log('this.excel_type', this.excel_type)


    })
  }
  export() {
    console.log(this.valForm.value.branch_name + "  --")

    if(this.valForm.value.branch_name){
      const gotBranch=this.branch.filter( d=> d.originName == this.valForm.value.branch_name)
      console.log(gotBranch)
      if(gotBranch.length > 0){
        if(gotBranch[0].organizationId == 3){
          this.valForm.get('flag2').setValue(2)

        }else if(gotBranch[0].organizationId == 4){
          this.valForm.get('flag2').setValue(1)

        }else if(gotBranch[0].organizationId == 5){
          this.valForm.get('flag2').setValue(3)

        }else{
          this.valForm.get('flag2').setValue(2)

        }
      }else{
        this.valForm.get('flag2').setValue(2)

      }
    }else{
      this.toastr.warningToastr("plz Select Branch")
    }
    this.service.Status_DRS_Print(this.valForm.value).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
  branch
  get_branch() {
    this.service.get_origin_branch().subscribe(data => {
      this.branch = data
      console.log('s', this.branch)

    })
  }
}