import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingInscanComponent } from './booking-inscan.component';

describe('BookingInscanComponent', () => {
  let component: BookingInscanComponent;
  let fixture: ComponentFixture<BookingInscanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BookingInscanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingInscanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
