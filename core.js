// Lógica de validación independiente del navegador y apta para pruebas con Node.js.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.ReceptionCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function validarCita(cita,existentes,ahora){
 const nombre=String(cita.nombre||'').trim();
 if(nombre.length<2)return {ok:false,error:'Escribe el nombre del cliente (mínimo 2 caracteres).'};
 if(!/^\d{4}-\d{2}-\d{2}$/.test(cita.fecha||'')||!/^\d{2}:\d{2}$/.test(cita.hora||''))return {ok:false,error:'Selecciona una fecha y hora válidas.'};
 const fechaHora=new Date(cita.fecha+'T'+cita.hora+':00');
 if(Number.isNaN(fechaHora.getTime())||fechaHora.getFullYear()!==Number(cita.fecha.slice(0,4))||fechaHora.getMonth()+1!==Number(cita.fecha.slice(5,7))||fechaHora.getDate()!==Number(cita.fecha.slice(8,10)))return {ok:false,error:'La fecha es inválida.'};
 if(fechaHora<=ahora)return {ok:false,error:'La cita debe programarse para una fecha futura.'};
 if(!['Administración','Atención al cliente','Secretaría'].includes(cita.departamento))return {ok:false,error:'Selecciona un departamento.'};
 if(existentes.some(x=>x.fecha===cita.fecha&&x.hora===cita.hora&&x.departamento===cita.departamento))return {ok:false,error:'Ese departamento ya tiene una cita en la fecha y hora seleccionadas.'};
 return {ok:true,valor:{nombre,fecha:cita.fecha,hora:cita.hora,departamento:cita.departamento}};
}
function validarMensaje(m){const remitente=String(m.remitente||'').trim();const mensaje=String(m.mensaje||'').trim();if(remitente.length<2)return {ok:false,error:'Indica quién se comunica.'};if(mensaje.length<5)return {ok:false,error:'Escribe un mensaje de al menos 5 caracteres.'};if(!['Llamada','Correo','Mensajería'].includes(m.canal))return {ok:false,error:'Canal inválido.'};return {ok:true,valor:{remitente,mensaje,canal:m.canal,estado:'Pendiente'}};}
function cambiarEstado(m){return {...m,estado:m.estado==='Pendiente'?'Atendido':'Pendiente'};}
return {validarCita,validarMensaje,cambiarEstado};});
