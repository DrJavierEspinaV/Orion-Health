import { test, expect } from '@playwright/test';

test('Centro de aplicaciones ilustrado: diez accesos e imágenes clínicas reales', async ({page}) => {
 await page.goto('/apps/orion-health/index.html', {waitUntil:'domcontentloaded'});
 await expect(page.locator('#menuApps .menu-btn')).toHaveCount(10);
 await expect(page.locator('#menuApps .orion-illustration')).toHaveCount(10);
 await expect(page.locator('.orion-brand-os')).toContainText('Clinical OS');
 const artwork=await page.locator('#menuApps .orion-illustration').evaluateAll(nodes=>
  nodes.map(node=>({
    background:getComputedStyle(node).backgroundImage,
    position:getComputedStyle(node).backgroundPosition,
    displayed:getComputedStyle(node).display
  })));
 expect(artwork.every(x=>x.background.includes('orion-medical-art-atlas.jpg'))).toBe(true);
 expect(new Set(artwork.map(x=>x.position)).size).toBe(10);
 const asset=await page.evaluate(async()=>{
   const res=await fetch('./assets/illustrations/orion-medical-art-atlas.jpg');
   return {status:res.status,type:res.headers.get('content-type')};
 });
 expect(asset.status).toBe(200);
 await expect(page.locator('#menuApps .menu-btn[data-app="cmf"]')).toBeVisible();
 await expect(page.locator('#menuApps .menu-btn[data-app="comunicaciones"]')).toBeVisible();
 await expect(page.locator('#menuApps .menu-btn[data-code="EXT"]')).toHaveAttribute('target','_blank');
 await expect(page.locator('#menuApps .menu-btn[data-code="08"]')).toHaveAttribute('href',/instrumental/);
 await expect(page.locator('#menuApps .menu-btn[data-code="09"]')).toHaveAttribute('href',/cefalometria/);
});
test('Portal ilustrado móvil: enlaces sin desplazamiento horizontal', async ({page}) => {
 await page.setViewportSize({width:390,height:780});
 await page.goto('/apps/orion-health/index.html', {waitUntil:'domcontentloaded'});
 await expect(page.locator('#menuApps .menu-btn')).toHaveCount(10);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
 expect(overflow).toBe(false);
 await expect(page.locator('#menuApps .menu-btn[data-app="cmf"]')).toBeVisible();
});
