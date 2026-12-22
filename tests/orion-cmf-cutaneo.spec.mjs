import {test,expect} from '@playwright/test';

test('CMF: antibióticos de piel requieren confirmación y quedan en receta',async({page})=>{
  await page.goto('/apps/orion-health/modules/cmf/source.html',{waitUntil:'domcontentloaded'});
  await page.locator('#modoComp').check();
  await expect(page.locator('#selATB optgroup[data-orion-skin-atb="true"] option')).toHaveCount(5);
  const atb=page.locator('#selATB');
  await atb.selectOption({label:'Cefalexina 500 mg c/6 h — celulitis no purulenta'});
  page.once('dialog',dialog=>dialog.dismiss());
  await page.locator('#addATB').click();
  await expect(page.locator('#receta')).not.toHaveValue(/CEFALEXINA 500 mg/);
  await expect(atb).toHaveValue(/CEFALEXINA 500 mg/);
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('#addATB').click();
  await expect(page.locator('#receta')).toHaveValue(/CEFALEXINA 500 mg/);
  await expect(atb).toHaveValue('');
});

test('CMF: biopsia de piel, exéresis y colgajo muestran sus cuidados',async({page})=>{
  await page.goto('/apps/orion-health/modules/cmf/source.html',{waitUntil:'domcontentloaded'});
  const sel=page.locator('#selInd');
  const options=[
    ['ind_biopsia_cutanea','CUIDADOS DESPUÉS DE BIOPSIA CUTÁNEA'],
    ['ind_cirugia_cutanea_cabeza_cuello','CUIDADOS POSTOPERATORIOS — CIRUGÍA CUTÁNEA'],
    ['ind_colgajo_injerto_cutaneo','CUIDADOS — COLGAJO LOCAL O INJERTO CUTÁNEO']
  ];
  for(const [id,heading] of options){
    await sel.selectOption(id);
    await page.locator('#indicaciones').fill('');
    await page.locator('#insPost').click();
    await expect(page.locator('#indicaciones')).toHaveValue(new RegExp(heading));
  }
  await sel.selectOption('ind_biopsia_cutanea');
  await page.locator('#indicaciones').fill('');
  await page.locator('#insAmbas').click();
  await expect(page.locator('#indicaciones')).toHaveValue(/PREOPERATORIO — BIOPSIA \/ CIRUGÍA CUTÁNEA/);
  await expect(page.locator('#indicaciones')).not.toHaveValue(/Ayuno \(salvo indicación específica\/sedación\)/);
});
