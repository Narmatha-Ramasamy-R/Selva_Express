import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IndiaCusDetailsComponent } from './india-cus-details.component';

describe('IndiaCusDetailsComponent', () => {
  let component: IndiaCusDetailsComponent;
  let fixture: ComponentFixture<IndiaCusDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IndiaCusDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndiaCusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
