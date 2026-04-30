import { TestBed } from '@angular/core/testing';
import { AlimentoService } from './alimento'; // ou './alimento.service' dependendo do nome do arquivo

describe('AlimentoService', () => {
  let service: AlimentoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlimentoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});