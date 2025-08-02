import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeNameComponent } from './charge-name.component';

describe('ChargeNameComponent', () => {
  let component: ChargeNameComponent;
  let fixture: ComponentFixture<ChargeNameComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChargeNameComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChargeNameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
