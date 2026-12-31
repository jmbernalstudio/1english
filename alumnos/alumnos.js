// 1english · maqueta de la zona de alumnos. Nombres, notas y mensajes inventados.
// Los cuatro papeles comparten los mismos datos: lo que hace uno lo ven los demás.

const $ = (s, en = document) => en.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const UNO = 'M71 0A71 71 0 0 1 0 71V41A41 41 0 0 0 41 0ZM41 71H71V127H112V157H0V127H41Z';
const HOY = 'Miércoles 13 de enero';
const PARTES = [['Reading', 35], ['Gram & Vocab', 89], ['Writing', 20], ['Listening', 20], ['Speaking', 20]];
const APRUEBA = 60;
const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1'];

/* ---------- datos ---------- */
const inicial = () => {
  const a = {};
  const mete = (grupo, l) => l.forEach(([nombre, notas]) => {
    const id = nombre.toLowerCase().replace(/[^a-z]/g, '');
    a[id] = { id, nombre, grupo, notas: { 1: notas || [], 2: [] }, faltas: [], comentario: null };
  });
  mete('B1', [['Lucía Romero', [27, 64, 11, 15, 16]], ['Pablo Vega', [30, 75, 15, 17, 14]], ['Inés Soto', [22, 58, 13, 12, 11]], ['Mateo Gil', [18, 49, 10, 13, 15]], ['Carla Ríos', [33, 81, 17, 18, 18]], ['Álvaro Peña', [25, 60, 14, 11, 13]], ['Nerea Cano', [29, 70, 16, 16, 17]], ['Diego Lara', [21, 55, 9, 14, 12]]]);
  mete('A2', [['Daniel Rubio', [26, 66, 14, 15, 16]], ['Sara Campos', [31, 72, 16, 17, 15]], ['Iván Prieto', [19, 51, null, 12, 13]], ['Laura Moya', [24, 63, null, 14, null]], ['Adrián Sanz', []], ['Celia Bravo', []]]);
  mete('K3', [['Hugo Romero'], ['Vera Luna'], ['Leo Marín'], ['Alma Cruz'], ['Bruno Díez'], ['Noa Vidal']]);
  mete('C1', [['Marta Reyes', [30, 78, 15, 17, 17]], ['Javier Otero', [28, 70, 14, 16, 18]], ['Elena Pardo', [32, 80, 16, 18, 16]], ['Sergio Mora', [24, 61, 12, 13, 15]], ['Rocío Nieto', [29, 74, 15, 15, 17]]]);
  const id = (n) => Object.values(a).find((x) => x.nombre.startsWith(n));
  id('Lucía').comentario = { texto: 'Se ha soltado mucho hablando. En Writing le faltan conectores: con dos textos cortos a la semana lo sube seguro.', quien: 'Chris', cuando: '17 de diciembre' };
  id('Hugo').comentario = { texto: 'Ya se sabe los colores y los números, y es el primero en salir a cantar. Está muy contento en clase.', quien: 'Chris', cuando: '15 de diciembre' };
  id('Marta').comentario = { texto: 'Muy buen nivel. De aquí a junio toca practicar exámenes con tiempo, sobre todo el Writing.', quien: 'Theo', cuando: '17 de diciembre' };
  id('Lucía').faltas = [{ dia: 'Lunes 14 de diciembre', tipo: 'Falta avisada' }];
  id('Marta').faltas = [{ dia: 'Martes 1 de diciembre', tipo: 'Llegó tarde' }];
  return {
    papel: '', vista: '', hijo: id('Lucía').id, tri: 1, grupo: 'B1', fila: 0, buscar: '', ficha: '',
    alumnos: a,
    publicadas: { B1: true, A2: false, C1: true },
    lista: {}, listaHecha: {}, avisadas: {},
    peticiones: [{ n: 1, alumno: id('Inés').id, tipo: 'comentario', texto: 'Le cuesta mucho el Listening. ¿Qué puede hacer en casa?', estado: 'abierta' }],
    avisos: [{ para: 'Todos', texto: 'Ya están las notas del primer trimestre. Las del segundo salen en marzo.', cuando: '8 de enero' }],
  };
};
const GRUPOS = {
  A2: { profe: 'Chris', dias: 'Lunes y miércoles', hora: '16:30', fin: '18:00', hoy: true, prox: ['Hoy, miércoles 13', 'Lunes 18', 'Miércoles 20'] },
  B1: { profe: 'Chris', dias: 'Lunes y miércoles', hora: '18:00', fin: '19:30', hoy: true, prox: ['Hoy, miércoles 13', 'Lunes 18', 'Miércoles 20'] },
  K3: { profe: 'Chris', dias: 'Martes y jueves', hora: '17:00', fin: '18:00', prox: ['Jueves 14', 'Martes 19', 'Jueves 21'] },
  C1: { profe: 'Theo', dias: 'Martes y jueves', hora: '19:00', fin: '20:30', prox: ['Jueves 14', 'Martes 19', 'Jueves 21'] },
};
const CITAS = ['Martes 19, a las 16:00', 'Jueves 21, a las 16:00', 'Jueves 21, a las 20:00'];

const LLAVE = '1english-maqueta-1';
let S = inicial();
try { const g = JSON.parse(sessionStorage.getItem(LLAVE)); if (g) S = g; } catch { /* sin memoria del navegador también funciona */ }
const guarda = () => { try { sessionStorage.setItem(LLAVE, JSON.stringify(S)); } catch { /* nada */ } };

const pct = (puntos, i) => Math.round((puntos / PARTES[i][1]) * 100);
const completa = (n) => PARTES.every((_, i) => Number.isFinite(n[i]));
const media = (n) => Math.round(PARTES.reduce((s, _, i) => s + pct(n[i], i), 0) / PARTES.length);
const delGrupo = (g) => Object.values(S.alumnos).filter((x) => x.grupo === g);
const cuantas = (x) => (!x.faltas.length ? 'Sin faltas' : x.faltas.length === 1 ? '1 falta o retraso' : `${x.faltas.length} faltas o retrasos`);
const avisoHoy = (x) => (S.avisadas[x.id] || []).includes(GRUPOS[x.grupo].prox[0]);
const nombreCorto = (x) => x.nombre.split(' ')[0];

/* ---------- iconos: rellenos y de esquinas rectas ---------- */
const ico = (d) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path fill="currentColor" fill-rule="evenodd" d="${d}"/></svg>`;
const I = {
  casa: ico('M10 1L19 9V19H12V13H8V19H1V9Z'),
  notas: ico('M2 11H6V19H2ZM8 1H12V19H8ZM14 6H18V19H14Z'),
  dias: ico('M4 1H7V3H13V1H16V3H19V19H1V3H4ZM4 9V16H16V9Z'),
  habla: ico('M1 2H19V14H9L4 19V14H1Z'),
  lista: ico('M1 1H19V19H1ZM8.500 14.500L15.500 7.500L13.500 5.500L8.500 10.500L6.500 8.500L4.500 10.500Z'),
  gente: ico('M10 1A4.500 4.500 0 1 1 10 10A4.500 4.500 0 0 1 10 1ZM1 19V12H19V19Z'),
  avisa: ico('M1 7H7L17 1V18L7 13H6V18H3V13H1Z'),
};
const chev = (d) => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="${d < 0 ? 'M13 2.060L6.060 9L13 15.940' : 'M5 2.060L11.940 9L5 15.940'}" fill="none" stroke="currentColor" stroke-width="3"/></svg>`;

const MENU = {
  familia: { nombre: 'Ana Romero', que: 'Familia', v: [['inicio', 'Inicio', 'casa'], ['notas', 'Notas', 'notas'], ['horario', 'Horario', 'dias'], ['hablar', 'Hablar', 'habla']] },
  alumna: { nombre: 'Marta Reyes', que: 'Alumna', v: [['inicio', 'Inicio', 'casa'], ['notas', 'Notas', 'notas'], ['horario', 'Horario', 'dias'], ['hablar', 'Hablar', 'habla']] },
  profe: { nombre: 'Chris', que: 'Profesor', v: [['hoy', 'Hoy', 'casa'], ['lista', 'Lista', 'lista'], ['poner', 'Notas', 'notas'], ['mensajes', 'Mensajes', 'habla']] },
  theo: { nombre: 'Theo', que: 'Dirección', v: [['resumen', 'Resumen', 'casa'], ['alumnos', 'Alumnos', 'gente'], ['avisos', 'Avisos', 'avisa'], ['mensajes', 'Mensajes', 'habla']] },
};

/* ---------- trozos que se repiten ---------- */
const btn = (hace, texto, clase = 'boton', mas = '') => `<button type="button" class="${clase}" data-hace="${hace}" ${mas}>${texto}</button>`;
const op = (hace, texto, si, clase = '') => btn(hace, texto, `opcion ${clase}`, `aria-pressed="${!!si}"`);
const cab = (t, p = '', derecha = '') => `<div class="cabecera"><div><h1 tabindex="-1">${t}</h1>${p ? `<p>${p}</p>` : ''}</div>${derecha}</div>`;
const arco = '<svg class="arco" aria-hidden="true" viewBox="0 0 100 100"><circle cx="100" cy="0" r="78.873" stroke-width="42.254"/></svg>';
const quien = () => S.alumnos[S.papel === 'alumna' ? 'martareyes' : S.hijo];
const hijos = () => (S.papel === 'familia' ? `<div class="opciones hijos" role="group" aria-label="Elige un hijo">${Object.values(S.alumnos).filter((x) => x.nombre.endsWith('Romero')).map((x) => op(`hijo:${x.id}`, `${nombreCorto(x)}, ${x.grupo}`, x.id === S.hijo)).join('')}</div>` : '');
const bocadillo = (c, vacio) => (c
  ? `<div class="globo"><p>${esc(c.quien)}, ${c.cuando}</p><h2>${esc(c.texto)}</h2></div>`
  : `<div class="globo"><h2>${vacio}</h2></div>`);
const partes = (n) => `<div class="partes">${PARTES.map(([p, max], i) => {
  const v = pct(n[i], i);
  return `<div><p><span><strong lang="en">${esc(p)}</strong>, ${n[i]} de ${max}</span><span class="${v < APRUEBA ? 'flojo' : ''}">${v} %</span></p><div class="barra ${v < APRUEBA ? 'mal' : ''}"><i style="width:${v}%"></i></div></div>`;
}).join('')}</div>`;

/* ---------- familia y alumna mayor ---------- */
const V = {};
V.inicio = () => {
  const x = quien(), g = GRUPOS[x.grupo], yo = S.papel === 'alumna', n = x.notas[1];
  const hay = S.publicadas[x.grupo] && completa(n);
  const avisos = S.avisos.filter((v) => v.para === 'Todos' || v.para === x.grupo);
  const paso = NIVELES.indexOf(x.grupo);
  const hoy = S.listaHecha[x.grupo] && S.lista[x.id];
  const cita = S.peticiones.find((p) => p.alumno === x.id && p.cita);
  return cab(`Hola, ${yo ? 'Marta' : 'Ana'}`, `${HOY}`, hijos()) + `<div class="rejilla">
    ${hoy && hoy !== 'esta' && !yo && !(hoy === 'falta' && avisoHoy(x)) ? `<div class="panel rojo c12"><h2>${nombreCorto(x)} ${hoy === 'falta' ? 'no ha venido hoy a clase' : 'ha llegado tarde hoy a clase'}</h2><p>Si pasa algo, escríbenos desde Hablar.</p></div>` : ''}
    <div class="c7">${bocadillo(x.comentario, 'Todavía no hay ningún comentario.')}</div>
    <div class="panel rojo c5"><p>Próxima clase</p><h2>${g.prox[0]}</h2><p>De ${g.hora} a ${g.fin}, con ${g.profe}</p>${cita ? `<p style="margin-top:16px"><strong>Tutoría: ${cita.cita}</strong></p>` : ''}<div class="fila-fin">${btn('ir:horario', yo ? 'No puedo ir' : 'No puede ir', 'boton claro ancho')}</div></div>
    ${paso < 0 ? `<div class="panel claro c7"><h2>En K3 no hay notas</h2><p style="margin-top:8px">Es el grupo de los más pequeños. Al final del trimestre se lleva a casa el libro con todos sus trabajos.</p></div>`
    : `<div class="panel claro c7"><h2>${yo ? 'Estás' : `${nombreCorto(x)} está`} en ${x.grupo}</h2><p>${yo ? 'Te presentas' : 'Se presenta'} al ${{ A2: 'A2 Key', B1: 'B1 Preliminary', B2: 'B2 First', C1: 'C1 Advanced' }[x.grupo]} en junio.</p>
      <div class="escalera" role="img" aria-label="Escalón ${paso + 1} de 5">${NIVELES.map((l, i) => `<div style="padding-bottom:${i * 14}px;color:${i === paso ? 'var(--rojo)' : i < paso ? 'var(--azul)' : '#B9C3E6'}"><svg viewBox="0 0 112 157"><path fill="currentColor" d="${UNO}"/></svg><span style="color:var(--azul)">${l}</span></div>`).join('')}</div></div>`}
    ${paso < 0 ? '' : `<div class="panel linea c5"><p>Primer trimestre</p>${hay ? `<p class="cifra" style="margin:24px 0">${media(n)}<small> %</small></p>${btn('ir:notas', 'Ver las cinco partes', 'enlace')}` : '<h2>Las notas aún no están</h2><p>Te avisaremos cuando salgan.</p>'}</div>`}
    <div class="c12 sep"><h2>Avisos de la academia</h2><ul class="lista" style="margin-top:16px">${avisos.map((v) => `<li><p>${esc(v.texto)}</p><span style="white-space:nowrap">${v.cuando}</span></li>`).join('')}</ul></div>
  </div>`;
};
V.notas = () => {
  const x = quien(), yo = S.papel === 'alumna', n = x.notas[S.tri];
  if (x.grupo === 'K3') return cab('En K3 no hay notas', '', hijos()) + `<div class="rejilla"><div class="c7">${bocadillo(x.comentario, 'Todavía no hay ningún comentario.')}</div><div class="panel claro c5"><h2>El libro de ${nombreCorto(x)}</h2><p style="margin-top:8px">Al final de cada trimestre se lleva a casa el libro con todos sus trabajos. El próximo, en marzo.</p></div></div>`;
  const hay = completa(n) && (S.tri === 2 || S.publicadas[x.grupo]);
  const m = hay && media(n);
  const flojas = hay ? PARTES.filter((_, i) => pct(n[i], i) < APRUEBA).map(([p]) => p) : [];
  return cab(yo ? 'Tus notas' : `Las notas de ${nombreCorto(x)}`, '', hijos()) + `
  <div class="opciones" role="group" aria-label="Trimestre">${[1, 2].map((t) => op(`tri:${t}`, t === 1 ? 'Primer trimestre' : 'Segundo', S.tri === t)).join('')}</div>
  ${hay ? `<div class="rejilla" style="margin-top:16px">
    <div class="panel rojo c5" style="display:flex;flex-direction:column;justify-content:space-between;gap:40px"><p class="cifra">${m}<small> %</small></p><div><h2>${m >= APRUEBA ? 'Aprobado' : 'Todavía no llega'}</h2><p>Es la media de las cinco partes. Se aprueba con ${APRUEBA}.</p></div></div>
    <div class="panel linea c7">${partes(n)}</div>
    <div class="panel claro c12"><h2>${flojas.length ? `Lo que toca reforzar: <span lang="en">${esc(flojas.join(' y '))}</span>` : 'Todas las partes por encima del 60'}</h2><p style="margin-top:8px">${flojas.length ? `La raya de cada barra marca el 60. ${yo ? 'Si quieres saber cómo mejorarlo, pregúntalo.' : 'Si quieres saber cómo ayudarle en casa, pregúntalo.'}` : 'La raya de cada barra marca el 60.'}</p><div class="fila-fin">${btn('ir:hablar', `Preguntar a ${GRUPOS[x.grupo].profe}`, 'boton ancho')}</div></div>
  </div>` : `<div class="panel claro" style="margin-top:16px"><h2>${S.tri === 2 ? 'El examen es en marzo' : 'Todavía no están puestas'}</h2><p style="margin-top:8px">Las notas aparecerán aquí en cuanto ${GRUPOS[x.grupo].profe} las publique.</p></div>`}`;
};
V.horario = () => {
  const x = quien(), g = GRUPOS[x.grupo], yo = S.papel === 'alumna', av = S.avisadas[x.id] || [];
  return cab(yo ? 'Tu horario' : `El horario de ${nombreCorto(x)}`, `${g.dias}, de ${g.hora} a ${g.fin}. Con ${g.profe}.`, hijos()) + `<div class="rejilla">
    <div class="c7"><h2>Próximas clases</h2><ul class="lista apila" style="margin-top:16px">${g.prox.map((d) => {
      const si = av.includes(d);
      return `<li><div><strong>${d}</strong><p>${si ? `Avisado: ${yo ? 'no vas' : 'no va'}` : `De ${g.hora} a ${g.fin}`}</p></div>${btn(`noVa:${d}`, si ? 'Sí que va'.replace('va', yo ? 'voy' : 'va') : yo ? 'No puedo ir' : 'No puede ir', `boton ancho ${si ? '' : 'borde'}`)}</li>`;
    }).join('')}</ul></div>
    <div class="panel claro c5"><h2>${x.faltas.length ? 'Faltas y retrasos' : 'Ninguna falta'} este curso</h2>${x.faltas.map((f) => `<p style="margin-top:12px"><strong>${f.dia}</strong><br>${f.tipo}</p>`).join('')}</div>
    <div class="c12 sep"><h2>Fechas importantes</h2><ul class="lista" style="margin-top:16px">${(x.grupo === 'K3' ? [['Libro del segundo trimestre', 'Marzo'], ['Fin de las clases', 'Junio']] : [['Examen del segundo trimestre', 'Marzo'], ['Repaso antes del examen oficial', 'Junio'], ['Examen oficial de Cambridge', 'Finales de junio']]).map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></div></div>`;
};
V.hablar = () => {
  const x = quien(), yo = S.papel === 'alumna', g = GRUPOS[x.grupo];
  const mias = S.peticiones.filter((p) => p.alumno === x.id).slice().reverse();
  return cab(yo ? `Habla con ${g.profe}` : `¿Quieres saber cómo va ${nombreCorto(x)}?`, '', hijos()) + `<div class="rejilla">
    <form class="c7" data-envia="pide"><label class="campo">Tu pregunta para ${g.profe}<textarea name="texto" placeholder="${yo ? '¿Cómo puedo mejorar el Writing?' : '¿Cómo podemos ayudarle en casa?'}" required></textarea></label>
      <fieldset><legend>¿Cómo prefieres la respuesta?</legend><div class="opciones">${op('tipo:comentario', 'Por escrito', (S.tipo || 'comentario') === 'comentario')}${op('tipo:tutoria', 'En una tutoría', S.tipo === 'tutoria')}</div></fieldset>
      <div class="fila-fin"><button class="boton ancho">Enviar</button></div></form>
    <div class="c5"><h2>Lo que has preguntado</h2>${mias.length ? `<ul class="lista" style="margin-top:16px">${mias.map((p) => `<li><div><p>${esc(p.texto)}</p><strong>${p.estado === 'abierta' ? (p.tipo === 'tutoria' ? 'Tutoría pedida. Te diremos el día.' : `Enviado a ${g.profe}`) : p.cita ? `Tutoría: ${p.cita}` : 'Contestado. Lo tienes en Inicio.'}</strong></div>${p.estado === 'abierta' ? btn(`quita:${p.n}`, 'Cancelar', 'enlace') : ''}</li>`).join('')}</ul>` : '<p style="margin-top:8px">Todavía nada. Cuando preguntes algo, lo verás aquí.</p>'}</div></div>`;
};

/* ---------- profesor ---------- */
const abiertas = () => S.peticiones.filter((p) => p.estado === 'abierta' && (S.papel === 'theo' || GRUPOS[S.alumnos[p.alumno].grupo].profe === 'Chris'));
const faltanNotas = (g) => (g === 'K3' ? 0 : delGrupo(g).filter((x) => !completa(x.notas[1])).length);
V.hoy = () => {
  const p = abiertas().length;
  return cab('Hola, Chris', HOY) + `<div class="rejilla">${['A2', 'B1'].map((k) => {
    const g = GRUPOS[k], hecha = S.listaHecha[k], no = delGrupo(k).filter((x) => (S.avisadas[x.id] || []).includes(g.prox[0]));
    return `<div class="panel ${hecha ? 'claro' : 'rojo'} c6"><p>De ${g.hora} a ${g.fin}</p><h2>${k}, ${delGrupo(k).length} alumnos</h2><p>${hecha ? 'Lista pasada' : no.length ? `${no.map(nombreCorto).join(' y ')} no ${no.length > 1 ? 'vienen' : 'viene'}` : 'Nadie ha avisado de que falte'}</p><div class="fila-fin">${btn(`pasar:${k}`, hecha ? 'Cambiar la lista' : 'Pasar lista', `boton ${hecha ? 'borde' : 'claro'} ancho`)}</div></div>`;
  }).join('')}
  <div class="c12 sep"><h2>Lo que tienes pendiente</h2><ul class="lista apila" style="margin-top:16px">
    ${faltanNotas('A2') || !S.publicadas.A2 ? `<li><div><strong>Notas de A2, primer trimestre</strong><p>${faltanNotas('A2') ? `Faltan ${faltanNotas('A2')} alumnos por completar` : 'Completas, sin publicar'}</p></div>${btn('poner:A2', 'Poner notas', 'boton borde ancho')}</li>` : ''}
    ${p ? `<li><div><strong>${p === 1 ? 'Una familia espera respuesta' : `${p} familias esperan respuesta`}</strong><p>${abiertas().map((q) => nombreCorto(S.alumnos[q.alumno])).join(', ')}</p></div>${btn('ir:mensajes', 'Contestar', 'boton borde ancho')}</li>` : ''}
    ${!p && S.publicadas.A2 ? '<li><strong>Nada. Está todo al día.</strong></li>' : ''}</ul></div></div>`;
};
const eligeGrupo = (l) => `<div class="opciones" role="group" aria-label="Grupo">${l.map((g) => op(`grupo:${g}`, g, S.grupo === g)).join('')}</div>`;
V.lista = () => {
  if (!GRUPOS[S.grupo].hoy) S.grupo = 'B1';
  const g = GRUPOS[S.grupo], l = delGrupo(S.grupo);
  const est = (x) => S.lista[x.id] || ((S.avisadas[x.id] || []).includes(g.prox[0]) ? 'falta' : 'esta');
  const no = l.filter((x) => est(x) === 'falta' && !avisoHoy(x)).length;
  return cab(`Lista de ${S.grupo}`, `Hoy, de ${g.hora} a ${g.fin}`, eligeGrupo(['A2', 'B1'])) + `<ul class="lista apila">${l.map((x) => `<li><div><strong>${esc(x.nombre)}</strong>${(S.avisadas[x.id] || []).includes(g.prox[0]) ? '<p>Han avisado de que no viene</p>' : ''}</div><div class="opciones tres" role="group" aria-label="${esc(x.nombre)}">${[['esta', 'Está'], ['tarde', 'Tarde'], ['falta', 'Falta']].map(([k, t]) => op(`marca:${x.id}:${k}`, t, est(x) === k, k === 'esta' ? '' : 'falta')).join('')}</div></li>`).join('')}</ul>
  <div class="fila-fin">${btn('guardaLista', 'Guardar la lista', 'boton ancho')}<p>${no ? `Avisaremos a ${no === 1 ? 'una familia' : `${no} familias`}.` : 'No hay que avisar a nadie.'}</p></div>`;
};
V.poner = () => {
  if (S.grupo === 'K3' || S.grupo === 'C1') S.grupo = 'B1';
  const l = delGrupo(S.grupo); S.fila = Math.min(S.fila, l.length - 1);
  const f = faltanNotas(S.grupo), pub = S.publicadas[S.grupo];
  return cab(`Notas de ${S.grupo}`, 'Primer trimestre. Escribe los puntos y el tanto por ciento sale solo.', eligeGrupo(['A2', 'B1'])) + `
  <div class="pasa">${btn('fila:-1', chev(-1), '', 'aria-label="Alumno anterior"')}<strong id="cual">${S.fila + 1} de ${l.length}</strong>${btn('fila:1', chev(1), '', 'aria-label="Alumno siguiente"')}</div>
  <div class="tabla notas"><table><thead><tr><th>Alumno</th>${PARTES.map(([p, m]) => `<th><span lang="en">${esc(p)}</span>, ${m}</th>`).join('')}<th class="n">Media</th></tr></thead><tbody>${l.map((x, i) => `<tr class="${i === S.fila ? 'actual' : ''}" data-id="${x.id}"><th scope="row">${esc(x.nombre)}</th>${PARTES.map(([p, m], k) => {
    const v = x.notas[1][k];
    return `<td data-t="${esc(p)}, de ${m}"><input class="puntos ${Number.isFinite(v) && pct(v, k) < APRUEBA ? 'mal' : ''}" type="number" inputmode="numeric" min="0" max="${m}" value="${Number.isFinite(v) ? v : ''}" data-parte="${k}" aria-label="${esc(p)} de ${esc(x.nombre)}, de ${m}"></td>`;
  }).join('')}<td class="n" data-t="Media"><span class="media ${completa(x.notas[1]) && media(x.notas[1]) < APRUEBA ? 'flojo' : ''}">${completa(x.notas[1]) ? `${media(x.notas[1])} %` : 'Por poner'}</span></td></tr>`).join('')}</tbody></table></div>
  <div class="fila-fin">${btn('publica', pub ? 'Publicadas' : 'Publicar a las familias', 'boton ancho', pub || f ? 'disabled' : '')}<p id="falta">${pub ? 'Las familias ya las ven. Si cambias una, la ven cambiada.' : f ? `Faltan ${f} alumnos por completar.` : 'Están todas. Las familias aún no las ven.'}</p></div>`;
};
V.mensajes = () => {
  const l = abiertas(), theo = S.papel === 'theo';
  return cab('Mensajes', l.length ? '' : 'No hay nada pendiente.') + `<div class="rejilla">${l.map((p) => {
    const x = S.alumnos[p.alumno], de = x.id === 'martareyes' ? 'Marta' : `La familia de ${nombreCorto(x)}`;
    return `<div class="c12"><div class="globo"><p>${de}, ${x.grupo}${theo ? `, para ${GRUPOS[x.grupo].profe}` : ''}</p><h2>${esc(p.texto)}</h2></div>${p.tipo === 'tutoria'
      ? `<fieldset><legend>Quiere una tutoría. Elige el día</legend><div class="opciones">${CITAS.map((c) => op(`cita:${p.n}:${c}`, c)).join('')}</div></fieldset>`
      : `<form data-envia="contesta:${p.n}"><label class="campo">Tu respuesta<textarea name="texto" required></textarea></label><div class="fila-fin"><button class="boton ancho">Enviar</button><p>${x.id === 'martareyes' ? 'Marta' : 'La familia'} la verá en su inicio.</p></div></form>`}</div>`;
  }).join('')}</div>`;
};

/* ---------- Theo ---------- */
V.resumen = () => {
  const t = Object.values(S.alumnos), falt = t.filter((x) => S.lista[x.id] === 'falta' && S.listaHecha[x.grupo]).length;
  return cab('Hola, Theo', HOY) + `<div class="rejilla">
    <div class="panel rojo c4 total"><p class="cifra">${t.length}</p><h2>alumnos</h2></div>
    <div class="panel azul c4 total"><p class="cifra">${falt}</p><h2>${falt === 1 ? 'falta' : 'faltas'} hoy</h2></div>
    <div class="panel claro c4 total"><p class="cifra">${abiertas().length}</p><h2>${abiertas().length === 1 ? 'mensaje' : 'mensajes'} sin contestar</h2></div>
    <div class="c12 sep"><h2>Los grupos</h2><div class="tabla ficha" style="margin-top:8px"><table><thead><tr><th>Grupo</th><th>Profesor</th><th>Horario</th><th>Alumnos</th><th class="n">Notas</th></tr></thead><tbody>${Object.entries(GRUPOS).map(([k, g]) => {
      const n = delGrupo(k).length, f = faltanNotas(k);
      return `<tr class="pulsa" data-hace="verGrupo:${k}" tabindex="0"><th scope="row">${k}</th><td>${g.profe}</td><td>${g.dias}, ${g.hora}</td><td>${n} alumnos</td><td class="resumido">${g.profe}. ${g.dias}, ${g.hora}. ${n} alumnos.</td><td class="n">${k === 'K3' ? 'Sin notas' : S.publicadas[k] ? 'Publicadas' : f ? `<strong class="flojo">Faltan ${f}</strong>` : 'Sin publicar'}</td></tr>`;
    }).join('')}</tbody></table></div></div></div>`;
};
const filas = () => {
  const b = S.buscar.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const l = Object.values(S.alumnos).filter((x) => (S.grupo === 'Todos' || x.grupo === S.grupo) && x.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(b)).sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  return l.length ? l.map((x) => `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td>${x.grupo}</td><td>${GRUPOS[x.grupo].profe}</td><td>${cuantas(x)}</td><td class="resumido">${x.grupo}, con ${GRUPOS[x.grupo].profe}. ${cuantas(x)}.</td><td class="n">${completa(x.notas[1]) ? `<span class="${media(x.notas[1]) < APRUEBA ? 'flojo' : ''}"><strong>${media(x.notas[1])} %</strong></span>` : x.grupo === 'K3' ? 'Sin notas' : 'Por poner'}</td></tr>`).join('') : '<tr><td colspan="5">No hay nadie con ese nombre en este grupo.</td></tr>';
};
V.alumnos = () => {
  if (S.ficha) {
    const x = S.alumnos[S.ficha], n = x.notas[1];
    return btn('ficha:', 'Volver a la lista', 'enlace', 'style="min-height:48px"') + cab(esc(x.nombre), `${x.grupo}, con ${GRUPOS[x.grupo].profe}. ${GRUPOS[x.grupo].dias}, ${GRUPOS[x.grupo].hora}.`) + `<div class="rejilla">
      ${completa(n) ? `<div class="panel rojo c5"><p>Primer trimestre</p><p class="cifra" style="margin-top:32px">${media(n)}<small> %</small></p></div><div class="panel linea c7">${partes(n)}</div>` : `<div class="panel claro c12"><h2>${x.grupo === 'K3' ? 'En K3 no hay notas' : 'Notas sin completar'}</h2></div>`}
      <div class="c7">${bocadillo(x.comentario, 'Todavía no tiene ningún comentario.')}</div><div class="panel claro c5"><h2>Faltas y retrasos</h2>${x.faltas.length ? x.faltas.map((f) => `<p style="margin-top:12px"><strong>${f.dia}</strong><br>${f.tipo}</p>`).join('') : '<p style="margin-top:8px">Ninguno este curso.</p>'}</div></div>`;
  }
  return cab('Alumnos', '', btn('alta', S.alta ? 'Cerrar' : 'Añadir alumno', `boton ancho ${S.alta ? 'borde' : ''}`)) + `
  ${S.alta ? `<form class="panel claro" data-envia="alta" style="margin-bottom:32px"><div class="rejilla"><label class="campo c6">Nombre y apellido<input name="nombre" required autocomplete="off"></label><fieldset class="c6" style="margin:0"><legend>Grupo</legend><div class="opciones">${Object.keys(GRUPOS).map((g) => op(`altaGrupo:${g}`, g, (S.altaG || 'A2') === g)).join('')}</div></fieldset></div><div class="fila-fin"><button class="boton ancho">Guardar</button></div></form>` : ''}
  <div class="rejilla"><label class="campo c6">Buscar<input id="busca" type="search" value="${esc(S.buscar)}" placeholder="Nombre del alumno" autocomplete="off"></label><fieldset class="c6" style="margin:0"><legend>Grupo</legend>${eligeGrupo(['Todos', ...Object.keys(GRUPOS)])}</fieldset></div>
  <div class="tabla ficha" style="margin-top:24px"><table><thead><tr><th>Alumno</th><th>Grupo</th><th>Profesor</th><th>Faltas y retrasos</th><th class="n">Nota</th></tr></thead><tbody id="filas">${filas()}</tbody></table></div>`;
};
V.avisos = () => cab('Avisos', 'Lo que escribas aquí lo ven las familias en su inicio.') + `<div class="rejilla">
  <form class="c7" data-envia="aviso"><fieldset><legend>¿Para quién?</legend><div class="opciones">${['Todos', ...Object.keys(GRUPOS)].map((g) => op(`para:${g}`, g, (S.para || 'Todos') === g)).join('')}</div></fieldset><label class="campo">El aviso<textarea name="texto" placeholder="El lunes 18 no hay clase." required></textarea></label><div class="fila-fin"><button class="boton ancho">Enviar el aviso</button></div></form>
  <div class="c5"><h2>Enviados</h2><ul class="lista" style="margin-top:16px">${S.avisos.map((v) => `<li><div><p>${esc(v.texto)}</p><strong>${v.para === 'Todos' ? 'Para todos' : `Para ${v.para}`}, ${v.cuando}</strong></div></li>`).join('')}</ul></div></div>`;

/* ---------- entrada ---------- */
const entrada = () => `<div class="entrada"><div class="rojo"><svg viewBox="0 0 71 71" aria-hidden="true"><path d="M71 0A71 71 0 0 1 0 71V41A41 41 0 0 0 41 0Z"/></svg><a href="../" aria-label="1english, ir a la web"><img src="../img/logo-blanco.png" alt="" width="144"></a><p class="hola" lang="en">Hello.</p></div>
  <main class="blanco"><form data-envia="entra"><h1 tabindex="-1">Entra en tu academia</h1><label class="campo" style="margin-top:24px">Tu correo<input type="email" name="correo" placeholder="nombre@correo.es" autocomplete="off" required></label><button class="boton">Enviarme el enlace</button><p style="margin-top:16px">Sin contraseñas: te llega un correo, lo pulsas y ya estás dentro.</p></form>
  <div class="pruebas"><h2>Para probar la maqueta, entra como</h2><div class="opciones">${[['familia', 'Familia'], ['alumna', 'Alumna mayor'], ['profe', 'Profesor'], ['theo', 'Theo']].map(([k, t]) => op(`papel:${k}`, t).replace(' aria-pressed="false"', '')).join('')}</div></div></main></div>`;

/* ---------- pintar ---------- */
const pinta = (foco) => {
  $('#papel').value = S.papel;
  const m = MENU[S.papel];
  if (!m) { $('#app').innerHTML = entrada(); document.title = 'Alumnos · 1english'; } else {
    if (!m.v.some(([k]) => k === S.vista)) S.vista = m.v[0][0];
    const n = S.papel === 'profe' || S.papel === 'theo' ? abiertas().length : 0;
    $('#app').innerHTML = `<div class="marco"><aside><img class="logo" src="../img/logo-blanco.png" alt="1english"><nav aria-label="Secciones">${m.v.map(([k, t, i]) => btn(`ir:${k}`, `${I[i]}<span>${t}</span>${k === 'mensajes' && n ? `<span class="cuenta" aria-label="${n} sin contestar">${n}</span>` : ''}`, '', k === S.vista ? 'aria-current="page"' : '')).join('')}</nav><div class="quien"><strong>${m.nombre}</strong><br>${m.que}<br>${btn('papel:', 'Salir', '')}</div></aside><div><div class="arriba"><img src="../img/logo-color.png" alt="1english">${btn('papel:', 'Salir', '')}</div><main>${['hablar', 'mensajes', 'avisos'].includes(S.vista) ? arco : ''}${V[S.vista]()}</main></div></div>`;
    document.title = `${m.v.find(([k]) => k === S.vista)[1]} · 1english`;
  }
  guarda();
  if (foco) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }); }
};
let reloj;
const di = (t) => { const d = $('#dicho'); d.textContent = t; d.classList.add('sale'); clearTimeout(reloj); reloj = setTimeout(() => d.classList.remove('sale'), 4200); };

/* ---------- lo que hace cada botón ---------- */
const HACE = {
  ir: (v) => { S.vista = v; S.ficha = ''; return true; },
  papel: (p) => { S.papel = p; S.vista = ''; S.ficha = ''; S.grupo = p === 'theo' ? 'Todos' : 'B1'; return true; },
  hijo: (id) => { S.hijo = id; }, tri: (t) => { S.tri = Number(t); }, tipo: (t) => { S.tipo = t; },
  grupo: (g) => { S.grupo = g; S.fila = 0; }, para: (g) => { S.para = g; }, altaGrupo: (g) => { S.altaG = g; },
  pasar: (g) => { S.grupo = g; S.vista = 'lista'; return true; }, poner: (g) => { S.grupo = g; S.fila = 0; S.vista = 'poner'; return true; },
  noVa: (d) => {
    const x = quien(), l = S.avisadas[x.id] || (S.avisadas[x.id] = []), i = l.indexOf(d);
    if (i < 0) { l.push(d); di(`Avisado. ${GRUPOS[x.grupo].profe} lo verá al pasar lista.`); } else { l.splice(i, 1); di('Aviso quitado.'); }
  },
  quita: (n) => { S.peticiones = S.peticiones.filter((p) => p.n !== Number(n)); di('Cancelado.'); },
  marca: (id, k) => { S.lista[id] = k; },
  guardaLista: () => {
    const g = S.grupo, dia = `${HOY}`, l = delGrupo(g);
    l.forEach((x) => {
      const av = (S.avisadas[x.id] || []).includes(GRUPOS[g].prox[0]);
      S.lista[x.id] = S.lista[x.id] || (av ? 'falta' : 'esta');
      x.faltas = x.faltas.filter((f) => f.dia !== dia);
      if (S.lista[x.id] !== 'esta') x.faltas.unshift({ dia, tipo: S.lista[x.id] === 'tarde' ? 'Llegó tarde' : av ? 'Falta avisada' : 'Falta' });
    });
    S.listaHecha[g] = true; S.vista = 'hoy';
    const no = l.filter((x) => S.lista[x.id] === 'falta' && !avisoHoy(x));
    di(no.length ? `Lista guardada. Avisamos a la familia de ${no.map(nombreCorto).join(', ')}.` : 'Lista guardada.');
    return true;
  },
  fila: (d) => { const n = delGrupo(S.grupo).length; S.fila = (S.fila + Number(d) + n) % n; },
  publica: () => { S.publicadas[S.grupo] = true; di(`Notas de ${S.grupo} publicadas. Ya las ven las familias.`); },
  cita: (n, c) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; p.cita = c; di(`Tutoría puesta: ${c}.`); return true; },
  verGrupo: (g) => { S.vista = 'alumnos'; S.grupo = g; S.buscar = ''; return true; },
  ficha: (id) => { S.ficha = id; return true; },
  alta: () => { S.alta = !S.alta; },
};
const ENVIA = {
  entra: () => di('Esto es una maqueta: elige abajo como quién quieres entrar.'),
  pide: (d) => { S.peticiones.push({ n: Date.now(), alumno: quien().id, tipo: S.tipo || 'comentario', texto: d.texto, estado: 'abierta' }); di('Enviado. Te avisaremos cuando te contesten.'); },
  contesta: (d, n) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; S.alumnos[p.alumno].comentario = { texto: d.texto, quien: S.papel === 'theo' ? 'Theo' : 'Chris', cuando: 'hoy' }; di('Enviado. Ya lo ven en su inicio.'); },
  aviso: (d) => { S.avisos.unshift({ para: S.para || 'Todos', texto: d.texto, cuando: 'Hoy' }); di('Aviso enviado.'); },
  alta: (d) => { const id = `n${Date.now()}`; S.alumnos[id] = { id, nombre: d.nombre, grupo: S.altaG || 'A2', notas: { 1: [], 2: [] }, faltas: [], comentario: null }; S.alta = false; di(`${d.nombre} ya está en ${S.altaG || 'A2'}.`); },
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-hace]');
  if (!b) return;
  const texto = $('textarea')?.value; // elegir una opción no borra lo que ya has escrito
  const [que, ...v] = b.dataset.hace.split(':');
  const cambia = HACE[que](que === 'cita' ? v[0] : v[0], que === 'cita' ? v.slice(1).join(':') : v[1]);
  const llave = b.dataset.hace;
  pinta(cambia);
  if (!cambia) { const t = $('textarea'); if (t && texto && !t.value) t.value = texto; $(`[data-hace="${CSS.escape(llave)}"]`)?.focus({ preventScroll: true }); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const [que, n] = e.target.dataset.envia.split(':');
  const d = Object.fromEntries([...new FormData(e.target)].map(([k, t]) => [k, t.trim()]));
  if (Object.values(d).some((t) => !t)) return;
  ENVIA[que](d, n);
  if (que !== 'entra') pinta(true);
});
document.addEventListener('input', (e) => {
  const c = e.target;
  if (c.id === 'busca') { S.buscar = c.value; $('#filas').innerHTML = filas(); guarda(); }
  if (c.dataset.parte) {
    const k = Number(c.dataset.parte), max = PARTES[k][1], tr = c.closest('tr'), x = S.alumnos[tr.dataset.id];
    const v = c.value === '' ? null : Math.min(max, Math.max(0, Math.round(Number(c.value))));
    if (v !== null && String(v) !== c.value) c.value = v;
    x.notas[1][k] = v;
    c.classList.toggle('mal', v !== null && pct(v, k) < APRUEBA);
    const m = $('.media', tr), ok = completa(x.notas[1]);
    m.textContent = ok ? `${media(x.notas[1])} %` : 'Por poner';
    m.classList.toggle('flojo', ok && media(x.notas[1]) < APRUEBA);
    const f = faltanNotas(S.grupo);
    if (!S.publicadas[S.grupo]) { $('[data-hace="publica"]').disabled = f > 0; $('#falta').textContent = f ? `Faltan ${f} alumnos por completar.` : 'Están todas. Las familias aún no las ven.'; }
    guarda();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('tr[data-hace]')) e.target.click();
  // en la tabla de notas, Intro baja al siguiente alumno, como en una hoja de cálculo
  if (e.key === 'Enter' && e.target.dataset?.parte) {
    const s = e.target.closest('tr').nextElementSibling;
    if (s && s.offsetParent) $(`[data-parte="${e.target.dataset.parte}"]`, s).focus();
  }
});
document.addEventListener('focusin', (e) => { if (e.target.matches('.puntos')) e.target.select(); });
$('#papel').addEventListener('change', (e) => { HACE.papel(e.target.value); pinta(true); });
pinta();
