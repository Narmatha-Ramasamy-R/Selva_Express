import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentRateComponent } from './agent-rate.component';

describe('AgentRateComponent', () => {
  let component: AgentRateComponent;
  let fixture: ComponentFixture<AgentRateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgentRateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
