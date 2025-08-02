import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationStsUpdatenewComponent } from './operation-sts-updatenew.component';

describe('OperationStsUpdatenewComponent', () => {
  let component: OperationStsUpdatenewComponent;
  let fixture: ComponentFixture<OperationStsUpdatenewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OperationStsUpdatenewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OperationStsUpdatenewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
