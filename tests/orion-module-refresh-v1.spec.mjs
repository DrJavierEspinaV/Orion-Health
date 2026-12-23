import { test, expect } from '@playwright/test';

const modules=[
 ['comunicaciones','Comunicaciones Clínicas','orh-module-comunicaciones'],
 ['cmf','Clínico CMF','orh-module-cmf'],
 ['insumos','Insumos','orh-module-insumos'],
 ['odontopediatria','Odontopediatría','orh-module-odontopediatria']
];
for(const [module,title,bodyClass] of modules){
 test('Clinical OS refresh: '+module+' conserva controles funcionales',async({page})=>{
   await page.goto('/apps/orion-health/modules/'+module+'/index.html',{waitUntil:'domcontentloaded'});
   await expect(page.locator('body')).toHaveClass(new RegExp(bodyClass),{timeout:35000});
   await expect(page.locator('.orh-refresh-topbar')).toBeVisible();
   await expect(page.locator('.orh-refresh-hero')).toContainText(title);
   await expect(page.locator('.orh-refresh-nav .orh-refresh-shortcut').first()).toBeVisible();
   const noOverflow=await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+4);
   expect(noOverflow).toBe(true);
   if(module==='cmf'){
     await expect(page.locator('#cmfClearForm')).toBeVisible();
     await expect(page.locator('#receta')).toBeAttached();
     await expect(page.locator('#indicaciones')).toBeAttached();
   }
   if(module==='comunicaciones'){
     await expect(page.locator('#tipoMensaje')).toBeAttached();
     await expect(page.locator('#whatsappManualCard')).toBeAttached();
   }
   if(module==='insumos'){
     await expect(page.locator('#jsStatus')).toBeAttached();
     await expect(page.locator('#nombre')).toBeAttached();
   }
   if(module==='odontopediatria'){
     await expect(page.locator('#tabMensajeria')).toBeAttached();
     await expect(page.locator('#tabIngreso')).toBeAttached();
   }
 });
}
test('CMF: controles de edición no se ocultan por el refresh',async({page})=>{
 await page.goto('/apps/orion-health/modules/cmf/index.html',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#cmfClearForm')).toBeVisible({timeout:35000});
 await page.locator('#p_nombre').fill('PACIENTE DE PRUEBA');
 await expect(page.locator('#p_nombre')).toHaveValue('PACIENTE DE PRUEBA');
 await page.locator('.orh-refresh-nav .orh-refresh-shortcut').first().click();
 await expect(page.locator('#p_nombre')).toHaveValue('PACIENTE DE PRUEBA');
});
test('Refresh no agrega elementos en impresión',async({page})=>{
 await page.goto('/apps/orion-health/modules/cmf/index.html',{waitUntil:'domcontentloaded'});
 await expect(page.locator('.orh-refresh-hero')).toBeAttached({timeout:35000});
 await page.emulateMedia({media:'print'});
 await expect(page.locator('.orh-refresh-topbar')).toBeHidden();
 await expect(page.locator('.orh-refresh-hero')).toBeHidden();
 await expect(page.locator('.orh-refresh-nav')).toBeHidden();
});
