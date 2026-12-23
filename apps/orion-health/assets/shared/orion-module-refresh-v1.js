/* ORION Clinical OS · Module Refresh V1
 * Progressive visual enhancement. Does not replace forms, patient state, clinical scripts or print DOM.
 * Module-specific navigation points to real existing controls and sections.
 */
(function(){
'use strict';
const moduleId=document.documentElement.dataset.orionModule||'';
const definitions={
 comunicaciones:{
  name:'Comunicaciones Clínicas',eyebrow:'ORION COMUNICACIONES CLÍNICAS',
  description:'Gestión de citas, mensajes y coordinación con pacientes',
  art:'comunicaciones',
  links:[['Agenda','#orionPatientPriorityControls'],['Mensajes','.orion-message-workspace'],['WhatsApp manual','#whatsappManualCard'],['Seguimiento','#orionAgendaFeedback']]
 },
 cmf:{
  name:'Clínico CMF',eyebrow:'ORION CLÍNICO CMF',
  description:'Recetas, indicaciones y documentación clínica maxilofacial',
  art:'cmf',
  links:[['Paciente','#cmfPatientCard'],['Receta / documentos','#cmfDocumentOptions'],['Indicaciones','#cmfClinicalContent'],['Vista previa','#orionPrintPreviewPane']]
 },
 insumos:{
  name:'Insumos',eyebrow:'ORION INSUMOS',
  description:'Gestión de insumos, biomateriales y solicitudes de pabellón',
  art:'insumos',
  links:[['Procedimiento','main > section'],['Catálogo','#chips'],['Estado de carga','#jsStatus']]
 },
 odontopediatria:{
  name:'Odontopediatría',eyebrow:'ORION ODONTOPEDIATRÍA',
  description:'Atención y seguimiento clínico de pacientes pediátricos',
  art:'odontopediatria',
  links:[['Mensajería','#tabMensajeria'],['Ingreso paciente','#tabIngreso'],['Dashboard','#tabDashboard'],['Pacientes','#resultadosCard']]
 }
};
const cfg=definitions[moduleId];
if(!cfg)return;
let started=false;
function el(tag,classes,text){
  const x=document.createElement(tag);
  if(classes)x.className=classes;
  if(text)x.textContent=text;
  return x;
}
function makeShortcut(label,selector){
  const b=el('button','orh-refresh-shortcut',label);
  b.type='button';
  b.addEventListener('click',()=>{
    const target=document.querySelector(selector);
    if(!target)return;
    if(target.matches('button,[role="tab"]'))target.click();
    else target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    for(const button of document.querySelectorAll('.orh-refresh-shortcut'))button.classList.toggle('active',button===b);
  });
  return b;
}
function start(){
 if(started||!document.body)return;started=true;
 document.body.classList.add('orh-module-refresh','orh-module-'+moduleId);
 // No alter existing DOM structure or the scripts' query selectors.
 const bar=el('div','orh-refresh-topbar');
 bar.setAttribute('role','banner');
 const logo=document.createElement('img');
 logo.src='../../assets/brand/orion-health.png';logo.alt='ORION Health';logo.loading='lazy';
 const brand=el('div','orh-refresh-brand');
 brand.append(el('strong','', 'ORION Dental App®'),el('small','', 'Unidad tecnológica · ORION Health Clinical OS'));
 const identity=el('span','orh-refresh-os','ORION Health  |  Clinical OS');
 bar.append(logo,brand,identity);
 const hero=el('section','orh-refresh-hero orh-refresh-art-'+cfg.art);
 hero.setAttribute('aria-label',cfg.name);
 const titleArea=el('div','orh-refresh-hero-copy');
 titleArea.append(el('span','orh-refresh-eyebrow',cfg.eyebrow),el('h2','',cfg.name),el('p','',cfg.description));
 const artwork=el('div','orh-refresh-hero-art');
 artwork.setAttribute('aria-hidden','true');
 hero.append(titleArea,artwork);
 const nav=el('nav','orh-refresh-nav');
 nav.setAttribute('aria-label','Accesos del módulo');
 nav.append(el('span','orh-refresh-nav-heading','Secciones'));
 cfg.links.forEach(([label,selector])=>nav.append(makeShortcut(label,selector)));
 const rail=el('aside','orh-refresh-rail');
 rail.setAttribute('aria-label','Navegación rápida de ORION');
 const railHeading=el('div','orh-refresh-rail-heading');
 railHeading.append(el('strong','',cfg.name),el('small','','Accesos rápidos'));
 rail.append(railHeading);
 cfg.links.forEach(([label,selector])=>rail.append(makeShortcut(label,selector)));
 const main=document.querySelector('main');
 const originalHeader=document.querySelector('body > header, body > .topbar');
 document.body.insertBefore(bar,document.body.firstChild);
 document.body.insertBefore(rail,bar.nextSibling);
 if(moduleId==='odontopediatria'){
   const top=document.querySelector('body > .topbar');
   if(top){top.insertAdjacentElement('beforebegin',hero);top.insertAdjacentElement('afterend',nav);}
   else {bar.insertAdjacentElement('afterend',hero);hero.insertAdjacentElement('afterend',nav);}
 }else if(originalHeader){
   originalHeader.insertAdjacentElement('afterend',hero);
   hero.insertAdjacentElement('afterend',nav);
 }else if(main){
   main.insertAdjacentElement('beforebegin',hero);hero.insertAdjacentElement('afterend',nav);
 }else {bar.insertAdjacentElement('afterend',hero);hero.insertAdjacentElement('afterend',nav);}
 // Add stable anchors without replacing any clinical controls.
 if(moduleId==='insumos'){
   const section=document.querySelector('main > section');
   if(section && !section.id)section.id='orh-insumos-main-section';
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
})();