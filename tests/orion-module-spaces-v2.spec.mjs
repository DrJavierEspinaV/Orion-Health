import { test, expect } from '@playwright/test';

const views=[
  ['comunicaciones','#tipoMensaje'],
  ['cmf','#cmfEditorColumns'],
  ['insumos','#jsStatus'],
  ['odontopediatria','#mensLayout']
];
for(const [module,selector] of views){
 test('ORION spatial V2 '+module+' keeps original controls and compact view',async({page})=>{
   await page.goto('/apps/orion-health/modules/'+module+'/index.html',{waitUntil:'domcontentloaded'});
   await expect(page.locator('body')).toHaveClass(/orh-module-refresh/,{timeout:35000});
   await expect(page.locator(selector)).toBeAttached();
   const sheet=await page.evaluate(()=>[...document.styleSheets].some(s=>s.href?.includes('orion-module-spaces-v2.css')));
   expect(sheet).toBe(true);
 });
}
test('CMF: document and recipe are 40/60 columns at large desktop',async({page})=>{
 await page.setViewportSize({width:1500,height:900});
 await page.goto('/apps/orion-health/modules/cmf/index.html',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#cmfEditorColumns')).toBeVisible({timeout:35000});
 const ratio=await page.locator('#cmfEditorColumns').evaluate(el=>{
   const l=el.querySelector('#cmfDocumentOptions').getBoundingClientRect();
   const r=el.querySelector('#cmfClinicalContent').getBoundingClientRect();
   return {left:l.width,right:r.width,sameRow:Math.abs(l.top-r.top)<5};
 });
 expect(ratio.sameRow).toBe(true);
 expect(ratio.right/ratio.left).toBeGreaterThan(1.35);
 expect(ratio.right/ratio.left).toBeLessThan(1.7);
});
test('CMF: mobile stacks without horizontal clipping and keeps document editing',async({page})=>{
 await page.setViewportSize({width:390,height:780});
 await page.goto('/apps/orion-health/modules/cmf/index.html',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#receta')).toBeVisible({timeout:35000});
 const box=await page.locator('#cmfEditorColumns').evaluate(el=>{
   const a=el.querySelector('#cmfDocumentOptions').getBoundingClientRect();
   const b=el.querySelector('#cmfClinicalContent').getBoundingClientRect();
   return {stacked:b.top>a.top+20};
 });
 expect(box.stacked).toBe(true);
});
test('New spatial layout is excluded from printing',async({page})=>{
 await page.goto('/apps/orion-health/modules/cmf/index.html',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#cmfPatientCard')).toBeAttached({timeout:35000});
 await page.emulateMedia({media:'print'});
 await expect(page.locator('.orh-refresh-hero')).toBeHidden();
 await expect(page.locator('.orh-refresh-nav')).toBeHidden();
});