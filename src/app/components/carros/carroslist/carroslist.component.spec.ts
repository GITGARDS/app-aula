import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarroslistComponent } from './carroslist.component';

describe('CarroslistComponent', () => {
  let component: CarroslistComponent;
  let fixture: ComponentFixture<CarroslistComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CarroslistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
