import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-formulario-mascota',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-mascota.html',
  styleUrl: './formulario-mascota.css',
})
export class FormularioMascota {
  nombre:string='';
  tipo:string='';
  edad:string='';
  mascota:string='';

  lisMascota:any[]=[]

  guardar(){
    const mascot={
      nombre:this.nombre,
      tipo:this.tipo,
      edad:this.edad,
      mascota:this.mascota
    }
    this.lisMascota.push(mascot);
    console.log(this.lisMascota);
    
  }
}
