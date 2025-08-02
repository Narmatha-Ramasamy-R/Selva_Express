import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestReportComponent } from './manifest-report.component';

describe('ManifestReportComponent', () => {
  let component: ManifestReportComponent;
  let fixture: ComponentFixture<ManifestReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManifestReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManifestReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
