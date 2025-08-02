import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CdEntryNewComponent } from './cd-entry-new.component';

describe('CdEntryNewComponent', () => {
  let component: CdEntryNewComponent;
  let fixture: ComponentFixture<CdEntryNewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CdEntryNewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CdEntryNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
