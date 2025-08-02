import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OriginCusDetailsComponent } from './origin-cus-details.component';

describe('OriginCusDetailsComponent', () => {
  let component: OriginCusDetailsComponent;
  let fixture: ComponentFixture<OriginCusDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OriginCusDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OriginCusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
