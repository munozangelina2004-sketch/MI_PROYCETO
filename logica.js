// Versión 1: demostración inicial, sin controles de duplicidad ni validación completa.
const citas=JSON.parse(localStorage.getItem('citasV1')||'[]');
const mensajes=JSON.parse(localStorage.getItem('mensajesV1')||'[]');
const $=id=>document.getElementById(id);
function dibujar(){ $('listaCitas').innerHTML=''; citas.forEach(c=>{const li=document.createElement('li');li.textContent=`${c.nombre} · ${c.fecha} ${c.hora} · ${c.departamento}`;$('listaCitas').append(li)});$('listaMensajes').innerHTML='';mensajes.forEach(m=>{const li=document.createElement('li');li.textContent=`${m.remitente} · ${m.canal}: ${m.mensaje}`;$('listaMensajes').append(li)})}
$('formCita').addEventListener('submit',e=>{e.preventDefault();citas.push({nombre:$('nombre').value,fecha:$('fecha').value,hora:$('hora').value,departamento:$('departamento').value});localStorage.setItem('citasV1',JSON.stringify(citas));$('estadoCita').textContent='Cita guardada';dibujar()});
$('formMensaje').addEventListener('submit',e=>{e.preventDefault();mensajes.push({remitente:$('remitente').value,canal:$('canal').value,mensaje:$('mensaje').value});localStorage.setItem('mensajesV1',JSON.stringify(mensajes));$('estadoMensaje').textContent='Comunicación guardada';dibujar()});dibujar();
