import { TestBed } from '@angular/core/testing';

import { PhillipsServices } from './phillips-services';

describe('PhillipsServices', () => {
  let service: PhillipsServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhillipsServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
