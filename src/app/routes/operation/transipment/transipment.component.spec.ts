import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransipmentComponent } from './transipment.component';

describe('TransipmentComponent', () => {
  let component: TransipmentComponent;
  let fixture: ComponentFixture<TransipmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransipmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransipmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
