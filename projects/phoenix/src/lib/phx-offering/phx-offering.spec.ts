import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhxOffering } from './phx-offering';

describe('PhxOffering', () => {
  let component: PhxOffering;
  let fixture: ComponentFixture<PhxOffering>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhxOffering],
    }).compileComponents();

    fixture = TestBed.createComponent(PhxOffering);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
