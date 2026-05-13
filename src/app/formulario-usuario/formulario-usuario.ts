import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-formulario-usuario',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-usuario.html',
  styleUrl: './formulario-usuario.css',
})
export class FormularioUsuario {

  nombre:string='';
  apellido:string='';
  correo:string='';
  telefono:string='';

  lisUsuario:any[]=[];
  
  guardar(){
    const usuario ={
      nombre:this.nombre,
      apellido:this.apellido,
      correo:this.correo,
      telefono:this.telefono
    }
    this.lisUsuario.push(usuario);
    console.log(this.lisUsuario);
    
  }

}
