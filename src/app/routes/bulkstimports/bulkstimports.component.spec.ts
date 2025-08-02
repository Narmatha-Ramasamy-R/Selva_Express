import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkstimportsComponent } from './bulkstimports.component';

describe('BulkstimportsComponent', () => {
  let component: BulkstimportsComponent;
  let fixture: ComponentFixture<BulkstimportsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BulkstimportsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkstimportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
