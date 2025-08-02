import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClearancePartComponent } from './clearance-part.component';

describe('ClearancePartComponent', () => {
  let component: ClearancePartComponent;
  let fixture: ComponentFixture<ClearancePartComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClearancePartComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClearancePartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
