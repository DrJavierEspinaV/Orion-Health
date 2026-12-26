import {test,expect} from '@playwright/test';

test('Planificacion QX: panel oculto hasta seleccion y conserva campos clinicos originales',async({page})=>{
 await page.goto('/apps/orion-health/modules/comunicaciones/index.html',{waitUntil:'domcontentloaded'});
 const selector=page.locator('#tipoMensaje');
 await expect(selector).toBeVisible({timeout:30000});
 await expect(page.locator('#orionQxPanel')).toBeAttached();
 await expect(page.locator('#orionQxPanel')).toBeHidden();
 await selector.selectOption('planificacion_qx');
 await expect(page.locator('#orionQxPanel')).toBeVisible();
 await expect(page.locator('#whatsappManualCard')).toBeVisible();
 await expect(page.locator('#file')).toBeAttached();
 await expect(page.locator('#list')).toBeAttached();
});

test('Planificacion QX: validacion profesional, multiples derivadores y mensaje editable',async({page})=>{
 await page.goto('/apps/orion-health/modules/comunicaciones/index.html',{waitUntil:'domcontentloaded'});
 await page.locator('#tipoMensaje').selectOption('planificacion_qx');
 await page.locator('#qxGenerate').click();
 await expect(page.locator('#qxStatus')).toContainText('Confirma');
 for(const tooth of ['1.8','2.8','3.8','4.8']){
  await page.locator('#qxTeeth input[value="'+tooth+'"]').check();
 }
 await page.locator('#qxDevelopment').selectOption('en desarrollo radicular');
 await page.locator('#qxFindings input[value="inclinacion"]').check();
 await page.locator('#qxFindings input[value="espacio"]').check();
 await page.locator('#qxTitle').selectOption('Dra.');
 await page.locator('#qxProviderName').fill('Escamilla');
 await page.locator('#qxProviderSpecialty').fill('Ortodoncia');
 await page.locator('#qxSaveProvider').click();
 await page.locator('#qxTitle').selectOption('Dr.');
 await page.locator('#qxProviderName').fill('Gonzalez');
 await page.locator('#qxProviderSpecialty').fill('Odontologia');
 await page.locator('#qxSaveProvider').click();
 await expect(page.locator('#qxSelectedProviders .orion-qx-provider')).toHaveCount(2);
 await page.locator('#qxBudget').check();
 await page.locator('#qxRx').check();
 await page.locator('#qxInstructions').check();
 await page.locator('#qxMinor').check();
 await page.locator('#qxValidated').check();
 await page.locator('#qxGenerate').click();
 const msg=page.locator('#mensajeTipo');
 await expect(msg).toHaveValue(/Escamilla y Dr. Gonzalez/);
 await expect(msg).toHaveValue(/1\.8, 2\.8, 3\.8, 4\.8/);
 await expect(msg).toHaveValue(/60 minutos/);
 await expect(msg).toHaveValue(/Documentos preparados para entrega por separado/);
 await msg.fill('Texto editado por el profesional');
 await expect(msg).toHaveValue('Texto editado por el profesional');
});

test('Planificacion QX: rechaza hallazgos para pieza no seleccionada y no inventa adjuntos',async({page})=>{
 await page.goto('/apps/orion-health/modules/comunicaciones/index.html',{waitUntil:'domcontentloaded'});
 await page.locator('#tipoMensaje').selectOption('planificacion_qx');
 await page.locator('#qxTeeth input[value="1.8"]').check();
 await page.locator('#qxFindings input[value="conducto"]').check();
 await page.locator('#qxScope').selectOption('3.8');
 await page.locator('#qxValidated').check();
 await page.locator('#qxGenerate').click();
 await expect(page.locator('#qxStatus')).toContainText('no seleccionada');
 await page.locator('#qxScope').selectOption('superiores');
 await page.locator('#qxGenerate').click();
 await expect(page.locator('#mensajeTipo')).not.toHaveValue(/Documentos preparados/);
});
