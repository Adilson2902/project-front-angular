import { Component } from '@angular/core';
import { CadastroService } from 'src/service/cadastro.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'project-front';
  name = '';
  email = '';
  phone = '';
  sending = false;
  failed = false;
  message = '';

  constructor(private service: CadastroService) {}

  cadastrar(): void {
    if (this.sending) return;
    const phone = this.phone.trim();
    const digits = phone.replace(/\D/g, '');
    if (!this.name.trim() || !this.email.trim() || !/^[+()\d.\s-]+$/.test(phone) ||
        digits.length < 10 || digits.length > 15) {
      this.failed = true;
      this.message = 'Confira o nome, o e-mail e o telefone com DDD.';
      return;
    }
    this.sending = true;
    this.failed = false;
    this.message = '';
    this.service.cadastrar(this.name.trim(), this.email.trim(), phone).subscribe({
      next: () => {
        this.sending = false;
        this.message = 'Contato cadastrado com sucesso.';
        this.name = this.email = this.phone = '';
      },
      error: () => {
        this.sending = false;
        this.failed = true;
        this.message = 'Não foi possível cadastrar agora. Seus dados continuam no formulário.';
      }
    });
  }
}
