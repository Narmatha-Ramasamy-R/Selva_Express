import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { PopupManager } from 'ng6-popup-boxes';
import { ToastrManager } from 'ng6-toastr-notifications';
import { OperationServiceService } from '../../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject } from '@angular/core';
// import { AwbService } from '../../../services/awb.service';
import { Router } from "@angular/router";

@Component({
  selector: 'app-operationstatus',
  templateUrl: './operationstatus.component.html',
  styleUrls: ['./operationstatus.component.scss']
})
export class OperationstatusComponent implements OnInit {

  countryList: Object;
  originByCountryList: Object;
  countryId: any
  filterByOrigin: any
  mawbByOriginList: any;
  hawbByCmList: any;
  operationTypeList: Object;
  today = new Date()
  date: any;
  trackingStatusList: any;

  updateStatus =
    {
      invoiceNumber: undefined,
      operationTypeId: undefined,
      manifestDate: undefined,
      destinationId: null,
      driverName: "DELIVERED - S&S",
      weightIdString: undefined,
      createdBy: undefined,
      customId: '1',
      getOperationTypeId: undefined
    }
  time: any;
  destinationList: Object;
  rowClicked: any;
  rowClickedHawb: any;
  rowClickedStatus: any;
  rowsFilter: Object;
  checkInvList: any;
  isChecked: boolean;
  clr: any[];
  data: any;
  chk: string;
  inv: any;
  user_details: any;
  details: any;
  rows: any;
  invoice_list: any;
  inv_date: any;
  getSearch:any;
  ope_status:any;
  poin_idd: any;
  locationId_id: any;
  invoiceNo: any;

  constructor(public mSevice: OperationServiceService, public fb: FormBuilder, private datep: DatePipe,
   public popupManager: PopupManager,private router: Router,
    public toastr: ToastrManager, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
    this.date = this.datep.transform(this.today, 'yyyy-MM-dd');
    this.time = this.datep.transform(this.today, 'HH:MM')   
    this.updateStatus.manifestDate = this.datep.transform(this.today, 'yyyy-MM-dd HH:MM')
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
  }

  getCountry() {
    this.mSevice.get_operationstatus().subscribe(resCountry => {
        this.ope_status = resCountry;
        console.log(' this.ope_status', this.ope_status)
      }
    )
  }
  // gettable(){
  //   this.mSevice.get_table(invoiceNumber).subscribe(resCountry => {
  //       this.ope_status = resCountry;
  //       console.log('this.ope_status', this.ope_status)
  //     }
  //   )
  // }
  // getDestination() {
  //   this.mSevice.getDestination().subscribe(
  //     resDestination => {
  //       this.destinationList = resDestination
  //     }
  //   )
  // }
  // getOperationType() {
  //   this.mSevice.getOperationType().subscribe(
  //     resOperationType => {
  //       this.operationTypeList = resOperationType
  //     }
  //   )
  // }
  // getOriginFilter(countryId) {
  //   this.mSevice.getOriginFilter(countryId).subscribe(
  //     resOriginByCountry => {
  //       this.originByCountryList = resOriginByCountry
  //     }
  //   )
  // }
  // getMawbBasedStatus(originId) {
  //   this.mSevice.getMawbBasedStatus(originId).subscribe(
  //     resMawbByOrigin => {
  //       this.mawbByOriginList = resMawbByOrigin
  //       this.rows = this.mawbByOriginList
  //     }
  //   )
  // }
  // filter(event) {
  //   const val = event.target.value.toLowerCase();
  //   const temp = this.mawbByOriginList.filter(function (data2) {
  //     return data2.consignmentNumber.toLowerCase().indexOf(val) !== -1 || !val;
  //   });
  //   this.rows = temp;
  // }
  // getHawbBasedStatus(mawbData) {
  //   this.updateStatus.customId = mawbData.customId
  //   this.mSevice.getHawbBasedStatus(mawbData.consignmentId).subscribe(
  //     resHawbByCm => {
  //       this.hawbByCmList = resHawbByCm;
  //       this.rowsFilter = this.hawbByCmList
  //       this.checkInvList = this.rowsFilter
  //       for (var i = 0; i < this.checkInvList.length; ++i) {
  //         this.checkInvList[i].isChecked = false;

  //       }
  //     }
  //   )
  // }
  getOperationStatus(invNo) {
    console.log('invNo',invNo)
    this.invoiceNo = invNo.invoice_no
    this.clr
    this.inv = invNo.invoice_no
    this.updateStatus.invoiceNumber = invNo.hawb_no
    this.updateStatus.weightIdString = invNo.total_weight
    this.mSevice.getOperationStatus(invNo.invoice_no).subscribe(
      resStatus => {
        this.trackingStatusList = resStatus;
        console.log(' this.trackingStatusList', this.trackingStatusList)
      }
    )
  }
  reset() {
    this.updateStatus.operationTypeId = [];
    this.trackingStatusList = []
    this.rowClickedHawb = []
    this.isChecked = false;
    this.rowClickedHawb = []
    for (var i = 0; i < this.checkInvList.length; i++) {
      this.checkInvList[i].isChecked = this.isChecked;
    }
    // this.isChecked = "";
  }
  resetNew(){
    this.router.navigate(['/']).then(() => { this.router.navigate(['/operation-status-update']); })
  }
  ngOnInit() {
    this.getCountry()
    // this.getOperationType()
    // this.getDestination()
    this.filterByOrigin = '';
    this.countryId = '';
    this.get_invoice();
    console.log('this.user_details',this.user_details)
  }

  changeTableRowColor(idx: any) {
    this.rowClicked = idx;
  }
  changeTableRowColorHawb(idx: any) {
    this.rowClickedHawb = idx;
  }
  changeTableRowColorStatus(idx: any) {
    this.rowClickedStatus = idx;
  }
  updatefilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.hawbByCmList.filter(function (data2) {
      return data2.hawb_no.toLowerCase().indexOf(val) !== -1 || !val;

    });
    this.rowsFilter = temp;
  }
  checkall(isChecked) {
    for (var i = 0; i < this.checkInvList.length; i++) {
      this.checkInvList[i].isChecked = isChecked;
    }
    isChecked = "";
  }
  // reset_ser(event) {
  //   this.clr = []
  //   const val = event.target.value.toLowerCase();
  //   const temp = this.hawbByCmList.filter(function (data2) {
  //     return data2.invoiceNumber.toLowerCase().indexOf(val) !== -1 || !val;
  //   });
  //   this.rowsFilter = temp;
  // }
  // checkhawb(i, event) {
  //   this.hawbByCmList[i].isChecked = true
  // }


  updateOperationStatus() {
    if (this.updateStatus.operationTypeId == "" || this.updateStatus.operationTypeId == null || this.updateStatus.operationTypeId == undefined) {
      this.toastr.warningToastr('Please select OPERATION STATUS')
    }
    else {
      var ivc_no2 = ""
      var tot_wet2 = ""
      for (let i = 0; i < this.hawbByCmList.length; i++) {
        if (ivc_no2 == "" && this.hawbByCmList[i].isChecked) {
          ivc_no2 = this.hawbByCmList[i].hawb_no
          tot_wet2 = this.hawbByCmList[i].total_weight
        }
        else {
          if (this.hawbByCmList[i].isChecked) {
            ivc_no2 = ivc_no2 + ',' + this.hawbByCmList[i].hawb_no
            tot_wet2 = tot_wet2 + ',' + this.hawbByCmList[i].total_weight
          }
        }
      }
      
      this.updateStatus.invoiceNumber =  this.inv 
      this.updateStatus.weightIdString = tot_wet2
      this.updateStatus.createdBy = this.user_details[0].userId
      this.mSevice.updateOperationStatus(this.updateStatus).subscribe(
        resData => {
          if (resData['message'][0] == "SUCCESS") {
            this.toastr.successToastr(resData['message'][0], 'Update Success')
            this.updateStatus.operationTypeId = [];
            this.rowClickedStatus = []
            this.mSevice.getOperationStatus(this.inv).subscribe(
              resStatus => {
                this.trackingStatusList = resStatus
              }
            )
          }
          else {
            this.toastr.errorToastr(resData['message'][0], 'Update Failed')
          }
        }
      )
    }
  }

  get_invoice(){
  
    this.mSevice.get_invoice_list(this.user_details[0].pointId,this.user_details[0].originId,'-1',this.date).subscribe(data=>{
    	this.hawbByCmList=data['data']
      this.rowsFilter = this.hawbByCmList
        this.checkInvList = this.rowsFilter
        if(this.checkInvList){
        for (var i = 0; i < this.checkInvList.length; ++i) {
          this.checkInvList[i].isChecked = false;
        }
      }
    })
  }
  // get_invoice_search(inv_no){
  //   this.mSevice.get_invoice_list_search(this.user_details.v_point_id,this.user_details.v_location_id,inv_no,this.date).subscribe(data=>{
  //   	this.hawbByCmList=data['data']
  //     this.rowsFilter = this.hawbByCmList
  //       this.checkInvList = this.rowsFilter
  //       if(this.checkInvList){
  //       for (var i = 0; i < this.checkInvList.length; ++i) {
  //         this.checkInvList[i].isChecked = false;
  //       }
  //     }
  //   })
  // }
}