import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslatorService } from '../core/translator/translator.service';
import { MenuService } from '../core/menu/menu.service';
import { SharedModule } from '../shared/shared.module';
import { PagesModule } from './pages/pages.module';

import { menu } from './menu';
import { routes } from './routes';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
// import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxSelectModule } from 'ngx-select-ex';
// import { MatButtonModule, MatCheckboxModule, MatToolbarModule, MatChipsModule, MatOptionModule, MatGridListModule, MatProgressBarModule, MatSliderModule, MatSlideToggleModule, MatMenuModule, MatDialogModule, MatSnackBarModule, MatSelectModule, MatInputModule, MatSidenavModule, MatCardModule, MatIconModule, MatRadioModule, MatProgressSpinnerModule, MatTabsModule, MatListModule } from '@angular/material';
// import {MatFormFieldModule, MAT_FORM_FIELD_DEFAULT_OPTIONS} from '@angular/material/form-field';
import { SortDirective } from './../directive/sort.directive'
import { ResizableDirective } from './../directive/resizable.directive';
import { SalesEntryComponent } from './operation/sales-entry/sales-entry.component'
import { PrintReportComponent } from './report/print-report/print-report.component'
import { SalesReportComponent } from './report/sales-report/sales-report.component';
import { CountryComponent } from './Master/Place/country/country.component';
import { ClearanceLocationComponent } from './Master/Place/clearance-location/clearance-location.component';
import { OriginBranchComponent } from './Master/Place/origin-branch/origin-branch.component';
import { ClientComponent } from './Master/Place/client/client.component';
import { DestinationComponent } from './Master/Place/destination/destination.component';
import { ParentClientComponent } from './Master/Place/parent-client/parent-client.component';
import { ClearancePartComponent } from './Master/Place/clearance-part/clearance-part.component';
import { DeliveryStateComponent } from './Master/Place/delivery-state/delivery-state.component';
import { OriginCusDetailsComponent } from './Master/Customer_Details/origin-cus-details/origin-cus-details.component';
import { IndiaCusDetailsComponent } from './Master/Customer_Details/india-cus-details/india-cus-details.component';
import { ChargeTypeComponent } from './Master/Billing/charge-type/charge-type.component';
import { ChargeNameComponent } from './Master/Billing/charge-name/charge-name.component';
import { UnitOfMeasurementComponent } from './Master/unit-of-measurement/unit-of-measurement.component';
import { CDViewAndModifyComponent } from './operation/cd-view-and-modify/cd-view-and-modify.component';
import { InvoiceViewComponent } from './booking/invoice-view/invoice-view.component';
import { AuditingComponent } from './auditing/auditing.component';
import { AgentRateComponent } from './Master/Agent/agent-rate/agent-rate.component';
import { CompanyComponent } from './Master/Organization/company/company.component';
import { DepartmentComponent } from './Master/Organization/department/department.component';
import { EmployeeComponent } from './Master/Organization/employee/employee.component';
import { TransitTypeComponent } from './Master/Shipment/transit-type/transit-type.component';
import { AirlinesDetailsComponent } from './Master/Shipment/airlines-details/airlines-details.component';
import { FlightDetailsComponent } from './Master/Shipment/flight-details/flight-details.component';
import { ServiceAvailabilityComponent } from './Master/service-availability/service-availability.component';
import { ClientConsigneeComponent } from './Master/consignee_details/client-consignee/client-consignee.component';
import { DestinationDesComponent } from './Master/Organization/destination-des/destination-des.component';
import { DispatchAgntComponent } from './Master/Agent/dispatch-agnt/dispatch-agnt.component';
import { TransipmentComponent } from './operation/transipment/transipment.component';
import { TranshipmentReportComponent } from './report/transhipment-report/transhipment-report.component';
import { PurchaseRateComponent } from './Master/purchase-rate/purchase-rate.component';
import { AgentDispatchReportComponent } from './Master/agent-dispatch-report/agent-dispatch-report.component';
import { AuditingEntryComponent } from './operation/auditing-entry/auditing-entry.component';
import { HawbAllocationComponent } from './delivery/master/hawb-allocation/hawb-allocation.component';
import { BookingInscanComponent } from './delivery/operation/booking-inscan/booking-inscan.component';
import { ManifestCreationComponent } from './delivery/operation/manifest-creation/manifest-creation.component';
import { BranchInscanComponent } from './delivery/operation/branch-inscan/branch-inscan.component';
import { DRSComponent } from './delivery/operation/drs/drs.component';
import { DeliveryEntryComponent } from './delivery/operation/delivery-entry/delivery-entry.component';
import { OffloadComponent } from './delivery/operation/offload/offload.component';
import { ManifestReportComponent } from './delivery/report/manifest-report/manifest-report.component';
import { PodReportComponent } from './delivery/report/pod-report/pod-report.component';
import { DispatchDeliveryComponent } from './delivery/report/dispatch-delivery/dispatch-delivery.component';
import { TrackingComponent } from './delivery/Tracking/tracking/tracking.component';
import { CdEntryComponent } from './delivery/operation/cd-entry/cd-entry.component'
import {DirectDeliveryEntryComponent} from '../routes/operation/direct-delivery-entry/direct-delivery-entry.component';
import { CustomerComponent } from './operation/customer/customer.component';
import { TestingComponent } from './testing/testing.component';
import { BookingDatewiseReportComponent } from './report/booking-datewise-report/booking-datewise-report.component';
import { BulkuploadComponent } from './delivery/bulkupload/bulkupload.component';
import { SamplesalesComponent } from './samplesales/samplesales.component';
import { ManifestinscanComponent } from './operation/manifestinscan/manifestinscan.component';
import { OperationstatusComponent } from './delivery/operationstatus/operationstatus.component';
import { VendorMasterComponent } from './vendor-master/vendor-master.component';
import { WantalphabetComponent } from './delivery/wantalphabet/wantalphabet.component';
import { VendormasterComponent } from './vendormaster/vendormaster.component';
import { VendorinvoicereportComponent } from './report/vendorinvoicereport/vendorinvoicereport.component';
import { BulkuploadReportComponent } from './report/bulkupload-report/bulkupload-report.component';
import { StockReportComponent } from './report/stock-report/stock-report.component';
import { DeliveryNewreportComponent } from './report/delivery-newreport/delivery-newreport.component';
import { PurchasereportComponent } from './report/purchasereport/purchasereport.component';
import { BulkstreportComponent } from './report/bulkstreport/bulkstreport.component';
import { BulkstimportsComponent } from './bulkstimports/bulkstimports.component';
import { InvoiceWeightUpdateComponent } from './report/invoice-weight-update/invoice-weight-update.component';
import { BulkuploadInvoiceComponent } from './bulkupload-invoice/bulkupload-invoice.component';
import { OperationStsUpdatenewComponent } from './operation-sts-updatenew/operation-sts-updatenew.component';
import { DeliveryPendingReportComponent } from './report/delivery-pending-report/delivery-pending-report.component';
import { OutgoingManifestReportComponent } from './report/outgoing-manifest-report/outgoing-manifest-report.component';
import { UndeliveredManifestReportComponent } from './report/undelivered-manifest-report/undelivered-manifest-report.component';
import { DeliveryNoteComponent } from './delivery-note/delivery-note.component';


@NgModule({
    imports: [
        SharedModule,
        RouterModule.forRoot(routes, { useHash: true }),
        PagesModule,
        Ng2SearchPipeModule,
        // MatDialogModule,
        BrowserAnimationsModule,
        NgxSelectModule
       
        // MatTabsModule,MatFormFieldModule,
        // MatButtonModule, MatCheckboxModule, MatToolbarModule,
        //  MatChipsModule, MatOptionModule, MatGridListModule, MatProgressBarModule, 
        //  MatSliderModule, MatSlideToggleModule, MatMenuModule, MatDialogModule, 
        //  MatSnackBarModule, MatSelectModule, MatInputModule, MatSidenavModule, MatCardModule,
        //   MatIconModule, MatRadioModule, MatProgressSpinnerModule, MatTabsModule,MatListModule
    ],
    declarations: [SortDirective,ResizableDirective, SalesEntryComponent, PrintReportComponent, SalesReportComponent, CountryComponent, ClearanceLocationComponent, OriginBranchComponent, ClientComponent, DestinationComponent, ParentClientComponent, ClearancePartComponent, DeliveryStateComponent, OriginCusDetailsComponent, IndiaCusDetailsComponent, ChargeTypeComponent, ChargeNameComponent, UnitOfMeasurementComponent, CDViewAndModifyComponent, InvoiceViewComponent, AuditingComponent,  AgentRateComponent, CompanyComponent, DepartmentComponent, EmployeeComponent, TransitTypeComponent, AirlinesDetailsComponent, FlightDetailsComponent, ServiceAvailabilityComponent, ClientConsigneeComponent, DestinationDesComponent, DispatchAgntComponent, TransipmentComponent, TranshipmentReportComponent, PurchaseRateComponent, AgentDispatchReportComponent, AuditingEntryComponent, HawbAllocationComponent, BookingInscanComponent, ManifestCreationComponent, BranchInscanComponent, DRSComponent, DeliveryEntryComponent, OffloadComponent, ManifestReportComponent, PodReportComponent, DispatchDeliveryComponent, TrackingComponent, CdEntryComponent,DirectDeliveryEntryComponent, CustomerComponent, TestingComponent, BookingDatewiseReportComponent, 
        BulkuploadComponent, SamplesalesComponent, ManifestinscanComponent, OperationstatusComponent, VendorMasterComponent, WantalphabetComponent, VendormasterComponent, VendorinvoicereportComponent, BulkuploadReportComponent, StockReportComponent, DeliveryNewreportComponent, PurchasereportComponent, BulkstreportComponent, BulkstimportsComponent, InvoiceWeightUpdateComponent, BulkuploadInvoiceComponent, OperationStsUpdatenewComponent, DeliveryPendingReportComponent, OutgoingManifestReportComponent, UndeliveredManifestReportComponent, DeliveryNoteComponent],
    exports: [
        RouterModule,
        // MatButtonModule, MatCheckboxModule, MatToolbarModule,
        //  MatChipsModule, MatOptionModule, MatGridListModule, 
        //  MatProgressBarModule, MatSliderModule, MatSlideToggleModule, 
        //  MatMenuModule, MatDialogModule, MatSnackBarModule, MatSelectModule, 
        //  MatInputModule, MatSidenavModule, MatCardModule, MatIconModule, MatRadioModule, 
        //  MatProgressSpinnerModule, MatTabsModule, MatListModule,
    ],
    providers: [
    ],
    
    bootstrap: [],
})

export class RoutesModule {
    constructor(public menuService: MenuService, tr: TranslatorService) {
        menuService.addMenu(menu);
    }
}
