import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-parent-client',
  templateUrl: './parent-client.component.html',
  styleUrls: ['./parent-client.component.scss']
})
export class ParentClientComponent implements OnInit {
  valForm: FormGroup;
  country_clr: any;
  origin: any;
  del_id: any;
  btn: any;
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,) { 
    this.valForm = fb.group({
      'countryId' :[null,Validators.required],
      'originName' :[null,Validators.required],
      'address' :[null],
      'contactNo' :[null],
      'emailId' :[null],
      'originCode' :[null,Validators.required],
      'pointId':[null],
      'originId':[null],
      })
  }

  ngOnInit() {
    this.btn="2";
    this.get_countrys();
    this.get_origin_parent();
  }

  get_countrys(){
    this.service.get_country().subscribe(data => {
      this.country_clr = data
    
     
  })
  }
  get_origin_parent(){
    this.service.get_origin().subscribe(data => {
      this.origin = data
    
     
  })
  }
  save(item){
    this.service.insert_parent(item).subscribe(data => {
                               
  
      if (data['message'][0] == 'SUCCESS'){
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_origin_parent();
        this.reset();
  }
      else {
        
        this.toastr.errorToastr('FAILED',data['message'][0]);

        }
        
    
  })
    
   
  }
  reset() {
    this.btn="2";
    this.valForm.reset();
  }


  update(id){
    this.service.update_origin(id).subscribe(data => {
    
  
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_origin_parent();
        this.reset();
  }
      else {
        
        this.toastr.errorToastr('FAILED',data['message'][0]);

        }
      
    });
  }

  edit(id){
    this.btn="1";
      this.valForm.controls['countryId'].setValue(id.countryId);
      this.valForm.controls['originName'].setValue(id.originName);
      this.valForm.controls['address'].setValue(id.address);
      this.valForm.controls['emailId'].setValue(id.emailId);
      this.valForm.controls['contactNo'].setValue(id.contactNo);
      this.valForm.controls['originCode'].setValue(id.originCode);
      this.valForm.controls['pointId'].setValue(id.pointId);
      this.valForm.controls['originId'].setValue(id.originId);
    this.del_id=id.pointId;
    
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
   
              this.service.delete_origin(this.del_id).subscribe(data=>{
                console.log(data['message'][0])
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_origin_parent();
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
