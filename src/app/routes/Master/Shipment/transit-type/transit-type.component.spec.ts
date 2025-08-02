import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransitTypeComponent } from './transit-type.component';

describe('TransitTypeComponent', () => {
  let component: TransitTypeComponent;
  let fixture: ComponentFixture<TransitTypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransitTypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransitTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
