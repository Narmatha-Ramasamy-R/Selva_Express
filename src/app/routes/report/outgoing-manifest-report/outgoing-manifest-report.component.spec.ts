import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OutgoingManifestReportComponent } from './outgoing-manifest-report.component';

describe('OutgoingManifestReportComponent', () => {
  let component: OutgoingManifestReportComponent;
  let fixture: ComponentFixture<OutgoingManifestReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OutgoingManifestReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OutgoingManifestReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
