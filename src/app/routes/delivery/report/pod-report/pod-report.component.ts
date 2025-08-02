import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import {ExcelService} from '../../../../excel.service'
@Component({
  selector: 'app-pod-report',
  templateUrl: './pod-report.component.html',
  styleUrls: ['./pod-report.component.scss']
})
export class PodReportComponent implements OnInit {

  desti: any;
  valForm: any;
  tableget: any;
  table: any;
  organization: any;
  exceldownload: any;
  ori:any;
  date2:any;
  today=new Date();
  constructor(public service:OperationServiceService,fb: FormBuilder,
    public toastr: ToastrManager,public ser:ReportServiceService,public excelService: ExcelService,private datep: DatePipe) {
      this.valForm=fb.group({
        "fromDate":[null],
        "destinationId":[null],
        "drs":[null],
        "toDate":[null],
        "originId":[null],
        "deliveryReport":[null],
        "organizationId":[null],
        "branchInscan":[null],
        "pod":[null],

        
       })
     }

  ngOnInit() {
    this.get_destination();
    this.getOrganizationName();
    this.getorigin();
    this.valForm.controls['organizationId'].setValue(-1)
    this.valForm.controls['branchInscan'].setValue(-1)
    this.valForm.controls['drs'].setValue(-1)
    this.valForm.controls['originId'].setValue(-1)
    this.valForm.controls['deliveryReport'].setValue(-1)
    this.valForm.controls['pod'].setValue(-1)
    this.valForm.controls['destinationId'].setValue(-1)
    this.date2=this.datep.transform(this.today,'yyyy-MM-dd')
    this.valForm.controls['fromDate'].setValue(this.date2)
    this.valForm.controls['toDate'].setValue(this.date2)
    console.log(this.date2);
  }
  get_destination(){
    this.service.getDestination().subscribe(getcoun=>{
      this.desti=getcoun;
      console.log('this.desti',this.desti)
    }
    )
  }
  getorigin(){
    this.ser.get_origin().subscribe(getcoun=>{
      this.ori=getcoun;
      console.log('this.ori',this.ori)
    }
    )
  }
  getpodtable(){
    this.tableget = {
      fromDate:this.valForm.value.fromDate,
      toDate:this.valForm.value.toDate,
      organizationId:this.valForm.value.organizationId,
      destinationId:this.valForm.value.destinationId,
      originId:this.valForm.value.originId,
      branchInscan:this.valForm.value.branchInscan,
      drs:this.valForm.value.drs,
      deliveryReport:this.valForm.value.deliveryReport,
      pod:this.valForm.value.pod,
    }
    this.ser.get_pod_table(this.tableget).subscribe(getcoun=>{
      this.table=getcoun;
      console.log('this.desti',this.desti)
    }
    )
  }  
  getOrganizationName(){
    this.service.get_OrganizationName().subscribe(getcoun=>{
      this.organization = getcoun;
      console.log("organization", this.organization)
      // this.org_na=this.valForm.value.organizationName;
  })
  }
  export() {
    this.exceldownload =true;
    if (this.table == null || this.table == undefined || this.table.length == 0) {
      this.toastr.errorToastr('No Bill here!')
      this.exceldownload =false;
    } else {
      this.excelService.exportAsExcelFile(this.table, 'DateWise sales report');
      this.exceldownload =false;
    }
  }
}
