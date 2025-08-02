import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RecoversComponent } from './recovers.component';

describe('RecoversComponent', () => {
  let component: RecoversComponent;
  let fixture: ComponentFixture<RecoversComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecoversComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecoversComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
