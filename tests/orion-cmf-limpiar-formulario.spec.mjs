import {test,expect} from '@playwright/test';

test('Limpiar formulario CMF borra datos y selecciones únicamente tras confirmación',async({page})=>{
  await page.goto('/apps/orion-health/modules/cmf/source.html',{waitUntil:'domcontentloaded'});
  const clear=page.locator('#cmfClearForm');
  await expect(clear).toBeVisible();
  await page.locator('#p_nombre').fill('PACIENTE FICTICIO');
  await page.locator('#p_rut').fill('11.111.111-1');
  await page.locator('#p_edad').fill('35');
  await page.locator('#p_dx').fill('Exodoncia ficticia');
  await page.locator('#receta').fill('Receta ficticia');
  await page.locator('#indicaciones').fill('Indicaciones ficticias');
  await page.locator('#tplAdulto').selectOption('Post_Qx1');
  page.once('dialog',dialog=>dialog.dismiss());
  await clear.click();
  await expect(page.locator('#p_nombre')).toHaveValue('PACIENTE FICTICIO');
  page.once('dialog',dialog=>dialog.accept());
  await clear.click();
  await expect(page.locator('#p_nombre')).toHaveValue('');
  await expect(page.locator('#p_rut')).toHaveValue('');
  await expect(page.locator('#p_edad')).toHaveValue('');
  await expect(page.locator('#p_dx')).toHaveValue('');
  await expect(page.locator('#receta')).toHaveValue('');
  await expect(page.locator('#indicaciones')).toHaveValue('');
  await expect(page.locator('#tplAdulto')).toHaveValue('');
  await expect(page.locator('#orionPostAntibiotic')).toHaveValue('ninguno');
  await expect(page.locator('#v_receta')).toBeEmpty();
});