import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-drs',
  templateUrl: './drs.component.html',
  styleUrls: ['./drs.component.scss']
})
export class DRSComponent implements OnInit {

 
  @ViewChild('single') single: any;
  @ViewChild('date') date: ElementRef;
  @ViewChild('desti') desti: ElementRef;
  @ViewChild('staff') staff: ElementRef;
  @ViewChild('invoice_nooo') invoice_nooo: ElementRef;
  @ViewChild('invoice_no') invoice_no: ElementRef;
 
  valForm: FormGroup;
  branchname: any;
  tabelget: any;
  userid: any;
  table: any;
  getdata: any;
  total_wt: any;
  destinationName: any;
  destination: any;
  staffNamee: any;
  vll: any;
  vv: any;
  destination_name: any;
  popou_get: any;
  popup_table: any;
  manifest_no: any;
  manifest_No: any;
  destination_id: any;
  popup_ins: any;
  invoice_No: any;
  manifestNo: any;
  invoiceNo: any;

  mm: any;
  getpdf: any;
  destinationpoint_id: any;
  destinationId: any;
  destinationname: any;
  btn: any;
  manifest_Noo: any;
  del: any;
  date2: any;
  today = new Date();
  drsForm: FormGroup;
  ta_bledes: any;
  save_tab: boolean;
  show_tab: boolean;
  values_des: any;
  staffdata: any;
  searchtype: string;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager,
    public popupManager: PopupManager, private datep: DatePipe) {
    this.userid = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
      "date": [null],
      "sourceId": [null],
      "destinationId": [null],
      "operationType": [this.userid[0].pointId],
      "staffName": [null],
      "staffId": [this.userid[0].userId],
    })
    this.drsForm = fb.group({

      "invoiceNo": [null],
      "dispatch_ptp_mf_no": [null],

    })
  }



  ngOnInit() {
    this.searchtype = 'auto'
    this.btn = '2';
    this.get_destination();
    this.get_table2();
    this.popup_get();
    this.date2 = this.datep.transform(this.today, 'yyyy-MM-dd')
    this.valForm.controls['date'].setValue(this.date2)
    this.getstaff();
  }
  get_destination() {
    this.service.get_Drsdestination().subscribe(getcoun => {
      this.branchname = getcoun;

    })
  }
  getstaff() {
    this.service.get_staff().subscribe(getcoun => {
      this.staffdata = getcoun;

    })
  }
  get_table() {
    this.tabelget = {
      sourceId: this.userid[0].pointId,
      scanType: '1',
      operationType: '3',
      date: this.valForm.value.date
    }
    this.show_tab = true;
    this.service.showdrs_button(this.tabelget).subscribe(get_data => {
      this.table = get_data;
      this.show_tab = false;
      //  for(let i=0;i<this.table.length;i++)
      //   { 
      //   this.ta_bledes=this.table[i].destinationName;    
      //   console.log(' this.ta_bledes', this.ta_bledes)  
      //   }
    })
  }

  get_table2() {
    this.tabelget = {
      sourceId: this.userid[0].pointId,
      scanType: '1',
      operationType: '3',
      date: this.userid[0].currentDate,
    }
    this.show_tab = true;
    this.service.showdrs_button(this.tabelget).subscribe(get_data => {
      this.table = get_data;
      this.show_tab = false;
      //  for(let i=0;i<this.table.length;i++)
      //   { 
      //   this.ta_bledes=this.table[i].destinationName;    
      //   }
    })
  }
  //insert
  Insert(value) {

    console.log('insertvalue',value)
    value.scanType = 1;
    value.operationType = 3;
    value.sourceId = this.userid[0].pointId;
    value.destinationName = this.valForm.value.destinationId.split('$')[1];
    this.values_des = this.valForm.value.destinationId.split('$')[1];
    value.destinationId = this.valForm.value.destinationId.split('$')[0];
    this.date = value.date;
    value.manifestNo=this.mm;

    console.log('value.manifestNo', value.manifestNo)
    this.staffNamee = value.staffName;
    this.valForm.value.staffId = this.userid[0].userId;
    this.service.drsInsert(value).subscribe(getdata => {
      this.save_tab = true;
      if (getdata['message'][0]) {
        this.mm = getdata['message'][0];
        this.toastr.successToastr('Success!');
        this.get_table();
        this.save_tab = false;
        if (getdata['message'][0] == 'SUCCESS') {
          this.valForm.controls['destinationId'].setValue('');
          this.valForm.controls['staffName'].setValue('');
        }
      }
      else {
        this.toastr.errorToastr('Failed', getdata['message'][0]);
        this.save_tab = false;
      }
    })
  }







  //edit
  edit(table) {
    this.btn = '1'
    this.valForm.controls['date'].setValue(this.valForm.value.date);
    this.date = table.date;
    console.log(' this.date', this.date)
    // this.valForm.controls['destinationId'].setValue(table.destinationId); 
    this.valForm.controls['destinationId'].setValue(table.destinationId + '$' + table.destinationName)
    // this.destination=table.destinationId; 
    if(table.staffName == undefined){
      this.valForm.controls['staffName'].setValue('');
      this.staffNamee = '';
    }
    else{
    this.valForm.controls['staffName'].setValue(table.staffName);
    this.staffNamee = table.staffName;
    }
    this.destinationname = table.destinationName,
      this.manifest_Noo = table.manifestNo;
  }

  //reset()
  reset() {
    this.btn = '2';
    this.valForm.controls['destinationId'].setValue('');
    this.valForm.controls['staffName'].setValue('');
  }

  //update
  drsUpdate(value) {
    value.scanType = "1";
    value.operationType = "3";
    this.valForm.value.sourceId = this.userid[0].pointId;
    value.staffId = this.userid[0].userId,
      value.manifestNo = this.manifest_Noo;
    value.updatedBy = this.userid[0].userId,
      value.destinationId = this.valForm.value.destinationId.split('$')[0]
    this.service.drs_Update(value).subscribe(getdata => {
      if (getdata['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_table();
        this.reset();
      }

      else {
        this.toastr.errorToastr('Failed', getdata['message'][0]);
      }
    })
  }

  //popupget
  popup_get() {
    // this.drsForm.controls['invoiceNo'].setValue('')
    this.popou_get = {
      manifestNo:this.mm,                
    }
    this.service.popup_get(this.popou_get).subscribe(get_data => {
      this.popup_table = get_data;

    })
  }
  //popup_save
  popupinsert(value) {
    value.date = this.date,
      value.manifestNo = this.mm,
      value.operationMode = "DRS",
      value.invoiceNo = this.drsForm.value.invoiceNo,
      value.staffId = this.userid[0].userId,
      value.destinationId = this.valForm.value.destinationId.split('$')[0],
      value.destinationName = this.values_des,
      console.log('value.destinationName',this.values_des)
      value.operationType = 6,
      value.sourceId = this.userid[0].pointId,
      value.staffName = this.staffNamee
      if(this.drsForm.value.invoiceNo == '' || this.drsForm.value.invoiceNo == null ){
        value.invoiceNo = -1
      }
      else if(this.drsForm.value.dispatch_ptp_mf_no == '' || this.drsForm.value.dispatch_ptp_mf_no == null ){
        value.dispatch_ptp_mf_no = -1
      }
      this.service.popup_insert(value).subscribe(getdata => {
        if (getdata['message'][0] == "SUCCESS") {
          this.toastr.successToastr('Success!', getdata['message'][0]);
          this.popup_get();
          this.refresh();
          this.drsForm.controls['invoiceNo'].setValue('')
          this.invoice_nooo.nativeElement.focus();
          this.invoice_no.nativeElement.focus();
         
          

        }
        else {
          this.toastr.errorToastr('Failed', getdata['message'][0]);
        }
      })
  }
  //popupedit
  edit_popup(popup_table) {
    this.drsForm.controls['invoiceNo'].setValue(popup_table.invoiceNo);
    this.del = popup_table.ptpmfId;
    // this.valForm.controls['destinationId'].setValue(table_popup.destinationId); 
  }
  deleiverdrs_Deelete() {
    this.popupManager.open('Delete', 'Do you really want to this item?',
      {
        width: '300px',
        closeOnOverlay: false,
        animate: 'scale',
        actionButtons:
          [
            {
              text: 'Yes',
              buttonClasses: 'btn-ok',
              onAction: () => {
                this.service.deleiverdrsDeelete(this.del).subscribe(get_data => {
                  if (get_data["messageCode"] == '0000') {
                    this.toastr.successToastr('Delete Success', 'Success');
                    this.popup_get();
                    this.refresh();
                  }
                  else {
                    this.toastr.errorToastr('Failed', get_data['data']);
                  }
                })
                return true;
              }
            },
            {
              text: 'No',
              buttonClasses: 'btn-cancel',
              onAction: () => {
                return false;
              }
            }
          ],
      });
  }

  get_pdf() {
    this.getpdf = {
      date: this.date,
      destination: this.valForm.value.destinationId.split('$')[0],
      staffName: this.staffNamee,
      manifestNo: this.manifest_Noo,
    }
    this.service.export_pdf(this.getpdf).subscribe(getdata => {
      if (getdata['messageCode'] == '0000') {
        window.open('http://65.0.1.125:8081/ExportFiles/' + getdata['message'][0])
      }
      else {
        this.toastr.errorToastr('PDF Not Generated', getdata['message'][0])
      }
    })
  }
  showfun() {
    if (this.valForm.value.destinationId == '' || this.valForm.value.destinationId == null) {
      this.toastr.errorToastr('Please select destinationname');
    }
    else if (this.valForm.value.staffName == '' || this.valForm.value.staffName == null) {
      this.toastr.errorToastr('Please ENTER staffName');
    }
    else {
      this.single.show();
    }
  }
  refresh(){
    // this.drsForm.value.invoiceNo=''
    this.drsForm.controls['invoiceNo'].setValue('');
    
  }
}
