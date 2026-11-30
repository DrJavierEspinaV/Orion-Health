import {test,expect} from '@playwright/test';

test('Postquirúrgico 1 no añade antibiótico sin validación profesional',async({page})=>{
  await page.goto('/apps/orion-health/index.html',{waitUntil:'domcontentloaded'});
  await page.locator('.menu-btn[data-app="cmf"]').click();
  const frame=page.frameLocator('#appFrame');
  const template=frame.locator('#tplAdulto');
  const antibiotic=frame.locator('#orionPostAntibiotic');
  const rx=frame.locator('#receta');
  await expect(template).toBeVisible({timeout:30000});
  await template.selectOption('Post_Qx1');
  await expect(antibiotic).toBeVisible();
  await expect(antibiotic).toHaveValue('ninguno');
  await expect(rx).not.toHaveValue(/AMOXICILINA 500 mg/);

  page.once('dialog',dialog=>dialog.dismiss());
  await antibiotic.selectOption('amoxicilina500_7d');
  await expect(antibiotic).toHaveValue('ninguno');
  await expect(rx).not.toHaveValue(/AMOXICILINA 500 mg/);

  page.once('dialog',dialog=>dialog.accept());
  await antibiotic.selectOption('amoxicilina500_7d');
  await expect(rx).toHaveValue(/AMOXICILINA 500 mg[\s\S]*cada 8 horas durante 7 días/);
  await expect(rx).toHaveValue(/PARACETAMOL 1 g/);
  await expect(rx).toHaveValue(/DEXAMETASONA 8 mg/);

  await antibiotic.selectOption('ninguno');
  await expect(rx).not.toHaveValue(/AMOXICILINA 500 mg/);
});
