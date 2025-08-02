import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../services/../excel.service';


@Component({
  selector: 'app-purchasereport',
  templateUrl: './purchasereport.component.html',
  styleUrls: ['./purchasereport.component.scss']
})
export class PurchasereportComponent implements OnInit {
  valForm: FormGroup;
  get_purchase:any;
  constructor(public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager,private excelService: ExcelService) {
    this.valForm = fb.group({
      'from_date': [null],
      'to_date': [null],
      // 'client_name':[null],
    
    })
   }


  ngOnInit() {
    this.get_purchase_report()
  }

   
  get_purchase_report() {
    // this.bill = this.user_details[0].pointId
    this.service.get_purchase_report(this.valForm.value.from_date,this.valForm.value.to_date).subscribe(data => {
      this.get_purchase = data;
      console.log('this.get_alpha',this.get_purchase)

    })
  }


  export() 
{
      if (this.get_purchase == null || this.get_purchase == undefined || this.get_purchase.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
        this.excelService.exportAsExcelFile(this.get_purchase, 'HAWB Sales Report');
      }
}
}
