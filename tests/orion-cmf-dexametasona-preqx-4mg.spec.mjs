import {test,expect} from '@playwright/test';

test('CMF: dexametasona PREQX 4 mg, un comprimido 1 hora antes',async({page})=>{
  await page.goto('/apps/orion-health/modules/cmf/source.html',{waitUntil:'domcontentloaded'});
  await page.locator('#tplAdulto').selectOption('Post_Qx1');
  await page.locator('#orionPostSteroid').selectOption('dexametasona');
  await expect(page.locator('#receta')).toHaveValue(/DEXAMETASONA 4 mg — dosis única PREQUIRÚRGICA/);
  await expect(page.locator('#receta')).toHaveValue(/1 comprimido de 4 mg por vía oral en dosis ÚNICA, 1 hora antes/);
  await expect(page.locator('#receta')).not.toHaveValue(/DEXAMETASONA 8 mg/);
  await page.locator('#modoComp').check();
  await page.locator('#selCorti').selectOption({label:'Dexametasona — 4 mg dosis única (1 h PREQX)'});
  await expect(page.locator('#selCorti')).toHaveValue(/1 comprimido \(4 mg\)/);
});
