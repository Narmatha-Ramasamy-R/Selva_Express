import { Component, Inject, OnInit } from '@angular/core';
import { OperationServiceService } from '../../../services/operation-service.service copy';
import { FormBuilder } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';

@Component({
  selector: 'app-manifestinscan',
  templateUrl: './manifestinscan.component.html',
  styleUrls: ['./manifestinscan.component.scss']
})
export class ManifestinscanComponent implements OnInit {
  staffdata: any;
  fest: any;
  tab_get: any;
  volumeForm: any;
  date: any;
  mode: any;
  isChecked: any;
  festt: Object;
  drsForm: any;
  user_details: any;
  ftempArrayList: string;
  // uploadArray: any;
  mawbListCheck: any;

  uploadArray={
    uploadingData:undefined
  }
  constructor( public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager,@Inject(LOCAL_STORAGE) private storage: WebStorageService) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.volumeForm = fb.group({
      'date': [null],
      'mode': [null],
      'created_by': [null],
    
    });
    this.drsForm = fb.group({
    'staffName': [null],
  
    });
   }
   


  ngOnInit() {
    this.getservicetype();
    this.getstaff()
  }
 
  getstaff() {
    this.service.get_staff().subscribe(getcoun => {
      this.staffdata = getcoun;
      console.log('this.staffdata',this.staffdata)

    })
  }
  getservicetype() {
    this.service.getService_Type().subscribe(getcoun => {
      this.fest = getcoun;
      console.log('transittype',this.fest)
      
    })
  }
  get_table() {

    
    this.date=this.volumeForm.value.date;
    this.mode=this.volumeForm.value.mode;
    
    this.service.get_table_(this.date,this.mode).subscribe(getcoun => {
      this.festt = getcoun;
      this.mawbListCheck=this.festt;
      for (var i = 0; i < this.mawbListCheck.length; ++i) {
        this.mawbListCheck[i].isChecked = false;
      }
      // console.log('table',this.festt)
      
    })
  }


  checkall(isChecked) {
    console.log('isch',isChecked)
    for (var i = 0; i < this.mawbListCheck.length; i++) {
      this.festt[i].isChecked = isChecked;
      
    }
    this.isChecked = "";
    this.isChecked = true;
  }
  insert_invoice_details(item) {

    item.created_by = this.user_details[0].userId;
    console.log('created_by',item.created_by)
    this.ftempArrayList = ""
    for (var i = 0; i < this.mawbListCheck.length; i++) {
     
     var tempArrayList =
     this.mawbListCheck[i]['manifestDate']+ '!' +this.mawbListCheck[i]['manifestNo'] + '!' + this.mawbListCheck[i]['pointName'] + '!' + this.mawbListCheck[i]['dispatchAgentName'] +'^';
      this.ftempArrayList += tempArrayList
    
    }
    this.uploadArray.uploadingData=this.ftempArrayList
      this.service.new_manifest_inscan(this.uploadArray).subscribe(data => {
        console.log('this.uploadArray',this.uploadArray)
        if (data['messageCode'] == '0000') {
          this.toastr.successToastr('Successfully Updated.', 'Success!');
        }
        else {
          this.toastr.errorToastr('Failed');
        }
      })
    
  }
}
