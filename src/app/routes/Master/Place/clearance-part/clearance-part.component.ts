import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';
@Component({
  selector: 'app-clearance-part',
  templateUrl: './clearance-part.component.html',
  styleUrls: ['./clearance-part.component.scss']
})
export class ClearancePartComponent implements OnInit {
 
  loc: any;
  valForm: FormGroup;
  del_id: any;
btn:any
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,) { 
    this.valForm = fb.group({
      'organizationName':[null],
      'organizationCode':[null],
      'address':[null],
      'phoneNumber':[null],
      'website':[null],
      'mailId':[null],
      'tinNumber':[null],
      'panNumber':[null],
      'yearOfEstablishment':[null],
      'clearanceLocationId':[null],
      'logo':[null],
     'pointId':[null]
     
      })
  }

  ngOnInit() {
    this.btn = '2'
    this.get_clr_loctn()
  }
get_clr_loctn(){
  this.service.get_clr_loc().subscribe(data => {
    this.loc = data
console.log('clr',this.loc)
})

  
}
save(item){
  this.service.insert_clr_loc(item).subscribe(data => {                
    if (data['message'][0] == 'SUCCESS') {
      this.toastr.successToastr('Successfully Updated.', 'Success!'); 
   
      this.reset();     
}
    else {     
      this.toastr.errorToastr('FAILED',data['message'][0]);
      }
      
  
})
  
 
}
update(id){
  this.service.update_clr_loc(id).subscribe(data => {
    if (data['messageCode'] == '0000') {
      this.toastr.successToastr('Successfully Updated.', 'Success!');
     
      this.reset();
}
    else {      
      this.toastr.errorToastr('Failed',);
      }
    
  });
 }

 edit(id){
  this.valForm.controls['organizationName'].setValue(id.organizationName);
  this.valForm.controls['organizationCode'].setValue(id.organizationCode);
  this.valForm.controls['address'].setValue(id.address);
  this.valForm.controls['phoneNumber'].setValue(id.phoneNumber);
  this.valForm.controls['website'].setValue(id.website);
  this.valForm.controls['mailId'].setValue(id.mailId);
  this.valForm.controls['tinNumber'].setValue(id.tinNumber);
  this.valForm.controls['panNumber'].setValue(id.panNumber);
  this.valForm.controls['yearOfEstablishment'].setValue(id.yearOfEstablishment);
  this.valForm.controls['clearanceLocationId'].setValue(id.clearanceLocationId);
  this.valForm.controls['logo'].setValue(id.logo);
  this.valForm.controls['pointId'].setValue(id.pointId);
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
 
            this.service.del_clr_loc(this.del_id).subscribe(data=>{
              console.log(data['message'][0])
              if (data['message'][0] == 'SUCCESS') {
                this.toastr.successToastr('Successfully Deleted.', 'Success!');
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


  reset(){
    this.valForm.reset();
  }
}
