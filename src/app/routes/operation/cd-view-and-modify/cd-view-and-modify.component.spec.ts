import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CDViewAndModifyComponent } from './cd-view-and-modify.component';

describe('CDViewAndModifyComponent', () => {
  let component: CDViewAndModifyComponent;
  let fixture: ComponentFixture<CDViewAndModifyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CDViewAndModifyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CDViewAndModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
