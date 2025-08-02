import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditingEntryComponent } from './auditing-entry.component';

describe('AuditingEntryComponent', () => {
  let component: AuditingEntryComponent;
  let fixture: ComponentFixture<AuditingEntryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuditingEntryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditingEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
