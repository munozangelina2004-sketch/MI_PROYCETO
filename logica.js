// Versión 2: validación de citas y control de duplicados.
const $=id=>document.getElementById(id);
function leer(k){try{const d=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(d)?d:[]}catch{return []}}
const citas=leer('citasV2'), mensajes=leer('mensajesV1');
function aviso(id,texto,ok){$(id).textContent=texto;$(id).className='msg '+(ok?'ok':'error')}
function dibujar(){
 $('listaCitas').replaceChildren();citas.forEach(c=>{const li=document.createElement('li');li.textContent=`${c.nombre} · ${c.fecha} ${c.hora} · ${c.departamento}`;$('listaCitas').append(li)});
 $('listaMensajes').innerHTML='';mensajes.forEach(m=>{const li=document.createElement('li');li.textContent=`${m.remitente} · ${m.canal}: ${m.mensaje}`;$('listaMensajes').append(li)})
}
$('formCita').addEventListener('submit',e=>{e.preventDefault();const r=ReceptionCore.validarCita({nombre:$('nombre').value,fecha:$('fecha').value,hora:$('hora').value,departamento:$('departamento').value},citas,new Date());if(!r.ok)return aviso('estadoCita',r.error,false);citas.push(r.valor);localStorage.setItem('citasV2',JSON.stringify(citas));$('formCita').reset();aviso('estadoCita','Cita registrada correctamente.',true);dibujar()});
$('formMensaje').addEventListener('submit',e=>{e.preventDefault();mensajes.push({remitente:$('remitente').value,canal:$('canal').value,mensaje:$('mensaje').value});localStorage.setItem('mensajesV1',JSON.stringify(mensajes));$('estadoMensaje').textContent='Comunicación guardada';dibujar()});dibujar();
