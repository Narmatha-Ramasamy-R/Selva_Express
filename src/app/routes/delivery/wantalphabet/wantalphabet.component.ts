import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ExcelService } from '../../../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router'
import { ActivatedRoute } from '@angular/router';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Console } from 'console';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-wantalphabet',
  templateUrl: './wantalphabet.component.html',
  styleUrls: ['./wantalphabet.component.scss']
})
export class WantalphabetComponent implements OnInit {
  valForm: FormGroup;
  getalphabet: Object;
  tableget: any;
  del: any;
  clientt: Object;

  constructor(public mSevice: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router, public datepipe: DatePipe) { 
      this.valForm = fb.group({
        'awb_type':[null],
        'awb_id':[null],
        'vendor_name':[null],
        
            })
    }

  ngOnInit() {
    this.getvendorget()
    this.get_table_name()
  }
  get_table_name(){
    this.mSevice.get_table_name().subscribe(data => {
      this.clientt = data;
      console.log(' this.clientt', this.clientt)
    
         
  })
  }
  getvendorget(){
   
    // this.tableget = {
    //   awb_type:this.valForm.value.awb_type
    // }
 
    this.mSevice.get_alpha(-1).subscribe(data => {
      this.getalphabet = data
      console.log('c',this.getalphabet)
     
  })
  }
  insert_alphabet(item) {
  
       this.mSevice.insert_alphabet(item).subscribe(data => {
         if (data['message'][0] == 'SUCCESS') {
           this.toastr.successToastr('Successfully Updated.', 'Success!');
           this.getvendorget();
         }
         else {
           this.toastr.errorToastr('Failed', data['message'][0],);
         }
       })
     }
   
     edit(getalphabet){
  
      console.log(getalphabet,'edit')
      this.valForm.controls['awb_type'].setValue(getalphabet.awb_type);
      this.valForm.controls['vendor_name'].setValue(getalphabet.vendor_name);
      this.del = getalphabet.awb_id
 
     
    }
    updateMawb(id) {
  
    id.awb_id =  this.del 
     
        this.mSevice.update_Mawb(id).subscribe(data => {
          if (data['message'][0] == 'SUCCESS') {
            this.toastr.successToastr('Successfully Updated.', 'Success!');
            this.getvendorget();
          
          }
          else {
            this.toastr.errorToastr('Cannot Updated FAILED', data['message'][0]);
          }
        });
      
    }

    deleteMawb() {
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
                  
                  this.mSevice.deleteMawb(this.del).subscribe(data => {
                    if (data['message'][0] == 'SUCCESS') {
                      this.toastr.successToastr('Successfully Deleted.', 'Success!');
                     
                      this.getvendorget();
                    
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

    





}
