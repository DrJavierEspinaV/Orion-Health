import {test,expect} from '@playwright/test';

test('Portal: encabezado del paciente visible en hall y oculto dentro del módulo sin perder estado',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/apps/orion-health/index.html',{waitUntil:'domcontentloaded'});
  await expect(page.locator('body')).toHaveClass(/route-selector-mode/);
  await page.locator('#menuApps [data-app="comunicaciones"]').click();
  await expect(page.locator('body')).toHaveClass(/module-selected/);
  await expect(page.locator('.topbar')).toBeHidden();
  for(const id of ['syncNombre','syncRut','syncEdad','syncBadge']){
    await expect(page.locator('#'+id)).toBeAttached();
  }
  await expect(page.locator('#btnClearPaciente')).toBeAttached();
  await expect(page.locator('#btnChangeModule')).toBeVisible();
  await expect(page.locator('#appFrame')).toBeVisible();
  const layout=await page.locator('.stage-tools').evaluate(el=>({
    cols:getComputedStyle(el).gridTemplateColumns.split(' ').length,
    visible:[...el.querySelectorAll('.tool-btn')].every(x=>x.getBoundingClientRect().width>0)
  }));
  expect(layout.cols).toBe(3);
  expect(layout.visible).toBe(true);
  await page.locator('#btnChangeModule').click();
  await expect(page.locator('body')).toHaveClass(/route-selector-mode/);
});
