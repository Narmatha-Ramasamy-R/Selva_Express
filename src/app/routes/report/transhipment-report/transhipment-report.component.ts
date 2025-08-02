import { Component, OnInit } from '@angular/core';
import { OperationServiceService } from '../../../services/operation-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ToastrManager } from 'ng6-toastr-notifications';
import { ExcelService } from '../../../services/../excel.service';

@Component({
  selector: 'app-transhipment-report',
  templateUrl: './transhipment-report.component.html',
  styleUrls: ['./transhipment-report.component.scss']
})
export class TranshipmentReportComponent implements OnInit {
  dateForm: FormGroup;
  dated: any;
today = new Date();
current: any;


  tranship={
    fromDate:undefined,
    toDate: undefined

    }

 
  constructor( public service: OperationServiceService,fb: FormBuilder,private datep: DatePipe,public toastr: ToastrManager,private excelService: ExcelService,) {
    this.current = this.datep.transform(this.today, 'yyyy-MM-dd');
    this.dateForm = fb.group({
   "fromDate":[this.current],
   "toDate":[this.current]

  })
   }

  ngOnInit() {
  }
  transhipment_date(){
    this.tranship.fromDate=this.dateForm.value.fromDate
    this.tranship.toDate=this.dateForm.value.toDate
    this.service.date(this.tranship).subscribe(data => {
      this.dated = data;
      if(  this.dated  == ''){
        this.toastr.errorToastr('No data found')
      }
      
  })  
  
  }
  export() 
{
      if (this.dated == null || this.dated == undefined || this.dated.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
        this.excelService.exportAsExcelFile(this.dated, 'Transhipment Report');
      }
}
}
