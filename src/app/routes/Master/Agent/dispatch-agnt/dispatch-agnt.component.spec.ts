import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DispatchAgntComponent } from './dispatch-agnt.component';

describe('DispatchAgntComponent', () => {
  let component: DispatchAgntComponent;
  let fixture: ComponentFixture<DispatchAgntComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DispatchAgntComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DispatchAgntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
