import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
@Component({
  selector: 'app-unit-of-measurement',
  templateUrl: './unit-of-measurement.component.html',
  styleUrls: ['./unit-of-measurement.component.scss']
})
export class UnitOfMeasurementComponent implements OnInit {
  uom: any;
  valForm: FormGroup;
  del_id: any;
  btn: string;
  @ViewChild('chrg') chrg: ElementRef;
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,) { 
    this.valForm = fb.group({
      'unit_of_mesurment':[null],
      'oldUom':[null],
     
      })
  }

  ngOnInit() {
    this.btn='2'
    this.get_uom();
  }


  get_uom(){
    this.service.get_uom().subscribe(data => {
      this.uom = data
    
     
  })
  }
  save(item){
    if (this.valForm.value.unit_of_mesurment == " " || this.valForm.value.unit_of_mesurment == null) {
      this.toastr.warningToastr('please enter unit of mesurment')
      this.chrg.nativeElement.focus();
    }
   
    else {
    this.service.insert_uom(item).subscribe(data => {
                            
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_uom();
        this.reset();
        
  }
      else {
        
        this.toastr.errorToastr('Failed',data['message'][0]);
        }
        
    
  })
    
}
  }

  update_uom(id){
    if (this.valForm.value.unit_of_mesurment == " " || this.valForm.value.unit_of_mesurment == null) {
      this.toastr.warningToastr('please enter unit of mesurment')
      this.chrg.nativeElement.focus();
    }
   
    else {
    this.service.update_uom(id).subscribe(data => {   
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_uom();
        this.reset();    
  }
      else {     
        this.toastr.errorToastr('Failed',data['message'][0]);
        }
      
    });
   }
  }
   edit(id){
    this.btn='1'
    this.valForm.controls['unit_of_mesurment'].setValue(id.unit_of_mesurment);
    this.valForm.controls['oldUom'].setValue(id.unit_of_mesurment);
    this.del_id=id.unit_of_mesurment;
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
   
              this.service.delete_uom(this.del_id).subscribe(data=>{
                console.log(data['message'][0])
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_uom();
                this.reset();
                
              }
              else{
                this.toastr.errorToastr(data['message'][0],'Failed');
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
