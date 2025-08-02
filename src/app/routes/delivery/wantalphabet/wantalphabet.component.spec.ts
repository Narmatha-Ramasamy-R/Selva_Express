import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WantalphabetComponent } from './wantalphabet.component';

describe('WantalphabetComponent', () => {
  let component: WantalphabetComponent;
  let fixture: ComponentFixture<WantalphabetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WantalphabetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WantalphabetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
