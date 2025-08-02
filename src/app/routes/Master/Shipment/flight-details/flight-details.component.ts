import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
@Component({
  selector: 'app-flight-details',
  templateUrl: './flight-details.component.html',
  styleUrls: ['./flight-details.component.scss']
})
export class FlightDetailsComponent implements OnInit {
  valForm: FormGroup;
  del_code: any;
  btn: string;
  flight: any;
  airlines: any;
  shipment: any;
  user_details: any;

  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,@Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
      'fleightNo': [null],
      'airportOfArrival': [null],
    'airportOfShipment':[null],
    'arrivalDate': [null],
    'arrivalTime': [null],
  'shipmentCompanyId':[''],
  'createdBy':[null],
  'updatedBy':[null],
  'departureTime': [null],
  'airlinesCode':[null]
 
      })
   }

  ngOnInit() {
    this.btn="2";
    this.get_flight_details()
    this.get_airlines()
    this.get_shipment()

  }
  get_flight_details(){
    this.service.get_flight().subscribe(data => {
      this.flight = data
  
  })
  }
  get_airlines(){
    this.service.get_airlines().subscribe(data => {
      this.airlines = data
  
  })
  }
  get_shipment(){
    this.service.get_shipment_arrivl().subscribe(data => {
      this.shipment = data
  
  })
  }
  insert_flight(item) {
    if(this.valForm.value.shipmentCompanyId == '' || this.valForm.value.shipmentCompanyId == null){
      this.toastr.warningToastr('please select Airlines Name')
    }else if(this.valForm.value.airportOfShipment == '' || this.valForm.value.airportOfShipment == null){
      this.toastr.warningToastr('please select airportOfShipment')
    }
    else if(this.valForm.value.fleightNo == '' || this.valForm.value.fleightNo == null){
      this.toastr.warningToastr('please enetr fleightNo')
    }
    else if(this.valForm.value.departureTime == '' || this.valForm.value.departureTime == null){
      this.toastr.warningToastr('please select departureTime')
      
    }
    else if(this.valForm.value.airportOfArrival == '' || this.valForm.value.airportOfArrival == null){
      this.toastr.warningToastr('please select airportOfArrival')
    }
    else if(this.valForm.value.arrivalTime == '' || this.valForm.value.arrivalTime == null){
      this.toastr.warningToastr('please select arrivalTime')
    }
    else{
    this.valForm.value.createdBy=this.user_details[0].userId
    this.service.insert_flight(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_flight_details();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }
  }
  update_flight(item){
    this.valForm.value.updatedBy=this.user_details[0].userId
    this.service.update_flight(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_flight_details();
        this.reset()
      }
      else {
        this.toastr.errorToastr('FAILED', data['message'][0]);
      }
    })
  }

  edit(id){
    this.btn='1'
    this.valForm.controls['fleightNo'].setValue(id.fleightNo);
    this.valForm.controls['airportOfArrival'].setValue(id.airportOfArrival);
    this.valForm.controls['airportOfShipment'].setValue(id.airportOfShipment);
    this.valForm.controls['arrivalDate'].setValue(id.arrivalDate);
    this.valForm.controls['arrivalTime'].setValue(id.arrivalTime);
    this.valForm.controls['shipmentCompanyId'].setValue(id.shipmentCompanyId);
    this.valForm.controls['createdBy'].setValue(id.createdBy);
    this.valForm.controls['updatedBy'].setValue(id.updatedBy);
    this.valForm.controls['departureTime'].setValue(id.departureTime);
  
this.del_code=id.transitTypeId
  }
  reset(){
    this.btn="2";
    this.valForm.reset()
  }
  delete(){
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
   
              this.service.delete_flight(this.del_code).subscribe(data=>{
                if (data['messageCode'] == '0000') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_flight_details();
                this.reset();
              }
              else{
                this.toastr.errorToastr(data['messageCode'],'Failed');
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
  
}
