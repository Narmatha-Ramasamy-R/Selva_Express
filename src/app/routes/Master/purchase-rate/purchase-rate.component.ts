import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { ExcelService } from '../../../excel.service';
import { OperationServiceService } from '../../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Component({
  selector: 'app-purchase-rate',
  templateUrl: './purchase-rate.component.html',
  styleUrls: ['./purchase-rate.component.scss']
})
export class PurchaseRateComponent implements OnInit {

  btn: string;
  valForm: FormGroup;
  agent: any;
  airline: any;
  origin: any;
  Origin_port: any;
  destination: any;
  des_port: any;
  serv_type: any;

  values={
    shipmentCompanyId:undefined,
    originPortCode:undefined,
    destinationPortCode:undefined
  }
  flight: any;
  service_type: any;
  port: any;
  consignment: any;
  del: any;
  search: Object;
  searchData: any;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager,public popupManager: PopupManager, private excelService: ExcelService) {
    this.valForm = fb.group({
      'agentId': [null],
      'shipmentCompanyId':[null],
      'originId':[null],
      'originPortCode':[null],
      'destinationId':[null],
      'destinationPortCode':[null],
      'transiteTypeId':[null],
      'flightId':[null],
      "purchaseRateId" :[null], 
      "consignmentId" : [null],
      "dispatchDate" :[null],
      "pcs":[null],
      "weight" :[null],
      "rate" : [null],
      "billNo" : [null],
      "billDate" :[null],
      "gstNo" : [null],
      "invoiceNo" : [null],
      "basicAmount" : [null],
      "gstAmount" : [null],
      "netValue" : [null],
      "otherCharges" : [null],
      "totalAmount" :[null],
      "discountAmount" : [null],

    })
   }

  ngOnInit() {
    this.btn='2'
    this.get_agent() 
    this.get_airlines()
    this.get_origin()
    this.get_origin_port()
    this.get_destination() 
    this.get_destination_port()
    this.get_service()  
    this.get_consignmemt()
  }
  
  get_agent() {
    this.service.get_agent().subscribe(data => {
      this.agent = data

    })
  }
  get_consignmemt() {
    this.service.get_consignmemnt().subscribe(data => {
      this.consignment = data

    })
  }
  get_airlines() {
    this.service.get_airlines_get().subscribe(data => {
      this.airline = data
    })
  }

  get_origin() {
    this.service.get_origin_get().subscribe(data => {
      this.origin = data

    })
  }
  get_origin_port() {
    this.service.get_origin_port().subscribe(data => {
      this.Origin_port = data

    })
  }

  get_destination() {
    this.service.get_destination().subscribe(data => {
      this.destination = data

    })
  }

  get_destination_port() {
    this.service.get_destination_port().subscribe(data => {
      this.port = data

    })
  }
  get_service() {
    this.service.get_service_type().subscribe(data => {
      this.service_type = data

    })
  } 

  get_flight_no() {
    this.values.shipmentCompanyId=this.valForm.value.shipmentCompanyId
    this.values.originPortCode=this.valForm.value.originPortCode
    this.values.destinationPortCode=this.valForm.value.destinationPortCode
    this.service.get_flight_get(this.values).subscribe(data => {
      this.flight = data

    })
  }

  insert_puchase(item)
  {
    this.service.insert_pushase(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
       this.get_consignmemt()
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    })

  }
  update_purchase(item){
    this.service.updat_agent(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_consignmemt()
      
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }
    })
  }
  edit(id){
    this.btn='1'
    this.valForm.controls['agentId'].setValue(id.agentId)
    this.valForm.controls['consignmentId'].setValue(id.consignmentId)
    this.valForm.controls['dispatchDate'].setValue(id.dispatchDate)
    this.valForm.controls['originId'].setValue(id.originId)
    this.valForm.controls['destinationId'].setValue(id.destinationId)
    this.valForm.controls['transiteTypeId'].setValue(id.transiteTypeId)
    this.valForm.controls['flightId'].setValue(id.flightId )
    this.valForm.controls['billDate'].setValue(id.billDate)
    this.valForm.controls['basicAmount'].setValue(id.basicAmount)
    this.valForm.controls['billNo'].setValue(id.billNo)
    this.valForm.controls['destinationPortCode'].setValue(id.destinationPortCode)
    this.valForm.controls['discountAmount'].setValue(id.discountAmount)
    this.valForm.controls['gstAmount'].setValue(id.gstAmount)
    this.valForm.controls['gstNo'].setValue(id.gstNo)
    this.valForm.controls['invoiceNo'].setValue(id.invoiceNo)
    this.valForm.controls['netValue'].setValue(id.netValue)
    this.valForm.controls['originPortCode'].setValue(id.originPortCode)
    this.valForm.controls['pcs'].setValue(id.pcs)
    this.valForm.controls['rate'].setValue(id.rate)
    this.valForm.controls['shipmentCompanyId'].setValue(id.shipmentCompanyId)
    this.valForm.controls['totalAmount'].setValue(id.totalAmount)
    this.valForm.controls['weight'].setValue(id.weight)
    this.valForm.controls['otherCharges'].setValue(id.otherCharges)
    this.valForm.controls['purchaseRateId'].setValue(id.purchaseRateId)
    this.del=id.purchaseRateId
  }

  purchase_delete(){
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
  
              this.service.delete_pur(this.del).subscribe(data => {
                console.log(data['message'][0])
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                  this.get_consignmemt()
                 
                }
                else {
                  this.toastr.errorToastr(data['messageCode'], 'Failed');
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
  reset(){
    this.get_consignmemt()
    this.valForm.reset()
    this.btn = "2";
  }
  search_pur(){
    this.service.get_search(this.searchData).subscribe(data => {
      this.consignment = data
    })
  }
  export():void {
    if (this.consignment == null || this.consignment == undefined || this.consignment.length==0)
    {
      this.toastr.errorToastr('No Report Found!')
    }else{
   this.excelService.exportAsExcelFile(this.consignment, 'Purchase Rate');
}
}
}
