import { Inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import  { retry } from 'rxjs/operators';
import { Constant } from '../constant/constant';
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
  getcontry(){
    return this.http.get(Constant.CONSTANT_API2+'/master/getCountryName').pipe(retry(2))
  }
  get_Organization() {
    return this.http.get(Constant.CONSTANT_API2 + '/master/getOrganization').pipe(retry(2))
  }
  insert_OrganizationName(item) {
    return this.http.post(Constant.CONSTANT_API2 + '/master/insertOrganizationName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
  }
  update_OrganizationName(item){
    return this.http.put(Constant.CONSTANT_API2 + '/master/updateOrganizationName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
  }
  delete_OrganizationName(id){
    return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteOrganizationName?pointId='+id).pipe(retry(2))
  }
  delete_DepartmentName(id){
    return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteDepartmentName?departmentId='+id).pipe(retry(2))
  }
  update_DepartmentName(item){
    return this.http.put(Constant.CONSTANT_API2 + '/master/updateDepartmentName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
  }
  insert_DepartmentName(item) {
    return this.http.post(Constant.CONSTANT_API2 + '/master/insertDepartmentName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
  }
  get_DepartmentName() {
    return this.http.get(Constant.CONSTANT_API2 + '/master/getDepartmentName').pipe(retry(2))
  }
  getDesignationName() {
    return this.http.get(Constant.CONSTANT_API2 + '/master/getDesignationName').pipe(retry(2))
  }
  insert_DesignationName(item) {
    return this.http.post(Constant.CONSTANT_API2 + '/master/insertDesignationName', JSON.stringify(item), this.httpOptions).pipe(retry(2))
  }
  update_DesignationName(item){
    return this.http.put(Constant.CONSTANT_API2 + '/master/updateDesignationName',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
  }
  delete_DesignationName(id){
    return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteDesignationName?designationId='+id).pipe(retry(2))
  }
  delete_employee(id){
    return this.http.delete(Constant.CONSTANT_API2 + '/master/deleteEmployeeCreation?userId='+id).pipe(retry(2))
  }
  update_EmployeeDetails(item){
    return this.http.put(Constant.CONSTANT_API2 + '/master/updateEmployeeDetails',JSON.stringify(item),this.httpOptions).pipe(retry(2))  
 }
 getEmployee() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getEmployee').pipe(retry(2))
}
getwrklocation(pointId,countryId) {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getWorkLocation?pointId='+pointId+'&countryId='+countryId).pipe(retry(2))
}
getPointType() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getPointType').pipe(retry(2))
}
getDepartmentName() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getEmpDepartmentName').pipe(retry(2))
}
getdesignation() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getEmpDesignationName').pipe(retry(2))
}
getorg() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getEmpOrganization').pipe(retry(2))
}
getcountry() {
  return this.http.get(Constant.CONSTANT_API2 + '/master/getEmpCountryName').pipe(retry(2))
}
insert(item) {
  return this.http.post(Constant.CONSTANT_API2 + '/master/insertEmployeeDetails', JSON.stringify(item), this.httpOptions).pipe(retry(2))
}

SERVER_URL: string = "http://13.202.251.155:81/Selva_Express"; 
 
public uploadFile(data) { 
  // let uploadURL ='${this.SERVER_URL}/upload_documents.php;'  
  let uploadURL =this.SERVER_URL+'/upload_documents.php' 
  console.log('121',uploadURL, data) 
  return this.http.post<any>(uploadURL, data); 
}
}
