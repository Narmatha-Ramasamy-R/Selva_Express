import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';
@Component({
  selector: 'app-outgoing-manifest-report',
  templateUrl: './outgoing-manifest-report.component.html',
  styleUrls: ['./outgoing-manifest-report.component.scss']
})
export class OutgoingManifestReportComponent implements OnInit {


  valForm: FormGroup;
  get_alpha: Object;
  excel_report: any;
  excel_type: Object;

  constructor(public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager) {
    this.valForm = fb.group({
      'fromdate': [new Date().toISOString().split('T')[0]],
      'todate': [new Date().toISOString().split('T')[0]],
      'client_name':[null],
    'courier_name':[null],
      'mode':[null]

    })
   }
   

  ngOnInit() {
    this.get_wantalpha();
    this.get_table_name();
    this.get_doc_type()
  }
  doc
  get_doc_type() {
    this.service.grt_doc().subscribe(data => {
      this.doc = data;
    })
  }
  vendorName
  get_table_name() {
    this.service.get_table_name().subscribe(data => {
      this.vendorName = data;
    })
  }

  
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }

  get_excel() {
 
    this.service.getOutgoingManifest(this.valForm.value).subscribe(data => {
      this.excel_type = data;
    
  
    })
  }
  export() {
    
    this.service.Outgoing_Manifest_Print(this.valForm.value).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
}
