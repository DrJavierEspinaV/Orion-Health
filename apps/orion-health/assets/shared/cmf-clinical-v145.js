/* ORION CMF: fuente única de plantillas y cálculo. Bases y límites en docs/CMF-V1.4.5.md. */
(()=>{
  'use strict';
  // Opción explícita: nunca sumar dos corticoides al mismo esquema.
  // Dosis únicas perioperatorias, individualizar según antecedentes y el momento de cirugía.
  const postSteroids=Object.freeze({
    dexametasona: `DEXAMETASONA 4 mg — dosis única PREQUIRÚRGICA
1 comprimido de 4 mg por vía oral en dosis ÚNICA, 1 hora antes de la cirugía, según indicación del profesional.
No repetir automáticamente. Valorar diabetes, infección activa y otras contraindicaciones.`,
    dexametasona_ext24: `DEXAMETASONA 4 mg — dosis única PREQUIRÚRGICA
1 comprimido de 4 mg por vía oral en dosis ÚNICA, 1 hora antes de la cirugía, según indicación del profesional.

EXTENSIÓN POSTQUIRÚRGICA INDIVIDUALIZADA — DEXAMETASONA 4 mg
1 comprimido (4 mg) por vía oral cada 12 horas durante 24 horas (2 dosis adicionales; 8 mg postquirúrgicos).
Solo si la evolución o el edema previsto justifican prolongación; no es una pauta rutinaria ni se indica automáticamente.
Confirmar momento de la primera dosis respecto de la dosis prequirúrgica. Revisar glucemia, infección, hipertensión, enfermedad ulcerosa y combinación con ketoprofeno/AINE (mayor riesgo gastrointestinal). No asociar otro corticoide sistémico.`,
    dexametasona_ext48: `DEXAMETASONA 4 mg — dosis única PREQUIRÚRGICA
1 comprimido de 4 mg por vía oral en dosis ÚNICA, 1 hora antes de la cirugía, según indicación del profesional.

EXTENSIÓN POSTQUIRÚRGICA INDIVIDUALIZADA — DEXAMETASONA 4 mg
1 comprimido (4 mg) por vía oral cada 12 horas durante 48 horas (4 dosis adicionales; 16 mg postquirúrgicos).
Solo en casos seleccionados, con reevaluación de necesidad y riesgos. No constituye una pauta rutinaria.
Confirmar momento de la primera dosis respecto de la dosis prequirúrgica. Revisar glucemia, infección, hipertensión, enfermedad ulcerosa y combinación con ketoprofeno/AINE (mayor riesgo gastrointestinal). No asociar otro corticoide sistémico.`,
    ninguno:''
  });

  const adult = {
    embarazo: `PARACETAMOL 500–1.000 mg
Cada 8 horas solo si es necesario.
Máximo: 3.000 mg/día, considerando todas las fuentes de paracetamol.

Embarazo/lactancia:
• confirmar edad gestacional y antecedentes obstétricos;
• no agregar antibiótico de rutina;
• amoxicilina solo cuando exista una indicación infecciosa concreta y ausencia de alergia;
• evitar AINE, especialmente desde las 20 semanas de gestación, salvo indicación médica específica.`,
    diabetico: `PARACETAMOL 1 g
1 comprimido cada 8 horas por 48–72 horas; luego solo si es necesario.
Máximo: 3.000 mg/día.

Paciente con diabetes:
• verificar glicemia, función renal, cicatrización y tratamiento habitual;
• no indicar profilaxis antibiótica automática solo por el diagnóstico de diabetes;
• si existe infección con compromiso sistémico, utilizar la pauta específica e indicar control estrecho.`,
    hipertenso: `PARACETAMOL 1 g
1 comprimido cada 8 horas por 48–72 horas; luego solo si es necesario.
Máximo: 3.000 mg/día.

Paciente con HTA:
• comprobar control tensional y tratamiento habitual;
• evitar AINE si la HTA está descompensada, existe nefropatía o hay interacción relevante;
• no incorporar meloxicam de forma automática;
• individualizar toda pauta antiinflamatoria y usar la menor dosis eficaz por el menor tiempo posible.`,
    alergia_penicilina: `INFECCIÓN ODONTOGÉNICA CON COMPROMISO SISTÉMICO — ALERGIA A PENICILINA
Usar únicamente cuando exista indicación de antibiótico y junto con el tratamiento odontológico definitivo.

AZITROMICINA 500 mg
Día 1: 1 comprimido.
Días 2 a 5: 250 mg cada 24 horas.

Reevaluar clínicamente dentro de 3 días. Suspender 24 horas después de la resolución completa de los signos y síntomas sistémicos.

Clindamicina no queda como alternativa automática por su mayor riesgo de infección por C. difficile. Individualizar cuando no exista una opción más segura.`,
    Post_Qx1: `PARACETAMOL 1 g
1 comprimido por vía oral cada 8 horas durante las primeras 48 horas; después, cada 8 horas solo si hay dolor, hasta completar 5 días.
Máximo de esta pauta: 3.000 mg/día sumando todos los productos que contengan paracetamol. Ajustar si hay bajo peso, hepatopatía o consumo elevado de alcohol.

KETOPROFENO 50 mg — liberación inmediata
1 cápsula por vía oral cada 6 horas durante 48 horas; después, cada 8 horas solo si hay dolor, hasta completar 3 días.
Tomar con alimentos. Máximo: 200 mg/día. No combinar con otro AINE.

${postSteroids.dexametasona}

Control: ____________________ a las __________ horas.`,
    Post_Qx2: `IBUPROFENO 400 mg
1 comprimido por vía oral cada 6 horas durante las primeras 48 horas; luego cada 8 horas solo si hay dolor, hasta completar 3 días.
Máximo inicial: 1.600 mg/día, bajo prescripción. Tomar con alimentos. No combinar con otro AINE.

PARACETAMOL 1 g
1 comprimido por vía oral cada 8 horas durante 48 horas; luego cada 8 horas solo si hay dolor, hasta completar 5 días.
Puede tomarse junto con ibuprofeno. Máximo: 3.000 mg/día, considerando todos los productos con paracetamol. Individualizar si hay hepatopatía, bajo peso o consumo elevado de alcohol.

CLORHEXIDINA 0,12% — solo si fue indicada
15 ml durante 30 segundos cada 12 horas por 7 días. No ingerir. Tras extracción, iniciar después de 24 horas con enjuague suave.

Control: ____________________ a las __________ horas.`,
    post_sin_aine: `PARACETAMOL 1 g
1 comprimido por vía oral cada 8 horas durante 48 horas; luego cada 8 horas solo si hay dolor, hasta completar 5 días.
Máximo: 3.000 mg/día incluyendo todas las fuentes de paracetamol. Reducir o individualizar ante hepatopatía, bajo peso o consumo elevado de alcohol.
Si el dolor no se controla, consultar; no aumentar la dosis por cuenta propia.`,
    profilaxis_ei_amoxicilina: `PROFILAXIS ANTIBIÓTICA DE ENDOCARDITIS INFECCIOSA — SOLO INDICACIÓN CARDIOLÓGICA DE ALTO RIESGO
AMOXICILINA 500 mg
4 cápsulas (2 g en total) por vía oral en UNA dosis, 30–60 minutos ANTES del procedimiento odontológico indicado.
No repetir dosis después del procedimiento, salvo otra indicación terapéutica independiente.
Confirmar indicación, antecedentes de alergia a penicilinas y medicación concomitante. No usar como profilaxis rutinaria de extracciones en personas sin criterio de alto riesgo.`,
    profilaxis_ei_azitromicina: `PROFILAXIS ANTIBIÓTICA DE ENDOCARDITIS INFECCIOSA — ALERGIA A PENICILINAS, SOLO ALTO RIESGO
AZITROMICINA 500 mg
1 comprimido (500 mg) por vía oral en UNA dosis, 30–60 minutos ANTES del procedimiento odontológico indicado.
Solo alternativa si corresponde profilaxis de endocarditis y existe alergia a penicilinas confirmada. Verificar intervalo QT, interacciones, antecedentes cardíacos y función hepática.
No usar clindamicina como alternativa automática para esta profilaxis. No continuar antibiótico en el postoperatorio sin indicación terapéutica.`,
    PRE_QX: `PARACETAMOL 1 g
1 comprimido cada 8 horas; comenzar 24 horas antes.
Máximo: 3 g/día.

KETOPROFENO 50 mg
1 cápsula cada 8 horas; comenzar 24 horas antes.
No combinar con otro AINE.

DEXAMETASONA 4 mg
1 comprimido (4 mg) por vía oral, en dosis única, 1 hora antes del procedimiento, solo si fue indicado por el clínico.

Confirmar contraindicaciones antes de usar.`,
    ttm_mialgia: `TTM — DOLOR MUSCULAR / MIALGIA AGUDA
IBUPROFENO 400 mg
1 comprimido por vía oral cada 8 horas con alimentos por 3 días; después, reevaluar.
Máximo: 1.200 mg/día. No combinar con otro AINE. No usar ante contraindicación renal, digestiva, cardiovascular, alergia a AINE o embarazo sin evaluación específica.

Aplicar las indicaciones de autocuidado TTM. No añadir relajante muscular de rutina. Control en 7 días o antes si empeora.`,
    ttm_articular: `TTM — DOLOR ARTICULAR AGUDO
IBUPROFENO 400 mg
1 comprimido por vía oral cada 8 horas con alimentos por 3 días; luego reevaluación clínica.
Máximo: 1.200 mg/día. No combinar con otro AINE. Revisar contraindicaciones.

Reposo mandibular relativo y dieta blanda. El relajante muscular no se indica automáticamente para dolor exclusivamente articular.
Control en 7 días; anticipar si aparece bloqueo o limitación progresiva.`,
    ttm_relajante: `CICLOBENZAPRINA 5 mg — coadyuvante opcional, solo adulto
Propuesta individualizable para espasmo muscular asociado a TTM: 1 comprimido por vía oral por la noche durante 5 noches; reevaluar antes de prolongar.
Uso en TTM fuera de la indicación específica de ficha técnica; no es tratamiento de rutina ni pauta para dolor crónico.
Puede causar somnolencia: no conducir, operar maquinaria, beber alcohol ni combinar con otros sedantes.
No usar con IMAO o durante los 14 días posteriores, arritmias, trastornos de conducción, insuficiencia cardíaca, infarto reciente o hipertiroidismo.
Revisar interacciones con antidepresivos y tramadol (síndrome serotoninérgico), glaucoma, retención urinaria, hepatopatía, edad avanzada y embarazo/lactancia.
No aumentar la dosis por cuenta propia.`,
    pericoronaritis: `PERICORONARITIS LOCALIZADA — SIN COMPROMISO SISTÉMICO
IBUPROFENO 400 mg
1 comprimido por vía oral cada 8 horas con alimentos por 48 horas; luego reevaluar. Máximo: 1.200 mg/día. No combinar con otro AINE; revisar contraindicaciones.

Priorizar irrigación/aseo profesional y tratamiento de la causa. No se agrega antibiótico de rutina.
Control en 48–72 horas; antes si empeora.`,
    pericoronaritis_atb: `PERICORONARITIS — ANTIBIÓTICO SOLO CON INDICACIÓN CLÍNICA
AMOXICILINA 500 mg
1 cápsula por vía oral cada 8 horas por 3 días. Reevaluar a las 48–72 horas para decidir suspensión, ajuste o continuación.
Solo ante compromiso sistémico, propagación de infección o inflamación persistente pese a medidas locales; es una alternativa a metronidazol, no una asociación automática.
No usar si hay alergia a penicilinas; ajustar según función renal. Registrar diagnóstico e indicación. No reemplaza el aseo/tratamiento local.
No agregar otro antibiótico sin reevaluación. Disfagia, disnea o extensión cervical: urgencia.`,
  };

  const instructions={
    ind_ttm: `CUIDADOS PARA DISFUNCIÓN TEMPOROMANDIBULAR
• Reposo mandibular relativo: alimentos blandos, bocados pequeños; evitar chicle, alimentos duros, apretar los dientes y aperturas amplias.
• En reposo: labios suaves y dientes separados, sin apretar. No inmovilizar la mandíbula.
• No forzar la masticación exclusivamente por el lado contrario: usar ambos lados según tolerancia, sin provocar dolor. Si ambos duelen, reducir la consistencia y consultar.
• Dolor muscular: calor húmedo tibio 10–15 minutos, 2–3 veces al día, con protección de la piel. Suspender si aumenta el dolor; no dormir con la fuente de calor.
• Si predomina inflamación articular aguda, puede usarse frío protegido 5–10 minutos según tolerancia; no aplicar hielo directo.
• Ejercicios suaves solo según indicación, sin forzar ni provocar dolor.
• Control en 7 días o antes ante bloqueo, dolor creciente o menor apertura. Fiebre, hinchazón progresiva o dificultad para tragar/respirar requieren evaluación urgente.`,
    ind_alveolitis_seca: `ALVEOLITIS SECA — CUIDADOS DESPUÉS DE LA EVALUACIÓN ODONTOLÓGICA
• La alveolitis seca puede causar dolor intenso que comienza o aumenta varios días después de la extracción, a veces con mal sabor u olor. Requiere evaluación y tratamiento local por el cirujano dentista.
• Asistir a los controles indicados. Si el profesional irrigó el alvéolo o colocó un apósito calmante, NO retirarlo, cambiarlo ni introducir otros productos por cuenta propia.
• Tomar únicamente los analgésicos indicados en la receta. No aumentar dosis ni mezclar antiinflamatorios por iniciativa propia.
• Mantener higiene oral suave, cepillando los dientes vecinos sin traumatizar la herida.
• Realizar enjuagues SUAVES con agua tibia y sal después de las primeras 24 horas de la extracción, si el cirujano lo permite. No hacer buches intensos ni escupir con fuerza. No irrigar el interior del alvéolo con jeringas salvo instrucción y demostración del profesional.
• Preferir alimentos blandos y templados, mantener buena hidratación. Evitar tabaco, vapeo, alcohol, bombillas y manipular el alvéolo con dedos, palillos, gasas o sustancias caseras.
• La alveolitis seca no requiere antibióticos de rutina: solo se indican si el profesional diagnostica una infección adicional u otra condición que lo justifique.
• CONTROL: según evolución, habitualmente dentro de 24–48 horas si persiste dolor importante; consultar antes si empeora.

⚠️ CONSULTA URGENTE: fiebre, aumento progresivo de la hinchazón, salida de pus, dolor que empeora a pesar del tratamiento o sangrado que no cede. Dificultad para respirar, tragar saliva, hinchazón hacia el cuello o piso de boca: acudir a urgencias inmediatamente.`,
    ind_alveolitis_humeda: `ALVEOLITIS HÚMEDA O SUPURATIVA — CUIDADOS Y VIGILANCIA DE INFECCIÓN
• Cuando se observa exudado, supuración o un coágulo alterado después de una extracción, debe reevaluarse clínicamente para distinguir alveolitis húmeda de infección del sitio quirúrgico, restos retenidos u otras complicaciones.
• Asistir a la evaluación odontológica PRIORITARIA. El cirujano determinará si se requiere irrigación, retiro cuidadoso de restos, drenaje u otra medida local. No intentar realizar estos procedimientos en casa.
• Tomar solo los medicamentos expresamente recetados. NO iniciar antibióticos por cuenta propia: pueden ser necesarios si hay propagación de infección, compromiso general, inmunosupresión u otra indicación clínica; no se indican automáticamente por dolor, mal olor o exudado aislados.
• Si el profesional indicó un antibiótico, cumplir exactamente la receta y acudir a la reevaluación acordada. El antibiótico no reemplaza la limpieza o el drenaje local cuando corresponde.
• Mantener higiene suave de los dientes cercanos. Si se autoriza, hacer enjuagues suaves con agua tibia y sal; evitar buches intensos, presión y maniobras dentro del alvéolo. No aplicar sustancias, algodón ni objetos en la herida.
• Alimentación blanda, hidratación, reposo relativo y evitar tabaco, vapeo y alcohol. No usar bombillas ni manipular el coágulo.
• CONTROL: reevaluación odontológica preferente dentro de 24 horas ante supuración o inflamación, y seguimiento según respuesta al tratamiento; antes si los síntomas progresan.

⚠️ ALERTAS DE INFECCIÓN: fiebre, decaimiento importante, secreción purulenta persistente, aumento de volumen, dolor progresivo o dificultad para abrir la boca: contactar al equipo tratante el mismo día. Dificultad respiratoria, para deglutir saliva, trismus marcado o hinchazón hacia piso de boca o cuello: acudir de inmediato a urgencias.`,
    ind_pericoronaritis: `CUIDADOS PARA PERICORONARITIS
• Aseo e irrigación profesional y planificación del tratamiento definitivo del molar.
• Higiene suave alrededor del diente con cepillo pequeño; no introducir objetos bajo la encía.
• Dieta blanda e hidratación. Enjuagues suaves de agua tibia con sal si se toleran.
• Clorhexidina 0,12% solo si se indicó: 15 ml durante 30 segundos cada 12 horas por 7 días; escupir, no ingerir. No usar si no puede enjuagar y escupir con seguridad.
• Analgesia según receta. No automedicarse con antibióticos ni prolongarlos sin control.
• Control en 48–72 horas; adelantar ante fiebre, dolor creciente o menor apertura.
• Dificultad para tragar saliva, respirar o hinchazón hacia cuello/piso de boca: acudir inmediatamente a urgencias.`,
    ind_profilaxis_ei: `PROFILAXIS ANTIBIÓTICA ANTES DE PROCEDIMIENTO DENTAL (ENDOCARDITIS INFECCIOSA)
• Confirmar que existe una condición cardíaca de ALTO RIESGO y un procedimiento odontológico que manipule encía, región periapical o perfore mucosa oral.
• Verificar indicación clínica, alergias, medicamentos, gestación si corresponde, y registrar el motivo en la ficha.
• Seguir SOLO UNA alternativa antibiótica de la receta; dosis única 30–60 minutos antes del procedimiento.
• No indicar profilaxis sistemática a todos los pacientes ni agregar antibióticos postoperatorios sin una infección u otra indicación independiente.
• Clindamicina ya no se recomienda para profilaxis dental de endocarditis según AHA. Controlar antecedentes de reacción grave a betalactámicos y posibles interacciones.
• Si el horario de la dosis se omitió, el paciente presentó reacción o la indicación es dudosa: consultar al equipo tratante antes de continuar.`,
    ind_biopsia_cutanea: `CUIDADOS DESPUÉS DE BIOPSIA CUTÁNEA — CABEZA Y CUELLO
• Mantener el apósito inicial limpio y seco durante las primeras 24 horas, salvo indicación distinta del cirujano. Si se moja o ensucia, reemplazarlo siguiendo las instrucciones recibidas.
• Desde las 24 horas, limpiar suavemente con agua y jabón neutro, secar sin frotar y cubrir con apósito limpio cuando corresponda; considerar una fina capa de vaselina simple si fue indicada.
• No retirar costras, puntos ni tiras adhesivas. Evitar maquillaje, roce de mascarillas/cascos y manipulación de la herida.
• Si sangra, presionar con gasa limpia de forma continua durante 15–20 minutos sin levantarla a cada momento. Si no cede, solicitar evaluación.
• Evitar ejercicio intenso, esfuerzos y traumatismos en la zona durante las primeras 48 horas; evitar piscina, mar o inmersión hasta cicatrización.
• Analgesia exclusivamente según la receta. No usar antibióticos orales ni tópicos por cuenta propia; una biopsia limpia no requiere antibioterapia rutinaria.
• Coordinar control de herida y resultado histopatológico según fecha indicada por el equipo. Si hay suturas, retiro según región, tensión y criterio clínico.

⚠️ CONSULTAR PRECOZMENTE
• Enrojecimiento que progresa, dolor creciente, calor local, secreción purulenta, mal olor o fiebre.
• Sangrado persistente pese a compresión, apertura de herida o pérdida de puntos.
• En lesiones próximas al ojo, alteraciones visuales, dolor ocular o edema importante: evaluación urgente.`,
    ind_cirugia_cutanea_cabeza_cuello: `CUIDADOS POSTOPERATORIOS — CIRUGÍA CUTÁNEA DE CABEZA Y CUELLO
• Proteger sutura y vendaje; mantener el apósito inicial limpio y seco 24–48 horas según la técnica y la indicación recibida.
• Tras retirar el apósito cuando corresponda, higiene delicada con agua y jabón neutro; secar con toques, sin fricción. No aplicar alcohol, agua oxigenada ni productos irritantes.
• No tirar de la piel, masajear la incisión ni cortar los puntos. Evitar afeitar directamente la herida, uso de cosméticos encima y presión prolongada (casco, lentes o mascarilla) sobre la zona.
• Mantener la cabeza algo elevada las primeras 24–48 horas si existe edema; aplicar frío protegido alrededor de la zona solo cuando el cirujano lo autorice.
• Evitar deporte, esfuerzos, inclinaciones prolongadas y maniobras que tensionen la sutura durante 48–72 horas o por el plazo indicado. Evitar inmersión hasta cierre adecuado.
• Usar medicamentos solo si fueron prescritos. No agregar antibiótico profiláctico de rutina en cirugía cutánea limpia.
• Control para evaluar cicatrización y retiro de suturas según localización y tensión (en cara, frecuentemente 5–7 días; cuero cabelludo/cuello puede requerir más tiempo). Confirmar fecha en consulta.
• Tras el cierre completo, proteger la cicatriz del sol y seguir instrucciones de fotoprotección y cuidado cicatricial.

⚠️ CONSULTAR / URGENCIA
• Sangrado que no cede tras 15–20 minutos de compresión continua, aumento brusco del volumen (hematoma), apertura de suturas.
• Eritema que progresa, secreción purulenta, dolor que aumenta, mal olor o fiebre.
• Edema cervical con dificultad para respirar o tragar, cambios visuales en cirugía periocular: urgencias.`,
    ind_colgajo_injerto_cutaneo: `CUIDADOS — COLGAJO LOCAL O INJERTO CUTÁNEO DE CABEZA Y CUELLO
• Mantener inmóvil, limpio y seco el vendaje o apósito de fijación. NO retirarlo ni cambiarlo por cuenta propia si el cirujano indicó mantenerlo hasta control.
• No comprimir, masajear, rascar ni dormir apoyado sobre el colgajo/injerto. Evitar movimientos que traccionen el pedículo, la sutura o el sitio donante.
• Mantener la posición indicada y limitar actividad física hasta evaluación del equipo. No fumar ni usar nicotina; puede comprometer la perfusión y cicatrización.
• Si hay apósito compresivo o bolus de injerto, no levantarlo para inspeccionar; controlar según la fecha programada por el cirujano.
• Cuidar por separado el sitio donante según sus indicaciones. No sumergir las heridas; evitar fricción o cosméticos.
• Medicación exclusivamente según receta; antibióticos solo si existe indicación individual documentada.
• Cumplir control precoz del colgajo/injerto según planificación operatoria; el tiempo de retiro de suturas y apósitos depende de la técnica y evolución.

⚠️ CONTROL URGENTE
• Cambio de coloración importante (palidez persistente, tono violáceo/negro), frío local marcado, dolor intenso nuevo, sangrado activo o aumento rápido de volumen.
• Secreción purulenta, fiebre, dehiscencia, mal olor o desprendimiento del injerto.
• Edema cervical con dificultad respiratoria/deglutoria o compromiso ocular: urgencias.`,
    ind_absceso_odontogenico: `ABSCESO ODONTOGÉNICO LOCALIZADO — CUIDADOS Y ALERTAS
Estas indicaciones complementan la evaluación y tratamiento odontológico/maxilofacial. El absceso puede necesitar drenaje y tratamiento de la causa (endodoncia, exodoncia u otra intervención); los cuidados en casa NO lo sustituyen.

✅ MANEJO DOMICILIARIO
• Mantener higiene oral suave con cepillo blando, evitando traumatizar directamente el área dolorosa. Si puede enjuagar y escupir con seguridad, realizar enjuagues suaves de agua tibia con sal; no enjuagar vigorosamente si hubo cirugía o drenaje reciente.
• Dieta blanda, temperatura templada; buena hidratación. Evitar alimentos muy calientes, duros o que aumenten el dolor.
• Tomar únicamente analgésicos y antibióticos si fueron indicados por el profesional, respetando la pauta prescrita. No duplicar antiinflamatorios ni utilizar antibióticos sobrantes.
• No apretar, pinchar, exprimir ni intentar drenar la colección en casa. No aplicar alcohol, aspirina, sustancias irritantes ni calor intenso sobre la lesión.
• Si se realizó drenaje, respetar el apósito, dren o controles indicados; no retirarlos ni manipularlos sin autorización.
• Revisión clínica preferentemente dentro de 24–48 horas, según la evolución y lo indicado por el cirujano. Si la lesión sigue sin tratamiento definitivo, coordinar atención prioritaria.

⚠️ CONSULTA ANTICIPADA / URGENCIAS
• Aumento de hinchazón, dolor o enrojecimiento; fiebre, escalofríos o decaimiento marcado.
• Dificultad progresiva para abrir la boca, dolor o dificultad para tragar, salivación anormal o cambios de voz.
• Aumento rápido del volumen del suelo de boca, lengua, cuello o cercanía del ojo.
• Dificultad para respirar, tragar saliva, compromiso ocular/visual o progresión rápida: acudir INMEDIATAMENTE a urgencias; no esperar el control.`,
    ind_absceso_cutaneo: `ABSCESO CUTÁNEO — CUIDADOS DESPUÉS DE EVALUACIÓN Y/O DRENAJE
El absceso cutáneo puede necesitar incisión y drenaje profesional. No intentar abrirlo en domicilio. Estas recomendaciones no sustituyen la evaluación ni el tratamiento de la causa.

✅ MANEJO DOMICILIARIO
• Lavar suavemente la piel alrededor con agua y jabón neutro, secar con toques y mantener una cubierta limpia si existe secreción o una herida abierta; cambiarla cuando esté mojada o sucia.
• Si el equipo tratante lo autorizó y no existe herida quirúrgica que requiera protección específica, aplicar compresas tibias (no calientes) durante 10–15 minutos para aliviar molestias. Suspender ante irritación o aumento del dolor.
• No presionar, exprimir, pinchar ni manipular la zona. No retirar gasas de empaquetamiento, drenajes o suturas si se indicó mantenerlos hasta control.
• Lavarse las manos antes y después de curaciones; no compartir toallas. Evitar piscinas y baños de inmersión hasta cierre adecuado.
• Utilizar medicamentos exactamente como fueron recetados. El drenaje puede ser el tratamiento principal; antibióticos solo cuando el profesional confirme su necesidad.
• Control de herida en 24–48 horas si fue drenado o según plan quirúrgico, especialmente si hay empaquetamiento o dren.

⚠️ CONSULTA ANTICIPADA / URGENCIAS
• Enrojecimiento o hinchazón que se extienden, dolor creciente, secreción abundante o mal olor, fiebre o escalofríos.
• Dolor intenso desproporcionado, piel violácea/negra, ampollas, deterioro general o crecimiento rápido.
• Lesión próxima al ojo, alteraciones visuales, hinchazón cervical o dificultad para respirar/tragar: atención urgente.`,
    ind_celulitis_facial_cervical: `CELULITIS FACIAL O CERVICAL — VIGILANCIA DOMICILIARIA SOLO SI EL PROFESIONAL INDICÓ MANEJO AMBULATORIO
IMPORTANTE: la celulitis de cara y cuello puede progresar a espacios profundos. El manejo en casa SOLO es apropiado después de evaluación clínica, cuando no hay signos de gravedad y existe seguimiento cercano. No demorar la consulta por intentar medidas domésticas.

✅ CUIDADOS EN DOMICILIO
• Cumplir estrictamente los medicamentos prescritos y el tratamiento del foco (dentario, cutáneo u otro). No automedicarse ni prolongar o cambiar antibióticos por cuenta propia.
• Reposo relativo e hidratación. Mantener la cabeza algo elevada al descansar si el edema lo permite. Evitar masajes, compresión, calor intenso o manipulación de la zona.
• Si el origen es odontogénico, higiene oral suave y alimentación blanda según tolerancia; no forzar la apertura de boca.
• Observar evolución de dolor, temperatura, apertura bucal, extensión del enrojecimiento e hinchazón. Registrar cambios; una fotografía de referencia puede ayudar si el profesional lo recomendó.
• Control clínico en 24 horas o antes según indicación; la ausencia de mejoría o progresión requiere reevaluación, incluso si se inició antibiótico. Puede necesitar imagen, drenaje u hospitalización.

⚠️ ACUDIR A URGENCIAS SIN DEMORA
• Edema facial/cervical que aumenta rápidamente; hinchazón bajo la mandíbula, en el suelo de boca o alrededor del ojo; dolor desproporcionado.
• Dificultad para respirar, tragar saliva o hablar, cambio de voz, babeo, elevación de la lengua o imposibilidad de abrir la boca.
• Fiebre alta o persistente, escalofríos, confusión, desmayo, decaimiento importante o incapacidad de beber.
• Dolor ocular, alteración visual, edema periocular o signos de extensión cervical profunda.
• Si presenta cualquiera de estos signos, NO esperar la próxima dosis ni el control programado: acudir a un servicio de urgencia.`,
    ind_pedia: `CUIDADOS POSTOPERATORIOS PEDIÁTRICOS
• Un adulto debe supervisar los medicamentos y anotar hora y cantidad; medir con jeringa oral, nunca con cuchara doméstica.
• Confirmar en el frasco la concentración indicada en la receta; no intercambiar presentaciones manteniendo los mismos ml.
• Mientras dure la anestesia, evitar morder labio, mejilla o lengua; supervisar y evitar alimentos calientes.
• Dieta blanda, líquidos y reposo relativo 24–48 horas; no manipular la herida ni enjuagar vigorosamente el primer día.
• Higiene suave. No indicar colutorios si no sabe escupir con seguridad.
• Sangrado persistente, fiebre, aumento del dolor o hinchazón, rechazo de líquidos o poca orina: control anticipado. Dificultad para respirar o tragar: urgencias.
• Control según procedimiento y pauta del cirujano.`,
  };
  const alveolitis=`\n\n⚠️ Posible alveolitis: dolor intenso que aparece o aumenta entre el 2.º y 5.º día, puede irradiarse al oído y acompañarse de mal sabor u olor. Puede ocurrir sin fiebre. Solicitar control anticipado el mismo día; no esperar al control programado ni aumentar medicamentos por cuenta propia. No introducir sustancias en el alvéolo. Dificultad para respirar o tragar saliva: urgencias.`;
  const concentrations={apap:[120,160,250],ibu:[100,200],amoxi:[250,400,500]};
  const number=value=>String(value??'').trim()===''?NaN:Number(value);
  const fmt=n=>Number(n.toFixed(2)).toLocaleString('es-CL',{maximumFractionDigits:2});
  function pediatric(key,input={}){
    if(key==='pedia_cuidados')return {text:'Sin medicación automática. Insertar las indicaciones de cuidados pediátricos.',doses:[]};
    const kg=number(input.kg),age=number(input.age);
    if(!(kg>0&&kg<=150&&age>=0.25&&age<18))return {error:'Confirma edad (en años, mínimo 3 meses y menor de 18 años) y peso (kg) válidos. En menores de 3 meses, individualizar sin cálculo automático.'};
    const keys=key==='pedia_postqx'?['apap','ibu']:key==='pedia_dolor'?['apap']:key==='pedia_ibu'?['ibu']:key==='pedia_amoxi'?['amoxi']:[];
    if(!keys.length)return {error:'Selecciona una plantilla pediátrica.'};
    if(keys.includes('ibu')&&age<0.5)return {error:'Ibuprofeno: no se calcula en menores de 6 meses. Selecciona paracetamol o individualiza.'};
    const doses=[];
    for(const drug of keys){
      const concentration=number(input[drug]);
      if(!concentrations[drug].includes(concentration))return {error:'Selecciona y confirma la concentración del frasco para cada medicamento.'};
      const interval=drug==='apap'?6:drug==='ibu'?8:12;
      const target=drug==='apap'?Math.min(kg*15,750):drug==='ibu'?Math.min(kg*10,400):Math.min(kg*22.5,875);
      // Redondear hacia abajo a 0,1 ml: nunca exceder el límite por redondeo.
      const ml=Math.floor((target*5/concentration+1e-9)*10)/10;
      const mg=ml*concentration/5;
      if(ml<=0)return {error:'Volumen demasiado pequeño para esta concentración; individualizar.'};
      doses.push({drug,concentration,interval,ml,mg,dailyMg:mg*24/interval});
    }
    const text=doses.map(d=>{
      const name={apap:'PARACETAMOL',ibu:'IBUPROFENO',amoxi:'AMOXICILINA'}[d.drug];
      let instructions=d.drug==='amoxi'?'por 3 días; reevaluación obligatoria a las 48–72 horas para decidir continuación o ajuste.':key==='pedia_postqx'?'durante las primeras 24–48 horas según indicación; después solo si hay dolor, máximo 3 días sin control.':'solo si hay dolor, máximo 3 días sin control.';
      const limit=d.drug==='apap'?'Tope de esta plantilla: 60 mg/kg/día y 3.000 mg/día, el menor. No duplicar con otros productos que contengan paracetamol.':d.drug==='ibu'?'Tope de esta plantilla: 30 mg/kg/día y 1.200 mg/día, el menor. Evitar con deshidratación, nefropatía, sangrado digestivo o alergia a AINE.':'Tope: 875 mg por toma (45 mg/kg/día hasta dosis adulta). Solo con indicación infecciosa; no usar con alergia a penicilinas. Revisar función renal.';
      return `${name} suspensión ${d.concentration} mg/5 ml\n${fmt(d.ml)} ml (${fmt(d.mg)} mg) por vía oral cada ${d.interval} horas ${instructions}\nTotal si recibe todas las tomas: ${fmt(d.dailyMg)} mg/día.\n${limit}`;
    }).join('\n\n');
    return {doses,text:`PESO: ${fmt(kg)} kg · EDAD: ${fmt(age)} años\n\n${text}\n\nAgitar el frasco; medir con jeringa oral. Confirmar presentación, alergias y medicación concomitante.${key==='pedia_postqx'?' No añadir dosis intermedias ni alternar por cuenta propia.':''}`};
  }
  // Pautas individuales para ADULTOS: no se insertan sin selección y confirmación.
  const postQxAntibiotics=Object.freeze({
    ninguno:'',
    amoxicilina500_7d:`AMOXICILINA 500 mg
1 cápsula (500 mg) por vía oral cada 8 horas durante 7 días.
Uso solamente con indicación clínica individual; descartar alergia a penicilinas, evaluar función renal e interacciones. Reevaluar a las 48–72 horas.`,
    amoxicilina1000_7d:`AMOXICILINA 1 g
1 comprimido (1.000 mg) por vía oral cada 12 horas durante 7 días.
Uso solamente con indicación clínica individual; descartar alergia a penicilinas, evaluar función renal e interacciones. Reevaluar a las 48–72 horas.`,
    amoxiclav875_7d:`AMOXICILINA 875 mg / ÁCIDO CLAVULÁNICO 125 mg
1 comprimido por vía oral cada 12 horas durante 7 días, al inicio de las comidas.
Reservar para indicación clínica individual que justifique mayor espectro. Comprobar alergia a betalactámicos, función renal y antecedentes de lesión hepática por amoxicilina/clavulánico. Reevaluar a las 48–72 horas.`,
    azitromicina5d:`AZITROMICINA
Día 1: 500 mg por vía oral en una dosis.
Días 2 a 5: 250 mg por vía oral cada 24 horas.
Alternativa en alergia inmediata a penicilinas cuando el antibiótico esté indicado. Verificar riesgo de QT prolongado, arritmias, interacciones y resistencia local. Reevaluar clínicamente.`,
    cefalexina500_5d:`CEFALEXINA 500 mg
1 cápsula (500 mg) por vía oral cada 6 horas durante 5 días.
Solo considerar en antecedente de alergia a penicilina NO inmediata y NO grave, previa caracterización clínica. Evitar si hubo anafilaxia, angioedema, urticaria inmediata o reacción cutánea grave a betalactámicos. Reevaluar a las 48–72 horas.`
  });
  function adultRegimen(key,steroid='dexametasona',antibiotic='ninguno'){
    const base=adult[key]||'';
    if(key!=='Post_Qx1')return base;
    const alternative=Object.hasOwn(postSteroids,steroid)?postSteroids[steroid]:postSteroids.dexametasona;
    let result=base.replace(postSteroids.dexametasona,alternative);
    const antibioticText=Object.hasOwn(postQxAntibiotics,antibiotic)?postQxAntibiotics[antibiotic]:'';
    if(antibioticText){
      // No depender de la presencia exacta del marcador Control para no perder una pauta seleccionada.
      const at=result.lastIndexOf('\n\nControl:');
      result=at>=0
        ? result.slice(0,at)+'\n\n'+antibioticText+result.slice(at)
        : result.trim()+'\n\n'+antibioticText;
    }
    return result.replace(/\n{3,}/g,'\n\n').trim();
  }
  globalThis.ORION_CMF_CLINICAL={version:'1.4.5',adult,instructions,alveolitis,pediatric,concentrations,postSteroids,postQxAntibiotics,adultRegimen};
})();
