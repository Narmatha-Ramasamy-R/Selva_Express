import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkuploadReportComponent } from './bulkupload-report.component';

describe('BulkuploadReportComponent', () => {
  let component: BulkuploadReportComponent;
  let fixture: ComponentFixture<BulkuploadReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BulkuploadReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkuploadReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
