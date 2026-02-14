import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhillipsPlatform } from './phillips-platform';

describe('PhillipsPlatform', () => {
  let component: PhillipsPlatform;
  let fixture: ComponentFixture<PhillipsPlatform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhillipsPlatform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhillipsPlatform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
