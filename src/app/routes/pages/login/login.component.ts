import { Component, OnInit, ViewChild } from '@angular/core';
import { SettingsService } from '../../../core/settings/settings.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import {OperationServiceService} from '../../../services/operation-service.service'
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { Router } from "@angular/router";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
    @ViewChild('F_PWD') F_PWD: any;
    valForm: FormGroup;
    verify: FormGroup;
    logdata: any;
    userDetails: any;
    btn3: boolean;
    btn4: boolean;
    password: any;
    password_old: any;
    v_point_type_id: any;
    log_info: any
    v_opt: any;
    pno: any;
    values={
        userName:undefined,
        password:undefined
    }
    pwd: any;
    data: any;

    constructor(public settings: SettingsService,
        public toastr: ToastrManager, fb: FormBuilder,
        @Inject(LOCAL_STORAGE) private storage: WebStorageService,
        private router: Router,public service: OperationServiceService, ) {


        this.valForm = fb.group({
            'email': [null, Validators.required],
            'password': [null, Validators.required]
        });

        this.verify = fb.group({
            'otp': [null, Validators.required]
        });

    }

    pwdfocus() {
        this.F_PWD.nativeElement.focus();
    }

    

    getFromLocal(key): void {
        // var dec = btoa(JSON.stringify(key))
        // var enc = atob(dec)
        // console.log('recieved= key:' + enc, dec);
        // this.storage.set("logdata", key);
        sessionStorage.setItem("balaji_data", JSON.stringify(key));
    }

    submitForm() {
        // if(this.userDetails.v_point_type_id === '2' || this.userDetails.v_point_type_id ==='16' ){
        
        // console.log('id',id)
            this.values.userName=this.valForm.value.email
            this.values.password=this.valForm.value.password
            this.service.get_login(this.values).subscribe(res => {
                    this.data = res
                //    if(this.valForm.value.password == this.data[0].password)
                   if(this.data[0].message == 'Success'){
                    this.getFromLocal(this.data[0])
                    this.toastr.successToastr('Login Successs.','Success!');
                    this.router.navigate(['/recovers']);                   
                sessionStorage.setItem("balaji_data", JSON.stringify(res));
                   }
                   else{
                    this.toastr.errorToastr('Invaild username or password', 'Invaild')
                   }
                    console.log('vall ',this.valForm.value.password)             
                });                 
        }
    
    ngOnInit() {
        this.log_info = '2'
    }

}
