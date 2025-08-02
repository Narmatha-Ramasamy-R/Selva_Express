import { Inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import  { retry } from 'rxjs/operators';
import { Constant } from '../constant/constant copy';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Injectable({
  providedIn: 'root'
})
export class ReportServiceService {
  user_details: any;
  
  constructor(private http: HttpClient,@Inject(LOCAL_STORAGE) private storage: WebStorageService) {
    this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
   }
   httpOptions={
    headers:new HttpHeaders({
      'content-type':'application/JSON',  
    
      
      
    })
  }
 // ========================employee================================
 getcountry() {
  return this.http.get(Constant.CONSTANT_API + '/master/getEmpCountryName').pipe(retry(2))
}
getorg() {
  return this.http.get(Constant.CONSTANT_API + '/master/getEmpOrganization').pipe(retry(2))
}

getdesignation() {
  return this.http.get(Constant.CONSTANT_API + '/master/getEmpDesignationName').pipe(retry(2))
}
getDepartmentName() {
  return this.http.get(Constant.CONSTANT_API + '/master/getEmpDepartmentName').pipe(retry(2))
}
getPointType() {
  return this.http.get(Constant.CONSTANT_API + '/master/getPointType').pipe(retry(2))
}
getwrklocation(pointId,countryId) {
  return this.http.get(Constant.CONSTANT_API + '/master/getWorkLocation?pointId='+pointId+'&countryId='+countryId).pipe(retry(2))
}
getEmployee() {
  return this.http.get(Constant.CONSTANT_API + '/master/getEmployee').pipe(retry(2))
}
insert(item) {
  return this.http.post(Constant.CONSTANT_API + '/master/insertEmployeeDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}

update_EmployeeDetails(item){
  return this.http.put(Constant.CONSTANT_API + '/master/updateEmployeeDetails',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_employee(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteEmployeeCreation?userId='+id).pipe(retry(2))
}
//===================== designation===========================================
getDesignationName() {
return this.http.get(Constant.CONSTANT_API + '/master/getDesignationName').pipe(retry(2))
}
insert_DesignationName(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertDesignationName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_DesignationName(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateDesignationName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_DesignationName(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteDesignationName?designationId='+id).pipe(retry(2))
}
// ==============================department=======================================
get_DepartmentName() {
return this.http.get(Constant.CONSTANT_API + '/master/getDepartmentName').pipe(retry(2))
}
insert_DepartmentName(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertDepartmentName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_DepartmentName(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateDepartmentName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_DepartmentName(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteDepartmentName?departmentId='+id).pipe(retry(2))
}
//=============================== currency===================================
get_CurrencyName() {
return this.http.get(Constant.CONSTANT_API + '/master/getCurrencyName').pipe(retry(2))
}
insert_CurrencyName(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertCurrencyName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_CurrencyName(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateCurrencyName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_CurrencyName(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteCurrencyName?currencyId='+id).pipe(retry(2))
}

get_TransitTypeName() {
return this.http.get(Constant.CONSTANT_API + '/master/getTransitTypeName').pipe(retry(2))
}
insert_TransitTypeName(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertTransitTypeName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_TransitTypeName(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateTransitTypeName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_TransitTypeName(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteTransitTypeName?transitTypeId='+id).pipe(retry(2))
}
// ==========================airlines==============================
get_transit() {
return this.http.get(Constant.CONSTANT_API + '/master/getTransitTypeName').pipe(retry(2))
}
getShipmentDetails() {
return this.http.get(Constant.CONSTANT_API + '/master/selectShipmentDetails').pipe(retry(2))
}
insert_ShipmentDetails(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertShipmentDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}

update_ShipmentDetails(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateShipmentDetails',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_ShipmentDetails(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteShipmentDetails?shipmentCompanyId='+id).pipe(retry(2))
}
//========================== item/hsentry==============================
get_BCDExemption() {
return this.http.get(Constant.CONSTANT_API + '/master/getBCDExemption').pipe(retry(2))
}
getCustom_ItemDetails(id){
return this.http.get(Constant.CONSTANT_API + '/master/getCustomItemDetails?consignmentNo='+id).pipe(retry(2))
}
insert_ItemDetails(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertItemDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
// update_ItemDetails(item){
//   return this.http.put(Constant.CONSTANT_API + '/master/updateItemDetails',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
// }
delete_ItemDetails(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteItemDetails?itemId='+id).pipe(retry(2))
}
//================================ company===========================================
get_Organization() {
return this.http.get(Constant.CONSTANT_API + '/master/getOrganization').pipe(retry(2))
}
insert_OrganizationName(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertOrganizationName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_OrganizationName(item){
return this.http.put(Constant.CONSTANT_API + '/master/updateOrganizationName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
}
delete_OrganizationName(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteOrganizationName?pointId='+id).pipe(retry(2))
}
// flight
get_FleightDetails() {
return this.http.get(Constant.CONSTANT_API + '/master/getFleightDetails').pipe(retry(2))
}
getairlinesname() {
return this.http.get(Constant.CONSTANT_API + '/master/selectShipmentDetails').pipe(retry(2))
}
getairportshipment() {
return this.http.get(Constant.CONSTANT_API + '/master/getClearanceLocation').pipe(retry(2))
}
// getarrival() {
//   return this.http.get(Constant.CONSTANT_API + '/master/getClearanceLocation').pipe(retry(2))
// }
insert_FlightDetails(item) {
return this.http.post(Constant.CONSTANT_API + '/master/insertFleightDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_FleightDetails(id){
return this.http.put(Constant.CONSTANT_API + '/master/updateFleightDetails',JSON.stringify(id),this.httpOptions).pipe(retry(2))  
}
delete_FleightDetails(id){
return this.http.delete(Constant.CONSTANT_API + '/master/deleteFleightDetails?fleightId='+id).pipe(retry(2))
}

//=============================== master-hawb allocation==========================
get_Branch() {
return this.http.get(Constant.CONSTANT_API+'/operation/getBranch').pipe(retry(2))
}
getBranch_BasedClient(pointId){
return this.http.get(Constant.CONSTANT_API+'/operation/getBranchBasedClient?pointId='+pointId).pipe(retry(2))
}

getCnote_IssueDetails(issuingPointId) {
return this.http.get(Constant.CONSTANT_API+'/operation/getCnoteIssueDetails?issuingPointId='+issuingPointId).pipe(retry(2))
}
insertc_noteEntry(item){
return this.http.post(Constant.CONSTANT_API+'/operation/insertcnoteEntry',JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
deletecnote_Entry(branch){
return this.http.post(Constant.CONSTANT_API+'/operation/deletecnoteEntry',JSON.stringify(branch), this.httpOptions).pipe(retry(2))
}
export_tab(pointId){
return this.http.get(Constant.CONSTANT_API+'/operation/getInvoiceStockReport?pointId='+pointId).pipe(retry(2))
}
// delivery_report
getDelivery_Report(item) {
  return this.http.post(Constant.CONSTANT_API+'/report/getDeliveryReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}                     
getAccountName(item) {
  return this.http.post(Constant.CONSTANT_API+'/report/getAccountNo', JSON.stringify(item), this.httpOptions).pipe(retry(2))
} 
get_destination(item) {
  return this.http.post(Constant.CONSTANT_API+'/report/getBranch', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_DeliveryStatus(item) {
  return this.http.post(Constant.CONSTANT_API+'/report/getDeliveryStatus', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
// ===================================login================================
// hwb
get_reportt(value) {
return this.http.post(Constant.CONSTANT_API+'/report/getStockReportBasedOnCategory', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}

// manifest_report
get_PaymentMode() {
return this.http.get(Constant.CONSTANT_API+'/operation/selectPaymentMode').pipe(retry(2))
}
getmani_report_tab(item) {
return this.http.post(Constant.CONSTANT_API+'/operation/getManifestReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_pod_table(item) {
return this.http.post(Constant.CONSTANT_API+'/operation/getPodDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}getOrigin
// pod origin combo
get_origin() {
return this.http.get(Constant.CONSTANT_API+'/operation/getOrigin').pipe(retry(2))
}
}

