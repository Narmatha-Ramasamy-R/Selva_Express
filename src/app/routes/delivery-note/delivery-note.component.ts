import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OperationServiceService } from '../../services/operation-service.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-delivery-note',
  templateUrl: './delivery-note.component.html',
  styleUrls: ['./delivery-note.component.scss']
})
export class DeliveryNoteComponent implements OnInit {

  constructor(public fb:FormBuilder,public service:OperationServiceService,public toastr :ToastrManager, public popupManager: PopupManager,public router:Router) {

   }
   deliveryNoteForm:any
   deliveryNoteDetailsForm: FormGroup;

  ngOnInit() {
    this.deliveryNoteForm = this.fb.group({
      DN_id:[''],
      DN_Date: [new Date().toISOString().split('T')[0], Validators.required],
      Supplier_reference: [''],
      Other_reference: [''],
      Mode_Terms_of_Payment: [''],
      Buyers_Order_no: [''],
      DN_Dated: ['', Validators.required],
      Despatch_documnet_no: [''],
      Destination: [''],
      Despatched_through: [''],
      From_name: [''],
      from_address: [''],
      Mobile_no: [''],
      GSTIN_UIN: [''],
      sender_State_name: [''],
      sender_state_code: [''],
      receiver_name: [''],
      receiver_address: [''],
      receiver_Ph_no: [''],
      receiver_state_name: [''],
      receiver_state_code: [''],
      DN_NO:[''],
      receiver_gstin_uin:[''],
      remarks:['']
      // Despatched_through:['']
      
    });

    this.deliveryNoteDetailsForm = this.fb.group({
      item_id:[''],
      DN_id: ['', Validators.required],
      descp_of_goods: ['', Validators.required],
      HSN_SAC: ['', Validators.required],
      part_no: [''],
      quality: [''],
      rate: ['', Validators.required],
      per: ['', Validators.required],
      amt: ['', Validators.required],
      remarks: ['']
    });

    // console.log(new Date().toISOString().split('T'))
    this.openSwal()
    this.getTableData()
    this.getQuoteNumber()
  }
  getQuoteNumber(){
    this.service.sp_auto_delivery_note_number().subscribe(data=>{
      if(data['data']){
        this.deliveryNoteForm.get('DN_NO').setValue(data['data'][0]['V_DN_NO'])
      }
    })
  }
  isLoadingItems = false;
  setNoteid() {
    const id = this.deliveryNoteForm.value.DN_id;
    this.deliveryNoteDetailsForm.get('DN_id').setValue(id);
  
    this.isLoadingItems = true; // Show spinner before fetching items
  
    this.service.sp_get_ds_delivery_note_items(id, 1).subscribe(data => {
      this.rowFilter1 = data['data'];
      this.isLoadingItems = false; // Hide spinner after data is fetched
    }, error => {
      console.error('Error fetching delivery note items:', error);
      this.isLoadingItems = false; // Hide spinner even on error
    });
  }
  rowFilter
  rowFilter1
  isLoading: boolean = true;  // Add loading state

  getTableData() {
    this.isLoading = true; // Show spinner when fetching data
  
    this.service.sp_get_ds_delivery_note(-1).subscribe(
      (response: any) => {
        if (response.status === "success" && response.code === "200") {
          this.rowFilter = response.data || []; // Ensure data is an array
  
          this.rowFilter.forEach(item => {
            if (item.DN_Dated && item.DN_Dated.includes(' ')) {
              item.DN_Dated = item.DN_Dated.split(' ')[0];
            }
          });
  
        } else {
          console.error('Failed to fetch delivery notes:', response);
        }
  
        this.isLoading = false; // Hide spinner once data is loaded
      },
      error => {
        console.error('Error fetching delivery notes:', error);
        this.isLoading = false; // Hide spinner in case of an error
      }
    );
  }
  
  openSwal(){
    swal({
      title: "Enter AWB Number",
      content: {
        element: "input",
        attributes: {
          placeholder: "Type your AWB number here",
          type: "text",
        },
      },
      buttons: {
        cancel: true, // Adds a cancel button
        confirm: {
          text: "Submit",
          closeModal: true, // Closes the modal upon submission
        },
      },
    })
      .then((invoiceNumber) => {
        if (invoiceNumber) {
          this.service.sp_get_awb_details_for_delivery_note(invoiceNumber).subscribe(data=>{
            if(data){
              if(data['data'].length>0){
                const setDate=data['data']
                console.log(data['data'])
                this.deliveryNoteForm.get('Supplier_reference').setValue(setDate[0].ref_no)
                this.deliveryNoteForm.get('Destination').setValue(setDate[0].destinaion)
                this.deliveryNoteForm.get('From_name').setValue(setDate[0].sender_name)
                this.deliveryNoteForm.get('from_address').setValue(setDate[0].sender_addr)
                this.deliveryNoteForm.get('Mobile_no').setValue(setDate[0].sender_phone_no)
                this.deliveryNoteForm.get('sender_State_name').setValue(setDate[0].sender_city)
                this.deliveryNoteForm.get('receiver_name').setValue(setDate[0].receiver_name)
                this.deliveryNoteForm.get('receiver_Ph_no').setValue(setDate[0].receiver_mobile)
                this.deliveryNoteForm.get('receiver_address').setValue(setDate[0].receiver_address)
                this.deliveryNoteForm.get('Despatch_documnet_no').setValue(setDate[0].awb_no)
                this.deliveryNoteForm.get('DN_Date').setValue(setDate[0].awb_date)
                this.deliveryNoteForm.get('DN_Dated').setValue(setDate[0].awb_date)
                this.deliveryNoteForm.get('Despatched_through').setValue(setDate[0].vendor_name)
                this.deliveryNoteForm.get('Buyers_Order_no').setValue(setDate[0].shipper_inv)
                
              }
            }
          })
          // Process the entered invoice number here
          console.log("Entered Invoice Number:", invoiceNumber);
          // Example: Call an API or handle the data as required
        } else {
          console.log("No invoice number entered.");
        }
      });
  }
  isSubmitting = false; // Initially, the form is not being submitted.

  onSubmit(): void {
    console.log(this.deliveryNoteForm.value);
  
    // Check if the form is valid
    if (this.deliveryNoteForm.valid) {
      this.isSubmitting = true;  // Disable button and show spinner
  
      // Call the service to insert the delivery note
      this.service.sp_insert_ds_delivery_note(this.deliveryNoteForm.value).subscribe(
        data => {
          // Handle successful response
          console.log(data);
          this.isSubmitting = false;  // Enable button and hide spinner
          this.toastr.successToastr("Delivery note submitted successfully!");  // Success message
          // Optionally, reset the form or perform other actions here
          this.deliveryNoteForm.reset();
          this.getTableData()

        },
        error => {
          // Handle error response
          this.isSubmitting = false;  // Enable button and hide spinner
          this.toastr.errorToastr("Error submitting delivery note. Please try again.");  // Error message
        }
      );
    } else {
      // Form is invalid, show a warning
      this.toastr.warningToastr("Enter all mandatory fields");
    }
  }
  updateDetails(){
    console.log(this.deliveryNoteForm.value);
  
    // Check if the form is valid
    if (this.deliveryNoteForm.valid) {
      this.isSubmitting = true;  // Disable button and show spinner
  
      // Call the service to insert the delivery note
      this.service.sp_update_ds_delivery_note(this.deliveryNoteForm.value).subscribe(
        data => {
          // Handle successful response
          console.log(data);
          this.isSubmitting = false;  // Enable button and hide spinner
          this.toastr.successToastr("Delivery note Updated successfully!");  // Success message
          // Optionally, reset the form or perform other actions here
          this.deliveryNoteForm.reset();
          this.getTableData()
          this.isSubmitting = false;  // Enable button and hide spinner

        },
        error => {
          // Handle error response
          this.isSubmitting = false;  // Enable button and hide spinner
          this.toastr.errorToastr("Error submitting delivery note. Please try again.");  // Error message
        }
      );
    } else {
      // Form is invalid, show a warning
      this.toastr.warningToastr("Enter all mandatory fields");
    }
  }
  isSubmitting1 = false;  // Initially, the form is not being submitted

  onSubmit1(): void {
    console.log(this.deliveryNoteDetailsForm.value);

    // Check if the form is valid
    if (this.deliveryNoteDetailsForm.valid) {
      this.isSubmitting1 = true;  // Disable button and show spinner

      // Call the service to insert the delivery note items
      this.service.sp_insert_ds_delivery_note_items(this.deliveryNoteDetailsForm.value).subscribe(
        data => {
          // Handle successful response
          console.log(data);
          this.isSubmitting1 = false;  // Enable button and hide spinner
          this.toastr.successToastr("Delivery note items submitted successfully!");  // Success message
          // Optionally, reset the form or perform other actions here
          this.deliveryNoteDetailsForm.reset();
          this.setNoteid()

        },
        error => {
          // Handle error response
          this.isSubmitting1 = false;  // Enable button and hide spinner
          this.toastr.errorToastr("Error submitting delivery note items. Please try again.");  // Error message
        }
      );
    } else {
      // Form is invalid, show a warning
      this.toastr.warningToastr("Enter all mandatory fields");
    }
  }
  updateDetails1(): void {
    console.log(this.deliveryNoteDetailsForm.value);

    // Check if the form is valid
    if (this.deliveryNoteDetailsForm.valid) {
      this.isSubmitting1 = true;  // Disable button and show spinner

      // Call the service to insert the delivery note items
      this.service.sp_update_ds_delivery_note_items(this.deliveryNoteDetailsForm.value).subscribe(
        data => {
          // Handle successful response
          console.log(data);
          this.isSubmitting1 = false;  // Enable button and hide spinner
          this.toastr.successToastr("Delivery note items Updated successfully!");  // Success message
          // Optionally, reset the form or perform other actions here
          this.setNoteid()
          this.deliveryNoteDetailsForm.reset();
        },
        error => {
          // Handle error response
          this.isSubmitting1 = false;  // Enable button and hide spinner
          this.toastr.errorToastr("Error submitting delivery note items. Please try again.");  // Error message
        }
      );
    } else {
      // Form is invalid, show a warning
      this.toastr.warningToastr("Enter all mandatory fields");
    }
  }
  delete(data){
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
                this.service.sp_delete_ds_delivery_note(data).subscribe(data=>{
                  this.toastr.successToastr("Delivery note items Deleted successfully!");  // Success message
                  this.getTableData()

                },
                error => {
                  // Handle error response
                  // this.isSubmitting1 = false;  // Enable button and hide spinner
                  this.toastr.errorToastr("Error deleting delivery note items. Please try again.");  // Error message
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
  delete1(a1,a2){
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
                this.service.sp_delete_ds_delivery_note_items(a1,a2).subscribe(data=>{
                  this.toastr.successToastr("Delivery note items Deleted successfully!");  // Success message
                  this.setNoteid()

                },
                error => {
                  // Handle error response
                  // this.isSubmitting1 = false;  // Enable button and hide spinner
                  this.toastr.errorToastr("Error deleting delivery note items. Please try again.");  // Error message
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
  selectedRow: number | null = null;

  onRowClick(index: number): void {
    this.selectedRow = index; // Set the clicked row as the selected row
  }
  edit(data){
   
    this.deliveryNoteForm.patchValue(data)
  }
  editDetails(data){
    this.deliveryNoteDetailsForm.setValue({
      item_id:data.item_id,
      DN_id: data.DN_ID,
      descp_of_goods: data.Descp_of_Goods,
      HSN_SAC: data.HSN_SAC,
      part_no: data.part_no,
      quality: data.quality,
      rate: data.Rate,
      per: data.Per,
      amt: data.Amount,
      remarks: data.remarks
    });
  }
  ResetDelNote(){
    this.router.navigate(['/']).then(() => { this.router.navigate(['/deliveryNote']); })

  }
  ResetDetails(){
    this.deliveryNoteDetailsForm.reset();
    const id=this.deliveryNoteForm.value.DN_id
    this.deliveryNoteDetailsForm.get('DN_id').setValue(id)  }
    exportToExcel(no){
     const inv_no= {
        "invoiceNumber":no
        }
      this.service.deliverNoteExcel(inv_no).subscribe(data=>{
        console.log(data)
        if(data){
          window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
        }
      })
    }
    exportToPDF(no){
      const inv_no= {
        "invoicenumber":no
        }
      this.service.deliverNotePdf(inv_no).subscribe(data=>{
        console.log(data)
        if(data){
          window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
        }
      })
    }
}
