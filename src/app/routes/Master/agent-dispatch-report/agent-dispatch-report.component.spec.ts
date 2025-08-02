import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentDispatchReportComponent } from './agent-dispatch-report.component';

describe('AgentDispatchReportComponent', () => {
  let component: AgentDispatchReportComponent;
  let fixture: ComponentFixture<AgentDispatchReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgentDispatchReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentDispatchReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
