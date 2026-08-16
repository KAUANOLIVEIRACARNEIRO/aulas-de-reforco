import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-servicos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './servicos.html',
  styleUrl: './servicos.scss'
})
export class ServicosPage {
  services: ServiceItem[] = [
    {
      title: 'Aulas de Reforço Escolar',
      description:
        'Acompanhamento para auxiliar alunos que possuem dificuldades em conteúdos escolares e desejam melhorar seu desempenho.'
    },
    {
      title: 'Aulas Particulares',
      description:
        'Aulas individuais e personalizadas, focadas nas necessidades específicas de cada aluno.'
    },
    {
      title: 'Atendimento em Domicílio',
      description:
        'Mais comodidade para alunos e responsáveis, com possibilidade de atendimento na residência.'
    },
    {
      title: 'Acompanhamento Educacional',
      description:
        'Suporte para organização dos estudos, revisão de conteúdos e desenvolvimento do aprendizado.'
    }
  ];

  getServiceLink(title: string): string {
    const text = `Olá Mayra, quero mais informações sobre o serviço de ${title}.`;
    return `https://wa.me/5561999088328?text=${encodeURIComponent(text)}`;
  }
}
