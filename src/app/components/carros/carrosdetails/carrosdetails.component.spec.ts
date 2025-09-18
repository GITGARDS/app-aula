import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrosdetailsComponent } from './carrosdetails.component';

describe('CarrosdetailsComponent', () => {
  let component: CarrosdetailsComponent;
  let fixture: ComponentFixture<CarrosdetailsComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CarrosdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
