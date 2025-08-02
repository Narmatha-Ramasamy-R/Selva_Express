import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OriginBranchComponent } from './origin-branch.component';

describe('OriginBranchComponent', () => {
  let component: OriginBranchComponent;
  let fixture: ComponentFixture<OriginBranchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OriginBranchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OriginBranchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
