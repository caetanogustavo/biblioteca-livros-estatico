import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Autor {
  codAu?: number;
  nome: string;
}

export interface Assunto {
  codAs?: number;
  descricao: string;
}

export interface Livro {
  codl?: number;
  titulo: string;
  editora: string;
  edicao: number;
  anoPublicacao: string;
  valor: number;
  autores: Autor[];
  assuntos: Assunto[];
}

export interface LivroRequest {
  titulo: string;
  editora: string;
  edicao: number;
  anoPublicacao: string;
  valor: number;
  autoresIds: number[];
  assuntosIds: number[];
}

@Injectable({
  providedIn: 'root'
})
export class LivroApiService {
  private readonly api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  listarAutores() {
    return this.http.get<Autor[]>(`${this.api}/autores`);
  }

  salvarAutor(autor: Autor) {
    return autor.codAu
      ? this.http.put<Autor>(`${this.api}/autores/${autor.codAu}`, autor)
      : this.http.post<Autor>(`${this.api}/autores`, autor);
  }

  removerAutor(id: number) {
    return this.http.delete(`${this.api}/autores/${id}`);
  }

  listarAssuntos() {
    return this.http.get<Assunto[]>(`${this.api}/assuntos`);
  }

  salvarAssunto(assunto: Assunto) {
    return assunto.codAs
      ? this.http.put<Assunto>(`${this.api}/assuntos/${assunto.codAs}`, assunto)
      : this.http.post<Assunto>(`${this.api}/assuntos`, assunto);
  }

  removerAssunto(id: number) {
    return this.http.delete(`${this.api}/assuntos/${id}`);
  }

  listarLivros() {
    return this.http.get<Livro[]>(`${this.api}/livros`);
  }

  salvarLivro(livro: LivroRequest & { codl?: number }) {
    return livro.codl
      ? this.http.put<Livro>(`${this.api}/livros/${livro.codl}`, livro)
      : this.http.post<Livro>(`${this.api}/livros`, livro);
  }

  removerLivro(id: number) {
    return this.http.delete(`${this.api}/livros/${id}`);
  }

  urlRelatorioLivrosPorAutor(): string {
    return `${this.api}/relatorios/livros-por-autor`;
  }
}
