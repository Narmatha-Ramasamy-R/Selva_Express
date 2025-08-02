import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import{OperationServiceService}from '../../../../services/operation-service.service copy'
import { DatePipe } from '@angular/common';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-delivery-entry',
  templateUrl: './delivery-entry.component.html',
  styleUrls: ['./delivery-entry.component.scss']
})
export class DeliveryEntryComponent implements OnInit {
  @ViewChild('time') time: any;
  valForm:FormGroup;
  status:any;
  tableget:any;
  table: any;
  userid: any;
  deliverystatus_id: any;

  name = 'Angular';
  fileToUpload: any;
  imageUrl: any;
  del: any;
  ptpmf_Id: any;
  deletePram:any;
  invoiceNo: Object;
  image: any;
  delive_id: any;
  deliveryStatusId: any;
  base64textString:any;
  file:File;
  fileData: File = null;
   previewUrl:any = null;
  statu: any;
  destination_Name: any;
  deliveryStatus_Name: void;
  ima_ge: any;

  date2:any;
  today=new Date();
  receiver_name: Object;
  constructor(public service:OperationServiceService, fb: FormBuilder,private formBuilder: FormBuilder, private sanitizer: DomSanitizer,
    public popupManager: PopupManager, public toastr: ToastrManager,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,private datep: DatePipe) {
    
    this.userid  = JSON.parse(sessionStorage.getItem("balaji_data"))
    this.valForm = fb.group({
      'date':[null],
      'invoiceNo':[null],
      'deliveryStatusId':[null],
      'receiverName':[null],
      // 'ptpmfId':[null],
      // "podimageInByte":[null],
      "image":[null],
   

    })
   }

  ngOnInit() {
    this.getDeliverystatus();
    this.get_deliverytable2();
    // this.getvieimage();
    this.date2=this.datep.transform(this.today,'yyyy-MM-dd')
    this.valForm.controls['date'].setValue(this.date2)
    console.log(this.date2);
    this.getreceivername();
  }
  getDeliverystatus(){
    this.service.getDelivery_status().subscribe(getdata=>{
      this.statu =getdata;
      console.log('this.status',this.statu)
  })
  }
  getreceivername(){
    this.service.get_receivername().subscribe(getdata=>{
      this.receiver_name =getdata;
      console.log('this.receiver_name',this.receiver_name)
  })
  }
  get_deliverytable() {
    this.tableget = {
      sourceId:this.userid[0].pointId,
      date:this.valForm.value.date,   
          }
    this.service.getdeliverytable(this.tableget).subscribe(getcoun => {
      this.table = getcoun;
      console.log('this.table',this.table) 
    })
  }

  get_deliverytable2() {
    this.tableget = {
      sourceId:this.userid[0].pointId,
      date:this.userid[0].currentDate,   
          }
    this.service.getdeliverytable(this.tableget).subscribe(getcoun => {
      this.table = getcoun;
      console.log('this.table',this.table) 
    })
  }
  getvieimage() {
    this.invoiceNo=this.valForm.value.invoiceNo,
    this.service.get_vieimage(this.invoiceNo).subscribe(getcoun => {
      this.invoiceNo = getcoun;
      console.log('this.invoiceNo',this.invoiceNo)
      let dpicon =this.invoiceNo[0].image;
      this.imageUrl = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/jpg;base64,' 
                 + dpicon.base64string);
          // this.valForm.controls['image'].setValue(this.invoiceNo[0].image);
          // console.log('editimage',this.invoiceNo[0].image)

    })
    
  }
  edit(table){
   this.valForm.controls['date'].setValue(this.valForm.value.date);
    this.valForm.controls['invoiceNo'].setValue(table.invoiceNo);
    this.valForm.controls['deliveryStatusId'].setValue(table.deliveryStatusName);
    this.deliveryStatus_Name=table.deliveryStatusName;
    this.valForm.controls['receiverName'].setValue(table.receiverName);
    this.deliverystatus_id=table.deliveryStatusId;
    this.del=table.ptpmfId;
    this.destination_Name=table.destinationName;
   this.ptpmf_Id=table.ptpmfId;

  }
  fileProgress(fileInput: any) {
    this.fileData = <File>fileInput.target.files[0];
    this.preview();
}

preview() {
  // Show preview 
  var mimeType = this.fileData.type;
  console.log('mimeType',mimeType.match(/image\/*/))
  if (mimeType.match(/image\/*/) == null) {
    return;
  }

  var reader = new FileReader();      
  reader.readAsDataURL(this.fileData); 
  reader.onload = (_event) => { 
    this.previewUrl = reader.result; 
  }
}
  handleFileSelect(evt){
    var files = evt.target.files;
    var file = files[0];
  
  if (files && file) {
      var reader = new FileReader();
      reader.onload =this._handleReaderLoaded.bind(this);
      reader.readAsBinaryString(file);
  }
}
  _handleReaderLoaded(readerEvt) {
   var binaryString = readerEvt.target.result;
          this.base64textString= btoa(binaryString); 
        
  }
  updatedirectDeliveryEntry(item) {
    console.log('insertitem',item)
    item.date=this.valForm.value.date;
    item.invoiceNo=this.valForm.value.invoiceNo;
    item.sourceId=this.userid[0].pointId,
    item.staffId=this.userid[0].userId,
    item.receiverName=this.valForm.value.receiverName,
    item.operationType=this.valForm.value.deliveryStatusId,
    item.image=this.base64textString,
    // item.image=this.valForm.value.image;
    this.service.update_directDeliveryEntry(item).subscribe(getdata=>{
      console.log('deliverygetdata',getdata)
      if (getdata['message'][0]== "SUCCESS") {
        this.toastr.successToastr('Successfully Updated.', 'Success!');
        this.get_deliverytable();
        this.time.nativeElement.focus();
        if(getdata['message'][0]=='SUCCESS'){
          this.valForm.controls['invoiceNo'].setValue(''); 
          this.valForm.controls['deliveryStatusId'].setValue('');
          this.valForm.controls['receiverName'].setValue('');
         
        }
       

      }
      else {
        this.toastr.errorToastr('Cannot Update ', 'Failed');
      }
    });
  }
  reset(){
    this.valForm.controls['invoiceNo'].setValue('');
    this.valForm.controls['deliveryStatusId'].setValue('');
    this.valForm.controls['receiverName'].setValue('');
    // this.valForm.reset();
  }
  deleiverdrs_Deelete() {    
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
                this.service.deleiverdrsDeelete(this.del).subscribe(get_data => {
                  if (get_data['messageCode'] == '0000') {
                    this.toastr.successToastr('Delete Success', 'Success');
                    this.get_deliverytable();
                    this.reset();
                  }
                  else {
                    this.toastr.errorToastr('Failed', get_data['data']);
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
