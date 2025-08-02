import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestinscanComponent } from './manifestinscan.component';

describe('ManifestinscanComponent', () => {
  let component: ManifestinscanComponent;
  let fixture: ComponentFixture<ManifestinscanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManifestinscanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManifestinscanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
