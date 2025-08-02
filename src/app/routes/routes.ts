

    import { LayoutComponent } from '../layout/layout.component';

    import { LoginComponent } from './pages/login/login.component';
    import { RegisterComponent } from './pages/register/register.component';
    import { RecoverComponent } from './pages/recover/recover.component';
    import { LockComponent } from './pages/lock/lock.component';
    import { MaintenanceComponent } from './pages/maintenance/maintenance.component';
    import { Error404Component } from './pages/error404/error404.component';
    import { Error500Component } from './pages/error500/error500.component';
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
    import { DeliveryStateComponent } from './Master/Place/delivery-state/delivery-state.component'
    import { OriginCusDetailsComponent } from './Master/Customer_Details/origin-cus-details/origin-cus-details.component';
    import { IndiaCusDetailsComponent } from './Master/Customer_Details/india-cus-details/india-cus-details.component';
    import { ChargeTypeComponent } from './Master/Billing/charge-type/charge-type.component';
    import { ChargeNameComponent } from './Master/Billing/charge-name/charge-name.component'
    import { UnitOfMeasurementComponent } from './Master/unit-of-measurement/unit-of-measurement.component'
    import { CDViewAndModifyComponent } from './operation/cd-view-and-modify/cd-view-and-modify.component'
    import { RecoversComponent } from './pages/recovers/recovers.component';
    import { InvoiceViewComponent } from './booking/invoice-view/invoice-view.component'
    import { AuditingComponent } from './auditing/auditing.component'
    import { AgentRateComponent } from './Master/Agent/agent-rate/agent-rate.component';
    import { CompanyComponent } from './Master/Organization/company/company.component';
    import { DepartmentComponent } from './Master/Organization/department/department.component';
    import { EmployeeComponent } from './Master/Organization/employee/employee.component';
    import { TransitTypeComponent } from './Master/Shipment/transit-type/transit-type.component';
    import { AirlinesDetailsComponent } from './Master/Shipment/airlines-details/airlines-details.component';
    import { FlightDetailsComponent } from './Master/Shipment/flight-details/flight-details.component';
    import { ServiceAvailabilityComponent } from './Master/service-availability/service-availability.component';
    import { DestinationDesComponent } from './Master/Organization/destination-des/destination-des.component'
    import { DispatchAgntComponent } from './Master/Agent/dispatch-agnt/dispatch-agnt.component'
    import { TransipmentComponent } from './operation/transipment/transipment.component'
    import { TranshipmentReportComponent } from './report/transhipment-report/transhipment-report.component'
    import { PurchaseRateComponent } from './Master/purchase-rate/purchase-rate.component';
    import { AgentDispatchReportComponent } from './Master/agent-dispatch-report/agent-dispatch-report.component'
    import { ClientConsigneeComponent } from './Master/consignee_details/client-consignee/client-consignee.component'
    import { AuditingEntryComponent } from './operation/auditing-entry/auditing-entry.component'
    import { HawbAllocationComponent } from './delivery/master/hawb-allocation/hawb-allocation.component'
    import { BookingInscanComponent } from './delivery/operation/booking-inscan/booking-inscan.component'
    import { ManifestCreationComponent } from './delivery/operation/manifest-creation/manifest-creation.component'
    import { BranchInscanComponent } from './delivery/operation/branch-inscan/branch-inscan.component';
    import { DRSComponent } from './delivery/operation/drs/drs.component';
    import { DeliveryEntryComponent } from './delivery/operation/delivery-entry/delivery-entry.component';
    import { OffloadComponent } from './delivery/operation/offload/offload.component';
    import { ManifestReportComponent } from './delivery/report/manifest-report/manifest-report.component';
    import { PodReportComponent } from './delivery/report/pod-report/pod-report.component';
    import { DispatchDeliveryComponent } from './delivery/report/dispatch-delivery/dispatch-delivery.component';
    import { TrackingComponent } from './delivery/Tracking/tracking/tracking.component'
    import {DirectDeliveryEntryComponent} from '../routes/operation/direct-delivery-entry/direct-delivery-entry.component'
    import { CustomerComponent } from './operation/customer/customer.component'
    import { TestingComponent } from './testing/testing.component'
    import { BookingDatewiseReportComponent } from './report/booking-datewise-report/booking-datewise-report.component'
    import { BulkuploadComponent } from './delivery/bulkupload/bulkupload.component';
    import { SamplesalesComponent } from './samplesales/samplesales.component'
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

    export const routes = [
    { path: '', 
        redirectTo: 'login', 
        pathMatch: 'full' 
        },

        {
            path: '',
            component: LayoutComponent,
            children: [
                { path: '', redirectTo: 'login', pathMatch: 'full' },
                { path: 'sales-entry/:type', component:SalesEntryComponent},
                { path: 'print-report', component:PrintReportComponent},
                { path: 'sales-report', component:SalesReportComponent},
                { path: 'country', component:CountryComponent},
                { path: 'clearance-location', component:ClearanceLocationComponent},
                { path: 'origin-branch', component:OriginBranchComponent},
                { path: 'client', component:ClientComponent},
                { path: 'destination', component: DestinationComponent},
                { path: 'parent-client', component: ParentClientComponent},
                { path: 'clearance-part', component: ClearancePartComponent},
                { path: 'delivery-state', component: DeliveryStateComponent},
                { path: 'origin-cus-details', component: OriginCusDetailsComponent},
                { path: 'india-cus-details', component: IndiaCusDetailsComponent},
                { path: 'charge-type', component: ChargeTypeComponent},
                { path: 'charge-name', component: ChargeNameComponent},
                { path: 'unit-of-measurement', component: UnitOfMeasurementComponent},
                { path: 'cd-view-and-modify', component: CDViewAndModifyComponent},
                { path: 'recovers', component: RecoversComponent},
                { path: 'invoice-view', component: InvoiceViewComponent},
                { path: 'auditing', component: AuditingComponent},
                { path: 'agent-rate', component: AgentRateComponent},
                { path: 'company', component: CompanyComponent},
                { path: 'employee', component: EmployeeComponent},
                { path: 'department', component: DepartmentComponent},
                { path: 'airlines-details', component: AirlinesDetailsComponent},
                { path: 'transit-type', component: TransitTypeComponent},
                { path: 'flight-details', component: FlightDetailsComponent},
                { path: 'service-availability', component: ServiceAvailabilityComponent},
                { path: 'client-consignee', component: ClientConsigneeComponent},
                { path: 'destination-des', component: DestinationDesComponent},
                { path: 'dispatch-agnt', component: DispatchAgntComponent},
                { path: 'transipment', component: TransipmentComponent},
                { path: 'transhipment-report', component: TranshipmentReportComponent},
                { path: 'purchase-rate', component: PurchaseRateComponent},
                { path: 'agent-dispatch-report', component: AgentDispatchReportComponent},
                { path: 'auditing-entry', component: AuditingEntryComponent},
                { path: 'hawb-allocation', component: HawbAllocationComponent},
                { path: 'booking-inscan', component: BookingInscanComponent},
                { path: 'manifest-creation', component: ManifestCreationComponent},

                { path: 'branch-inscan', component: BranchInscanComponent},
                { path: 'drs', component: DRSComponent},
                { path: 'delivery-entry', component: DeliveryEntryComponent},
                { path: 'offload', component: OffloadComponent},
                { path: 'manifest-report', component: ManifestReportComponent},
                { path: 'pod-report', component: PodReportComponent},
                { path: 'dispatch-delivery', component: DispatchDeliveryComponent},
                { path: 'tracking', component: TrackingComponent},
                { path: 'direct-delivery-entry', component: DirectDeliveryEntryComponent},
                { path: 'customer/:type', component: CustomerComponent},
                { path: 'testing', component: TestingComponent},
                { path: 'booking-datewise-report', component: BookingDatewiseReportComponent},
                { path: 'bulkupload', component: BulkuploadComponent},
                { path: 'samplesales', component: SamplesalesComponent},
                { path: 'manifestinscan', component: ManifestinscanComponent},
                { path: 'operationstatus', component: OperationstatusComponent},
                { path: 'operationstatusNew', component: OperationStsUpdatenewComponent},
                { path: 'vendor-master', component: VendorMasterComponent},
                { path: 'wantalphabet', component: WantalphabetComponent},
                { path: 'vendormaster', component: VendormasterComponent},
                { path: 'vendorinvoicereport', component: VendorinvoicereportComponent},
                { path: 'bulkupload-report', component: BulkuploadReportComponent},
                { path: 'invoice_Weight_Update', component: InvoiceWeightUpdateComponent},
                { path: 'delivery-newreport', component: DeliveryNewreportComponent},
                { path: 'stock-report', component: StockReportComponent},
                { path: 'purchasereport', component: PurchasereportComponent},
                { path: 'bulkstreport', component: BulkstreportComponent},
                { path: 'bulkstimports', component: BulkstimportsComponent},
                { path: 'invoiceBulkUpload', component: BulkuploadInvoiceComponent},
                { path: 'DeliveryPendingReport', component:DeliveryPendingReportComponent },
                { path: 'OutgoingManifestReport', component: OutgoingManifestReportComponent},
                { path: 'UndeliveredManifestReport', component: UndeliveredManifestReportComponent},
                { path: 'deliveryNote', component: DeliveryNoteComponent},
                // { path: 'deliveryNote', component: BulkuploadInvoiceComponent}
                
            ]
        },

        // Not lazy-loaded routes
        { path: 'login', component: LoginComponent },
        { path: 'register', component: RegisterComponent },
        { path: 'recover', component: RecoverComponent },
        { path: 'recovers', component: RecoversComponent },
        { path: 'lock', component: LockComponent },
        { path: 'maintenance', component: MaintenanceComponent },
        { path: '404', component: Error404Component },
        { path: '500', component: Error500Component },
        // Not found
        { path: '**', redirectTo: 'login' }


    ];
