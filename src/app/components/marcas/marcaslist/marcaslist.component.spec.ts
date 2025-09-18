import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcaslistComponent } from './marcaslist.component';

describe('MarcaslistComponent', () => {
  let component: MarcaslistComponent;
  let fixture: ComponentFixture<MarcaslistComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcaslistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
