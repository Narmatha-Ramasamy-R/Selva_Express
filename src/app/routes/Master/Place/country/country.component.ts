import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../../services/operation-service.service';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.scss']
})
export class CountryComponent implements OnInit {
  @ViewChild('cunt') cunt: ElementRef;
  @ViewChild('country_cde') country_cde: ElementRef;
  @ViewChild('phe_cde') phe_cde: ElementRef;

  country: any;
  valForm: FormGroup;
  del_code: any;
  btn: any;
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public popupManager: PopupManager,) { 
    this.valForm = fb.group({
      'countryName': [null],
      'countryCode': [null],
       'phoneCode' : [null],
       'countryId' : [null]
 
      })
  }
 
  ngOnInit() {
    this.btn="2";
    this.get_country();
  }

  get_country(){
    this.service.get_country().subscribe(data => {
      this.country = data
      console.log('c',this.country)
     
  })
  }
  save(item){
    if(this.valForm.value.countryName ==" "|| this.valForm.value.countryName == null){
      this.toastr.warningToastr('please select countryName')
      this.cunt.nativeElement.focus();
    }
    else if(this.valForm.value.countryCode ==" " || this.valForm.value.countryCode == null){
      this.toastr.warningToastr('please select countryCode')
      this.country_cde.nativeElement.focus();
    }
    else if(this.valForm.value.phoneCode ==" " || this.valForm.value.phoneCode == null){
      this.toastr.warningToastr('please enter phoneCode')
      this.phe_cde.nativeElement.focus();
    }
    else{
    this.service.insert_country(item).subscribe(data => {
                               
  
      if (data['message'][0] == 'SUCCESS') {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
      this.get_country();
      this.reset();
       
  }
      else {
        
        this.toastr.errorToastr('Insert FAILED',data['message'][0]);
        }
        
    
  })
    
}
  }
  edit(id){
  
    console.log(id)
    this.btn="1";
    this.valForm.controls['countryName'].setValue(id.countryName);
    this.valForm.controls['countryCode'].setValue(id.countryCode);
    this.valForm.controls['phoneCode'].setValue(id.phoneCode);
    this.valForm.controls['countryId'].setValue(id.countryId);
    this.del_code=id.countryId
   
  }
  update_country(id) {

    if (this.valForm.value.countryName == " " || this.valForm.value.countryName == null) {
      this.toastr.warningToastr('please select countryName')
      this.cunt.nativeElement.focus();
    }
    else if (this.valForm.value.countryCode == " " || this.valForm.value.countryCode == null) {
      this.toastr.warningToastr('please select countryCode')
      this.country_cde.nativeElement.focus();
    }
    else if (this.valForm.value.phoneCode == " " || this.valForm.value.phoneCode == null) {
      this.toastr.warningToastr('please enter phoneCode')
      this.phe_cde.nativeElement.focus();
    }
    else {
      this.service.update(id).subscribe(data => {
        if (data['message'][0] == 'SUCCESS') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
          this.get_country();
          this.reset();
        }
        else {
          this.toastr.errorToastr('Cannot Updated FAILED', data['message'][0]);
        }
      });
    }
  }
   reset() {
    this.btn="2";
    this.valForm.reset();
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
   
              this.service.delete(this.del_code).subscribe(data=>{
                if (data['message'][0] == 'SUCCESS') {
                  this.toastr.successToastr('Successfully Deleted.', 'Success!');
                this.get_country();
                this.reset();
              }
              else{
                this.toastr.errorToastr('Cannot Deleted FAILED', data['message'][0]);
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


