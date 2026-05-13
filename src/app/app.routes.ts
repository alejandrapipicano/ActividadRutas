import { Routes } from '@angular/router';
import { FormularioCitaMedica} from './formulario-cita-medica/formulario-cita-medica';
import { FormularioCliente } from './formulario-cliente/formulario-cliente';
import { FormularioContacto } from './formulario-contacto/formulario-contacto';
import { FormularioEmpleado} from './formulario-empleado/formulario-empleado';
import { FormularioEstudiante } from './formulario-estudiante/formulario-estudiante';
import { FormularioLibro } from './formulario-libro/formulario-libro';
import { FormularioMascota} from './formulario-mascota/formulario-mascota';
import { FormularioPedido } from './formulario-pedido/formulario-pedido';
import { FormularioProductos } from './formulario-productos/formulario-productos';
import { FormularioUsuario } from './formulario-usuario/formulario-usuario';


export const routes: Routes = [
    {path:'formulario-cita-medica',component:FormularioCitaMedica},
    {path:'formulario-cliente',component:FormularioCliente},
    {path:'formulario-contacto',component:FormularioContacto},
    {path:'formulario-empleado',component:FormularioEmpleado},
    {path:'formulario-estudiante',component:FormularioEstudiante},
    {path:'formulario-libro',component:FormularioLibro},
    {path:'formulario-mascota',component:FormularioMascota},
    {path:'formulario-pedido',component:FormularioPedido},
    {path:'formulario-productos',component:FormularioProductos},
    {path:'formulario-usuario',component:FormularioUsuario}


];
