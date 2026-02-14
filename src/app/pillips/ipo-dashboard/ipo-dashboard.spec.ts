import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpoDashboard } from './ipo-dashboard';

describe('IpoDashboard', () => {
  let component: IpoDashboard;
  let fixture: ComponentFixture<IpoDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpoDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpoDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
