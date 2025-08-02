import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UndeliveredManifestReportComponent } from './undelivered-manifest-report.component';

describe('UndeliveredManifestReportComponent', () => {
  let component: UndeliveredManifestReportComponent;
  let fixture: ComponentFixture<UndeliveredManifestReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UndeliveredManifestReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UndeliveredManifestReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
