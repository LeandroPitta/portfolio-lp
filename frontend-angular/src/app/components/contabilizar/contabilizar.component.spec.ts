import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContabilizarComponent } from './contabilizar.component';

describe('ContabilizarComponent', () => {
  let component: ContabilizarComponent;
  let fixture: ComponentFixture<ContabilizarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ContabilizarComponent]
    });
    fixture = TestBed.createComponent(ContabilizarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});