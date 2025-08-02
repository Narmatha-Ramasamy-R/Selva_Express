import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { OperationServiceService } from '../../../services/operation-service.service';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-agent-dispatch-report',
  templateUrl: './agent-dispatch-report.component.html',
  styleUrls: ['./agent-dispatch-report.component.scss']
})
export class AgentDispatchReportComponent implements OnInit {
  valForm: FormGroup;
  agent: any;
  today = new Date();
values={
  fromDate:undefined,
  toDate: undefined,
agentId:undefined,
}
  agent_tab: any;
  date: string;
  constructor(public service: OperationServiceService,fb: FormBuilder,public toastr: ToastrManager, public datepipe: DatePipe,public popupManager: PopupManager,@Inject(LOCAL_STORAGE) private storage: WebStorageService,) {
    this.date = this.datepipe.transform(this.today, 'yyyy-MM-dd');
    this.valForm = fb.group({
      'fromDate': [this.date],
      'toDate': [this.date],
    'agentId':[null],
      })
   }
 

  ngOnInit() {
    this.get_agent()
  }
get_agent_rate(){
  this.values.fromDate=this.valForm.value.fromDate
  this.values.toDate=this.valForm.value.toDate
  this.values.agentId=this.valForm.value.agentId
  this.service.get_agent_rate(this.values).subscribe(data => {
    this.agent_tab = data
    if(  this.agent_tab  == ''){
      this.toastr.errorToastr('No data found')
    }
})
}
get_agent() {
  this.service.get_agent().subscribe(data => {
    this.agent = data

  })
}
}
