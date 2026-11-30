import {test,expect} from '@playwright/test';

test('clasificación operativa exacta sin alterar SAP',async({page})=>{
 await page.goto('/apps/orion-health/modules/comunicaciones/source.html',{waitUntil:'domcontentloaded'});
 const actual=await page.evaluate(()=>{
  const fn=window.ORION_APPOINTMENT_STATUS.isPossibleNoShow;
  const row={estado:'Citado',compDate:new Date(2026,10,30,9,0),horaFmt:'09:00',horaConfirmada:true};
  return {before:fn(row,new Date(2026,10,30,12,59,59)),
   limit:fn(row,new Date(2026,10,30,13,0)),
   attended:fn({...row,estado:'Atendido'},new Date(2026,10,30,15,0)),
   noHour:fn({...row,horaFmt:''},new Date(2026,10,30,15,0)),
   source:row.estado};
 });
 expect(actual).toEqual({before:false,limit:true,attended:false,noHour:false,source:'Citado'});
});
test('filtro operativo visible y separado del estado de origen',async({page})=>{
 await page.goto('/apps/orion-health/index.html',{waitUntil:'domcontentloaded'});
 await page.locator('.menu-btn[data-app="comunicaciones"]').click();
 const frame=page.frameLocator('#appFrame');
 await expect(frame.locator('#showFilter')).toBeAttached({timeout:30000});
 const filters=await frame.locator('#showFilter option').allTextContents();
 expect(filters.some(x=>x.includes('Posible inasistencia (Citado + 4 h)'))).toBe(true);
});