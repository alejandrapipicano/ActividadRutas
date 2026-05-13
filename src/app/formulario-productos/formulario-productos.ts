import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-productos',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-productos.html',
  styleUrl: './formulario-productos.css',
})
export class FormularioProductos {  
  
  nombre:string='';
  precio:string='';
  cantidad:string='';
  categoria:string='';

  lisProductos:any[]=[]

  guardar(){
    const prducto={
      nombre:this.nombre,
      precio:this.precio,
      cantidad:this.cantidad,
      categoria:this.categoria
    }
    this.lisProductos.push(prducto)
    console.log(this.lisProductos);
    
  }}
