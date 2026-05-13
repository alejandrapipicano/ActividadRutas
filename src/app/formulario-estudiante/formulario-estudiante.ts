import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-estudiante',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-estudiante.html',
  styleUrl: './formulario-estudiante.css',
})
export class FormularioEstudiante {
  
  nombre:string='';
  edad:string='';
  programa:string='';
  semestre:string='';

  lisEstudiante:any []=[];

  guardar(){
    const estudiante={
      nombre:this.nombre,
      edad:this.edad,
      programa:this.programa,
      semestre:this.semestre
    }
    this.lisEstudiante.push(estudiante);
    console.log(this.lisEstudiante);
    
  }

}
