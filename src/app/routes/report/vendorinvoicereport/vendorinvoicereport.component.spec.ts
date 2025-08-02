import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorinvoicereportComponent } from './vendorinvoicereport.component';

describe('VendorinvoicereportComponent', () => {
  let component: VendorinvoicereportComponent;
  let fixture: ComponentFixture<VendorinvoicereportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VendorinvoicereportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VendorinvoicereportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
