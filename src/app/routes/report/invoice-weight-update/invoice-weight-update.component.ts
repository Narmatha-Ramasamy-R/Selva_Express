import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup,FormBuilder, Validators, } from '@angular/forms';
import { OperationServiceService } from '../../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import * as XLSX from 'ts-xlsx';
import { ExcelService } from '../../../excel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoice-weight-update',
  templateUrl: './invoice-weight-update.component.html',
  styleUrls: ['./invoice-weight-update.component.scss']
})
export class InvoiceWeightUpdateComponent implements OnInit {
  valForm: FormGroup;
  excel_type: any;
  get_alpha: any;
  excel_report:any;
  @ViewChild('classicModal') classicModal:any;
   // get_alpha = [{ awb_type: 'Type1' }, { awb_type: 'Type2' }];
  filteredExcelTypes ; // Filtered data
  filters = {
    awb_date: '',
    awb_no: '',
    awb_type: '',
    prd: '',
    mod: '',
    frominvwt: '',
    toinvwt:'',
    vendorWgt: '',
    WtDiff: '',
    invoiceAmt: '',
    vendor_amt: '',
    AmtDiff: '',
  };
  constructor( public router: Router,public service: OperationServiceService,private fb: FormBuilder,public toastr: ToastrManager,public popupManager: PopupManager,private excelService: ExcelService) {
    this.valForm = fb.group({
      from_date: [new Date().toISOString().split('T')[0]],
      to_date: [new Date().toISOString().split('T')[0]],
      awb_type: [''],
      weightOption: ['single'], // Default to 'single'
      from_wt: [''],
      to_wt: [''],
      clientId:[''],
      clientName:[''],
      doc_type:['']


    })
   }
   
   SetClientId(data){
    const select=this.billingclient.filter(d => d.originName == data )
    if(select.length > 0){
      this.valForm.get('clientName').setValue(select[0].originId)

    }
    console.log(select)
   }
   doc
   get_doc_type() {
    this.service.grt_doc().subscribe(data => {
      this.doc = data;
    })
  }
  ngOnInit() {
    this.get_wantalpha();
    // this.get_excel();
    this.get_billing(-1,-1);
    this.get_doc_type()
  }
  invoiceData 
  missingDatas(){
    this.service.sp_vendor_get_non_uploaded_invoice(this.valForm.value).subscribe(data=>{
      this.invoiceData =data['data']
    })
  }
  loading: boolean = false;

get_excel() {
  this.loading = true; // Show spinner before API call
  console.log(this.valForm.value);

  this.excel_report = {
    from_date: this.valForm.value.from_date,
    to_date: this.valForm.value.to_date,
    awb_type: this.valForm.value.awb_type,
    client: this.valForm.value.clientName,
    doc_type: this.valForm.value.doc_type
  };

  this.service.get_excel_original(this.excel_report).subscribe((res: any) => {
    const data = res.map(item => ({
      ...item,
      WtDiff: Number((item.chargedWeight || 0) - parseFloat(item.vendor_wt || 0)).toFixed(2),
      AmtDiff: Number((item.freightAmount || 0) - parseFloat(item.vendor_amt || 0)).toFixed(2),
      prd: item.prd === 'DOCUMENTS' ? 'D' : item.prd === 'NON_DOCUMENTS' ? 'N' : item.prd,
      mod: item.mod === 'SURFACE' ? 'S' : item.mod === 'AIR' ? 'A' : item.mod,
      chargedWeight: Number(item.chargedWeight).toFixed(3),
      vendor_wt: Number(item.vendor_wt).toFixed(3)
    }));

    this.excel_type = data.map(item => {
      const uppercasedItem = {};
      for (const key in item) {
        uppercasedItem[key] = typeof item[key] === 'string' ? item[key].toUpperCase() : item[key];
      }
      return uppercasedItem;
    });

    this.TotalInvAmt = this.excel_type.reduce((total, item) => total + parseFloat(item.freightAmount || 0), 0).toFixed(2);
    this.TotalVendorAmt = this.excel_type.reduce((total, item) => total + parseFloat(item.vendor_amt || 0), 0).toFixed(2);
    
    this.filteredExcelTypes = this.excel_type;
    this.loading = false; // Hide spinner after data is loaded
  }, error => {
    console.error(error);
    this.loading = false; // Hide spinner even if API fails
  });
}
get_excel1() {
  // this.loading = true; // Show spinner before API call
  console.log(this.valForm.value);

  this.excel_report = {
    from_date: this.valForm.value.from_date,
    to_date: this.valForm.value.to_date,
    awb_type: this.valForm.value.awb_type,
    client: this.valForm.value.clientName,
    doc_type: this.valForm.value.doc_type
  };

  this.service.get_excel_original(this.excel_report).subscribe((res: any) => {
    const data = res.map(item => ({
      ...item,
      WtDiff: Number((item.chargedWeight || 0) - parseFloat(item.vendor_wt || 0)).toFixed(2),
      AmtDiff: Number((item.freightAmount || 0) - parseFloat(item.vendor_amt || 0)).toFixed(2),
      prd: item.prd === 'DOCUMENTS' ? 'D' : item.prd === 'NON_DOCUMENTS' ? 'N' : item.prd,
      mod: item.mod === 'SURFACE' ? 'S' : item.mod === 'AIR' ? 'A' : item.mod,
      chargedWeight: Number(item.chargedWeight).toFixed(3),
      vendor_wt: Number(item.vendor_wt).toFixed(3)
    }));

    this.excel_type = data.map(item => {
      const uppercasedItem = {};
      for (const key in item) {
        uppercasedItem[key] = typeof item[key] === 'string' ? item[key].toUpperCase() : item[key];
      }
      return uppercasedItem;
    });

    this.TotalInvAmt = this.excel_type.reduce((total, item) => total + parseFloat(item.freightAmount || 0), 0).toFixed(2);
    this.TotalVendorAmt = this.excel_type.reduce((total, item) => total + parseFloat(item.vendor_amt || 0), 0).toFixed(2);
    
    this.filteredExcelTypes = this.excel_type;
    // this.loading = false; // Hide spinner after data is loaded
  }, error => {
    console.error(error);
    // this.loading = false; // Hide spinner even if API fails
  });
}
  TotalInvAmt=0
  TotalVendorAmt=0
  get_wantalpha() {
    // this.bill = this.user_details[0].pointId
    this.service.get_alpha(this.valForm.value.want_start_albabet).subscribe(data => {
      this.get_alpha = data;
      console.log('this.get_alpha',this.get_alpha)

    })
  }
 
  CalculateWtDiff(amt1: number, amt2: number) {
    const result = (Number(amt1) - Number(amt2));
  return result.toFixed(2); // Round to 2 decimal places
}
  
  Round(num){
    return Number(num).toFixed(2)
  }
  

  export(){
    {
      if (this.excel_type == null || this.excel_type == undefined || this.excel_type.length==0)
      {
        this.toastr.errorToastr('No Report Found!')
      }
      else
      {
        this.excelService.exportAsExcelFile(this.excel_type, 'Bulk-upload report');
      }
}
  }
  sp_ds_vendor_invoice_chargeable_weight_update(no,wt){
    let balajiData = JSON.parse(sessionStorage.getItem('balaji_data'));

    const data={
      invoice_no:no,
      chargeable_wt:wt,
      updated_by:balajiData[0]['userId']
    }
    this.service.sp_ds_vendor_invoice_chargeable_weight_update(data).subscribe(data=>{
      if(data['code']==200){
        this.toastr.successToastr("Weight Updated Successfully");
        this.get_excel1()
      }else{
        this.toastr.errorToastr(data['data'][0][0])
        this.get_excel1()

      }
    },error=>{
      this.toastr.errorToastr("SOmething Went Wrong")
      this.get_excel1()
    })
  }
  selectedItems: any[] = []; // Array to store selected rows

// Method to handle the toggle all functionality
toggleAllSelection(event: any) {
  const checked = event.target.checked;
  this.selectedItems = checked ? [...this.filteredExcelTypes] : []; // Select or deselect all items

  this.filteredExcelTypes.forEach((item: any) => (item.isSelected = checked));
  console.log(this.selectedItems)

}

// Method to handle individual checkbox selection
updateSelection(item: any) {
  if (item.isSelected) {
    this.selectedItems.push(item);
  } else {
    this.selectedItems = this.selectedItems.filter((selected) => selected !== item);
  }
  console.log(this.selectedItems)
}
applyFilter() {
  if(this.filters.frominvwt && this.filters.toinvwt){
    this.filteredExcelTypes = this.excel_type.filter(item => {
      return (
        (!this.filters.awb_date || item.awb_date.toUpperCase().includes(this.filters.awb_date.toUpperCase())) &&
        (!this.filters.awb_no || item.awb_no.toUpperCase().includes(this.filters.awb_no.toUpperCase())) &&
        (!this.filters.awb_type || item.awb_type.toUpperCase().includes(this.filters.awb_type.toUpperCase())) &&
        (!this.filters.prd || item.prd.toUpperCase().includes(this.filters.prd.toUpperCase())) &&
        (!this.filters.mod || item.mod.toUpperCase().includes(this.filters.mod.toUpperCase())) &&
        (this.filters.frominvwt === undefined || this.filters.frominvwt === "" || 
         this.filters.toinvwt === undefined || this.filters.toinvwt === "" || 
         (item.chargedWeight >= parseFloat(this.filters.frominvwt) && item.chargedWeight <= parseFloat(this.filters.toinvwt))) &&
        (this.filters.vendorWgt === undefined || this.filters.vendorWgt === "" || item.vendor_wt == this.filters.vendorWgt) &&
        (this.filters.WtDiff === undefined || this.filters.WtDiff === "" || item.WtDiff == parseFloat(this.filters.WtDiff)) &&
        (this.filters.invoiceAmt === undefined || this.filters.invoiceAmt === "" || item.freightAmount == this.filters.invoiceAmt) &&
        (this.filters.vendor_amt === undefined || this.filters.vendor_amt === "" || item.vendor_amt == this.filters.vendor_amt) &&
        (this.filters.AmtDiff === undefined || this.filters.AmtDiff === "" || item.AmtDiff == parseFloat(this.filters.AmtDiff))
      );
    });
  }

}



async sp_ds_vendor_invoice_chargeable_weight_update_bulk() {
  console.log(this.valForm.value.to_wt);
  let balajiData = JSON.parse(sessionStorage.getItem('balaji_data'));

  if (this.valForm.value.to_wt) {
    if (this.selectedItems.length > 0) {
      const updatePromises = this.selectedItems.map(item => {
        const data = {
          invoice_no: item['awb_no'],
          chargeable_wt: this.valForm.value.to_wt,
          updated_by: balajiData[0]['userId']
        };
        
        return new Promise((resolve, reject) => {
          this.service.sp_ds_vendor_invoice_chargeable_weight_update(data).subscribe(
            response => {
              if (response['code'] == 200) {
                this.toastr.successToastr("Weight Updated Successfully");
                resolve(true);
              } else {
                this.toastr.errorToastr(response['data'][0][0]);
                resolve(false);
              }
            },
            error => {
              this.toastr.errorToastr("Something Went Wrong");
              resolve(false);
            }
          );
        });
      });

      await Promise.all(updatePromises);
      
    this.get_excel()

    } else {
      this.toastr.warningToastr("Please Select Invoice to Update ");
    }
  } else {
    this.toastr.warningToastr("Please enter to_wt to continue");
  }
}
billingclient
originName
get_billing(point, organization) {
  // Fetch billing details based on provided point and organization
  this.service.get_billing_client(point, organization).subscribe((data: any) => {
    
    // Clone data to ensure we can unshift a new object without affecting the original response directly.
    let data1 = [...data];

    // Unshift (insert) a new object with default values at the 0 index
    data1.unshift({
      "consignmentId": 0,
      "exchangeRate": 0,
      "deliveryStateId": 0,
      "invoiceErrorCount": 0,
      "invoiceCorrectCount": 0,
      "cartonErrorCount": 0,
      "cartonCorrectCount": 0,
      "filterByOriginId": 0,
      "clearedTotalInvoice": 0,
      "clearedtotalcarton": 0,
      "clearedTotalWeight": 0,
      "nonclearedTotalInvoice": 0,
      "nonClearedTotalWeight": 0,
      "servicetypeId": 0,
      "countryId": 0,
      "transitTypeId": 0,
      "totalCarton": 0,
      "totalInvoice": 0,
      "totalWeight": 0,
      "serialNumber": 0,
      "createdBy": 0,
      "invoiceId": 0,
      "originId": -1,
      "originName": "All",
      "flag": 0,
      "shipmentCompanyId": 0,
      "chargedWeight": 0,
      "destinationId": 0,
      "organizationId": organization, // Set organizationId from parameter
      "updatedBy": 0,
      "invoiceValue": 0,
      "cartonId": 0,
      "pointId": point, // Set pointId from parameter
      "fsc_Amount": "0",
      "originNameCli": ""
    });
    
    // Update billingclient with the modified data
    this.billingclient = data1;
    console.log(this.billingclient);
  });
}
// excelTypes = []; // Original data
applyFilter1(filterType: string) {
  switch (filterType) {
      case 'chargedWeight':
          this.filteredExcelTypes = this.excel_type.filter(item => item.chargedWeight <= 0);
          break;
      case 'vendorWt':
          this.filteredExcelTypes = this.excel_type.filter(item => item.vendor_wt <= 0);
          break;
      case 'WtDiff':
          this.filteredExcelTypes = this.excel_type.filter(item => item.WtDiff < 0);
          break;
      case 'freightAmount':
          this.filteredExcelTypes = this.excel_type.filter(item => item.freightAmount <= 0);
          break;
      case 'vendorAmt':
          this.filteredExcelTypes = this.excel_type.filter(item => item.vendor_amt <= 0);
          break;
      case 'AmtDiff':
          this.filteredExcelTypes = this.excel_type.filter(item => item.AmtDiff <= 0);
          break;
      case 'all':
          this.filteredExcelTypes = [...this.excel_type]; // Show all data
          break;
  }
  console.log(this.filteredExcelTypes)
  console.log('this.filteredExcelTypes')
}
AllmissingData=[]
sp_vendor_get_non_uploaded_invoice(){
  this.service.sp_vendor_get_non_uploaded_invoice(this.valForm.value).subscribe(data=>{
    if(data['code']==200){
      if(data['data'].length>0){
        this.AllmissingData=data['data']
      }else{
        this.toastr.errorToastr("No Missing Data Found")
      }
    }
  })
}
}
