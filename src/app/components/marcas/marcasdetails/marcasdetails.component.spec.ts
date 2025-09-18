import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcasdetailsComponent } from './marcasdetails.component';

describe('MarcasdetailsComponent', () => {
  let component: MarcasdetailsComponent;
  let fixture: ComponentFixture<MarcasdetailsComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcasdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
