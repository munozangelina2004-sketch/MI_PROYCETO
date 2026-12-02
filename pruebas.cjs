const assert=require('node:assert/strict');const {test}=require('node:test');const c=require('./core.js');const ahora=new Date('2026-12-02T10:00:00');const base={nombre:'Ana López',fecha:'2027-01-15',hora:'10:30',departamento:'Secretaría'};
test('RF1: permite cita completa futura',()=>assert.equal(c.validarCita(base,[],ahora).ok,true));
test('RF2: rechaza nombre vacío',()=>assert.equal(c.validarCita({...base,nombre:''},[],ahora).ok,false));
test('RF3: rechaza duplicidad de departamento, fecha y hora',()=>assert.equal(c.validarCita(base,[base],ahora).ok,false));
test('RF4: rechaza fecha anterior',()=>assert.equal(c.validarCita({...base,fecha:'2026-01-01'},[],ahora).ok,false));
test('RF5: permite otra cita simultánea en otro departamento',()=>assert.equal(c.validarCita({...base,departamento:'Administración'},[base],ahora).ok,true));
test('RF6: valida comunicación sin mensaje',()=>assert.equal(c.validarMensaje({remitente:'Ana',canal:'Llamada',mensaje:''}).ok,false));
test('RF7: registra comunicación pendiente',()=>assert.equal(c.validarMensaje({remitente:'Ana',canal:'Correo',mensaje:'Confirmar turno'}).valor.estado,'Pendiente'));
test('RF8: cambia a atendido',()=>assert.equal(c.cambiarEstado({estado:'Pendiente'}).estado,'Atendido'));
