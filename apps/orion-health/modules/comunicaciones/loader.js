// Migración de recursos móviles y escritorio: v=1.4.2 → v=1.4.5
(async()=>{
  try{
    let h=await fetch('./source.html',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.text()});
    h=h
      .replace(/src="orion-logo\.png"/g,'src="../../assets/brand/orion-comunicaciones.png"')
      .replace(/src="logo_orion_health_spa_oficial_azul\.png"/g,'src="../../assets/brand/orion-health.png"')
      .replace(/href="\.\.\/\.\.\/icons\/icon-192\.png"/g,'href="../../assets/icons/icon-192.png"')
      .replace(/(<input[^>]*id="dbToken"[^>]*value=")[^"]*(")/i,'$1$2')
      .replace(/type="text" id="dbToken"/g,'type="password" id="dbToken"')
      .replace(/id="dbToken" type="text"/g,'id="dbToken" type="password"')
      .replace(/localStorage/g,'sessionStorage')
      .replace(/\.\.\/\.\.\/sw\.js/g,'../../service-worker.js')
      .replace(/<script[^>]+xlsx@0\.18\.5[^>]*><\/script>/i,'')
      .replace(/const CACHE_TTL_MS = 10 \* 60 \* 1000;/,'const CACHE_TTL_MS = 4 * 60 * 60 * 1000;')
      .replace('</head>','<link rel="stylesheet" href="../../assets/shared/orion-identity-system-v140.css?v=1.4.5"><link rel="stylesheet" href="./responsive-fixes.css?v=1.4.6"><link rel="stylesheet" href="./mobile-v142.css?v=1.4.6"><link rel="stylesheet" href="./desktop-balance-v144r6.css?v=1.4.5"><link rel="stylesheet" href="./health-os-comunicaciones-v1.css?v=1"></head>')
      .replace('</body>',`<script>
(function(){
  const XLSX_URL='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
  let xlsxPromise=null;
  function ensureXlsx(){
    if(window.XLSX) return Promise.resolve(window.XLSX);
    if(xlsxPromise) return xlsxPromise;
    xlsxPromise=new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src=XLSX_URL;s.async=true;
      s.onload=()=>resolve(window.XLSX);
      s.onerror=()=>reject(new Error('No fue posible cargar la librería Excel.'));
      document.head.appendChild(s);
    });
    return xlsxPromise;
  }
  document.addEventListener('pointerdown',event=>{if(event.target&&event.target.id==='file')ensureXlsx().catch(()=>{});},true);
  document.addEventListener('change',async event=>{
    const input=event.target;
    if(!input||input.id!=='file'||!input.files||!input.files.length||window.XLSX)return;
    event.stopImmediatePropagation();
    try{await ensureXlsx();input.dispatchEvent(new Event('change',{bubbles:true}));}
    catch(error){alert('No fue posible habilitar la importación Excel. La base de Drive continúa disponible.');console.error(error);}
  },true);
})();
</script><script defer src="./google-drive-oauth-v1.js?v=1"></script><script src="../../assets/shared/session-config.js?v=5.7.17"></script><script src="../../assets/shared/communications-priority-layout.js?v=5.7.17"></script><script src="./audit-session-v1.js?v=1.4"></script></body>`);
    h=h.replace('</head>',`<link rel="stylesheet" href="../../assets/shared/health-os-design-tokens-v2.css?v=2.0"><link rel="stylesheet" href="../../assets/shared/health-os-ui-components-v2.css?v=2.0"><link rel="stylesheet" href="../../assets/shared/health-os-ux-modules-v2.css?v=2.0"><script>document.documentElement.classList.add('orion-ux-v2');document.documentElement.dataset.orionModule='comunicaciones';</script></head>`);
    h=h.replace('</head>','<link rel="stylesheet" href="./audit-session-v1.css?v=1.6"><link rel="stylesheet" href="./panel-ux-v1.css?v=1.1"></head>');
    h=h.replace('</head>','<link rel="stylesheet" href="./planificacion-qx-v1.css?v=1.0.0"></head>');
    // Planificacion QX: cargar después de document.close, sin depender de defer dentro de document.write.

    h=h.replace("Orion Comunicaciones Clínicas <span class=\"r\">®</span> — v5.7 PRO_BD","ORION Comunicaciones Clínicas <span class=\"r\">®</span> — V5.7.19");h=h.replace('</head>',"<link rel=\"stylesheet\" href=\"../../assets/shared/orion-module-refresh-v1.css?v=1.0.0\"><link rel=\"stylesheet\" href=\"../../assets/shared/orion-module-spaces-v2.css?v=2.0.0\"><script defer src=\"../../assets/shared/orion-module-refresh-v1.js?v=1.0.0\"></script>"+'</head>');document.open();document.write(h);document.close();
    // Un módulo cargado mediante document.write puede omitir la ejecución fiable de defer.
    // Inyección explícita, con versión de caché e indicador de fallo (sin afectar SAP/Google).
    const qxScript=document.createElement('script');
    qxScript.src='./planificacion-qx-v1.js?v=1.0.1';
    qxScript.async=true;
    qxScript.onload=()=>{
      try{
        window.ORION_QX_INIT?.();
        if(!document.getElementById('orionQxPanel')) console.error('Planificación QX: script cargado, formulario no montado');
      }catch(error){console.error('Planificación QX: error montando el formulario',error);}
    };
    qxScript.onerror=()=>{console.error('No se cargó Planificación QX');};
    document.body.appendChild(qxScript);
  }catch(e){document.body.textContent='No se pudo cargar ORION Comunicaciones Clínicas.';console.error(e);}
})();
