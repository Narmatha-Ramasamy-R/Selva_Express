  import { Inject, Injectable } from '@angular/core';
  import { HttpClient, HttpHeaders } from '@angular/common/http';
  import { Observable, throwError } from 'rxjs';
  import { retry, catchError } from 'rxjs/operators';
  import { Constant } from '../constant/constant';
  import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
  @Injectable({
    providedIn: 'root'
  })
  export class OperationServiceService {
    user_details: any;

    constructor(private http: HttpClient, @Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
      this.user_details = JSON.parse(sessionStorage.getItem("balaji_data"))
    }
    httpOptions = {
      headers: new HttpHeaders({
        'content-type': 'application/json'
      })
    }
    get_login(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/login/getLogin', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_country() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getCountryName').pipe(retry(2))
    }
    get_state() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDeliveryStateName').pipe(retry(2))
    }
    get_branch_get(pointId) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getOriginClientBasedCountry?pointId='+ pointId).pipe(retry(2))
    }
    get_client_get() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClient').pipe(retry(2))
    }
    get_origanization_get() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOrganization').pipe(retry(2))
    }
    get_country_clr() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/clr_getCountryName').pipe(retry(2))
    }
    get_state_clr(id) {
      return this.http.get(Constant.CONSTANT_API2 + '/master/clrLoc_getStateDetails?countryId=' + id).pipe(retry(2))
    }
    get_transit_type() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getTransitTypeName').pipe(retry(2))
    }
    get_transit_table() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClearanceLocation').pipe(retry(2))
    }
    insert_country(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertCountryName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    insert_clr(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertClearanceLocation', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update(id) {

      return this.http.put(Constant.CONSTANT_API2 + '/master/updateCountryName', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    insert_transit(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertTransitTypeName', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_invoice(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertTranshipmentDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_flight(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertFleightDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_client(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertClient', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_airlines(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertShipmentDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_client(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateClient', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_transit(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateTransitTypeName', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_invoice(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateTranshipmentDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_flight(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateFleightDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_airlines(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateShipmentDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_clr(id) {


      return this.http.put(Constant.CONSTANT_API2 + '/master/updateClearanceLocation', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    delete(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteCountryName?countryId=' + id).pipe(retry(2))
    }
    delete_client(id, pointId) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteClient?pointId=' + pointId + '&userId=' + id).pipe(retry(2))
    }
    delete_transit(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteTransitTypeName?transitTypeId=' + id).pipe(retry(2))
    }
    delete_invoice(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/operation/deleteTranshipmentDetails?transhipmentId=' + id).pipe(retry(2))
    }
    delete_flight(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteFleightDetails?fleightId=' + id).pipe(retry(2))

    }
    delete_airlines(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteShipmentDetails?shipmentCompanyId=' + id).pipe(retry(2))
    }
    delete_clr(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteClearanceLocation?pointId=' + id).pipe(retry(2))
    }

    insert_parent(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertParentOriginName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_origin() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getParentOrigin').pipe(retry(2))
    }
    update_origin(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateParentOriginName', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_origin(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteParentOriginName?pointId=' + id).pipe(retry(2))
    }
    get_uom() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getUOM').pipe(retry(2))
    }
    insert_uom(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/saveUOM', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_uom(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateUOM', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_uom(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteUOM?unit_of_mesurment=' + id).pipe(retry(2))
    }
    get_orgin_country() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/Orgin_getCountryName').pipe(retry(2))
    }
    get_dispatch() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDispatchAgent').pipe(retry(2))
    }
    get_agent() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getAgentName').pipe(retry(2))
    }
    get_pincode() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getPincodeDetails?pinCode=-1').pipe(retry(2))
    }
    get_pincode_search(id) {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getPincodeDetails?pinCode=' + id).pipe(retry(2))
    }
    get_currency() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getCurrencyName').pipe(retry(2))
    }
    rate_get(customer_name, origin_name, destination_name, service_type, shipment_type, payment_mode, shipment_weight,ip_awb_type,origin_country,destination_country,ip_origin_city) {
      return this.http.get(Constant.CONSTANT_API3+'/sp_customer_tarrif_rate_select_booking?customer_name=' + customer_name + '&origin_name=' + origin_name + '&destination_name=' + destination_name + '&service_type=' + service_type + '&shipment_type=' + shipment_type + '&payment_mode=' + payment_mode + '&shipment_weight=' + shipment_weight+'&ip_awb_type='+ip_awb_type+'&origin_country='+origin_country+'&destination_country='+destination_country+'&ip_origin_city='+ip_origin_city).pipe(retry(2))
    }
    get_airlines_get() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getAirlineName').pipe(retry(2))
    }
    get_origin_get() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOrigins').pipe(retry(2))
    }
    get_destination() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDestination').pipe(retry(2))
    }
    get_destination_port() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDestinationPort').pipe(retry(2))
    }
    get_origin_port() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOriginPort').pipe(retry(2))
    }
    get_table_agent() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getAgentRatedetails').pipe(retry(2))
    }
    get_flight_get(value) {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getFlightNo?shipmentCompanyId=' + value.shipmentCompanyId + '&originPortCode=' + value.originPortCode + '&destinationPortCode=' + value.destinationPortCode).pipe(retry(2))
    }
    get_error_files() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getAgentRateErrorList').pipe(retry(2))
    }
    get_payment() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getPaymentMode').pipe(retry(2))
    }
    get_air() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/selectShipmentDetails').pipe(retry(2))
    }
    get_ag_name() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getAgentName').pipe(retry(2))
    }
    get_organ() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getEmpOrganization').pipe(retry(2))
    }
    get_hawb_invoice(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/getHawbAssign', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_hawb_auto(clintId, id) {

      return this.http.get(Constant.CONSTANT_API2 + '/operation/getAvailableAWBNo?pointId=' + id + '&clintId=' + clintId).pipe(retry(2))
    }
    get_organization() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOrganization').pipe(retry(2))
    }
    get_client_details(item) {
      return this.http.post(Constant.CONSTANT_API5 +'getClientAccNoBasedPayment', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }

    // return this.http.post(Constant.CONSTANT_API2 + '/operation/getClientAccNoBasedPayment',JSON.stringify(item), this.httpOptions).pipe(retry(2))

    get_origin_branch() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOrigin').pipe(retry(2))
    }
    get_service_type() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getServiceType').pipe(retry(2))
    }
    insert_branch(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertOriginName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    insert_dispatch(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertDispatchAgent', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_desloc(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/checkAwbStatus', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    desloc_invoice(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertInvoiceManual', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    get_consignee_based(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/getConsigneeBasedOnDestinationAndClient', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_agent(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertAgentdetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_pushase(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertPurchaseDetail', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_pincode(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertPincodeAvailablity', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    updat_dispatch(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateDispatchAgent', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    updat_agent(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateAgentdetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    updat_purchase(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updatePurchaseDetail', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    updat_pincode(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updatePincodeAvailablity', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    upload(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/uploadAgentRateDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_hawb(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertHAWB', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_branch(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateOriginName', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_branch(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteOriginName?pointId=' + id).pipe(retry(2))
    }
    delete_dispatch(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteDispatchAgent?pointId=' + id).pipe(retry(2))
    }
    delete_agent(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteAgentRateDetails?agentRateId=' + id).pipe(retry(2))
    }
    delete_pincode(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deletePincodeAvailablity?pinCode=' + id).pipe(retry(2))
    }
    get_del_area() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/Destini_getDeliveryArea').pipe(retry(2))
    }
    insert_client_map(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertClientCode', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_del_area(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/Destini_insertDeliveryAreaName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_del(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/Destini_updateDeliveryAreaName', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_delv(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/Destini_deleteDeliveryAreaName?pointId=' + id).pipe(retry(2))
    }
    get_clr_loc() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClearanceLocation').pipe(retry(2))
    }
    insert_clr_loc(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/Clr_insertOrganizationName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_clr_loc(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateClrOrganizationName', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    del_clr_loc(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteclrOrganizationName?pointId=' + id).pipe(retry(2))
    }
    get_dvl_state() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDeliveryStateName').pipe(retry(2))
    }
    get_transit_type_S() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getTransitTypeName').pipe(retry(2))
    }
    get_destination_get() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDeliveryArea').pipe(retry(2))
    }
    get_origin_name() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getOrigin').pipe(retry(2))
    }
    get_invoice_get(invoiceNo) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getTranshipmentDetails?invoiceNo=' + invoiceNo).pipe(retry(2))
    }
    get_flight() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getFleightDetails').pipe(retry(2))
    }

    get_cntry() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/dlvrStat_getCountryName').pipe(retry(2))
    }
    get_airlines() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/selectShipmentDetails').pipe(retry(2))

    }
    get_shipment_arrivl() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClearanceLocation').pipe(retry(2))

    }
    get_transit() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getTransitTypeName').pipe(retry(2))

    }
    inser_delv_state(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertDeliveryStateName', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    delete_pur(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deletePurchaseDetail?purchaseRateId=' + id).pipe(retry(2))
    }
    update_delv_state(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateDeliveryStateName', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    del_dvl_state(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deliveryStateId?deliveryStateId=' + id).pipe(retry(2))

    }
    get_charge_type() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getChargeType').pipe(retry(2))

    }
    insert_charge_type(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertChargeType', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_charge_type(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateChargeType', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    del_charge_type(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteChargeType?chargeTypeName=' + id).pipe(retry(2))

    }
    get_charge_name() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getCharge').pipe(retry(2))

    }
    get_charge() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getChargeType').pipe(retry(2))
    }
    insert_charge_name(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertCharge', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_charge_name(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateCharge', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_charge_name(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteCharge?chargeName=' + id).pipe(retry(2))

    }
    getpayment() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getPaymentMode').pipe(retry(2))
    }
    get_trasittype() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getTransitType').pipe(retry(2))
    }
    get_invoice() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getInvoiceDetails').pipe(retry(2))
    }
    getpayment_country(id) {

      return this.http.get(Constant.CONSTANT_API2 + '/operation/getOriginClientBasedCountry?pointId=' + id).pipe(retry(2))
    }

    get_pdfbulk(item) {

      return this.http.post(Constant.CONSTANT_API4 +'generatePOD_NewPrint', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
  
    get_billing_client(pointId, originId) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getBranchOrgBasedClient?pointId=' + pointId + '&orgId=' + originId).pipe(retry(2))
    }
    get_auditing(pointId) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getBranchBasedClient?pointId=' + pointId).pipe(retry(2))
    }
    get_billing_branch(id) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getOriginClientBasedCountry?pointId=' + id).pipe(retry(2))
    }
    get_delivery_entry(item) {

      return this.http.post(Constant.CONSTANT_API2 + '/operation/getDeliveryDetails1', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_status() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getCartonDeliveredStatus').pipe(retry(2))
    }
    update_d_d(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/UpdateDirectDelivery', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    get_delivery_entry_flag(item) {

      return this.http.post(Constant.CONSTANT_API2 + '/operation/getDeliveryDetails2', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_des_loca(country_id) {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDeliveryArea_country?country_id='+country_id).pipe(retry(2))
    }
    get_des_loc() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/Destini_getDeliveryArea').pipe(retry(2))
    }
    get_country_sel() {
      return this.http.get(Constant.CONSTANT_API2 +'/operation/getmdscountry').pipe(retry(2))
    }
    // get_service_type(){
    //   return this.http.get(Constant.CONSTANT_API2 + '/operation/getOrngEntryCmntry_TransitType').pipe(retry(2))
    // }
    get_currency_name() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getCurrencyName').pipe(retry(2))
    }
    grt_doc() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getDocumentType').pipe(retry(2))
    }
    get_consinor() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getClientAccNo').pipe(retry(2))
    }
    get_hawb_table(hawb) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getHawb?branch=' + hawb.branch + '&fromDate=' + hawb.fromDate + '&toDate=' + hawb.toDate + '&hawbno=' + hawb.hawbno + '&clientId=' + hawb.clientId).pipe(retry(2))
    }
    get_addcharge(invoiceId) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getAddCharge?invoiceId=' + invoiceId).pipe(retry(2))
    }
    getClientAccNoBasedPayment(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/getClientAccNoBasedPayment', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    getHawbSalesReport(item) {
      // return this.http.post(Constant.CONSTANT_API3 + '/getHawbSalesReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
      return this.http.post(Constant.CONSTANT_API3 + '/getHawbSalesReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    getHawbSalesReport_admin(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/getHawbSalesReportAdmin', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    upload_bulk(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/uploadAgentRateDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_consignor() {
      return this.http.get(Constant.CONSTANT_API3 + '/commercial_get_m_point_origin_branch').pipe(retry(2))
    }
    upload_bulk_pincode(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/uploadPinCode', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_volumetric(invoiceId) {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/getMawbVolumetric?invoiceId=' + invoiceId).pipe(retry(2))
    }
    insert_volumetric(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertVolumetric', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_invoice_details(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertInvoiceDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    get_invoice_details(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/getInvoiceDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_consigee(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertConsigneeDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    insert_consigee_map(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/master/insertClientConsigneeMapping', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_consignee(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateConsigneeDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    update_consignee_map(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/master/updateClientConsigneeMapping', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    update_volumetric(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateVolumetric', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    update_add_charge(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateAddChargeDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))
    }
    delete_volumetric(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/operation/deleteVolumetric?volID=' + id).pipe(retry(2))

    }
    delete_charge(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/operation/deleteAddChargeDetails?chargesId=' + id).pipe(retry(2))

    }
    delete_inv(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/operation/deleteInvoiceDetails?hawbId=' + id).pipe(retry(2))
    }
    delete_consignee(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteConsigneeDetails?consigneeId=' + id).pipe(retry(2))
    }
    delete_consignee_map(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteClientConsigneeMapping?mappingId=' + id).pipe(retry(2))
    }
    insert_charge(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/insertAddChargeDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_invoice_details(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateHawbInvoiceDetails', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    select_custom_tariff(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/selectCustomerTariffRate', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    print_hawb(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/report/AirwayBillPrint', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    print_hawb1(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/report/AirwayBillPrint', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    
    print_hawb12(item) {

      return this.http.post(Constant.CONSTANT_API4 +'generatethermal_Copy', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    print_hawb13(item) {
      return this.http.post(Constant.CONSTANT_API4 +'generateAirwayBill_Invoice', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
  
  
    print_stLable(item){
      return this.http.post(Constant.CONSTANT_API2 + '/report/generateLabelPrint', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    label(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/report/createLabelPDF', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    get_st_print(item) {
      return this.http.post(Constant.CONSTANT_API2 +'ST_Courier_pod_Copy', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_oldcd(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateCDNo', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    update_cd(id) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateCDNoCancellation', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    date(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/getTranshipmentReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_orgin_port() {
      return this.http.get(Constant.CONSTANT_API2 + '/operation/selectCustomDetails').pipe(retry(2))

    }
    get_shipment() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/selectShipmentDetails').pipe(retry(2))

    }

    get_flights(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/operation/selectFlightDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    view_auditing(item) {
      return this.http.put(Constant.CONSTANT_API2 + '/operation/updateInvoiceFlightDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    get_consignee() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getconsigneeDetails').pipe(retry(2))
    }
    get_consignee_mapping() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClientConsigneeMapping').pipe(retry(2))
    }
    get_consignee_name() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getconsigneeDetails').pipe(retry(2))
    }
    get_client() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getClient').pipe(retry(2))
    }
    get_delvy_area() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getDeliveryArea').pipe(retry(2))
    }
    get_agent_rate(item) {
      return this.http.post(Constant.CONSTANT_API2 + '/report/getAgentPurchaseReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_book_datewise(item) {
      return this.http.post(Constant.CONSTANT_API6 +'dlvr/v2/report/getBookingDatewiseDeliveryReport', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_get_acc(item) {
      return this.http.post(Constant.CONSTANT_API6 +'dlvr/v2/report/getAccountNo', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_consignmemnt() {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getPurchaseDetail?consignmentNo=-1').pipe(retry(2))
    }
    get_search(id) {
      return this.http.get(Constant.CONSTANT_API2 + '/master/getPurchaseDetail?consignmentNo=' + id).pipe(retry(2))
    }
    upload_destination(item) {
      return this.http.post('http://13.202.251.155:81/sky_dart/sky_billing_php/index.php/upload_dly_loc', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    get_CLIENTPHP() {
      return this.http.get('http://13.202.251.155:81/sky_dart/sky_billing_php/index.php/read/customer_based_org?id=3&branch=1').pipe(retry(2))
    }
    commercial_get_m_point_origin_branch() {
      return this.http.get('http://13.202.251.155:81/sky_dart/sky_billing_php/index.php/commercial_get_m_point_origin_branch').pipe(retry(2))
    }
    delete_inv_c(id) {
      return this.http.delete(Constant.CONSTANT_API2 + '/operation/deleteInvoice?invoiceId=' + id).pipe(retry(2))

    }
    get_operationstatus() {
      return this.http.get('http://13.202.251.155:8080/selva_Express_clr_v1/rbl/clearance/getOperationType').pipe(retry(2))
    }
    updateOperationStatus(item) {
      return this.http.post('http://13.202.251.155:8080/selva_Express_clr_v1/rbl/clearance/updateOperationStatus', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    get_table(invoiceNumber) {
      return this.http.get('http://13.202.251.155:8080/selva_Express_clr_v1/rbl/clearance/getOperationStatus?invoiceNo=' + invoiceNumber).pipe(retry(2))
    }
    get_invoice_list(point_id, location_id, invoice_no, date): Observable<any> {
      return this.http.get('http://13.202.251.155:81/sky_dart/sky_billing_php/index.php/get_invoice_listt?point_id=' + point_id +
        '&location_id=' + location_id + '&invoice_no=' + invoice_no + '&date=' + date, { responseType: 'json' }).pipe(retry(2))
    }



    getOperationStatus(invoiceNumber) {
      return this.http.get('http://13.202.251.155:8080/selva_Express_clr_v1/rbl/clearance/getOperationStatus?invoiceNo=' + invoiceNumber)
    }
    get_vendorget() {
      return this.http.get(Constant.CONSTANT_API2+'/master/getPurchaseOrder')
    }

    insert_vendorr(item) {
      return this.http.post(Constant.CONSTANT_API2+'/master/insertPurchaseOrder', JSON.stringify(item), this.httpOptions).pipe(retry(2))
      // return this.http.post('http://192.168.1.39:8080/balaji/sit/private/v1/master/insertPurchaseOrder', JSON.stringify(item), this.httpOptions).pipe(retry(2))
      
    }
    get_alpha(awbtype) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getMawb?awbtype=' + awbtype).pipe(retry(2))
    }
    get_purchase_report(from_date, to_date) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getAirwayPurchase?from_date=' + from_date + '&to_date=' + to_date).pipe(retry(2))
    }
    
    getBulkInvoice(details) {
      return this.http.post(Constant.CONSTANT_API2+'/operation/getBulkInvoice', JSON.stringify(details), this.httpOptions).pipe(retry(2))
    }

    insert_alphabet(item) {
      return this.http.post(Constant.CONSTANT_API2+'/operation/insertMawb', JSON.stringify(item), this.httpOptions).pipe(retry(2))
    }
    update_Mawb(id) {
      return this.http.put(Constant.CONSTANT_API2+'/operation/updateMawb', JSON.stringify(id), this.httpOptions).pipe(retry(2))


    }
    uploadUrl = 'http://13.202.251.155:81/Selva_Express/upload_documents.php';

 

 
  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('avatar', file); // Change 'image' to 'avatar'
    return this.http.post(this.uploadUrl, formData);
  }
    deleteMawb(awb_id) {
      return this.http.delete(Constant.CONSTANT_API2+'/operation/deleteMawb?awb_id='+awb_id).pipe(retry(2))

    }
    get_table_name() {
      return this.http.get(Constant.CONSTANT_API2+'/master/getVendor').pipe(retry(2))
    }
    insert_clientt(item) {
      return this.http.post(Constant.CONSTANT_API2+'/master/insertVendor', JSON.stringify(item), this.httpOptions).pipe(retry(2))

    }
    update_clientt(id) {
      return this.http.put(Constant.CONSTANT_API2+'/master/updateVendor', JSON.stringify(id), this.httpOptions).pipe(retry(2))

    }
    delete_clientt(id, pointId) {
      return this.http.delete(Constant.CONSTANT_API2+'/master/deleteVendor?pointId=' + pointId + '&userId=' + id).pipe(retry(2))
    }
    get_duplicate(invoiceNumber) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getAWBNo?invoiceNumber=' + invoiceNumber).pipe(retry(2))
    }
    Insertdes_Bulk(value) {
      return this.http.post(Constant.CONSTANT_API2+'/operation/insertVendorInvoice', JSON.stringify(value), this.httpOptions).pipe(retry(2))
    }
    get_excel(datas) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getReportSales?from_date=' + datas.from_date + '&to_date=' + datas.to_date + '&client_name=' + datas.client_name).pipe(retry(2))

    }
    get_stock_report(datas) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getStockBill?from_date=' + datas.from_date + '&to_date=' + datas.to_date + '&client_name=' + datas.client_name).pipe(retry(2))
    }
    delivery_stock_get(datas) {
      return this.http.get(Constant.CONSTANT_API2+'/operation/getDeliveryBill?from_date=' + datas.from_date + '&to_date=' + datas.to_date + '&client_name=' + datas.client_name).pipe(retry(2))
    }
    stock_pdf(value) {
      return this.http.post(Constant.CONSTANT_API2+'/report/generateStockReport', JSON.stringify(value), this.httpOptions).pipe(retry(2))
    }
    stock_excel(value) {
      return this.http.post(Constant.CONSTANT_API2+'/report/generateStockXL', JSON.stringify(value), this.httpOptions).pipe(retry(2))
    }
    delivery_stock_report(value) {
      return this.http.post(Constant.CONSTANT_API2+'/report/delivery_Report', JSON.stringify(value), this.httpOptions).pipe(retry(2))
    }
    get_staff() {
      return this.http.get('http://13.202.251.155:8081/Selva_Express_delivery/balaji/dlvr/v2/operation/getEmployeeDetail').pipe(retry(2))
    }
    GetZones(){
      return this.http.get(Constant.CONSTANT_API3+'/read/get_m_ds_zone')
    
      }
      get_excel_original(datas) {
        return this.http.get(Constant.CONSTANT_API2+'/operation/getVendorInvoiceReport?from_date=' + datas.from_date + '&to_date=' + datas.to_date + '&awb_type=' + datas.awb_type+'&client='+datas.client+'&doc_type='+datas.doc_type).pipe(retry(2))
    
      }
      sp_ds_vendor_invoice_chargeable_weight_update(datas){
        return this.http.put(Constant.CONSTANT_API3+'/sp_ds_vendor_invoice_chargeable_weight_update', JSON.stringify(datas), this.httpOptions).pipe(retry(2))
      }
      get_clientttt(){
        return this.http.get(Constant.CONSTANT_API2+'/master/getClient').pipe(retry(2))
      }
      getAutoHawbNew(awb_type,Inv_no){
        return this.http.get(Constant.CONSTANT_API3+'/sp_get_avialable_hawb_based_on_awb_type?awb_type='+awb_type+'&inv_no='+Inv_no)
      }
      salesreport1(data){
        return this.http.post(Constant.CONSTANT_API2+'/report/Staff_DRS_Print_DAO',data,this.httpOptions)
      }
      salesreport2(data){
        return this.http.post(Constant.CONSTANT_API2+'/report/DRS_Print_DAO',data,this.httpOptions)
      }
      salesreport3(data){
        return this.http.post(Constant.CONSTANT_API2+'/report/Unit_DRS_Print_DAO',data,this.httpOptions)
      }

      get_m_opr_delivery_status(invoice_no){
        return this.http.get(Constant.CONSTANT_API3+'/get_m_opr_delivery_status?invoice_no='+invoice_no)
      }
      insert_m_opr_delivery_status(invoice_no){
        return this.http.post(Constant.CONSTANT_API3+'/insert_m_opr_delivery_status',invoice_no)
      }
      getNonDeliveryStatus(data){
        return this.http.post(Constant.CONSTANT_API5+'getNonDeliveryStatus',JSON.stringify(data),this.httpOptions)
      }
      getOutgoingManifest(data){
        return this.http.post(Constant.CONSTANT_API5+'getOutgoingManifest',JSON.stringify(data),this.httpOptions)
      }
      getHawbSales(data){
        return this.http.post(Constant.CONSTANT_API5+'getHawbSales',JSON.stringify(data),this.httpOptions)
      }
      Outgoing_Manifest_Print(data){
        return this.http.post(Constant.CONSTANT_API4+'Outgoing_Manifest_Print',JSON.stringify(data),this.httpOptions)
      }
      Status_DRS_Print(data){
        return this.http.post(Constant.CONSTANT_API4+'Status_DRS_Print',JSON.stringify(data),this.httpOptions)
      }
      Outgoing_Consignment_Print(data){
        return this.http.post(Constant.CONSTANT_API4+'Outgoing_Consignment_Print',JSON.stringify(data),this.httpOptions)
      }
      Outgoing_Consignment_Excel(data){
        return this.http.post(Constant.CONSTANT_API4+'generateDeliveryPendingXL',JSON.stringify(data),this.httpOptions)
      }
      salesreport4(data){
        return this.http.post(Constant.CONSTANT_API4+'generateStaff_DRS_Excel',data,this.httpOptions)
      }
      salesreport5(data){
        return this.http.post(Constant.CONSTANT_API4+'generateDRS_Excel',data,this.httpOptions)
      }
      salesreport6(data){
        return this.http.post(Constant.CONSTANT_API4+'generateUnit_DRS_Excel',data,this.httpOptions)
      }
      sp_vendor_get_non_uploaded_invoice(data) {
        return this.http.get(Constant.CONSTANT_API3+'/sp_vendor_get_non_uploaded_invoice?fdate='+data.from_date+'&tdate='+data.to_date+'&awb_type='+data.awb_type+'&client_id='+data.clientName+'&mode=-1').pipe(retry(2))
      }
      sp_insert_ds_delivery_note(data){
        return this.http.post(Constant.CONSTANT_API3+'/sp_insert_ds_delivery_note',JSON.stringify(data))
      }
      sp_update_ds_delivery_note(data){
        return this.http.put(Constant.CONSTANT_API3+'/sp_update_ds_delivery_note',JSON.stringify(data))
      }
      sp_update_ds_delivery_note_items(data){
        return this.http.put(Constant.CONSTANT_API3+'/sp_update_ds_delivery_note_items',JSON.stringify(data))
      }
      sp_insert_ds_delivery_note_items(data){
        return this.http.post(Constant.CONSTANT_API3+'/sp_insert_ds_delivery_note_items',JSON.stringify(data))
      }
      sp_get_awb_details_for_delivery_note(data){
        return this.http.get(Constant.CONSTANT_API3+'/sp_get_awb_details_for_delivery_note?awb_no='+data)
      }
      sp_get_ds_delivery_note(data){
        return this.http.get(Constant.CONSTANT_API3+'/sp_get_ds_delivery_note?DN_NO='+data)
      }
      sp_get_ds_delivery_note_items(data,flag){
        return this.http.get(Constant.CONSTANT_API3+'/sp_get_ds_delivery_note_items?DN_id='+data+'&flag='+flag)
      }
      sp_delete_ds_delivery_note(data){
        return this.http.delete(Constant.CONSTANT_API3+'/sp_delete_ds_delivery_note/'+data)

      }
      sp_delete_ds_delivery_note_items(data,data1){
        return this.http.delete(Constant.CONSTANT_API3+'/sp_delete_ds_delivery_note_items/'+data+'/'+data1)

      }
      sp_auto_delivery_note_number(){
        return this.http.get(Constant.CONSTANT_API3+'/sp_auto_delivery_note_number')

      }
      deliverNoteExcel(data){
        return this.http.post(Constant.CONSTANT_API4+'generateDRS_ExcelReport',data)
      }
      deliverNotePdf(data){
        return this.http.post(Constant.CONSTANT_API4+'generateDeliveryNote',data)

      }
      mobileno(value) {
        return this.http.post(Constant.CONSTANT_API2+'/operation/getconsigneedetails', JSON.stringify(value), this.httpOptions).pipe(retry(2))
      }
      // get_m_receiver_details_based_on_search(value) {
      //   return this.http.get(Constant.CONSTANT_API3+'/get_m_receiver_details_based_on_search', JSON.stringify(value), this.httpOptions).pipe(retry(2))
      // }
      // get_m_receiver_details_based_on_search(){
      //   return this.http.get(Constant.CONSTANT_API3+'/get_m_receiver_details_based_on_search')

      // }

      get_m_receiver_details_based_on_search():Observable<any>
{
	return this.http.get(Constant.CONSTANT_API3 +"/get_m_receiver_details_based_on_search?ip_name="+''+"&ip_ph_no="+'').pipe(retry(2));
}
  }

