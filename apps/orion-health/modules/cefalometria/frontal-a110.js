/* A110: registro axial y adquisición PNC-PA; no altera el motor de medición A109. */
(function(){
'use strict';
const fields={pnc:'Posición natural de cabeza',marker:'Marcador visual aproximado',vault:'Bóveda craneal completa',dens:'Región odontoidea visible',occlusion:'Condición oclusal registrada'};
const allowed=['UNREVIEWED','CONFIRMED','QUESTIONABLE','NOT_AVAILABLE'];
function normalize(q){const out={};for(const k of Object.keys(fields))out[k]=allowed.includes(q?.[k])?q[k]:'UNREVIEWED';return out}
const axial=[
['Br','Bregma frontal','Intersección anatómica de suturas coronal y sagital; identificar su proyección, no el vértice craneal.','0'],
['Od','Odontoides frontal','Centro del extremo superior identificable de la apófisis odontoides de C2.','0']];
for(const item of axial)if(!F100_CATALOG.some(x=>x[0]===item[0]))F100_CATALOG.push(item);
const order=['Br','Cg','Od','ANS','Me','ZR','ZL','ZAR','ZAL','LoR','LoL','NCR','NCL','JR','JL','CoR','CoL','AgR','AgL','U6R','U6L','L6R','L6L','U1m','L1m'];F100_CATALOG.sort((a,b)=>(order.includes(a[0])?order.indexOf(a[0]):999)-(order.includes(b[0])?order.indexOf(b[0]):999));
const guides={
Br:{region:'Bóveda craneal: proyección de la unión coronal–sagital.',steps:['Revise la inclusión de toda la bóveda.','Busque evidencia radiográfica de la intersección sutural.','Si no puede distinguirla, registre no identificable; no use el vértice como sustituto.'],avoid:'Vértice craneal, centro geométrico de la bóveda.',check:'No inferir desde Cg, Od, ANS o Me.',source:'Convención anatómica ORION provisional; reproducibilidad PA pendiente.'},
Od:{region:'Columna cervical superior, apófisis odontoides de C2.',steps:['Localice C2 y la región del atlas.','Distinga el extremo superior de la odontoides de las superposiciones.','Marque el centro de ese extremo solo si es identificable.'],avoid:'Arco anterior del atlas, centro del cuerpo de C2.',check:'No trasladar desde la lateral ni centrar por simetría.',source:'Convención ORION provisional; reproducibilidad PA pendiente.'}};
const oldGuide=f102Guide,oldSchematic=f102Schematic;
f102Guide=function(k){return guides[k]||oldGuide(k)};
f102Schematic=function(k){if(!guides[k])return oldSchematic(k);return '<p>Referencia radiográfica específica pendiente de validación. Utilice la guía anatómica y declare incertidumbre.</p>'};
const panel=document.createElement('div');panel.id='f110Acquisition';panel.innerHTML='<h4>Registro PNC-PA · A110</h4><p>Registro descriptivo; no certifica la posición ni la vertical verdadera.</p>';
const inputs={};
for(const [k,label] of Object.entries(fields)){const l=document.createElement('label');l.textContent=label;const select=document.createElement('select');for(const [v,t] of [['UNREVIEWED','Sin revisar'],['CONFIRMED','Confirmado'],['QUESTIONABLE','Dudoso'],['NOT_AVAILABLE','No disponible']]){const o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)}l.append(select);panel.append(l);inputs[k]=select;select.onchange=()=>{f100.acquisition=normalize(f100.acquisition);f100.acquisition[k]=select.value;f100Touch();f100Refresh()}}
const status=document.createElement('p');status.setAttribute('role','status');panel.append(status);f100El('Position').closest('label').after(panel);
const oldRefresh=f100Refresh;f100Refresh=function(...args){const r=oldRefresh(...args);const q=normalize(f100.acquisition);for(const k of Object.keys(inputs))inputs[k].value=q[k];status.textContent='Registro: '+Object.values(q).filter(v=>v!=='UNREVIEWED').length+'/5 revisados. '+(f100.projection==='PA'?'PA declarada.':'PA no confirmada.');const list=f100El('List');const buttons=[...list.querySelectorAll('button')];const keys=F100_CATALOG.map(x=>x[0]);const groups=[['Axial',['Br','Cg','Od','ANS','Me']],['Craneoorbitario',['ZR','ZL','ZAR','ZAL','LoR','LoL']],['Nasomaxilar',['NCR','NCL','JR','JL']],['Mandibular',['CoR','CoL','AgR','AgL']],['Dentario',['U6R','U6L','L6R','L6L','U1m','L1m']]];const used=new Set();for(const [name,ids] of groups){const h=document.createElement('div');h.textContent=name;h.style.cssText='font-weight:600;margin-top:8px';list.append(h);for(const id of ids){const b=buttons[keys.indexOf(id)];if(b){list.append(b);used.add(id)}}}for(const [i,k] of keys.entries())if(!used.has(k)&&buttons[i])list.append(buttons[i]);return r};
const oldLoad=f100Load;f100Load=function(q){const r=oldLoad(q);f100.acquisition=normalize(q?.schema==='orion.frontal.pa/1.0'?q.acquisition:null);f100Refresh();return r};ORION_FRONTAL.load=f100Load;
const oldPayload=studyPayload;studyPayload=function(...args){const p=oldPayload(...args);if(p.method_inputs?.frontal_pa)p.method_inputs.frontal_pa.acquisition=normalize(f100.acquisition);return p};
const oldSig=a83Signature;a83Signature=function(){return oldSig()+JSON.stringify(normalize(f100.acquisition))};
window.ORION_A110={normalizeAcquisition:normalize,version:'A110'};
f100Refresh();document.title='ORION Craniofacial A110 · Registro frontal';
})();
