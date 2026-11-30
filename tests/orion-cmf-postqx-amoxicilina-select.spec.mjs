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

  for(const [value,regex] of [
    ['amoxicilina1000_7d',/AMOXICILINA 1 g[\s\S]*cada 12 horas durante 7 días/],
    ['amoxiclav875_7d',/AMOXICILINA 875 mg \/ ÁCIDO CLAVULÁNICO 125 mg/],
    ['azitromicina5d',/AZITROMICINA[\s\S]*Día 1: 500 mg/],
    ['cefalexina500_5d',/CEFALEXINA 500 mg[\s\S]*cada 6 horas durante 5 días/]
  ]){
    page.once('dialog',dialog=>dialog.accept());
    await antibiotic.selectOption(value);
    await expect(rx).toHaveValue(regex);
  }
  await antibiotic.selectOption('ninguno');
  await expect(rx).not.toHaveValue(/AMOXICILINA 500 mg|AMOXICILINA 1 g|ÁCIDO CLAVULÁNICO|AZITROMICINA|CEFALEXINA/);
});
