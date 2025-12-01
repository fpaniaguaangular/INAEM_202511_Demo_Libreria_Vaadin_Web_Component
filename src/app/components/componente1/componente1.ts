import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@vaadin/button';
import '@vaadin/confirm-dialog';

@Component({
  selector: 'app-componente1',
  imports: [],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Componente1 {
  public opened = false;

  abrirDialogo(){
    console.log('Abriendo diálogo...');
    this.opened=true;
  }
  onConfirm(){
    this.opened=false;
    console.log('OK');
  }
  onCancel(){
    this.opened=false;
    console.log('CANCEL');
  }

}
