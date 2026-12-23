import { test, expect } from '@playwright/test';

test('CMF: abscesos y celulitis aparecen como indicaciones independientes', async ({page})=>{
 await page.goto('/apps/orion-health/modules/cmf/source.html',{waitUntil:'domcontentloaded'});
 const options=[
   ['ind_absceso_odontogenico','ABSCESO ODONTOGÉNICO LOCALIZADO'],
   ['ind_absceso_cutaneo','ABSCESO CUTÁNEO'],
   ['ind_celulitis_facial_cervical','CELULITIS FACIAL O CERVICAL']
 ];
 const select=page.locator('#selInd');
 for(const [key,heading] of options){
   await select.selectOption(key);
   await expect(page.locator('#insPre')).toBeHidden();
   await page.locator('#indicaciones').fill('');
   await page.locator('#insPost').click();
   await expect(page.locator('#indicaciones')).toHaveValue(new RegExp(heading));
   await expect(page.locator('#indicaciones')).toHaveValue(/URG|urgencia|URGENCIAS/);
 }
});
