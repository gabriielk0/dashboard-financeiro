import { Component } from '@angular/core';
import { MensagemService } from '../services/mensagem';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [RouterOutlet, HomeComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,

})
export class HomeComponent {
  nome: string = "Gabriel";
  mensagem = ""

  constructor(private mensagemService: MensagemService) {}

  ngOnInit() {
    this.mensagem = this.mensagemService.getMensagem();
  }
}
