  import { Component, OnInit } from '@angular/core';
  import { DatePipe } from '@angular/common';
  // import * as XLSX from 'xlsx';
  import * as XLSX from 'sheetjs-style';

  // import * as XLSX from 'xlsx-style';

  // import { Workbook } from 'exceljs';

  import { FormBuilder, FormGroup, Validators } from '@angular/forms';
  import { ToastrManager } from 'ng6-toastr-notifications';
  import { PopupManager } from 'ng6-popup-boxes';
  import { OperationServiceService } from '../../../services/operation-service.service';
  import { ExcelService } from '../../../services/../excel.service';
  import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
  import { Inject, Injectable } from '@angular/core';
  import { Router } from '@angular/router'
  import { ActivatedRoute } from '@angular/router';
  @Component({
    selector: 'app-sales-report',
    templateUrl: './sales-report.component.html',
    styleUrls: ['./sales-report.component.scss']
  })
  export class SalesReportComponent implements OnInit {

    sales = {
      fromDate: "2022-09-01",
      toDate: "2023-02-03",
      branchId: undefined,
      clientId: undefined,
      destinationId: undefined,
      transitTypeId: undefined,
      documentTypeIdString: undefined,
      paymentMode: undefined,
      organizationId: undefined,
      shipmentCompanyId: undefined,
      agentId: undefined,
      connectionName: undefined
    }
    today = new Date();
    sales_report: any;
    reportForm: FormGroup;
    paymode: any;
    billing: any;
    billingclient: any;
    bill: any;
    servicetype: any;
    doc: any;
    desloc: any;
    billingbranch: any;
    user_details: any;
    total_awb: any;
    itm_vl: any;
    tot_volwt: any;
    tot_frieght: any;
    total_fsc: any;
    tot_ctn: any;
    grand_tot: any;
    date: any;
    air_name: any;
    agent_name: any;
    organiz: any;
    client_nam: any;
    clinet_name: any;
    sales_reports: any;
    charge_wt: any;
    check_bill: any;
    client_name: any;
    client_id: any;
    constructor(public service: OperationServiceService, fb: FormBuilder, public toastr: ToastrManager, public popupManager: PopupManager, private datep: DatePipe,
      @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService, public route: ActivatedRoute, public router: Router) {
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
      this.date = this.datep.transform(this.today, 'yyyy-MM-dd');
      this.reportForm = fb.group({
        "fromDate": [this.date],
        "toDate": [this.date],
        "branchId": [null],
        "clientId": [null],
        "destinationId": [null],
        "transitTypeId": [null],
        "documentTypeIdString": [null],
        "paymentMode": [null],
        "organizationId": [null],
        "shipmentCompanyId": [null],
        "agentId": [null],
        "connectionName": [null],
        'branchId_old': [null]
      })
    }

    ngOnInit() {
      this.clinet_name = this.user_details[0].userType
      console.log(this.clinet_name, 'adrf')
      this.reportForm.controls['branchId_old'].setValue(this.user_details[0].originId)
      this.client_nam = this.user_details[0].clientName
      this.reportForm.controls['branchId'].setValue('-1');
      this.reportForm.controls['clientId'].setValue('-1');
      this.reportForm.controls['destinationId'].setValue('-1');
      this.reportForm.controls['transitTypeId'].setValue('-1');
      this.reportForm.controls['documentTypeIdString'].setValue('-1');
      this.reportForm.controls['paymentMode'].setValue('-1');
      this.reportForm.controls['organizationId'].setValue('3');
      this.reportForm.controls['shipmentCompanyId'].setValue('-1');
      this.reportForm.controls['agentId'].setValue('-1');
      this.reportForm.controls['connectionName'].setValue('-1');
      this.get_paymode();
      this.get_country_billing();
      this.get_deslocation();
      this.get_service();
      this.get_doc_type();
      this.get_billing_branch();
      this.get_airlines();
      this.get_agent_name();
      this.get_organiz();
      this.get_billing();
      this.getvendorget()

      if (this.user_details[0].userType == 'ORIGIN') {
        this.reportForm.controls['organizationId'].setValue(3)
      }
      else if (this.user_details[0].userType == 'Customer') {
        this.reportForm.controls['organizationId'].setValue('3');
      }
      .0

    }
    vendor_get
    getvendorget(){
      this.service.get_vendorget().subscribe(data => {
        this.vendor_get = data
        console.log('c',this.vendor_get)
      
    })
    }
    isLoading=false;
    sales_get() {
      this.isLoading=true;
      this.sales.fromDate = this.reportForm.value.fromDate
      this.sales.toDate = this.reportForm.value.toDate
      this.sales.branchId = this.reportForm.value.branchId
      if (this.sales.clientId == '' || this.sales.clientId == null || this.sales.clientId == undefined) {
        this.sales.clientId = '-1'
      } else {
        this.get_billing()
        this.sales.clientId = this.client_id
      }
      this.sales.destinationId = this.reportForm.value.destinationId
      this.sales.paymentMode = this.reportForm.value.paymentMode
      this.sales.transitTypeId = this.reportForm.value.transitTypeId
      this.sales.documentTypeIdString = this.reportForm.value.documentTypeIdString
      this.sales.agentId = this.reportForm.value.agentId
      this.sales.connectionName = this.reportForm.value.connectionName
      this.sales.shipmentCompanyId = this.reportForm.value.shipmentCompanyId
      //  if(this.user_details[0].userType == 'ORIGIN'){
      this.sales.organizationId = this.reportForm.value.organizationId
      this.service.getHawbSalesReport(this.sales).subscribe(data => {
        this.isLoading=false;
        this.sales_report = data['data'];
        this.total_awb = this.sales_report.length
        this.itm_vl = 0
        this.tot_volwt = 0
        this.tot_frieght = 0
        this.total_fsc = 0
        this.tot_ctn = 0
        this.grand_tot = 0
        this.charge_wt = 0

        for (let i = 0; i < this.sales_report.length; i++) {
          this.grand_tot += Number(this.sales_report[i].grand_total)
          this.tot_ctn += Number(this.sales_report[i].pcs)
          this.total_fsc += Number(this.sales_report[i].FSC_charge)
          this.tot_frieght += Number(this.sales_report[i].freight_charge)
          this.tot_volwt += Number(this.sales_report[i].volumetric_weight)
          this.itm_vl += Number(this.sales_report[i].actual_weight)
          this.charge_wt += Number(this.sales_report[i].chargeable_weight)

          console.log('cal', this.charge_wt)
        }
        if (this.grand_tot != null || this.grand_tot != undefined) {
          this.grand_tot = this.grand_tot.toFixed(2);
        }
        if (this.charge_wt != null || this.charge_wt != undefined) {
          this.charge_wt = this.charge_wt.toFixed(2);
        }
        if (this.itm_vl != null || this.itm_vl != undefined) {
          this.itm_vl = this.itm_vl.toFixed(2);
        }
        if (this.tot_volwt != null || this.tot_volwt != undefined) {
          this.tot_volwt = this.tot_volwt.toFixed(2);
        }
        if (this.tot_frieght != null || this.tot_frieght != undefined) {
          this.tot_frieght = this.tot_frieght.toFixed(2);
        }
        if (this.total_fsc != null || this.total_fsc != undefined) {
          this.total_fsc = this.total_fsc.toFixed(2);
        }
        if (this.tot_ctn != null || this.tot_ctn != undefined) {
          this.tot_ctn = this.tot_ctn.toFixed(2);
        }


      })
    }


    get_paymode() {
      this.service.get_payment().subscribe(data => {
        this.paymode = data;


      })
    }
    get_airlines() {
      this.service.get_air().subscribe(data => {
        this.air_name = data;

      })
    }
    get_agent_name() {
      this.service.get_ag_name().subscribe(data => {
        this.agent_name = data;

      })
    }
    get_organiz() {
      this.service.get_organ().subscribe(data => {
        this.organiz = data;

      })
    }
    get_billing_branch() {

      this.service.get_billing_branch(this.user_details[0].pointId).subscribe(data => {
        this.billingbranch = data;
        // this.valForm.controls['billingbranch'].setValue("-1");

      })
    }

    get_deslocation() {
      this.service.get_des_loc().subscribe(data => {
        this.desloc = data;

        //  console.log('des',this.desloc)

      })
    }


    get_doc_type() {
      this.service.grt_doc().subscribe(data => {
        this.doc = data;
        // console.log('doc',this.doc)


      })
    }

    get_service() {
      this.service.get_trasittype().subscribe(data => {
        this.servicetype = data;


      })
    }
    get_billing() {
      // this.bill=this.reportForm.value.branchId,this.user_details[0].organizationId
      this.service.get_billing_client(-1, -1).subscribe(data => {
        this.billingclient = data;
        console.log('billing', this.billingclient)

      })
    }
    client_bill_search(id) {
      console.log("changes")
      if (id) {
        this.check_bill = this.billingclient.filter(d => d.originName == id)
      if(this.check_bill.length > 0){
        // this.reportForm.get('clientId').setValue(this.check_bill[0].originId)
        this.client_id = this.check_bill[0].originId
        this.sales.clientId=this.check_bill[0].originId
        this.client_name = this.check_bill[0].originName
      }
      

      }
      else {

      }
    }
    get_country_billing() {

      this.service.getpayment_country(this.user_details[0].pointId).subscribe(data => {
        this.billing = data;


      })
    }
    export() {
      if (this.sales_report == null || this.sales_report == undefined || this.sales_report.length == 0) {
        this.toastr.errorToastr('No Report Found!')
      }
      else {
        this.excelService.exportAsExcelFile(this.sales_report, 'HAWB Sales Report');
      }
    }
    exports() {
      if (this.sales_reports == null || this.sales_reports == undefined || this.sales_reports.length == 0) {
        this.toastr.errorToastr('No Report Found!')
      }
      else {
        this.excelService.exportAsExcelFile(this.sales_reports, 'HAWB Sales Report');
      }
    }


    exportJsonToExcel() {
      // Step 1: Modify the JSON data
      const modifiedData = this.sales_report.map((item, index) => ({
        Si_no: index + 1,
        Date: item.docket_date,
        AWB_No: item.docket_no,
        Ref_No: item.reference_no,
        Customer_Name: item.client_name,
        Unit: item.unit_code,
        Destination: item.reciver_city,
        Courier_Name: item.vendor_name,
        Prd: item.document_type,
        Mod: item.dispatch_mode,
        Vol: (item.vol) |0 , // Ensure numeric values
        Ch_Wt: Number((item.chargeable_weight)).toFixed(3) ,
        Amount: Number((item.freight_charge)).toFixed(3) ,
      }));
    
      // Step 2: Calculate totals for Vol, Ch_Wt, and Amount
      const totalVol = modifiedData.reduce((sum, item) => Number(sum) + Number(item.Vol), 0);
      const totalChWt = modifiedData.reduce((sum, item) =>  Number(sum) +  Number(item.Ch_Wt), 0);
      const totalAmount = modifiedData.reduce((sum, item) => Number(sum) + Number(item.Amount), 0);
    
      // Step 3: Add an empty row before the totals and the totals row
      modifiedData.push({}); // Empty row
      modifiedData.push({
        Si_no: '',
        Date: '',
        AWB_No: '',
        Ref_No: '',
        Customer_Name: '',
        Unit: '',
        Destination: '',
        Courier_Name: '',
        Prd: '',
        Mod: 'Total',
        Vol: totalVol,
        Ch_Wt: totalChWt,
        Amount: totalAmount,
      });
    
      // Step 4: Create worksheet structure
      const ws = XLSX.utils.json_to_sheet(modifiedData);
    
      // Step 5: Set up column widths
      const colWidths = Object.keys(modifiedData[0]).map((key) => {
        let maxLength = key.length; // Initial width is the length of the column header
        modifiedData.forEach((item) => {
          const cellValue = item[key] ? item[key].toString() : ''; // Ensure value is a string
          maxLength = Math.max(maxLength, cellValue.length); // Find the max length in the column
        });
        return { wch: maxLength + 2 }; // Add a little padding
      });
    
      // Step 6: Apply styles
      const headerStyle = { font: { bold: true, sz: 12 }, alignment: { horizontal: 'center' } };
      const dataStyle = { font: { sz: 10 } }; // Font size for data rows
      const totalRowStyle = { font: { bold: true, sz: 10 } }; // Style for total row
      const borderStyle = { borderBottom: { style: 'thin', color: { rgb: '000000' } } }; // Thin black border
    
      // Apply styles
      for (let col = 0; col < Object.keys(modifiedData[0]).length; col++) {
        const headerCell = ws[XLSX.utils.encode_cell({ r: 0, c: col })];
        if (headerCell) headerCell.s = headerStyle;
    
        for (let row = 1; row < modifiedData.length + 1; row++) {
          const cell = ws[XLSX.utils.encode_cell({ r: row, c: col })];
          if (cell) {
            if (row === modifiedData.length) {
              // Apply total row style
              cell.s = totalRowStyle;
            } else if (row === modifiedData.length - 1) {
              // Apply bottom border above the total row
              cell.s = { ...cell.s, ...borderStyle };
            } else {
              // Apply regular data row style
              cell.s = dataStyle;
            }
          }
        }
      }
    
      // Apply column widths
      ws['!cols'] = colWidths;
    
      // Step 7: Export to Excel file
      const wb = { Sheets: { 'Sales Report': ws }, SheetNames: ['Sales Report'] };
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    
      const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `SalesReport.xlsx`;
      link.click();
    }
    

    exportJsonToExcelDailySales() {
      // Step 1: Modify the JSON data (e.g., rename, delete columns)
      const modifiedData = this.sales_report.map((item, index) => ({
        Si_no: index + 1,
        Date: item.docket_date,
        AWB_No: item.docket_no,
        Ref_No: item.reference_no,
        Customer_Name: item.client_name,
        Service_Through: item.awb_type,
        From: item.department_name,
        To: item.receiver_name,
        Destination: item.reciver_city,
        Pincode: item.pincode,
        Status: item.status,
      }));
    
      // Step 2: Convert the JSON to a worksheet
      const worksheet = XLSX.utils.json_to_sheet(modifiedData);
    
      // Step 3: Set up column widths based on content length (Auto-fit)
      const colWidths = Object.keys(modifiedData[0]).map(key => {
        let maxLength = key.length;  // Start with the header length
        modifiedData.forEach(item => {
          const cellValue = item[key] ? item[key].toString() : '';  // Convert to string
          maxLength = Math.max(maxLength, cellValue.length);  // Get the longest value length
        });
        return { wch: maxLength + 2 };  // Add some padding for aesthetics
      });
    
      // Step 4: Apply header style (bold, font size 12)
      const headerStyle = { font: { bold: true, sz: 12 }, alignment: { horizontal: 'center' } };
      const dataStyle = { font: { sz: 10 } }; // Font size 10 for data rows
    
      // Step 5: Apply style for header row
      for (let col = 0; col < Object.keys(modifiedData[0]).length; col++) {
        const cell = worksheet[XLSX.utils.encode_cell({ r: 0, c: col })]; // Header cells are in row 0
        if (cell) {
          cell.s = headerStyle;
        }
      }
    
      // Step 6: Apply style for data rows (font size 10)
      for (let row = 1; row < modifiedData.length + 1; row++) {
        for (let col = 0; col < Object.keys(modifiedData[0]).length; col++) {
          const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: col })];
          if (cell) {
            cell.s = dataStyle;
          }
        }
      }
    
      // Step 7: Apply column widths
      worksheet['!cols'] = colWidths;
    
      // Step 8: Create a new workbook and append the worksheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Daily Sales Report');
    
      // Step 9: Export the Excel file
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
      // Step 10: Trigger download
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `DailySales.xlsx`;
      link.click();
    }

    exportJsonToExcelCounterSales() {
      // Step 1: Modify the JSON data (e.g., rename, delete columns, add new columns)
      const modifiedData = this.sales_report.map((item, index) => {
        let receivedAmt = 0;
        let pendingAmt = 0;
    
        if (item.payment_mode.toUpperCase() === "DUE") {
          pendingAmt = item.grand_total;
        } else {
          receivedAmt = item.grand_total;
        }
    
        return {
          Si_no: index + 1,
          Date: item.docket_date,
          AWB_No: item.docket_no,
          Ref_No: item.reference_no,
          Customer_Name: item.client_name,
          Destination: item.reciver_city,
          Courier_Name: item.vendor_name,
          Prd: item.document_type,
          Mod: item.dispatch_mode,
          R_Date: item.r_date,
          PYMT: item.payment_mode,
          Staff: item.Staff_name.includes("-")
            ? String(item.Staff_name).split("-")[0]
            : item.Staff_name,
          Ch_wt: item.chargeable_weight,
          Amt: item.grand_total,
          Received_Amt: receivedAmt,
          Pending_Amt: pendingAmt,
        };
      });
    
      // Step 2: Convert the JSON to a worksheet
      const worksheet = XLSX.utils.json_to_sheet(modifiedData);
    
      // Step 3: Set up column widths based on content length (Auto-fit)
      const colWidths = Object.keys(modifiedData[0]).map(key => {
        let maxLength = key.length; // Start with the header length
        modifiedData.forEach(item => {
          const cellValue = item[key] ? item[key].toString() : ''; // Convert to string
          maxLength = Math.max(maxLength, cellValue.length); // Get the longest value length
        });
        return { wch: maxLength + 2 }; // Add some padding for aesthetics
      });
    
      // Step 4: Apply header style (bold, font size 12)
      const headerStyle = { font: { bold: true, sz: 12 }, alignment: { horizontal: 'center' } };
      const dataStyle = { font: { sz: 10 } }; // Font size 10 for data rows
    
      // Step 5: Style for right-aligned columns (Pending_Amt and Amt)
      const rightAlignStyle = { 
        alignment: { horizontal: 'right' }   // Right alignment
      };
      const rightAlignStyle1 = { 
        font: { sz: 10, color: { rgb: 'FF0000' } },  // Red text color
        alignment: { horizontal: 'right' }   // Right alignment
      };
    
      // Step 6: Style for left-aligned columns (default)
      const leftAlignStyle = { 
        font: { sz: 10 },  // Font size 10 for data rows
        alignment: { horizontal: 'left' }   // Left alignment
      };
    
      // Step 7: Apply style for header row
      for (let col = 0; col < Object.keys(modifiedData[0]).length; col++) {
        const cell = worksheet[XLSX.utils.encode_cell({ r: 0, c: col })]; // Header cells are in row 0
        if (cell) {
          cell.s = headerStyle;
        }
      }
    
      // Step 8: Apply style for data rows (font size 10 and custom alignment)
      for (let row = 1; row < modifiedData.length + 1; row++) {
        for (let col = 0; col < Object.keys(modifiedData[0]).length; col++) {
          const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: col })];
          if (cell) {
            // Default style for most columns
            cell.s = dataStyle;
    
            // Apply right alignment and red color for Pending_Amt if it's not 0
            if (col === Object.keys(modifiedData[0]).indexOf("Pending_Amt") && modifiedData[row - 1].Pending_Amt !== 0) {
              cell.s = { ...cell.s, ...rightAlignStyle1 };
            } 
            // Apply right alignment for Amt
            else if (col === Object.keys(modifiedData[0]).indexOf("Amt") || col === Object.keys(modifiedData[0]).indexOf("Received_Amt") || col === Object.keys(modifiedData[0]).indexOf("Ch_wt")) {
              cell.s = { ...cell.s, ...rightAlignStyle };
            } 
            // Apply left alignment for other columns (default)
            else {
              cell.s = { ...cell.s, ...leftAlignStyle };
            }
          }
        }
      }
    
      // Step 9: Apply column widths
      worksheet['!cols'] = colWidths;
    
      // Step 10: Create a new workbook and append the worksheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Daily Sales Report');
    
      // Step 11: Export the Excel file
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
      // Step 12: Trigger download
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `CounterBookingCustomer.xlsx`;
      link.click();
    }
    
    
    exportJsonToExcelCounterSalespdf(){
    
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport1(data).subscribe(data=>{
        console.log(data)
        window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
      })
    }
    exportJsonToExcelDailySalespdf(){
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport2(data).subscribe(data=>{
        console.log(data)
        window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
      })
    }
    exportJsonToExcelpdf(){
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport3(data).subscribe(data=>{
        console.log(data)
        window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
      })
    }
    exportJsonToExcelCounter(){
    
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport6(data).subscribe(data=>{
        console.log(data)
        window.open('http://13.202.251.155:8080/ExportFiles/'+data['message'][0])
      })
    }
    exportJsonToExcelDailySalesExcel(){
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport5(data).subscribe(data=>{
        console.log(data)
        window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
      })
    }
    exportJsonToExcel1(){
      const data={
        "fromdate": this.reportForm.value.fromDate,
      "todate": this.reportForm.value.toDate,
      "branch_id": this.reportForm.value.branchId,
      "client_id": this.sales.clientId,
      "destination_id": this.reportForm.value.destinationId,
      "transitType_id": this.reportForm.value.transitTypeId,
      "doc_type": this.reportForm.value.documentTypeIdString,
      "payment_mode": this.reportForm.value.paymentMode
      }
      this.service.salesreport4(data).subscribe(data=>{
        console.log(data)
        window.open('http://45.118.160.218:8081/ExportFiles/'+data['message'][0])
      })
    }
  }

