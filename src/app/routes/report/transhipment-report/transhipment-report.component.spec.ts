import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranshipmentReportComponent } from './transhipment-report.component';

describe('TranshipmentReportComponent', () => {
  let component: TranshipmentReportComponent;
  let fixture: ComponentFixture<TranshipmentReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TranshipmentReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TranshipmentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
