import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SamplesalesComponent } from './samplesales.component';

describe('SamplesalesComponent', () => {
  let component: SamplesalesComponent;
  let fixture: ComponentFixture<SamplesalesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SamplesalesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SamplesalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
