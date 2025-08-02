import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinationDesComponent } from './destination-des.component';

describe('DestinationDesComponent', () => {
  let component: DestinationDesComponent;
  let fixture: ComponentFixture<DestinationDesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DestinationDesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DestinationDesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
