// Versión 3: control de citas, validación de mensajes y seguimiento de comunicaciones.
const $=id=>document.getElementById(id);
function leer(k){try{const d=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(d)?d:[]}catch{return []}}
const citas=leer('citasV2'), mensajes=leer('mensajesV2');
if (localStorage.getItem('mensajesV2') === null) {
  mensajes.push(...leer('mensajesV1').map(mensaje => ({...mensaje, estado: 'Pendiente'})));
  localStorage.setItem('mensajesV2', JSON.stringify(mensajes));
}
function aviso(id,texto,ok){$(id).textContent=texto;$(id).className='msg '+(ok?'ok':'error')}
function dibujar(){
 $('listaCitas').replaceChildren();citas.forEach(c=>{const li=document.createElement('li');li.textContent=`${c.nombre} · ${c.fecha} ${c.hora} · ${c.departamento}`;$('listaCitas').append(li)});
 $('listaMensajes').replaceChildren();mensajes.forEach((m,i)=>{const li=document.createElement('li');const texto=document.createElement('span');texto.textContent=`${m.remitente} · ${m.canal}: ${m.mensaje} — ${m.estado} `;const boton=document.createElement('button');boton.type='button';boton.textContent=m.estado==='Pendiente'?'Marcar atendido':'Volver a pendiente';boton.style.maxWidth='180px';boton.addEventListener('click',()=>{mensajes[i]=ReceptionCore.cambiarEstado(m);localStorage.setItem('mensajesV2',JSON.stringify(mensajes));dibujar()});li.append(texto,boton);$('listaMensajes').append(li)});
}
$('formCita').addEventListener('submit',e=>{e.preventDefault();const r=ReceptionCore.validarCita({nombre:$('nombre').value,fecha:$('fecha').value,hora:$('hora').value,departamento:$('departamento').value},citas,new Date());if(!r.ok)return aviso('estadoCita',r.error,false);citas.push(r.valor);localStorage.setItem('citasV2',JSON.stringify(citas));$('formCita').reset();aviso('estadoCita','Cita registrada correctamente.',true);dibujar()});
$('formMensaje').addEventListener('submit',e=>{e.preventDefault();const r=ReceptionCore.validarMensaje({remitente:$('remitente').value,canal:$('canal').value,mensaje:$('mensaje').value});if(!r.ok)return aviso('estadoMensaje',r.error,false);mensajes.push(r.valor);localStorage.setItem('mensajesV2',JSON.stringify(mensajes));$('formMensaje').reset();aviso('estadoMensaje','Comunicación guardada como Pendiente.',true);dibujar()});dibujar();
