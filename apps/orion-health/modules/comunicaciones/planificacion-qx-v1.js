/* ORION Comunicaciones - Planificacion QX V1. Sin analisis radiografico automatico ni adjuntos automaticos. */
(function(){
'use strict';
var KEY='orion_comunicaciones_derivadores_v1';
var $=function(s){return document.querySelector(s)};
var teeth=['1.8','2.8','3.8','4.8'];
var findings=[['espacio','Espacio aparentemente insuficiente para erupcion'],['inclinacion','Inclinacion hacia segundo molar'],['horizontal','Posicion horizontal'],['incluido','Inclusion osea'],['parcial','Erupcion parcial'],['conducto','Proximidad aparente a conducto mandibular'],['seno','Proximidad aparente al seno maxilar'],['segundo','Posible compromiso del segundo molar'],['cbct','Requiere evaluacion CBCT']];
function clean(x,n){return String(x||'').trim().replace(/\s+/g,' ').slice(0,n||180)}
function directory(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(function(x){return x&&x.id&&x.name}).slice(0,150):[]}catch(e){return []}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,150)));return true}catch(e){return false}}
function option(value,label){var o=document.createElement('option');o.value=value;o.textContent=label;return o}
function describeFinding(x){var f=findings.find(function(y){return y[0]===x.key});var scope=x.scope;return f?f[1].toLowerCase()+(scope==='inferiores'?' en molares inferiores':scope==='superiores'?' en molares superiores':scope==='todas'?' en las piezas seleccionadas':scope?' en pieza '+scope:''):''}
function build(d){
 var lines=['Hola {{PACIENTE}}. ¿Como estas?'];
 if(d.procedure==='terceros'){
  var desc=d.teeth.length===4?'los cuatro terceros molares':d.teeth.length===1?'el tercer molar '+d.teeth[0]:d.teeth.length?'los terceros molares '+d.teeth.join(', '):'los terceros molares';
  lines.push('He revisado la evaluacion radiografica y se observa '+desc+(d.development==='no'?'':', '+d.development)+'.');
  if(d.findings.length)lines.push('Hallazgos seleccionados: '+d.findings.map(describeFinding).join('; ')+'.');
 }else lines.push('Segun la evaluacion clinica, se considera '+d.procedureLabel+'.');
 if(d.note)lines.push('Observacion clinica: '+d.note+'.');
 var names=d.providers.map(function(x){return x.name});
 var prov=names.join(', ').replace(/, ([^,]*)$/,' y $1');
 var why={ortodoncia:'en el contexto del tratamiento ortodoncico',quirurgica:'por indicacion quirurgica',sintomas:'por sintomas recurrentes',patologia:'por patologia asociada',preventiva:'como parte de una evaluacion preventiva'}[d.reason]||'segun la evaluacion clinica';
 if(prov)lines.push('De acuerdo con la indicacion de '+prov+', se propone el tratamiento '+why+'.');
 else lines.push('De acuerdo con nuestra evaluacion, se propone el tratamiento '+why+'.');
 if(d.mode==='detallado')lines.push('La indicacion definitiva y los examenes complementarios seran confirmados por el cirujano tras valorar los antecedentes clinicos e imagenologicos.');
 var docs=[];
 if(d.budget)docs.push('presupuesto tentativo');
 if(d.rx)docs.push('receta prequirurgica validada');
 if(d.instructions)docs.push('indicaciones prequirurgicas');
 if(docs.length)lines.push('Documentos preparados para entrega por separado: '+docs.join(', ')+'.');
 var duration=Math.min(480,Math.max(15,Number(d.duration)||60));
 var sessions=Math.min(5,Math.max(1,Number(d.sessions)||1));
 var center=d.center||'el centro de atencion',room=d.room||'pabellon ambulatorio';
 if(d.mode==='breve')lines.push('Para coordinar la cirugia, consulta en recepcion por la confirmacion del presupuesto, convenios, seguros y la reserva de '+room+' de '+duration+' minutos en '+center+'.');
 else lines.push('Para coordinar la cirugia en '+center+' ('+room+', '+duration+' minutos'+(sessions>1?', '+sessions+' sesiones':'')+'), acude a las ejecutivas de recepcion. Ellas confirmaran el presupuesto definitivo, beneficios y seguros, y la disponibilidad de pabellon.');
 if(d.minor)lines.push('Si eres menor de edad, debes gestionar la coordinacion con tu madre, padre o representante legal.');
 if(d.rx||d.instructions)lines.push('Revisa las indicaciones antes de la cirugia y confirma cualquier pauta farmacologica con tu profesional.');
 lines.push('Quedo atento a tus dudas.\n\nDr. Javier Espina Videla\nCirugia y Traumatologia Bucomaxilofacial');
 return lines.join('\n\n');
}
function init(){
 var tipo=$('#tipoMensaje'),message=$('#mensajeTipo');if(!tipo||!message||$('#orionQxPanel'))return;
 var p=document.createElement('section');p.id='orionQxPanel';p.className='orion-qx-panel';p.hidden=true;
 var markup=[
 '<div class="orion-qx-head"><strong>Planificacion quirurgica</strong><small>Evaluacion clinica · Mensaje editable</small></div>',
 '<div class="orion-qx-grid"><label>Procedimiento<select id="qxProcedure"><option value="terceros">Terceros molares</option><option value="exodoncia">Exodoncia</option><option value="implantes">Implantes</option><option value="regeneracion">Regeneracion osea</option><option value="seno">Elevacion de seno maxilar</option><option value="biopsia">Biopsia</option><option value="tejidos">Cirugia de tejidos blandos</option><option value="frenectomia">Frenectomia</option></select></label>',
 '<label>Motivo<select id="qxReason"><option value="ortodoncia">Indicacion ortodoncica</option><option value="quirurgica">Indicacion quirurgica</option><option value="sintomas">Sintomatologia recurrente</option><option value="patologia">Patologia asociada</option><option value="preventiva">Evaluacion preventiva</option></select></label></div>',
 '<details class="orion-qx-fold" open><summary>🩻 Hallazgos radiograficos · seleccion profesional</summary><div class="orion-qx-teeth" id="qxTeeth">',
 teeth.map(function(t){return '<label><input type="checkbox" value="'+t+'"> '+t+'</label>'}).join(''),'</div>',
 '<div class="orion-qx-grid"><label>Desarrollo<select id="qxDevelopment"><option value="no">Sin especificar</option><option value="en desarrollo radicular">En desarrollo radicular</option><option value="con formacion radicular completa">Formacion radicular completa</option><option value="en estadio de germen dentario">Germen dentario</option></select></label>',
 '<label>Hallazgos aplicados a<select id="qxScope"><option value="inferiores">Inferiores seleccionados</option><option value="superiores">Superiores seleccionados</option><option value="todas">Todas las piezas seleccionadas</option>',
 teeth.map(function(t){return '<option value="'+t+'">Pieza '+t+'</option>'}).join(''),'</select></label></div><div class="orion-qx-findings" id="qxFindings">',
 findings.map(function(f){return '<label><input type="checkbox" value="'+f[0]+'"> '+f[1]+'</label>'}).join(''),'</div>',
 '<label>Observaciones verificadas<textarea id="qxNote" rows="2" maxlength="500"></textarea></label></details>',
 '<details class="orion-qx-fold"><summary>👩‍⚕️ Derivadores · seleccionar varios</summary><div class="orion-qx-grid">',
 '<label>Profesionales guardados<select id="qxDirectory"><option value="">Seleccionar profesional</option></select></label>',
 '<button class="orion-qx-btn" type="button" id="qxAddProvider">Agregar derivador</button></div>',
 '<div class="orion-qx-providers" id="qxSelectedProviders" aria-live="polite">Sin derivadores seleccionados</div>',
 '<div class="orion-qx-grid"><label>Tratamiento<select id="qxTitle"><option>Dra.</option><option>Dr.</option><option>Prof.</option></select></label>',
 '<label>Nombre y apellidos<input id="qxProviderName" maxlength="90" autocomplete="off"></label>',
 '<label>Especialidad<input id="qxProviderSpecialty" maxlength="80" placeholder="Ortodoncia"></label>',
 '<label>Centro<input id="qxProviderCenter" maxlength="100" placeholder="Centro de atencion"></label></div>',
 '<button type="button" id="qxSaveProvider" class="orion-qx-btn">Guardar y seleccionar</button>',
 '<small>Solo guarda profesionales en este navegador; no almacena datos de pacientes.</small></details>',
 '<details class="orion-qx-fold" open><summary>🏥 Programacion y documentacion</summary>',
 '<div class="orion-qx-grid"><label>Centro<input id="qxCenter" value="IntegraMedica Tobalaba" maxlength="120"></label>',
 '<label>Ambiente<select id="qxRoom"><option>Pabellon Ambulatorio</option><option>Box Clinico</option><option>Otro ambiente</option></select></label>',
 '<label>Duracion (minutos)<input id="qxDuration" type="number" value="60" min="15" max="480" step="15"></label>',
 '<label>Sesiones<input id="qxSessions" type="number" value="1" min="1" max="5"></label>',
 '<label>Extension<select id="qxMode"><option value="estandar">Estandar</option><option value="breve">Breve</option><option value="detallado">Detallado</option></select></label></div>',
 '<div class="orion-qx-docs"><label><input id="qxBudget" type="checkbox"> Presupuesto disponible</label>',
 '<label><input id="qxRx" type="checkbox"> Receta prequirurgica validada</label>',
 '<label><input id="qxInstructions" type="checkbox"> Indicaciones disponibles</label>',
 '<label><input id="qxMinor" type="checkbox"> Paciente menor de edad</label></div>',
 '<small>Esta seleccion no adjunta archivos ni consulta ANX-E. Usa el flujo de adjuntos existente y confirma la informacion en recepcion.</small></details>',
 '<div class="orion-qx-actions"><label><input type="checkbox" id="qxValidated"> Confirmo hallazgos y antecedentes clinicos.</label>',
 '<button class="orion-qx-btn primary" id="qxGenerate" type="button">Generar mensaje</button>',
 '<span id="qxStatus" role="status" aria-live="polite"></span></div>'
 ].join('');
 p.innerHTML=markup;
 var mount=$('.orion-message-workspace .orion-message-supplement')||message;
 mount.parentNode.insertBefore(p,mount);
 var selected=[];
 function loadSelect(){
  var el=$('#qxDirectory'),old=el.value;el.replaceChildren(option('','Seleccionar profesional'));
  directory().forEach(function(x){el.add(option(x.id,x.name+(x.specialty?' · '+x.specialty:'')))});
  if([...el.options].some(function(x){return x.value===old}))el.value=old;
 }
 function renderProviders(){
  var el=$('#qxSelectedProviders');el.replaceChildren();
  var rows=directory().filter(function(x){return selected.includes(x.id)});
  if(!rows.length){el.textContent='Sin derivadores seleccionados';return}
  rows.forEach(function(x){
   var box=document.createElement('span');box.className='orion-qx-provider';box.append(document.createTextNode(x.name+(x.specialty?' · '+x.specialty:'')));
   var btn=document.createElement('button');btn.type='button';btn.textContent='×';btn.setAttribute('aria-label','Quitar '+x.name);
   btn.addEventListener('click',function(){selected=selected.filter(function(id){return id!==x.id});renderProviders()});
   box.append(btn);el.append(box);
  });
 }
 $('#qxAddProvider').addEventListener('click',function(){var id=$('#qxDirectory').value;if(id&&!selected.includes(id)){selected.push(id);renderProviders()}});
 $('#qxSaveProvider').addEventListener('click',function(){
  var name=clean($('#qxProviderName').value,90);if(name.length<3){$('#qxStatus').textContent='Ingresa nombre del profesional.';return}
  var title=$('#qxTitle').value,full=name.startsWith(title)?name:title+' '+name,rows=directory();
  var prior=rows.find(function(x){return x.name.toLowerCase()===full.toLowerCase()});
  var id=prior?prior.id:String(Date.now())+'-'+Math.random().toString(36).slice(2,7);
  rows=rows.filter(function(x){return x.id!==id});
  rows.push({id:id,name:full,specialty:clean($('#qxProviderSpecialty').value,80),center:clean($('#qxProviderCenter').value,100)});
  if(!save(rows)){$('#qxStatus').textContent='No fue posible guardar el directorio.';return}
  if(!selected.includes(id))selected.push(id);
  loadSelect();renderProviders();$('#qxProviderName').value='';$('#qxStatus').textContent='Derivador registrado.';
 });
 $('#qxGenerate').addEventListener('click',function(){
  if(!$('#qxValidated').checked){$('#qxStatus').textContent='Confirma la validacion profesional.';return}
  var checked=function(q){return [...document.querySelectorAll(q+':checked')].map(function(x){return x.value})};
  var pieces=checked('#qxTeeth input'),scope=$('#qxScope').value;
  var fs=checked('#qxFindings input').map(function(key){return {key:key,scope:scope}});
  if($('#qxProcedure').value==='terceros'&&!pieces.length){$('#qxStatus').textContent='Selecciona las piezas dentarias.';return}
  if(fs.length&&teeth.includes(scope)&&!pieces.includes(scope)){$('#qxStatus').textContent='Hallazgo asignado a pieza no seleccionada.';return}
  if(fs.length&&scope==='inferiores'&&!pieces.some(function(x){return x==='3.8'||x==='4.8'})){$('#qxStatus').textContent='Selecciona una pieza inferior.';return}
  if(fs.length&&scope==='superiores'&&!pieces.some(function(x){return x==='1.8'||x==='2.8'})){$('#qxStatus').textContent='Selecciona una pieza superior.';return}
  var names={terceros:'extraccion de terceros molares',exodoncia:'una exodoncia',implantes:'una cirugia implantologica',regeneracion:'una regeneracion osea',seno:'una elevacion de seno maxilar',biopsia:'una biopsia',tejidos:'una cirugia de tejidos blandos',frenectomia:'una frenectomia'};
  var d={procedure:$('#qxProcedure').value,procedureLabel:names[$('#qxProcedure').value],reason:$('#qxReason').value,
   teeth:pieces,development:$('#qxDevelopment').value,findings:fs,note:clean($('#qxNote').value,500),
   providers:directory().filter(function(x){return selected.includes(x.id)}),center:clean($('#qxCenter').value,120),room:$('#qxRoom').value,
   duration:$('#qxDuration').value,sessions:$('#qxSessions').value,mode:$('#qxMode').value,minor:$('#qxMinor').checked,
   budget:$('#qxBudget').checked,rx:$('#qxRx').checked,instructions:$('#qxInstructions').checked};
  message.value=build(d);message.dispatchEvent(new Event('input',{bubbles:true}));
  $('#qxStatus').textContent='Mensaje generado. Revisalo y adjunta los documentos en el flujo existente.';
 });
 function toggle(){p.hidden=tipo.value!=='planificacion_qx'}
 tipo.addEventListener('change',function(){selected=[];renderProviders();$('#qxValidated').checked=false;toggle()});
 loadSelect();renderProviders();toggle();
 window.ORION_QX_BUILD_MESSAGE=build;
}
// La fuente clínica se inyecta mediante document.write; el evento DOMContentLoaded
// puede haberse emitido antes de cargar el archivo externo. Intentar inmediatamente
// y repetir sin duplicar el panel gracias a la guarda por id.
window.ORION_QX_INIT=init;
init();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
setTimeout(init,50);
setTimeout(init,400);
})();