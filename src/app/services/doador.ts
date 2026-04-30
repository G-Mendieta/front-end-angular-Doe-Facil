import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DoadorService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/doadores';

  listar() {
    return this.http.get<any[]>(this.apiUrl);
  }

  criar(doador: any) {
    return this.http.post<any>(this.apiUrl, doador);
  }
}.