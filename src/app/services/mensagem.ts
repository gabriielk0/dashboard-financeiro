import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MensagemService {
  getMensagem(){
    return "Olá! Esta mensagem veio do serviço";
  }

}
