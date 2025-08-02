import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryNewreportComponent } from './delivery-newreport.component';

describe('DeliveryNewreportComponent', () => {
  let component: DeliveryNewreportComponent;
  let fixture: ComponentFixture<DeliveryNewreportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeliveryNewreportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliveryNewreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
