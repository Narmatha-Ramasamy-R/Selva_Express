import { Component, HostBinding, OnInit } from '@angular/core';

import { SettingsService } from './core/settings/settings.service';
import {LOCAL_STORAGE, WebStorageService} from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import {ActivatedRoute,Router} from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    userid:any;

    @HostBinding('class.layout-fixed') get isFixed() { return this.settings.getLayoutSetting('isFixed'); };
    @HostBinding('class.aside-collapsed') get isCollapsed() { return this.settings.getLayoutSetting('isCollapsed'); };
    @HostBinding('class.layout-boxed') get isBoxed() { return this.settings.getLayoutSetting('isBoxed'); };
    @HostBinding('class.layout-fs') get useFullLayout() { return this.settings.getLayoutSetting('useFullLayout'); };
    @HostBinding('class.hidden-footer') get hiddenFooter() { return this.settings.getLayoutSetting('hiddenFooter'); };
    @HostBinding('class.layout-h') get horizontal() { return this.settings.getLayoutSetting('horizontal'); };
    @HostBinding('class.aside-float') get isFloat() { return this.settings.getLayoutSetting('isFloat'); };
    @HostBinding('class.offsidebar-open') get offsidebarOpen() { return this.settings.getLayoutSetting('offsidebarOpen'); };
    @HostBinding('class.aside-toggled') get asideToggled() { return this.settings.getLayoutSetting('asideToggled'); };
    @HostBinding('class.aside-collapsed-text') get isCollapsedText() { return this.settings.getLayoutSetting('isCollapsedText'); };

    constructor(public settings: SettingsService,public router: Router,
        @Inject(LOCAL_STORAGE)private storage: WebStorageService) { }

    ngOnInit() {
        document.addEventListener('click', e => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'A') e.preventDefault();
        })
        this.userid= this.storage.get("logdata");
    // if (this.userid == null || this.userid == undefined || this.userid == "") {
    //   this.router.navigate(['login']);
    // }
    }

    loopIncrement(startNumber: number, targetNumber: number): number[] {
        const result: number[] = [];
        let currentNumber = startNumber;
    
        // Loop until the current number reaches or exceeds the target number
        while (currentNumber <= targetNumber) {
          result.push(currentNumber);
    
          // Check if the number ends in 6, increment by 4, otherwise increment by 11
          if (currentNumber % 10 === 6) {
            currentNumber += 4;
          } else {
            currentNumber += 11;
          }
        }
    console.log(result)
        return result;
      }
    
  startLoop(): void {
    this.loopIncrement(63883486446,63883486564)
    // Call the service to start the loop and increment numbers
  }
}
