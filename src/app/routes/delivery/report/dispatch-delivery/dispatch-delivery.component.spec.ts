import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DispatchDeliveryComponent } from './dispatch-delivery.component';

describe('DispatchDeliveryComponent', () => {
  let component: DispatchDeliveryComponent;
  let fixture: ComponentFixture<DispatchDeliveryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DispatchDeliveryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DispatchDeliveryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
