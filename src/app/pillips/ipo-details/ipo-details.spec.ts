import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpoDetails } from './ipo-details';

describe('IpoDetails', () => {
  let component: IpoDetails;
  let fixture: ComponentFixture<IpoDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpoDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpoDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
