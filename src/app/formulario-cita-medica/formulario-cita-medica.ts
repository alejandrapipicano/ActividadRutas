import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-cita-medica',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-cita-medica.html',
  styleUrl: './formulario-cita-medica.css',
})
export class FormularioCitaMedica {

 nombre:string='';
 apellido:string='';
 correo:string='';
 telefono:string='';

 lisMedicas:any[]=[];

 guardar(){
  const citas={
    nombre:this.nombre,
    apellido:this.apellido,
    correo:this.correo,
    telefono:this.telefono
  }
  this.lisMedicas.push(citas);
  console.log(this.lisMedicas);
  
 }

}
