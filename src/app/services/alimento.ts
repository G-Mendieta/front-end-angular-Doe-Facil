import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AlimentoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/alimentos';

  listar() {
    return this.http.get<any[]>(this.apiUrl);
  }

  criar(alimento: any) {
    return this.http.post<any>(this.apiUrl, alimento);
  }
}