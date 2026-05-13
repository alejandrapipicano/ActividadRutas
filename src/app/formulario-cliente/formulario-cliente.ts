import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-cliente',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-cliente.html',
  styleUrl: './formulario-cliente.css',
})
export class FormularioCliente {

  nombre:string='';
  cedula:string='';
  direccion:string='';
  telefono:string='';

  lisCliente:any[]=[];

  guardar(){
    const cliente={
      nombre:this.nombre,
      cedula:this.cedula,
      direccion:this.direccion,
      telefono:this.telefono
    }
    this.lisCliente.push(cliente);
    console.log(this.lisCliente);
    
  }




  
}
