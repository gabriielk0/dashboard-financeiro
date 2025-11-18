import { TestBed } from '@angular/core/testing';

import { MensagemService } from './mensagem';

describe('Mensagem', () => {
  let service: MensagemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MensagemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
