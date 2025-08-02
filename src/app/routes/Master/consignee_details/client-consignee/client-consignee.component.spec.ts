import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientConsigneeComponent } from './client-consignee.component';

describe('ClientConsigneeComponent', () => {
  let component: ClientConsigneeComponent;
  let fixture: ComponentFixture<ClientConsigneeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClientConsigneeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientConsigneeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
