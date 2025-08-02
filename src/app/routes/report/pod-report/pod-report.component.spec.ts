import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PodReportComponent } from './pod-report.component';

describe('PodReportComponent', () => {
  let component: PodReportComponent;
  let fixture: ComponentFixture<PodReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PodReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PodReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
