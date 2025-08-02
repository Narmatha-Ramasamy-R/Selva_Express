import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';


@Component({
  selector: 'app-bulkupload-report',
  templateUrl: './bulkupload-report.component.html',
  styleUrls: ['./bulkupload-report.component.scss']
})
export class BulkuploadReportComponent implements OnInit {
  valForm: FormGroup;
  excel_type: any;
  get_alpha: any;
  excel_report:any;

  constructor(public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager,private excelService: ExcelService) {
    this.valForm = fb.group({
      'from_date': [new Date().toISOString().substring(0,10)],
      'to_date': [new Date().toISOString().substring(0,10)],
      'awb_type':[null],
    


    })
   }

  ngOnInit() {
    this.get_wantalpha();
    this.get_excel();
  }
  get_excel() {
    console.log(this.valForm.value)
    this.excel_report ={
      from_date:this.valForm.value.from_date,
      to_date:this.valForm.value.to_date,
      awb_type:this.valForm.value.awb_type
      
    }
    this.service.get_excel_original(this.excel_report).subscribe(data => {
      this.excel_type = data;
      console.log(' this.excel_type', this.excel_type)
    
  
    })
  }
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }
  CalculateWtDiff(amt1: number, amt2: number):number {
    const result = (Number(amt1) - Number(amt2));
  return Math.round(result); // Round to 2 decimal places
}
  
  Round(num){
    return Number(num).toFixed(2)
  }
  

  export(){
    {
      if (this.excel_type == null || this.excel_type == undefined || this.excel_type.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
        this.excelService.exportAsExcelFile(this.excel_type, 'Bulk-upload report');
      }
}
  }
  sp_ds_vendor_invoice_chargeable_weight_update(no,wt){
    let balajiData = JSON.parse(sessionStorage.getItem('balaji_data'));

    const data={
      invoice_no:no,
      chargeable_wt:wt,
      updated_by:balajiData[0]['userId']
    }
    this.service.sp_ds_vendor_invoice_chargeable_weight_update(data).subscribe(data=>{
      if(data['code']==200){
        this.toastr.successToastr("Weight Updated Successfully");
        this.get_excel()
      }else{
        this.toastr.errorToastr("SOmething Went Wrong")
        this.get_excel()

      }
    },error=>{
      this.toastr.errorToastr("SOmething Went Wrong")
      this.get_excel()
    })
  }
  
}
