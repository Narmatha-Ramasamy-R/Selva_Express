import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
import { ExcelService } from '../../../../excel.service';
import * as XLSX from 'ts-xlsx';
@Component({
  selector: 'app-agent-rate',
  templateUrl: './agent-rate.component.html',
  styleUrls: ['./agent-rate.component.scss']
})
export class AgentRateComponent implements OnInit {
  agent: any;
  airlines: any;
  orgin: Object;
  desitination: Object;
  port: Object;
  origin_port: Object;
  flight: Object;
  valForm: FormGroup;
values={
  shipmentCompanyId:undefined,
  originPortCode:undefined,
  destinationPortCode:undefined
}
uploadArray={
  uploadingData:undefined
}
  agent_tab: any;
  service_type: any;
  del_id: any;
  ftempArrayList: string;
  hawbArray: any;
  arrayBuffer:any;
  file: any;
  error_files: Object;
  btn: string;
  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager, private excelService: ExcelService) {
    this.valForm = fb.group({
      'agentId': [null],
      'shipmentCompanyId': [null],
      'commodity':[null],
      'originId': [null],
      'originPortCode': [null],
      'minWgt':[null],
      'transiteTypeId': [null],
      'destinationId': [null],
      'flightId':[null],
      'destinationPortCode': [null],
      'rate': [null],
      'maxWgt':[null],
      'agentRateId':[null],
      'terminalCharges': [null],
      'fromValidityDate':[null],
      'toValidityDate':[null], 'specialRate':[null],
      'discount':[null],

    })
   }

  ngOnInit() {
    this.btn='2'
    this.get_agent()
    this.get_airlines()
    this.get_origin()
    this.get_destination()
    this.get_destination_port()
    this.get_origin_port()
    this.get_agentget()
    this.get_service()
  }
  get_agent() {
    this.service.get_agent().subscribe(data => {
      this.agent = data

    })
  }
  get_airlines() {
    this.service.get_airlines_get().subscribe(data => {
      this.airlines = data

    })
  }

  get_origin() {
    this.service.get_origin_get().subscribe(data => {
      this.orgin = data

    })
  }
  get_destination() {
    this.service.get_destination().subscribe(data => {
      this.desitination = data

    })
  }
  get_service() {
    this.service.get_service_type().subscribe(data => {
      this.service_type = data

    })
  }
  get_destination_port() {
    this.service.get_destination_port().subscribe(data => {
      this.port = data

    })
  }
  get_origin_port() {
    this.service.get_origin_port().subscribe(data => {
      this.origin_port = data

    })
  }
  get_agentget() {
    this.service.get_table_agent().subscribe(data => {
      this.agent_tab = data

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
  insert_aget(item)
  {
    if(this.valForm.value.agentId == "" || this.valForm.value.agentId == null ){
      this.toastr.warningToastr('Please Select Agent Name')
         }
        
         else if(this.valForm.value.shipmentCompanyId == "" || this.valForm.value.shipmentCompanyId == null){
          this.toastr.warningToastr('Please Select Airlines Name')
         }
         else if(this.valForm.value.commodity == "" || this.valForm.value.commodity == null){
          this.toastr.warningToastr('Please Select commodity')
         } else if(this.valForm.value.originId == "" || this.valForm.value.originId == null){
          this.toastr.warningToastr('Please Select Origin')
         } else if(this.valForm.value.originPortCode == "" || this.valForm.value.originPortCode == null){
          this.toastr.warningToastr('Please Select Origin Port')
         } else if(this.valForm.value.minWgt == "" || this.valForm.value.minWgt == null){
          this.toastr.warningToastr('Please Enter Min Wt')
         } else if(this.valForm.value.destinationId == "" || this.valForm.value.destinationId == null){
          this.toastr.warningToastr('Please Select destinatioN')
         } else if(this.valForm.value.destinationPortCode == "" || this.valForm.value.destinationPortCode == null){
          this.toastr.warningToastr('Please Select destinationPort')
         } else if(this.valForm.value.minWgt == "" || this.valForm.value.minWgt == null){
          this.toastr.warningToastr('Please Enter Min Wt')
         } else if(this.valForm.value.maxWgt == "" || this.valForm.value.maxWgt == null){
          this.toastr.warningToastr('Please Enter maxWgt')
         }else if(this.valForm.value.transiteTypeId == "" || this.valForm.value.transiteTypeId == null){
          this.toastr.warningToastr('Please Enter Service Type')
         }else if(this.valForm.value.flightId == "" || this.valForm.value.flightId == null){
          this.toastr.warningToastr('Please Enter Flight No')
         }else if(this.valForm.value.rate == "" || this.valForm.value.rate == null){
          this.toastr.warningToastr('Please Enter rate')
         }else if(this.valForm.value.discount == "" || this.valForm.value.discount == null){
          this.toastr.warningToastr('Please Enter rate')
         }else if(this.valForm.value.specialRate == "" || this.valForm.value.specialRate == null){
          this.toastr.warningToastr('Please Enter specialRate')
         }else if(this.valForm.value.terminalCharges == "" || this.valForm.value.terminalCharges == null){
          this.toastr.warningToastr('Please Enter terminalCharges')
         }
       
     else{  
    this.service.insert_agent(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_agentget();
        this.reset();
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    })

  }
}
  update_agent(item){
    this.service.updat_agent(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_agentget();
        this.reset();
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }
    })
  }
  edit(id){
    this.btn='1'
    this.valForm.controls['agentId'].setValue(id.agentId);
    this.valForm.controls['shipmentCompanyId'].setValue(id.shipmentCompanyId);
    this.valForm.controls['commodity'].setValue(id.commodity);
    this.valForm.controls['originId'].setValue(id.originId);
    this.valForm.controls['originPortCode'].setValue(id.originPortCode);
    this.valForm.controls['minWgt'].setValue(id.minWgt);
    this.valForm.controls['transiteTypeId'].setValue(id.transiteTypeId);
    this.valForm.controls['destinationId'].setValue(id.destinationId);
    this.valForm.controls['destinationPortCode'].setValue(id.destinationPortCode);
    this.valForm.controls['rate'].setValue(id.rate);
    this.valForm.controls['maxWgt'].setValue(id.maxWgt);
    this.valForm.controls['agentRateId'].setValue(id.agentRateId);
    this.get_flight_no()
    this.valForm.controls['flightId'].setValue(id.flightId);
    console.log(id.flightId,'flight')
this.del_id=id.agentRateId
  }
  delete() {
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
  
                this.service.delete_agent(this.del_id).subscribe(data => {
                  if (data['message'][0] == 'SUCCESS') {
                    this.toastr.successToastr('Successfully Deleted.', 'Success!');
                    this.get_agentget();
                    this.reset();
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
  
reset() {
  this.btn='2'
  this.valForm.reset();
}
export() {
  if (this.agent_tab == null || this.agent_tab == undefined || this.agent_tab.length == 0) {
    this.toastr.errorToastr('No Bill here!')
  } else {
    this.excelService.exportAsExcelFile(this.agent_tab, 'Agent Rate');
  }
}

incomingfile(event) {
  
  this.file = event.target.files[0];
  if (this.file) {
    this.Upload();

  }
}
Upload() {
  let fileReader = new FileReader();
  fileReader.onload = (e) => {
    this.arrayBuffer = fileReader.result;
    var data = new Uint8Array(this.arrayBuffer);
    var arr = new Array();
    for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
    var bstr = arr.join("");
    var workbook = XLSX.read(bstr, { type: "binary" });
    var first_sheet_name = workbook.SheetNames[0];
    var worksheet = workbook.Sheets[first_sheet_name];
    this.hawbArray = XLSX.utils.sheet_to_json(worksheet, { raw: true });
    //  console.log('arr',this.hawbArray)
    this.finalArray(this.hawbArray)
  }
  fileReader.readAsArrayBuffer(this.file);

}
finalArray(arrList) {
  this.ftempArrayList = ""
for (var i = 0; i < arrList.length; i++) {
  // var tempArrayList = ""
 var tempArrayList =
    arrList[i]['agent'] + '!' +
    arrList[i]['origin'] + '!' +
    arrList[i]['destination'] + '!' +
    arrList[i]['transit name'] + '!' +
    arrList[i]['shipmennt'] + '!' +
    arrList[i]['origin port'] + '!' +
    arrList[i]['destination'] + '!' +
    arrList[i]['flight'] + '!' +
    arrList[i]['commodity'] + '!' +
    arrList[i]['max wt'] + '!' +
    arrList[i]['min wt'] + '!' +
    arrList[i]['rate'] + '^' 
   

  this.ftempArrayList +=tempArrayList

}
this.uploadArray.uploadingData=this.ftempArrayList
this.service.upload_bulk(this.uploadArray).subscribe(
  resData => {
    this.refreshExcel();   
    this.get_agentget()
  }
)

}
refreshExcel() {
  this.ftempArrayList = ""
  // this.singleinv.show()
}
error_file(){
  this.service.get_error_files().subscribe(data => {
    this.error_files = data

  })
}
}
