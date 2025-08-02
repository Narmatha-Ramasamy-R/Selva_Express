import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { ReportServiceService } from '../../../../services/report-service.service copy';
import { ExcelService } from '../../../../excel.service'
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';

@Component({
  selector: 'app-hawb-allocation',
  templateUrl: './hawb-allocation.component.html',
  styleUrls: ['./hawb-allocation.component.scss']
})
export class HawbAllocationComponent implements OnInit {

  @ViewChild("bra_ch") _client: ElementRef;
  valForm:FormGroup;
  branchname:any;
  client:any;
  hawb:any;
  iss_id:any;
  start_awb: any;
  end_awb: any;
  issuing_awb: any;
  receive_awb: any;
  report:any;
  st_id:any;
  hd_name:any;
  hd_det:any;
  tab_hea:any;
  tab_row:any;
  tab_col:any;
  fil_cod:any;
  tot_col:any;
  tab_con:any;
  getInvoiceStockReportResult: any;
  exceldownload: boolean;
  btn: string;
  userid: any;
  Report: {};
  endin_no: any;
  client_name: any;
  savespin: boolean;
  client_Name: any;
  clientname: any;
  constructor(public service:ReportServiceService,fb: FormBuilder,public toastr: ToastrManager,
    public popupManager: PopupManager,   public excelService: ExcelService,@Inject(LOCAL_STORAGE) private storage: WebStorageService) {
    this.userid  = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm=fb.group({
    'issuingPointId':[null],
    'receivingPointId':[null],
    'startingAwbNo':[null],
    'endingAwbNo':[null],
    'totalNumberofLeaf':[null],
    'createdBy':[this.userid[0].userName],
     'clientId':[null],
     'pointCodePrefix':[null],
     'issuingPointIds':[null]
    //  'cnoteIssueId':[null],
    })
    
   }

  ngOnInit() {
    this.getBranch();
    this.getCnoteIssueDetails();
    this.btn = '2';   
  }
  getBranch(){
    this.service.get_Branch().subscribe(getcoun=>{
      this.branchname = getcoun;
  })
  }
  getBranchBasedClient(pointId){
    this.service.getBranch_BasedClient(pointId).subscribe(getcoun=>{
      this.client = getcoun;
  })
  }
  getCnoteIssueDetails(){
    this.service.getCnote_IssueDetails(1).subscribe(getcoun=>{
      this.hawb = getcoun;
  })
  }

  insertcnoteEntry(item){
  item.pointCodePrefix=this.userid[0].pointCode;
  item.createdBy =this.userid[0].userName;
  this.valForm.value.endingAwbNo=this.endin_no;
  this.savespin=true;
if(this.valForm.value.receivingPointId == '' || this.valForm.value.receivingPointId == null){
  this.toastr.errorToastr('Please Select Branchname');
}
else if(this.valForm.value.clientId == '' || this.valForm.value.clientId == null){
  this.toastr.errorToastr('Please Select Client name');
}
else if(this.valForm.value.startingAwbNo == '' || this.valForm.value.startingAwbNo == null){
  this.toastr.errorToastr('Please Enter StartingNumber');
}
// else if(this.valForm.value.issuingPointId == '' || this.valForm.value.issuingPointId == null){
//   this.toastr.errorToastr('Please Enter Issue Quantity');
// }
else if(this.valForm.value.endingAwbNo == '' || this.valForm.value.endingAwbNo == null){
  this.toastr.errorToastr('Please Enter EndingNumber');
}
else if(this.valForm.value.totalNumberofLeaf == '' || this.valForm.value.totalNumberofLeaf == null){
  this.toastr.errorToastr('Please Enter TotalAvailable AWB');
}
else{
  this.valForm.value.issuingPointId=this.userid[0].pointId
  this.service.insertc_noteEntry(item).subscribe(getcoun=>{
      if(getcoun["message"][0]== "Success"){
        this.toastr.successToastr('Successfully Added.', 'Success!');
        this.getCnoteIssueDetails(); 
        this.reset(); 
        this.savespin=false;
        } 
        else{
          this.savespin=false;
        this.toastr.errorToastr('Failed');
        } 
  })
}

  }
  edit(hawb)

  {
    this.btn ='1'
    console.log('edit',hawb)
    this._client.nativeElement.focus();
    // this.valForm.controls['issuingPointId'].setValue(hawb.issuingPointId);
    this.valForm.controls['startingAwbNo'].setValue(hawb.startingAwbNo);
    this.valForm.controls['endingAwbNo'].setValue(hawb.endingAwbNo);
    this.valForm.controls['totalNumberofLeaf'].setValue(hawb.totalNumberofLeaf);
    this.valForm.controls['createdBy'].setValue(hawb.createdBy);
    this.valForm.controls['receivingPointId'].setValue(hawb.receivingPointId);
    this.valForm.controls['issuingPointIds'].setValue(hawb.issuingPointIds);
    this.getBranch();
    this.valForm.controls['clientId'].setValue(hawb.clientId);
    console.log('clientId',hawb.clientName);
    this.iss_id=hawb.cnoteIssueId;
    this.start_awb=hawb.startingAwbNo;
    this.end_awb=hawb.endingAwbNo;
    // this.issuing_awb=hawb.issuingPointId; 
    this.receive_awb=hawb.receivingPointId;
   
 
    
  }
  reset() {
    this.btn = '2';
    this.valForm.reset();
    this.ending_number();
  }
  deletecnoteEntry()
  {
    let deletePram={
      cnoteIssueId:this.iss_id,
      startingAwbNo:this.start_awb,
      endingAwbNo:this.end_awb,
      // issuingPointId:this.issuing_awb,
      receivingPointId:this.receive_awb,
       }       
	  this.popupManager.open('Delete', 'Do you really want to this item?', 
      {
        width: '300px',
        closeOnOverlay: false,
        animate: 'scale',
        actionButtons: 
          [{
            text: 'Yes',
            buttonClasses: 'btn-ok',
            onAction: () =>
            {
                this.service.deletecnote_Entry(deletePram).subscribe(getcoun=>{
                  if (getcoun['messageCode']=='0000') 
                  {
                      this.toastr.successToastr('Delete Success','Success');
                      this.getCnoteIssueDetails();
                      this.reset();
                  }
                  else
                  {
                      this.toastr.errorToastr('Cannot Delete ','Failed');
                  }
                })
                return true;
            } 
            },
              {
                text: 'No',
                buttonClasses: 'btn-cancel',
                onAction: () =>
                {
                  return false;
                }
              }
            ],
          });
  }
  export() {
    this.exceldownload =true;
    if (this.hawb == null || this.hawb == undefined || this.hawb.length == 0) {
      this.toastr.errorToastr('No Bill here!')
      this.exceldownload =false;
    } else {
      this.excelService.exportAsExcelFile(this.hawb, 'DateWise sales report');
      this.exceldownload =false;
    }
  }

  // report:
  get_report() {
    this.Report = {
      pointId:"-1"
          }
    this.service.get_reportt(this.Report).subscribe(getcoun => {
      this.report = getcoun;   
    })
  }
  report_export() {
    this.exceldownload =true;
    if (this.report == null || this.report == undefined || this.report.length == 0) {
      this.toastr.errorToastr('No Bill here!')
      this.exceldownload =false;
    } else {
      this.excelService.exportAsExcelFile(this.report, 'DateWise sales report');
      this.exceldownload =false;
    }
  }

  ending_number(){
    if(Number(this.valForm.value.issuingPointIds == '') ||Number(this.valForm.value.issuingPointIds == "0")){
      this.valForm.value.endingAwbNo == "0"
    }
    else{
    this.endin_no=(Number(this.valForm.value.startingAwbNo )+Number(this.valForm.value.issuingPointIds)-1);
    }
  }
  
}











