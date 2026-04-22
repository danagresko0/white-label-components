import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhxProgressHeader } from './phx-progress-header';

describe('PhxProgressHeader', () => {
  let component: PhxProgressHeader;
  let fixture: ComponentFixture<PhxProgressHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhxProgressHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(PhxProgressHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
