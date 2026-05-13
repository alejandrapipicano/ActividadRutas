import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-pedido',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulario-pedido.html',
  styleUrl: './formulario-pedido.css',
})
export class FormularioPedido {

  cliente:string='';
  producto:string='';
  cantidad:string='';
  direccion:string='';
  
  lisPedidos:any[]=[]

  guardar(){
    const pedido={
      cliente:this.cliente,
      producto:this.producto,
      cantidad:this.cantidad,
      direccion:this.direccion
    }
    this.lisPedidos.push(pedido);
    console.log(this.lisPedidos);
    
  }
}
