import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
import { ExcelService } from '../../../../excel.service';
@Component({
  selector: 'app-dispatch-agnt',
  templateUrl: './dispatch-agnt.component.html',
  styleUrls: ['./dispatch-agnt.component.scss']
})
export class DispatchAgntComponent implements OnInit {
  dispatch: any;
  valForm: FormGroup;
  del_id: any;
  btn: string;

  constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager, private excelService: ExcelService) { 
    this.valForm = fb.group({
      'agentName': [null],
      'agentCode': [null],
      'pointId':[null]

    })
  }

  ngOnInit() {
    this.btn='2'
    this.get_dispatch()
  }
  get_dispatch() {
    this.service.get_dispatch().subscribe(data => {
      this.dispatch = data

    })
  }
  insert_dispatch(item)
  {
    if(this.valForm.value.agentName == "" || this.valForm.value.agentName ==  null || this.valForm.value.agentName ==  undefined){
      this.toastr.warningToastr('Please enter transit type name');
    }else if(this.valForm.value.agentCode == "" || this.valForm.value.agentCode ==  null || this.valForm.value.agentCode ==  undefined){
      this.toastr.warningToastr('Please enter transit type code');
    }
    else{
    this.service.insert_dispatch(item).subscribe(data => {
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_dispatch();
        this.reset();
      }
      else {
        this.toastr.errorToastr('FAILED',data['message'][0]);
      }

    })
  }
  }
update_dispatch(item){
  if(this.valForm.value.agentName == "" || this.valForm.value.agentName ==  null || this.valForm.value.agentName ==  undefined){
    this.toastr.warningToastr('Please enter transit type name');
  }else if(this.valForm.value.agentCode == "" || this.valForm.value.agentCode ==  null || this.valForm.value.agentCode ==  undefined){
    this.toastr.warningToastr('Please enter transit type code');
  }
  else{
  this.service.updat_dispatch(item).subscribe(data => {
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
      this.get_dispatch();
      this.reset();
    }
    else {
      this.toastr.errorToastr('FAILED',data['message'][0]);
    }
  })
}
}
edit(id){
  this.btn='1'
  this.valForm.controls['agentName'].setValue(id.agentName);
  this.valForm.controls['agentCode'].setValue(id.agentCode);
  this.valForm.controls['pointId'].setValue(id.pointId);
  this.del_id=id.pointId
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

              this.service.delete_dispatch(this.del_id).subscribe(data => {
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                  this.get_dispatch();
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
}
