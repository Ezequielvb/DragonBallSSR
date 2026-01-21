import { TestBed } from '@angular/core/testing';

import { Dragonballapi } from './dragonballapi';

describe('Dragonballapi', () => {
  let service: Dragonballapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dragonballapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
