import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkstreportComponent } from './bulkstreport.component';

describe('BulkstreportComponent', () => {
  let component: BulkstreportComponent;
  let fixture: ComponentFixture<BulkstreportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BulkstreportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkstreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
