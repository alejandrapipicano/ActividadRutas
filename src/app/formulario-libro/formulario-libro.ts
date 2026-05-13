import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-libro',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-libro.html',
  styleUrl: './formulario-libro.css',
})
export class FormularioLibro {

  titulo:string='';
  autor:string='';
  anio:string='';
  editorial:string='';

  lisLibros:any[]=[];

  guardar(){
    const libro={
      titulo:this.titulo,
      autor:this.autor,
      anio:this.anio,
      editorial:this.editorial
    }
    this.lisLibros.push(libro);
    console.log(this.lisLibros);
    
  }
}
