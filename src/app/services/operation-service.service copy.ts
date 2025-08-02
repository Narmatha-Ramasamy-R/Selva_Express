import { Inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import  { retry,catchError } from 'rxjs/operators';
import { Constant } from '../constant/constant copy';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
@Injectable({
  providedIn: 'root'
})
export class OperationServiceService {
  

  constructor(private http: HttpClient) {
    

  }
  httpOptions={
    headers:new HttpHeaders({
      'content-type':'application/json'
    })
  }

  SERVER_URL: string = "http://13.202.251.155:81/bluewings";
  get_login(item) {
    return this.http.post(Constant.CONSTANT_API+'/login/getLogin', JSON.stringify(item), this.httpOptions).pipe(retry(2))
  }
  // reset password
reset_password(item){
  return this.http.post(Constant.CONSTANT_API+'/login/resetPasswordDetail', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
                // OPERATION//

// =======================CD-ENTRY=============>
get_Destination() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDestination').pipe(retry(2))
}
insert_CdEntry(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/insertCdEntry', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
create_LabelPDF(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/createLabelPDF', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
// =====================BOOKING INSCAN====> 
update_Inscan(item) {
  return this.http.post(Constant.CONSTANT_API + '/updateInscan', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
// =============================booking inscan=========

get_summary_invoice(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getCartonSummaryByInvoice', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
get_carton(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getCartonByInvoice', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}

gettable(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getInscanDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
insert(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/inscanFromBranch', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
update(value) {
  return this.http.put(Constant.CONSTANT_API+'/operation/updateInscanManifestDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
show_button(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getInscanDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
delete_inscan(manifestId) {
  return this.http.delete(Constant.CONSTANT_API+'/operation/deleteInscan?manifestId='+manifestId).pipe(retry(2))
}



                                // ....Branchinscan.....
get_branchtable(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getInscanDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
show_table(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getInscanDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
insert_inscanBranch(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/inscanFromBranch', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
updateInscanbranch(value) {
  return this.http.put(Constant.CONSTANT_API+'/operation/updateInscanManifestDetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
deleteInscanbranch(manifestId) {
  return this.http.delete(Constant.CONSTANT_API+'/operation/deleteInscan?manifestId='+manifestId).pipe(retry(2))
}
                       //  ......Drs-entry....
get_Drsdestination() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDRSDestination').pipe(retry(2))
}
showdrs_button(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getDRSdetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
drsInsert(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/drsInsert', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
drs_Update(value) {
  return this.http.put(Constant.CONSTANT_API+'/operation/drsUpdate', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
popup_get(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getDRSentry', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
popup_insert(value){
  return this.http.post(Constant.CONSTANT_API+'/operation/awbInsert', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
export_pdf(value){
  return this.http.post(Constant.CONSTANT_API+'/report/createPrintPdf', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
get_staff() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getEmployeeDetail').pipe(retry(2))
}
//==========================manifest creation==========================>
get_manifestDestination() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDestination').pipe(retry(2))
}
getService_Type() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getServiceType').pipe(retry(2))
}
getBagDetails_viadate(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getBagDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_Manifest(bagNo) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getManifest?bagNo='+bagNo).pipe(retry(2))
}
pdf_down(item) {
  return this.http.post(Constant.CONSTANT_API+'/report/createPrintmanifestPdf', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_ManifestApproval(item) {
  return this.http.put(Constant.CONSTANT_API+'/operation/updateManifestApproval', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
// delete_manifest(manifestNumber){
//   return this.http.delete(Constant.CONSTANT_API+'/operation/deleteManifest?manifestNumber='+manifestNumber)
// }
delete_manifests(manifestNumber){
  return this.http.delete(Constant.CONSTANT_API3+'SP1_O_PTP_Manifest_delete_by_invoice/'+ manifestNumber)
}
//popup
insert_Bags(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/insertBags', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_summary(item){
  return this.http.post(Constant.CONSTANT_API+'/operation/getCartonSummaryByInvoice', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
popupmanifestno(manifest_no){
  return this.http.get(Constant.CONSTANT_API3+'SP_ORG_get_manifest_details?manifest_no='+ manifest_no).pipe(retry(2))
}
insertManifest_Details(item){
  return this.http.post(Constant.CONSTANT_API3+'o_ptp_transaction_insert', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
delete_pop_man(manifestId) {
  return this.http.delete(Constant.CONSTANT_API+'/operation/deleteInscan?manifestId='+manifestId).pipe(retry(2))
}
getDeliverystatus() {
  return this.http.get(Constant.CONSTANT_API + '/getServiceType').pipe(retry(2))
}
getDestination() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDestination').pipe(retry(2))
}
get_table(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/getmanifestApproval', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
insertManifest(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/insertManifestApproval', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_OrganizationName() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getOrganizationName').pipe(retry(2))
}
delete_Manifest(branch){
  return this.http.post(Constant.CONSTANT_API+'/operation/deleteManifest',JSON.stringify(branch), this.httpOptions).pipe(retry(2))
}
// dispatch popup
get_dispatch(manifestNo){
  return this.http.get(Constant.CONSTANT_API+'/operation/getDispatchConsignmentBasedManifest?manifestNo='+manifestNo).pipe(retry(2))
}
destin_originport() {
  return this.http.get(Constant.CONSTANT_API+'/operation/selectCustomDetails').pipe(retry(2))
}
get_airlines() {
  return this.http.get(Constant.CONSTANT_API+'/operation/selectShipmentDetails').pipe(retry(2))
}
get_agentname() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDispatchAgent').pipe(retry(2))
}
get_flightno(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/selectFlightDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
dispatch(item){
  return this.http.post(Constant.CONSTANT_API+'/operation/insertDispatchConsignmentBasedManifest', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
updateDispatch_Consignment(value) {
  return this.http.put(Constant.CONSTANT_API+'/operation/updateDispatchConsignment', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
search(bagNo){
  return this.http.get(Constant.CONSTANT_API+'/operation/getBagNoSearch?bagNo='+bagNo).pipe(retry(2))
}
//  ------------------delivery_entry--------
getDelivery_status() {
  return this.http.get(Constant.CONSTANT_API+'/operation/getDeliveryStatusDetails').pipe(retry(2))
}
getdeliverytable(item){
  return this.http.post(Constant.CONSTANT_API+'/operation/getDeliveryDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
update_directDeliveryEntry(item) {
  return this.http.post(Constant.CONSTANT_API+'/operation/directDeliveryEntry', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}
get_vieimage(invoiceNo){
  return this.http.get(Constant.CONSTANT_API+'/operation/getPODImage?invoiceNo='+invoiceNo).pipe(retry(2))
}
deleiverdrsDeelete(ptpmfId) {
  return this.http.delete(Constant.CONSTANT_API+'/operation/deleiverdrsDeelete?ptpmfId=' +ptpmfId).pipe(retry(2))
}
get_receivername(){
  return this.http.get(Constant.CONSTANT_API4+'dlvr/v2/operation/getReceivedBy').pipe(retry(2))
}
// tracking
get_invoice_details(invoiceNumber) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getInvoiceWiseTracking?invoiceNumber='+invoiceNumber).pipe(retry(2))
}

get_carton_details(invoiceNumber) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getCartonCurrentStatusTracking?invoiceNumber='+invoiceNumber).pipe(retry(2))
}
get_volume_weight(invoiceNumber) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getVolumeWeightTracking?invoiceNumber='+invoiceNumber).pipe(retry(2))
}
get_payment(invoiceNumber) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getInvoiceWiseTracking?invoiceNumber='+invoiceNumber).pipe(retry(2))
}
get_transhipment(invoiceNo) {
  return this.http.get(Constant.CONSTANT_API+'/operation/getTranshipmentDetails?invoiceNo='+invoiceNo).pipe(retry(2))
}
get_ctn_track(invoiceNumber,cartonNumber){
  return this.http.get(Constant.CONSTANT_API+'/operation/getCartonMainTrackingDetail?invoiceNumber='+invoiceNumber+'&cartonNumber='+cartonNumber).pipe(retry(2))
}
// offload--------
get_table_offload(mawbNo){
  return this.http.get(Constant.CONSTANT_API+'/operation/getMawbNoDetails?mawbNo='+mawbNo).pipe(retry(2))
}
insert_save(item){
return this.http.put(Constant.CONSTANT_API+'/operation/updateOffloadDetails',JSON.stringify(item), this.httpOptions).pipe(retry(2))
}

get_dispatch_table(value) {
  return this.http.post(Constant.CONSTANT_API+'/report/getDispatchReport', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
createbag(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/insertBags', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
get_consignee(){
  return this.http.get(Constant.CONSTANT_API2+'/operation/getClientAccNo').pipe(retry(2))
}
// get_clientttt(){
//   return this.http.get(Constant.CONSTANT_API2+'/master/getClient').pipe(retry(2))
// }
get_clientttt(){
  return this.http.get(Constant.CONSTANT_API2+'/master/getClient').pipe(retry(2))
}
// get_clientttt(value){
//   return this.http.post(Constant.CONSTANT_API+'/report/branchId',JSON.stringify(value), this.httpOptions).pipe(retry(2))
// }
get_client(value) {
  return this.http.post(Constant.CONSTANT_API2+'/master/getConsigneeBasedOnDestinationAndClient', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
get_consignor(branchId){
  return this.http.get(Constant.CONSTANT_API+'/operation/getClientBasedOriginId?branchId='+branchId).pipe(retry(2))

}
cd_insert_with_carton(value) {
  return this.http.post(Constant.CONSTANT_API3+'/cd_insert_with_carton', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
newmanifest_gettab(manifestNumber){
  return this.http.get(Constant.CONSTANT_API+'/operation/getManifestDetails?manifestNumber='+manifestNumber).pipe(retry(2))
}
insert_manifest(value) {
  return this.http.post(Constant.CONSTANT_API+'/operation/insertManifestApproval', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}


// cd entry
get_originclient(pointId){
  return this.http.get(Constant.CONSTANT_API+'/operation/getBranchBasedClient?pointId='+pointId).pipe(retry(2))
}
cd_print(value){
  return this.http.post(Constant.CONSTANT_API+'/report/createLabelPDF', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
cd_printt(invoiceDate,serviceType,bagNo,serviceTypeName,organizationName,paymentMode){
  return this.http.get(Constant.CONSTANT_API3+'download/dispatch_manifest?invoiceDate='+invoiceDate+'&serviceType='+serviceType+'&bagNo='+bagNo+'&serviceTypeName='+serviceTypeName+
  '&organizationName='+organizationName+'&paymentMode='+paymentMode).pipe(retry(2))
}
// manifest forwarder

get_forwarder(){
  return this.http.get(Constant.CONSTANT_API2+'/master/getDispatchAgent').pipe(retry(2))
}
SP_check_inv_duplicate(invoice_no,manifest_no){
  return this.http.get(Constant.CONSTANT_API3+'SP_check_inv_duplicate?invoice_no='+invoice_no+'&manifest_no='+manifest_no).pipe(retry(2))
}
SP1_O_get_manifest(from_date,to_date){
  return this.http.get(Constant.CONSTANT_API3+'SP1_O_get_manifest?from_date='+from_date+'&to_date='+to_date).pipe(retry(2))
}
get_pod_image(inv_no){
  return this.http.get(Constant.CONSTANT_API3+'get_pod_image?inv_no='+inv_no).pipe(retry(2))
}

get_manifest_frombook(item){
  return this.http.post(Constant.CONSTANT_API2 + '/operation/getHawbAssign',JSON.stringify(item),this.httpOptions).pipe(retry(2)) 
}
cd_update_with_carton(value) {
  return this.http.post(Constant.CONSTANT_API3+'/cd_insert_with_carton', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}
SP1_O_get_invoice_count_duplicate(invoice_no){
  return this.http.get(Constant.CONSTANT_API3+'SP1_O_get_invoice_count_duplicate?invoice_no='+ invoice_no).pipe(retry(2))
}
public uploadFile(invoice_no) {
  // let uploadURL = `${this.SERVER_URL}/upload_documents.php`;
  // console.log('121',uploadURL, data)
  // return this.http.post<any>(uploadURL, data);
  return this.http.get('http://13.202.251.155:81/bluewings/bluewings_billing_php/index.php/update_m_pod_status?invoice_no='+ invoice_no).pipe(retry(2))
  // http://13.202.251.155:81/bluewings/bluewings_billing_php/index.php/update_m_pod_status?invoice_no=
}

get_table_(date,mode){
  return this.http.get(Constant.CONSTANT_API4+'dlvr/v2/operation/getManifest_for_bulkupdate?date='+date+'&mode='+mode).pipe(retry(2))
}

// manifest mail
send_mail(mf_no,pdf,mail){
  return this.http.get('http://13.202.251.155:81/Bluewings/send_email/index.php/send_email_bill?mf_no='+mf_no+'&pdf='+pdf+'&mail='+mail).pipe(retry(2))
}
mail_id(origin_id){
  return this.http.get(Constant.CONSTANT_API4+'dlvr/v2/operation/getManifest_Email?origin_id='+ origin_id).pipe(retry(2))
}
new_manifest_inscan(value) {
  return this.http.post(Constant.CONSTANT_API4+'dlvr/v2/operation/Insert_invoice_Branch_Inscan_bulkUpload', JSON.stringify(value), this.httpOptions).pipe(retry(2))
}


// mobileno(value) {
//         return this.http.post(Constant.CONSTANT_API2+'/operation/getconsigneedetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
//       }
}


