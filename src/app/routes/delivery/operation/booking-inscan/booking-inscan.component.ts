import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-booking-inscan',
  templateUrl: './booking-inscan.component.html',
  styleUrls: ['./booking-inscan.component.scss']
})
export class BookingInscanComponent implements OnInit {

  @ViewChild('awb') awb: ElementRef;
  valForm: FormGroup;
  summary: any;
  valu: any;
  receivedCarton: any;
  un: any;
  carton: any;
  table: any;
  received: any;
  cartonget: any;
  summaryget: any;
  cartonnum: any;
  cartonnumbe: any;
  tabelget: any;
  userdetails: any;
  userid: any;
  date: any;
  invoiceNumber: any;
  invoice: any;
  sum_no: any;
  cartonnumber: any;
  date2: any;
  today = new Date();
  del: any;
  total_wt: any;
  btn: string;
  da_te: void;
  savespin: boolean;
  updatespin: boolean;
  searchtype: any;

  constructor(public service: OperationServiceService, fb: FormBuilder,
    public popupManager: PopupManager, public toastr: ToastrManager, private datep: DatePipe,) {
    this.userid = JSON.parse(sessionStorage.getItem("balaji_data"))
    // this.date2=this.datep.transform(this.today,'dd-mm-yyyy')
    this.date = this.datep.transform(this.today, 'dd-MM-yyyy');
    this.valForm = fb.group({
      'awbNo': [null],
      'cartonNumber': [null],
      'date': [this.date],
      'weight': [null],
      "createby": [this.userid[0].userId],
      "pointId": [null],
      "manifestId": [null],
    })
  }

  ngOnInit() {
    this.searchtype = 'manual',
      this.btn = '2';
    this.get_table2();
    this.date2 = this.datep.transform(this.today, 'yyyy-MM-dd')
    this.valForm.controls['date'].setValue(this.date2)
    // this.awb.nativeElement.focus()
    
  }


  carton_summary() {
    this.summaryget = {
      flag: '1',
      invoiceNumber: this.valForm.value.awbNo,
      destinationId: "",
    }
    this.service.get_summary_invoice(this.summaryget).subscribe(get_data => {
      this.summary = get_data;
      this.valu = this.summary[0].totalcarton;
      this.received = this.summary[0].receivedCarton;
      this.un = this.summary[0].nonReceivedCarton;

    });
  }
  getcarton() {
    this.cartonget = {
      invoiceNumber: this.valForm.value.awbNo,
    }
    this.service.get_carton(this.cartonget).subscribe(get_data => {
      this.carton = get_data;
    })
  }

  get_table() {
    this.tabelget = {
      sourcePointId: this.userid[0].pointId,
      date: this.valForm.value.date,
      operationReasonId: '4',
    }

    this.service.gettable(this.tabelget).subscribe(get_data => {
      this.table = get_data;
    })

  }
  get_table2() {
    this.tabelget = {
      sourcePointId: this.userid[0].pointId,
      date: this.userid[0].currentDate,
      operationReasonId: '4',
    }

    this.service.gettable(this.tabelget).subscribe(get_data => {
      this.table = get_data;
    })

  }

  //show:
  showbutton() {
    this.tabelget = {
      sourcePointId: this.userid[0].pointId,
      date: this.valForm.value.date,
      operationReasonId: '3',
    }
    this.service.gettable(this.tabelget).subscribe(get_data => {
      this.table = get_data;
    })

  }
  // insert
  Insert(value) {
    this.valForm.value.createby = this.userid[0].userId;
    this.valForm.value.pointId = this.userid[0].pointId;
    value.awbNo = this.valForm.value.awbNo;
    value.cartonNumber = this.valForm.value.cartonNumber;
    value.operationType = "5"
    this.savespin = true;

    if(this.valForm.value.awbNo ==''||this.valForm.value.awbNo == null){
      this.toastr.errorToastr('PLS ENTER AWB NO');
    }
    else{
    this.service.insert(value).subscribe(getdata => {
      if (getdata['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Success!');
        this.get_table();
        this.carton_summary()
        this.savespin = false;
        this.awb.nativeElement.focus()
        if (getdata['message'][0] == 'SUCCESS') {
          this.valForm.controls['awbNo'].setValue('');
          this.valForm.controls['weight'].setValue('1');
          this.valForm.controls['cartonNumber'].setValue('1');
          this.valu = '';
          this.received = '';
          this.un = ''
        }

      }
      else {
        this.savespin = false;
        this.toastr.errorToastr('Failed', getdata['message'][0]);
      }
    })
  }
  }

  //edit

  edit(table) {
    
    
    this.valForm.controls['awbNo'].setValue(table.invoiceNumber);
    this.valForm.controls['date'].setValue(this.valForm.value.date);
    this.da_te = table.date
    console.log('this.da_te',this.da_te)
    this.valForm.controls['weight'].setValue(table.weight);
    this.valForm.controls['cartonNumber'].setValue(table.cartonNumber);
    this.valForm.controls['manifestId'].setValue(table.manifestId);
    this.del = table.manifestId;
    this.btn = '1';
  }
  //update
  update_booking(item) {
    this.valForm.value.createby = this.userid[0].userId;
    this.valForm.value.pointId = this.userid[0].pointId;
    item.awbNo = this.valForm.value.awbNo;
    item.cartonNumber = this.valForm.value.cartonNumber;
    this.updatespin = true
    this.service.update(item).subscribe(getdata => {
      if (getdata['message'][0] == "SUCCESS") {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_table();
        this.updatespin = false;
        if (getdata['message'][0] == 'SUCCESS') {
          this.valForm.controls['awbNo'].setValue('');
          this.valForm.controls['weight'].setValue('');
          this.valForm.controls['cartonNumber'].setValue('');
          this.valu = '';
          this.received = '';
          this.un = ''
        }
      }
      else {
        this.toastr.errorToastr('Failed', getdata['message'][0]);
      }
    })
  }

  //delete
  deleteinscan() {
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
                this.service.delete_inscan(this.del).subscribe(getdata => {

                  if (getdata['message'][0] == "SUCCESS") {
                    this.toastr.successToastr('Successfully deleted.', 'Success!');
                    this.get_table();
                    if (getdata['message'][0] == 'SUCCESS') {
                      this.valForm.controls['awbNo'].setValue('');
                      this.valForm.controls['weight'].setValue('');
                      this.valForm.controls['cartonNumber'].setValue('');
                      this.valu = '';
                      this.received = '';
                      this.un = ''
                    }

                  }
                  else {
                    this.toastr.errorToastr('Cannot Delete ', 'Failed');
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

  reset() {
    this.btn = '2';
    
    this.valu = '',
      this.received = '',
      this.un = '',
      this.valForm.controls['awbNo'].setValue('');
      this.valForm.controls['weight'].setValue('');
      this.valForm.controls['cartonNumber'].setValue('');
  }

  // radiobutton auto manual
}

