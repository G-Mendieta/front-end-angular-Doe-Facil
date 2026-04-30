import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class InstituicaoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/instituicoes';

  listar() {
    return this.http.get<any[]>(this.apiUrl);
  }

  criar(instituicao: any) {
    return this.http.post<any>(this.apiUrl, instituicao);
  }
}