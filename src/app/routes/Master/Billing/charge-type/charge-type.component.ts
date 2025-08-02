import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-charge-type',
  templateUrl: './charge-type.component.html',
  styleUrls: ['./charge-type.component.scss']
})
export class ChargeTypeComponent implements OnInit {
  chargetype:any;
  valForm: FormGroup;
  del_id:any;
  btn: string;
  @ViewChild('chrg') chrg: ElementRef;
  
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,) { 
    this.valForm = fb.group({
      'chargeTypeName':[null],
      'oldChargeTypeName':[null]
     
      })
  }

  ngOnInit() {
    this.btn='2'
    this.get_charge();
  }
  get_charge(){
    this.service.get_charge_type().subscribe(data => {
      this.chargetype = data
  
  })
  }
  save(item){
    if (this.valForm.value.chargeTypeName == " " || this.valForm.value.chargeTypeName == null) {
      this.toastr.warningToastr('please enter chargeTypeName')
      this.chrg.nativeElement.focus();
    }
   
    else {
    this.service.insert_charge_type(item).subscribe(data => {
          console.log(data['message'][0])                  
  
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
         this.get_charge();
         this.reset();
  }
      else {
        
        this.toastr.errorToastr('FAILED',data['message'][0]);
        }
        
    
  })
}
   
  }

  update(id){
    if (this.valForm.value.chargeTypeName == " " || this.valForm.value.chargeTypeName == null) {
      this.toastr.warningToastr('please enter chargeTypeName')
      this.chrg.nativeElement.focus();
    }
   
    else {
    this.service.update_charge_type(id).subscribe(data => {
    
  
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_charge();
        this.reset();
       
  }
      else {
        
        this.toastr.errorToastr('FAILED',data['message'][0]);
        }
      
    });
   }
  }
   edit(id){
    this.btn='1'
    this.valForm.controls['chargeTypeName'].setValue(id.chargeTypeName);
    this.valForm.controls['oldChargeTypeName'].setValue(id.chargeTypeName);
    this.del_id=id.chargeTypeName;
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
   
              this.service.del_charge_type(this.del_id).subscribe(data=>{
                console.log(data['message'][0])
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_charge();
                this.reset();
              }
              else{
                this.toastr.errorToastr('DELETION FAILED',data['message'][0]);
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
      this.btn='2'
      this.valForm.reset();
    }

}
