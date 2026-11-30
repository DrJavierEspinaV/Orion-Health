/* Mantener el valor de la fuente; el color nunca modifica el estado clínico/administrativo. */
(()=>{
  const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[._-]+/g,' ').replace(/\s+/g,' ').trim();
  const aliases=['texto status consulta','texto estado consulta','estado de la cita','estado cita','estado de cita','status consulta','estado consulta','status','estado'];
  function fromRow(row={}){
    const entries=Object.entries(row);
    for(const alias of aliases){
      const entry=entries.find(([key,value])=>normalize(key)===alias&&String(value??'').trim()!=='');
      if(entry)return String(entry[1]).trim();
    }
    return '';
  }
  function category(value){
    const text=normalize(value);
    if(/^(ausente|no asistio|no asiste|inasistente|inasistencia|no presentado|no se presento)\b/.test(text))return 'ausente';
    if(/^(atendido|atendida|asistio|asistido|asistida|confirmado|confirmada|aceptado|aceptada|finalizado|finalizada|realizado|realizada)\b/.test(text))return 'ok';
    return 'info';
  }
  // Interpretación operativa: NO altera el estado SAP de la fila ni el historial.
  const NO_SHOW_MARGIN_MINUTES=240;
  function isPossibleNoShow(row={},now=Date.now()){
    if(normalize(row.estado)!=='citado')return false;
    if(row.horaConfirmada!==true)return false;
    // Nunca usar medianoche inferida si SAP no entregó hora válida.
    const time=String(row.horaFmt??'').trim();
    const match=time.match(/^(\d{1,2}):(\d{2})$/);
    if(!match || Number(match[1])>23 || Number(match[2])>59)return false;
    const value=row.compDate;
    const date=value instanceof Date?value:new Date(value??NaN);
    if(!Number.isFinite(date.getTime()))return false;
    // Fecha local de la cita, tal como se construye desde SAP en ORION.
    const appointment=new Date(date.getFullYear(),date.getMonth(),date.getDate(),Number(match[1]),Number(match[2]));
    const instant=now instanceof Date?now.getTime():Number(now);
    return Number.isFinite(instant) && instant>=appointment.getTime()+NO_SHOW_MARGIN_MINUTES*60000;
  }
  globalThis.ORION_APPOINTMENT_STATUS={fromRow,category,isPossibleNoShow,NO_SHOW_MARGIN_MINUTES};
})();
