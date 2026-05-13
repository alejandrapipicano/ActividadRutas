import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-contacto',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-contacto.html',
  styleUrl: './formulario-contacto.css',
})
export class FormularioContacto {

  nombre:string='';
  correo:string='';
  asunto:string='';
  mensaje:string='';

  liscontacto:any[]=[];
  
  guardar(){
    const contacto={
      nombre:this.nombre,
      correo:this.correo,
      asunto:this.asunto,
      mensaje:this.mensaje
    }
    this.liscontacto.push(contacto)
    console.log(this.liscontacto);
    
  }
}
