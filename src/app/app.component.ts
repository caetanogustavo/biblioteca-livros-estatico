import { Component, OnInit } from '@angular/core';
import { Assunto, Autor, Livro, LivroApiService, LivroRequest } from './livro-api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  aba = 'livros';
  mensagem = '';

  autores: Autor[] = [];
  assuntos: Assunto[] = [];
  livros: Livro[] = [];

  autorForm: Autor = { nome: '' };
  assuntoForm: Assunto = { descricao: '' };
  livroForm: LivroRequest = this.novoLivro();
  valorFormatado = this.formatarMoeda(this.livroForm.valor);

  constructor(private livroApi: LivroApiService) {}

  ngOnInit(): void {
    this.carregarTudo();
  }

  carregarTudo(): void {
    this.livroApi.listarAutores().subscribe(dados => this.autores = dados);
    this.livroApi.listarAssuntos().subscribe(dados => this.assuntos = dados);
    this.livroApi.listarLivros().subscribe(dados => this.livros = dados);
  }

  salvarAutor(): void {
    this.livroApi.salvarAutor(this.autorForm).subscribe(() => {
      this.autorForm = { nome: '' };
      this.sucesso('Autor salvo com sucesso.');
    });
  }

  editarAutor(autor: Autor): void {
    this.autorForm = { ...autor };
    this.aba = 'autores';
  }

  removerAutor(id?: number): void {
    if (!id) {
      return;
    }
    this.livroApi.removerAutor(id).subscribe(() => this.sucesso('Autor removido com sucesso.'));
  }

  salvarAssunto(): void {
    this.livroApi.salvarAssunto(this.assuntoForm).subscribe(() => {
      this.assuntoForm = { descricao: '' };
      this.sucesso('Assunto salvo com sucesso.');
    });
  }

  editarAssunto(assunto: Assunto): void {
    this.assuntoForm = { ...assunto };
    this.aba = 'assuntos';
  }

  removerAssunto(id?: number): void {
    if (!id) {
      return;
    }
    this.livroApi.removerAssunto(id).subscribe(() => this.sucesso('Assunto removido com sucesso.'));
  }

  salvarLivro(): void {
    this.livroApi.salvarLivro(this.livroForm).subscribe(() => {
      this.livroForm = this.novoLivro();
      this.valorFormatado = this.formatarMoeda(this.livroForm.valor);
      this.sucesso('Livro salvo com sucesso.');
    });
  }

  editarLivro(livro: Livro): void {
    this.livroForm = {
      ...(this.novoLivro()),
      ...(livro as unknown as LivroRequest),
      autoresIds: livro.autores.map(autor => autor.codAu).filter((id): id is number => !!id),
      assuntosIds: livro.assuntos.map(assunto => assunto.codAs).filter((id): id is number => !!id)
    };
    (this.livroForm as LivroRequest & { codl?: number }).codl = livro.codl;
    this.valorFormatado = this.formatarMoeda(this.livroForm.valor);
    this.aba = 'livros';
  }

  atualizarValor(valor: string): void {
    const apenasDigitos = valor.replace(/\D/g, '');
    const valorNumerico = Number(apenasDigitos || '0') / 100;

    this.livroForm.valor = valorNumerico;
    this.valorFormatado = this.formatarMoeda(valorNumerico);
  }

  formatarValor(): void {
    this.valorFormatado = this.formatarMoeda(this.livroForm.valor);
  }

  permitirSomenteNumeros(event: KeyboardEvent): void {
    const teclasPermitidas = [
      'Backspace',
      'Delete',
      'Tab',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End'
    ];

    if (teclasPermitidas.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }

    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  removerLivro(id?: number): void {
    if (!id) {
      return;
    }
    this.livroApi.removerLivro(id).subscribe(() => this.sucesso('Livro removido com sucesso.'));
  }

  abrirRelatorio(): void {
    window.open(this.livroApi.urlRelatorioLivrosPorAutor(), '_blank');
  }

  nomesAutores(livro: Livro): string {
    return livro.autores.map(autor => autor.nome).join(', ');
  }

  nomesAssuntos(livro: Livro): string {
    return livro.assuntos.map(assunto => assunto.descricao).join(', ');
  }

  private novoLivro(): LivroRequest {
    return {
      titulo: '',
      editora: '',
      edicao: 1,
      anoPublicacao: '2026',
      valor: 0,
      autoresIds: [],
      assuntosIds: []
    };
  }

  private formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  private sucesso(mensagem: string): void {
    this.mensagem = mensagem;
    this.carregarTudo();
    setTimeout(() => this.mensagem = '', 9000);
  }
}
