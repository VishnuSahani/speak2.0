import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpoOrderbook } from './ipo-orderbook';

describe('IpoOrderbook', () => {
  let component: IpoOrderbook;
  let fixture: ComponentFixture<IpoOrderbook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpoOrderbook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpoOrderbook);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
