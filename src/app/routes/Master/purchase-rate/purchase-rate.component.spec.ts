import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseRateComponent } from './purchase-rate.component';

describe('PurchaseRateComponent', () => {
  let component: PurchaseRateComponent;
  let fixture: ComponentFixture<PurchaseRateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PurchaseRateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PurchaseRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
