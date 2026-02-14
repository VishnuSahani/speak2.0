import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpoOrderEntry } from './ipo-order-entry';

describe('IpoOrderEntry', () => {
  let component: IpoOrderEntry;
  let fixture: ComponentFixture<IpoOrderEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpoOrderEntry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpoOrderEntry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
