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
 documento:string='';
 fecha:string='';
 hora:string='';
 especialidad: string='';

 lisMedicas:any[]=[];

 guardar(){
  const citas={
    nombre:this.nombre,
    documento:this.documento,
    fecha:this.fecha,
    hora:this.hora,
    especialidad:this.especialidad
  }
  this.lisMedicas.push(citas);
  console.log(this.lisMedicas);
  
 }

}
