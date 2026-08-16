import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

type ContactForm = FormGroup<{
  nome: FormControl<string>;
  telefone: FormControl<string>;
  email: FormControl<string>;
  mensagem: FormControl<string>;
}>;

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.scss'
})
export class ContatoPage {
  contactForm: ContactForm = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    telefone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    mensagem: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] })
  });

  constructor(private readonly toastr: ToastrService) {}

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.toastr.error('Por favor, preencha todos os campos corretamente!', 'Formulário Inválido');
      return;
    }

    const formValue = this.contactForm.getRawValue();
    const message = encodeURIComponent(
      `Olá Mayra, meu nome é ${formValue.nome}.\n\nTelefone: ${formValue.telefone}\nE-mail: ${formValue.email}\n\nMensagem: ${formValue.mensagem}`
    );

    this.toastr.success('Mensagem enviada com sucesso! Redirecionando para WhatsApp...', 'Sucesso');
    
    setTimeout(() => {
      window.open(`https://wa.me/5561999088328?text=${message}`, '_blank', 'noopener,noreferrer');
      this.contactForm.reset();
    }, 1500);
  }
}
