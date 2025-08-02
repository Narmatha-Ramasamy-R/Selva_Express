import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';
@Component({
  selector: 'app-delivery-pending-report',
  templateUrl: './delivery-pending-report.component.html',
  styleUrls: ['./delivery-pending-report.component.scss']
})
export class DeliveryPendingReportComponent implements OnInit {

  valForm: FormGroup;
  get_alpha: Object;
  excel_report: any;
  excel_type: any;

  constructor(public service: OperationServiceService, private fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager) {
    this.valForm = fb.group({
      'fromdate': [new Date().toISOString().split('T')[0]],
      'todate': [new Date().toISOString().split('T')[0]],
      'awb_type': [null],
      'mode': [null],
      flag: [1],
      flag1: [1],
      flag2: [false],
      checked: [null]

    })
  }


  ngOnInit() {
    this.get_wantalpha();
    this.get_service()
  }
  servicetype
  get_service() {
    this.service.get_trasittype().subscribe(data => {
      this.servicetype = data;
    })
  }


  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha', this.get_alpha)

    })
  }
  booked: number = 0;
  delivered: number = 0;
  nonDelivered: number = 0;
  // excel_type: any[] = [];
  
  get_excel() {
    this.booked = 0; // Reset values before updating
    this.delivered = 0;
    this.nonDelivered = 0;
  
    this.service.getNonDeliveryStatus(this.valForm.value).subscribe((data: any) => {
      this.excel_type = data;
      
      this.excel_type.forEach(e => {
        this.booked += Number(e.booked ? e.booked : 0);
        this.delivered += Number(e.delivered ? e.delivered : 0);
        this.nonDelivered += Number(e.not_delivered ? e.not_delivered : 0);
      });
    });
  }
  
  export() {
    if (this.valForm.value.checked == true) {
      this.valForm.get('flag2').setValue('yes')
    } else {
      this.valForm.get('flag2').setValue('no')

    }
    this.service.Outgoing_Consignment_Print(this.valForm.value).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
  exportExcel() {
    if (this.valForm.value.checked == true) {
      this.valForm.get('flag2').setValue('yes')
    } else {
      this.valForm.get('flag2').setValue('no')

    }
    this.service.Outgoing_Consignment_Excel(this.valForm.value).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
}

