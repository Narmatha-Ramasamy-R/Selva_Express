import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HawbAllocationComponent } from './hawb-allocation.component';

describe('HawbAllocationComponent', () => {
  let component: HawbAllocationComponent;
  let fixture: ComponentFixture<HawbAllocationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HawbAllocationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HawbAllocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
