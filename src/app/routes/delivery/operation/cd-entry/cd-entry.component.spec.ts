import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CdEntryComponent } from './cd-entry.component';

describe('CdEntryComponent', () => {
  let component: CdEntryComponent;
  let fixture: ComponentFixture<CdEntryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CdEntryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CdEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
