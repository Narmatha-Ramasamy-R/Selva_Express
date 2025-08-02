import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectDeliveryEntryComponent } from './direct-delivery-entry.component';

describe('DirectDeliveryEntryComponent', () => {
  let component: DirectDeliveryEntryComponent;
  let fixture: ComponentFixture<DirectDeliveryEntryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DirectDeliveryEntryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DirectDeliveryEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
