import { test, expect } from '@playwright/test';

test('Centro de aplicaciones ilustrado: diez accesos y SVG propios', async ({page}) => {
 await page.goto('/apps/orion-health/index.html', {waitUntil:'domcontentloaded'});
 await expect(page.locator('#menuApps .menu-btn')).toHaveCount(10);
 await expect(page.locator('#menuApps .orion-route-art')).toHaveCount(10);
 await expect(page.locator('.orion-brand-os')).toContainText('Clinical OS');
 const icons=await page.locator('#menuApps .orion-route-art use').evaluateAll(nodes=>
  nodes.map(node=>node.getAttribute('href')));
 expect(new Set(icons).size).toBe(10);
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
