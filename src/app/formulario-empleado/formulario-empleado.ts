import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-empleado',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-empleado.html',
  styleUrl: './formulario-empleado.css',
})
export class FormularioEmpleado {
  
  nombre:string='';
  documento:string='';
  cargo:string='';
  salario:string='';

  lisEmpleado: any[]=[]

  guardar(){
    const empleado={
      nombre:this.nombre,
      documento:this.documento,
      cargo:this.cargo,
      salario:this.salario
    }
    this.lisEmpleado.push(empleado)
    console.log(this.lisEmpleado);
    
  }
}
