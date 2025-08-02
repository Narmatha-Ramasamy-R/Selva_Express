import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';


@Component({
  selector: 'app-stock-report',
  templateUrl: './stock-report.component.html',
  styleUrls: ['./stock-report.component.scss']
})
export class StockReportComponent implements OnInit {
  valForm: FormGroup;
  get_alpha: Object;
  excel_report: any;
  excel_type: Object;

  constructor(public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager) {
    this.valForm = fb.group({
      'from_date': [new Date().toISOString().split('T')[0]],
      'to_date': [new Date().toISOString().split('T')[0]],
      'client_name':[null],
    


    })
   }


  ngOnInit() {
    this.get_wantalpha();
  }
  

  
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }

  get_excel() {
    this.excel_report ={
      from_date:this.valForm.value.from_date,
      to_date:this.valForm.value.to_date,
      client_name:this.valForm.value.client_name
      
    }
    this.service.get_stock_report(this.excel_report).subscribe(data => {
      this.excel_type = data;
      console.log(' this.excel_type', this.excel_type)
    
  
    })
  }

  export() {
    this.excel_report ={
      from_date:this.valForm.value.from_date,
      to_date:this.valForm.value.to_date,
      client_name:this.valForm.value.client_name
      
    }
    this.service.stock_pdf(this.excel_report).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
  exportExcel(){
    this.excel_report ={
      from_date:this.valForm.value.from_date,
      to_date:this.valForm.value.to_date,
      client_name:this.valForm.value.client_name
      
    }
    this.service.stock_excel(this.excel_report).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://45.118.160.218:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
}
