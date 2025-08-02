import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkuploadInvoiceComponent } from './bulkupload-invoice.component';

describe('BulkuploadInvoiceComponent', () => {
  let component: BulkuploadInvoiceComponent;
  let fixture: ComponentFixture<BulkuploadInvoiceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BulkuploadInvoiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkuploadInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
