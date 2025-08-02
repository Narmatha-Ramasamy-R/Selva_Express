import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryPendingReportComponent } from './delivery-pending-report.component';

describe('DeliveryPendingReportComponent', () => {
  let component: DeliveryPendingReportComponent;
  let fixture: ComponentFixture<DeliveryPendingReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeliveryPendingReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliveryPendingReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
