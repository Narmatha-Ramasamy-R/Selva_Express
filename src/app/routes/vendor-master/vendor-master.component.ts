import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../services/operation-service.service';
import { ExcelService } from '../../excel.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router'
import { ActivatedRoute } from '@angular/router';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Console, error } from 'console';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-vendor-master',
  templateUrl: './vendor-master.component.html',
  styleUrls: ['./vendor-master.component.scss']
})
export class VendorMasterComponent implements OnInit {
  vendor_get: any;
  check_bill: any;
  billingclient: any;
  bill: any;
  user_details: any;
  client_id: any;
  client_name: any;
  fsc: any;
  valForm: any;
  get_alpha: any;
  bill_fil: any;
  origin_id: any;
  billing: any;
  clientt: Object;
  total_leaff:any;
  total_num: any;
  client_namee: any;
  constructor(public mSevice: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router, public datepipe: DatePipe) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
'bill_no':[null,Validators.required ],
'vendor_name':[null,Validators.required ],
'purchase_date':[null,Validators.required],
'awb_starting_no':[null],
'awb_ending_no':[null],
'want_start_albabet':[null],
'awb_type':[null],
'billing_client':[null],
'total_no_leaf':[null],
'receiving_point_id':[null],
'issuing_point_id':[null],
    })
   }

  ngOnInit() {
    this.get_billing();
    this.getvendorget();
    // this.get_wantalpha();
    this.get_country_billing();
    this.get_table_name()
   
    this.valForm.get('vendor_name').setValue('-1')
  }
  getvendorget(){
    this.mSevice.get_vendorget().subscribe(data => {
      this.vendor_get = data
      console.log('c',this.vendor_get)
     
  })
  }
  get_billing() {
    // this.bill = this.user_details[0].pointId
    this.mSevice.get_billing_client(2,3).subscribe(data => {
      this.billingclient = data;
      console.log('this.billingclient',this.billingclient)

    })
  }
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.mSevice.get_alpha(this.valForm.value.vendor_name).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }

  total_leaf(){
    this.total_leaff = (Number(this.valForm.value.awb_ending_no)) - (Number(this.valForm.value.awb_starting_no)) +1

    console.log('this.total_lea',this.total_leaff)
  }
  isSAving=false;
  insertvendorr(item) {
    if(this.valForm.value.vendor_name){
      this.valForm.get('billing_client').setValue(this.valForm.value.vendor_name)

    }
    if(this.valForm.valid){
      if(Number(this.valForm.value.awb_starting_no) <= Number(this.valForm.value.awb_ending_no) ){
        if((Number(this.valForm.value.awb_ending_no)-Number(this.valForm.value.awb_starting_no))<100000){
          item.receiving_point_id = ''
          item.issuing_point_id  = this.user_details[0].pointId;
          item.created_by = this.user_details[0].pointId;
          item.want_start_albabet=this.valForm.value.want_start_albabet ;
         //  item.total_no_leaf = this.total_leaff
         this.isSAving=true;;

             this.mSevice.insert_vendorr(item).subscribe(data => {
               console.log('data',data)
               if (data['messageCode'] == '0000') {
                
                 // this.total_num = data['message'][0]
                 // this.valForm.controls['total_no_leaf'].setValue(this.total_num)
                 // this.vendor_get.total_no_leaf=this.total_num;
                 // console.log(' this.vendor_get.total_no_leaf', this.vendor_get.total_no_leaf)
                 this.toastr.successToastr('Successfully Updated.', 'Success!')
                 
                 this.getvendorget();
                 this.reset();
               
               }
               else {
                 this.toastr.errorToastr('Failed');
               }
               this.isSAving=false;;

             },error=>{
              this.toastr.errorToastr(error['error']['message'][0])
              this.isSAving=false;;

             },()=>{
              this.isSAving=false;;

             })
        }
        else{
          this.toastr.warningToastr("leaf count is more than 1000000")
        }
      }else{
        this.toastr.errorToastr("Stating Number is Greater than Ending Number")
      }
    }else{
      this.toastr.warningToastr("plz enter all madatory fields")
    }
    

  }
  get_country_billing() {
    this.mSevice.getpayment_country(this.user_details[0].pointId).subscribe(data => {
      this.billing = data;
      console.log('this.billing ',this.billing)

    })
  }

  
  id_bill(id) {
    if (id) {
      this.bill_fil = this.billing.filter(d => d.originName == id)
      this.origin_id = this.bill_fil[0].originId
    }
  }

  get_table_name(){
    this.mSevice.get_table_name().subscribe(data => {
      this.clientt = data;
      console.log(' this.clientt', this.clientt)
    
         
  })
  }

reset(){
  this.valForm.reset()
}

Reset123(){
  this.router.navigate(['/']).then(() => { this.router.navigate(['/vendor-master']); })

}
 
}

