import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // this is needed!
import { NgModule } from '@angular/core';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { TranslateService, TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppComponent } from './app.component';

import { CoreModule } from './core/core.module';
import { LayoutModule } from './layout/layout.module';
import { SharedModule } from './shared/shared.module';
import { RoutesModule } from './routes/routes.module';
import { PopupBoxesModule } from 'ng6-popup-boxes';
import { ToastrModule } from 'ng6-toastr-notifications';
import { DatePipe } from '@angular/common';
import { NgxSelectModule, INgxSelectOptions } from 'ngx-select-ex';
import { StorageServiceModule} from 'angular-webstorage-service';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { DirectDeliveryEntryComponent } from './operation/direct-delivery-entry/direct-delivery-entry.component';
import { ToUpperCaseDirective } from './to-upper-case.directive';
import { ResizeTableDirective } from './resize-table.directive';
// import { ConstantsComponent } from './constant/constants/constants.component';
// import { SortDirective } from './directive/sort.directive'

// https://github.com/ocombe/ng2-translate/issues/218
export function createTranslateLoader(http: HttpClient) {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
    
}

@NgModule({
    declarations: [
        AppComponent,
        DirectDeliveryEntryComponent,
        ToUpperCaseDirective,
        ResizeTableDirective,
        // ConstantsComponent,
        // ResizableDirective,
        // SortDirective,
    ],
    imports: [
        HttpClientModule,
        BrowserAnimationsModule, // required for ng2-tag-input
        CoreModule,
        StorageServiceModule,
        LayoutModule,
        PopupBoxesModule.forRoot(),
        ToastrModule.forRoot(),
        SharedModule.forRoot(),
        RoutesModule,
        NgxSelectModule,
        Ng2SearchPipeModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
            }
        })
    ],
    providers: [DatePipe],
    bootstrap: [AppComponent]
})
export class AppModule { }
