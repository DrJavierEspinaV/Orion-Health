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
function listNatural(items){
 return items.length<2?items.join(''):items.slice(0,-1).join(', ')+' y '+items[items.length-1];
}
function procedureSummary(d){
 const t=d.teeth||[];
 if(d.procedure==='terceros'){
  const desc=t.length===4?'los cuatro terceros molares (muelas del juicio)':t.length===1?'el tercer molar '+t[0]:'los terceros molares '+t.join(', ');
  const action=t.length===4?'la extracción de los cuatro terceros molares':t.length===1?'la extracción del tercer molar '+t[0]:'la extracción de los terceros molares '+t.join(', ');
  return {description:desc,action:action};
 }
 return {description:d.procedureLabel||'el procedimiento indicado',action:d.procedureLabel||'el procedimiento indicado'};
}
// Resumen agrupado para el paciente: deduplica las características y omite
// nomenclatura dental y ubicación por pieza. La validación individual permanece en el formulario.
function summarizeFindings(rows){
 const selected=new Set((Array.isArray(rows)?rows:[]).map(function(x){return x.key}));
 if(!selected.size)return '';
 const items=[];
 if(selected.has('inclinacion')&&selected.has('espacio')){
   items.push('inclinación hacia los molares vecinos y espacio aparentemente insuficiente para la erupción');
 }else{
   if(selected.has('inclinacion'))items.push('inclinación hacia los molares vecinos');
   if(selected.has('espacio'))items.push('espacio aparentemente insuficiente para la erupción');
 }
 if(selected.has('horizontal'))items.push('posición horizontal');
 if(selected.has('incluido'))items.push('inclusión ósea');
 if(selected.has('parcial'))items.push('erupción parcial');
 if(selected.has('conducto'))items.push('posible proximidad al conducto mandibular');
 if(selected.has('seno'))items.push('posible proximidad al seno maxilar');
 if(selected.has('segundo'))items.push('posible compromiso de los molares vecinos');
 const output=items.length?'En términos generales, los hallazgos incluyen '+listNatural(items)+'.':'';
 const further=selected.has('cbct')?'Se recomienda evaluar la necesidad de un CBCT complementario.':'';
 return [output,further].filter(Boolean).join(' ');
}
function radiographicText(d){
 if(d.procedure!=='terceros')return 'Según la evaluación clínica, se ha considerado '+(d.procedureLabel||'el procedimiento indicado')+'.';
 const p=procedureSummary(d);
 const dev=d.development&&d.development!=='no'?(d.development==='en desarrollo radicular'?', aún en desarrollo de sus raíces':', '+d.development):'';
 const sentences=['He revisado tu radiografía y se observa la presencia de '+p.description+dev+'.'];
 const summary=summarizeFindings(d.findings);
 if(summary)sentences.push(summary);
 return sentences.join('\n\n');
}
function build(d){
 const p=procedureSummary(d);
 const names=d.providers.map(x=>x.name);
 const hasProviders=names.length>0;
 const oneProvider=d.providers.length===1?d.providers[0]:null;
 const ortho=oneProvider&&/ortodon/i.test(oneProvider.specialty||'');
 const source=hasProviders?
  'De acuerdo con la indicación de '+listNatural(names)+(ortho?', tu ortodoncista':'')+', ':
  'De acuerdo con nuestra evaluación clínica y radiográfica, ';
 const reasonText={ortodoncia:'en el contexto del tratamiento ortodóncico',quirurgica:'según la indicación quirúrgica',sintomas:'por los síntomas recurrentes',patologia:'por la patología asociada',preventiva:'tras la evaluación preventiva'}[d.reason]||'según la evaluación clínica';
 const sessions=Math.min(5,Math.max(1,Number(d.sessions)||1));
 const proposed=source+'se propone '+p.action+' '+reasonText+(sessions===1?' en una sola sesión':', en '+sessions+' sesiones')+'.';
 const duration=Math.min(480,Math.max(15,Number(d.duration)||60));
 const center=d.center||'el centro de atención';
 const room=d.room||'Pabellón Ambulatorio';
 const booking='Para coordinar la cirugía, '+(d.minor?'debes acudir junto a tu apoderado':'debes dirigirte')+' a las ejecutivas de recepción del Centro Dental para confirmar el valor definitivo del presupuesto, revisar los seguros y convenios asociados y agendar conmigo '+(room==='Pabellón Ambulatorio'?'un Pabellón Ambulatorio':room)+' de '+duration+' minutos'+(sessions>1?', distribuidos en '+sessions+' sesiones':'')+' en '+center+'.';
 const docLines=[];
 if(d.budget)docLines.push('• Presupuesto tentativo de la cirugía.');
 if(d.rx)docLines.push('• Receta médica prequirúrgica.');
 if(d.instructions)docLines.push('• Indicaciones prequirúrgicas.');
 const docs=docLines.length?
  (d.attached?'📎 Te adjunto:':'📎 Documentos disponibles para entregar por separado:')+'\n'+docLines.join('\n'):
  '';
 const lines=['Hola {{PACIENTE}}. ¿Cómo estás?'];
 if(d.mode==='breve'){
  lines.push(proposed);
  if(docs)lines.push(docs);
  lines.push(booking);
 }else{
  lines.push(radiographicText(d));
  if(d.note)lines.push('Observación clínica: '+d.note+'.');
  lines.push(proposed);
  if(d.mode==='detallado')lines.push('La indicación definitiva y los exámenes complementarios se confirmarán según la evaluación clínica y radiográfica. En la consulta podrás resolver tus dudas sobre el procedimiento y su recuperación.');
  if(docs)lines.push(docs);
  lines.push('🏥 Agendamiento\n'+booking);
 }
 if(d.rx||d.instructions)lines.push('Recuerda revisar con anticipación la receta y las indicaciones prequirúrgicas disponibles y confirmar la pauta médica con tu profesional.');
 if(d.minor&&d.mode==='detallado')lines.push('Durante la coordinación y el procedimiento deberás contar con tu apoderado o representante legal.');
 lines.push('Quedo atento a cualquier consulta que tengas tú o tu familia.');
 lines.push('Dr. Javier Espina Videla\nCirujano Maxilofacial\n'+center);
 return lines.filter(Boolean).join('\n\n');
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
 '<label><input id="qxMinor" type="checkbox"> Paciente menor de edad</label>',
 '<label><input id="qxAttached" type="checkbox"> Confirmo que los documentos seleccionados ya están adjuntos o enlazados</label></div>',
 '<small>La opción «Te adjunto» exige confirmar el envío de los documentos por el mecanismo habitual. Esta selección no genera ni adjunta archivos ni consulta ANX-E.</small></details>',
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
   budget:$('#qxBudget').checked,rx:$('#qxRx').checked,instructions:$('#qxInstructions').checked,attached:$('#qxAttached').checked};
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