import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationstatusComponent } from './operationstatus.component';

describe('OperationstatusComponent', () => {
  let component: OperationstatusComponent;
  let fixture: ComponentFixture<OperationstatusComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OperationstatusComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OperationstatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
