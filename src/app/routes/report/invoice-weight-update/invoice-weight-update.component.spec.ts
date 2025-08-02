import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceWeightUpdateComponent } from './invoice-weight-update.component';

describe('InvoiceWeightUpdateComponent', () => {
  let component: InvoiceWeightUpdateComponent;
  let fixture: ComponentFixture<InvoiceWeightUpdateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InvoiceWeightUpdateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoiceWeightUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
