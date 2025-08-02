import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClearanceLocationComponent } from './clearance-location.component';

describe('ClearanceLocationComponent', () => {
  let component: ClearanceLocationComponent;
  let fixture: ComponentFixture<ClearanceLocationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClearanceLocationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClearanceLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
