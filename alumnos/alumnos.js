// 1english · maqueta de la zona de alumnos. Nombres, notas y mensajes inventados.
// Los cuatro papeles comparten los mismos datos: lo que hace uno lo ven los demás.

const $ = (s, en = document) => en.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const HOY = 'Miércoles 13 de enero';
const PARTES = [['Reading', 35], ['Gram & Vocab', 89], ['Writing', 20], ['Listening', 20], ['Speaking', 20]];
const APRUEBA = 60;

/* ---------- datos ---------- */
// los grupos son los de este curso (6 de examen, 5 sin examen y 4 de niños); nombres, horas y reparto, inventados
const GRUPOS = {};
[['B1 examen A', 'Chris', 0, '18:30', 11], ['B1 examen B', 'Chris', 0, '19:30', 10], ['B1 examen C', 'Chris', 1, '18:30', 9], ['B2 examen A', 'Theo', 0, '18:30', 10], ['B2 examen B', 'Theo', 1, '18:30', 9], ['C1 examen', 'Theo', 1, '19:30', 8],
  ['B1 A', 'Theo', 0, '17:30', 12], ['B1 B', 'Chris', 0, '17:30', 11], ['B1 C', 'Chris', 1, '17:30', 10], ['B2', 'Theo', 0, '19:30', 10], ['C1', 'Chris', 1, '19:30', 9],
  ['Niños A', 'Theo', 0, '16:30', 12], ['Niños B', 'Chris', 0, '16:30', 10], ['Niños C', 'Chris', 1, '16:30', 10], ['Niños D', 'Theo', 1, '16:30', 9]].forEach(([g, profe, mj, hora, plazas]) => {
  GRUPOS[g] = { profe, hora, plazas, fin: `${Number(hora.slice(0, 2)) + 1}:30`, hoy: !mj, dias: mj ? 'Martes y jueves' : 'Lunes y miércoles', prox: mj ? ['Jueves 14', 'Martes 19', 'Jueves 21'] : ['Hoy, miércoles 13', 'Lunes 18', 'Miércoles 20'], nivel: g.split(' ')[0], tramo: g.startsWith('Niños') ? 'Niños' : g.includes('examen') ? 'Para examen' : 'Sin examen' };
});
const TRAMOS = ['Para examen', 'Sin examen', 'Niños'];
const deNinos = (g) => GRUPOS[g].tramo === 'Niños';
const inicial = () => {
  const a = {};
  const mete = (grupo, l) => l.forEach(([nombre, notas]) => {
    const id = nombre.toLowerCase().replace(/[^a-z]/g, '');
    a[id] = { id, nombre, grupo, notas: { 1: notas || [], 2: [] }, faltas: [], comentario: null };
  });
  mete('B1 examen A', [['Lucía Romero', [27, 64, 11, 15, 16]], ['Pablo Vega', [30, 75, 15, 17, 14]], ['Inés Soto', [22, 58, 13, 12, 11]], ['Mateo Gil', [18, 49, 10, 13, 15]], ['Carla Ríos', [33, 81, 17, 18, 18]], ['Álvaro Peña', [25, 60, 14, 11, 13]], ['Nerea Cano', [29, 70, 16, 16, 17]], ['Diego Lara', [21, 55, 9, 14, 12]]]);
  mete('B1 B', [['Daniel Rubio', [26, 66, 14, 15, 16]], ['Sara Campos', [31, 72, 16, 17, 15]], ['Iván Prieto', [19, 51, null, 12, 13]], ['Laura Moya', [24, 63, null, 14, null]], ['Adrián Sanz', []], ['Celia Bravo', []]]);
  mete('Niños C', [['Hugo Romero'], ['Vera Luna'], ['Leo Marín'], ['Alma Cruz'], ['Bruno Díez'], ['Noa Vidal']]);
  mete('C1 examen', [['Marta Reyes', [30, 78, 15, 17, 17]], ['Javier Otero', [28, 70, 14, 16, 18]], ['Elena Pardo', [32, 80, 16, 18, 16]], ['Sergio Mora', [24, 61, 12, 13, 15]], ['Rocío Nieto', [29, 74, 15, 15, 17]]]);
  // el resto, hasta llenar cada grupo: siempre salen los mismos
  const N = ['Aitana', 'Marcos', 'Julia', 'Hugo', 'Valeria', 'Martín', 'Paula', 'Izan', 'Claudia', 'Adriana', 'Rubén', 'Candela', 'Gonzalo', 'Irene', 'Óscar', 'Lola', 'Samuel', 'Triana', 'Jorge', 'Ainhoa', 'Raúl', 'Carmen', 'Darío'];
  const A = ['Molina', 'Ortega', 'Serrano', 'Vargas', 'Ibáñez', 'Cortés', 'Lozano', 'Aguilar', 'Benítez', 'Pastor', 'Crespo'];
  let s = 7, n = 0;
  const azar = (min, max) => { s = (s * 16807) % 2147483647; return min + (s % (max - min + 1)); };
  Object.entries(GRUPOS).forEach(([g, { plazas }]) => {
    const l = [];
    for (let k = Object.values(a).filter((x) => x.grupo === g).length; k < plazas; k += 1, n += 1) {
      const nivel = azar(62, 90);
      l.push([`${N[n % N.length]} ${A[n % A.length]}`, deNinos(g) ? undefined : PARTES.map(([, max]) => Math.min(max, Math.round((max * (nivel + azar(-12, 9))) / 100)))]);
    }
    mete(g, l);
  });
  const id = (n) => Object.values(a).find((x) => x.nombre.startsWith(n));
  id('Lucía').comentario = { texto: 'Se ha soltado mucho hablando. En Writing le faltan conectores: con dos textos cortos a la semana lo sube seguro.', quien: 'Chris', cuando: '17 de diciembre' };
  id('Hugo').comentario = { texto: 'Ya se sabe los colores y los números, y es el primero en salir a cantar. Está muy contento en clase.', quien: 'Chris', cuando: '15 de diciembre' };
  id('Marta').comentario = { texto: 'Muy buen nivel. De aquí a junio toca practicar exámenes con tiempo, sobre todo el Writing.', quien: 'Theo', cuando: '17 de diciembre' };
  id('Lucía').faltas = [{ dia: 'Lunes 14 de diciembre', tipo: 'Falta avisada' }];
  id('Marta').faltas = [{ dia: 'Martes 1 de diciembre', tipo: 'Llegó tarde' }];
  return {
    papel: '', vista: '', hijo: id('Lucía').id, tri: 1, grupo: 'B1 examen A', fila: 0, buscar: '', ficha: '',
    alumnos: a,
    publicadas: Object.fromEntries(Object.keys(GRUPOS).map((g) => [g, g !== 'B1 B' && g !== 'B2'])),
    lista: {}, listaHecha: {}, avisadas: {},
    peticiones: [{ n: 1, alumno: id('Inés').id, tipo: 'comentario', texto: 'Le cuesta mucho el Listening. ¿Qué puede hacer en casa?', estado: 'abierta' }],
    avisos: [{ para: 'Todos', texto: 'Ya están las notas del primer trimestre. Las del segundo salen en marzo.', cuando: '8 de enero' }],
  };
};
const CITAS = ['Martes 19, a las 16:00', 'Jueves 21, a las 16:00', 'Jueves 21, a las 20:00'];

const LLAVE = '1english-maqueta-3';
let S = inicial();
try { const g = JSON.parse(sessionStorage.getItem(LLAVE)); if (g) S = g; } catch { /* sin memoria del navegador también funciona */ }
const guarda = () => { try { sessionStorage.setItem(LLAVE, JSON.stringify(S)); } catch { /* nada */ } };

const pct = (puntos, i) => Math.round((puntos / PARTES[i][1]) * 100);
const completa = (n) => PARTES.every((_, i) => Number.isFinite(n[i]));
const media = (n) => Math.round(PARTES.reduce((s, _, i) => s + pct(n[i], i), 0) / PARTES.length);
const delGrupo = (g) => Object.values(S.alumnos).filter((x) => x.grupo === g);
const cuantas = (x) => (!x.faltas.length ? 'Sin faltas' : x.faltas.length === 1 ? '1 falta o retraso' : `${x.faltas.length} faltas o retrasos`);
const avisoHoy = (x) => (S.avisadas[x.id] || []).includes(GRUPOS[x.grupo].prox[0]);
const avisoProx = (x) => (S.avisadas[x.id] || []).includes(GRUPOS[x.grupo].prox[0]);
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
// estados: verde, bien; amarillo, pendiente o avisado; rojo, mal; azul, información. Siempre con icono y palabra
const ie = (dentro) => `<svg class="ie" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">${dentro}</svg>`;
const E = {
  bien: ie('<path d="M1.500 8.500L6 13L14.500 3.500" fill="none" stroke="currentColor" stroke-width="2.500"/>'),
  mal: ie('<path d="M2.500 2.500L13.500 13.500M13.500 2.500L2.500 13.500" fill="none" stroke="currentColor" stroke-width="2.500"/>'),
  ojo: ie('<path fill="currentColor" fill-rule="evenodd" d="M8 1L16 15H0ZM7 6V10.500H9V6ZM7 11.500V13.500H9V11.500Z"/>'),
  reloj: ie('<path fill="currentColor" fill-rule="evenodd" d="M8 0A8 8 0 1 1 8 16A8 8 0 0 1 8 0ZM7 3.500V9H12V7H9V3.500Z"/>'),
  dia: ie('<path fill="currentColor" fill-rule="evenodd" d="M3 0H5.500V2H10.500V0H13V2H16V16H0V2H3ZM2.500 7V13.500H13.500V7Z"/>'),
};
const chev = (d) => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="${d < 0 ? 'M13 2.060L6.060 9L13 15.940' : 'M5 2.060L11.940 9L5 15.940'}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

const MENU = {
  familia: { nombre: 'Ana Romero', que: 'Familia', v: [['inicio', 'Inicio', 'casa'], ['notas', 'Notas', 'notas'], ['horario', 'Horario', 'dias'], ['hablar', 'Mensajes', 'habla']] },
  alumna: { nombre: 'Marta Reyes', que: 'Alumna', v: [['inicio', 'Inicio', 'casa'], ['notas', 'Notas', 'notas'], ['horario', 'Horario', 'dias'], ['hablar', 'Mensajes', 'habla']] },
  profe: { nombre: 'Chris', que: 'Profesor', v: [['hoy', 'Hoy', 'casa'], ['lista', 'Lista', 'lista'], ['poner', 'Notas', 'notas'], ['alumnos', 'Alumnos', 'gente'], ['mensajes', 'Mensajes', 'habla']] },
  theo: { nombre: 'Theo', que: 'Dirección', v: [['resumen', 'Resumen', 'casa'], ['alumnos', 'Alumnos', 'gente'], ['poner', 'Notas', 'notas'], ['avisos', 'Avisos', 'avisa'], ['mensajes', 'Mensajes', 'habla']] },
};

/* ---------- piezas que se repiten ---------- */
const btn = (hace, texto, clase = 'boton', mas = '') => `<button type="button" class="${clase}" data-hace="${hace}" ${mas}>${texto}</button>`;
const op = (hace, texto, si, clase = '') => btn(hace, texto, `opcion ${clase}`, `aria-pressed="${!!si}"`);
const seg = (nombre, l, clase = '') => `<div class="seg ${clase}" role="group" aria-label="${nombre}">${l.join('')}</div>`;
const cab = (t, p = '', derecha = '') => `<div class="cabecera"><div><h1 tabindex="-1">${t}</h1>${p ? `<p>${p}</p>` : ''}</div>${derecha ? `<div class="mandos">${derecha}</div>` : ''}</div>`;
const tarjeta = (t, dentro, extra = '', clase = '') => `<section class="tarjeta ${clase}"><header><h2>${t}</h2>${extra}</header>${dentro}</section>`;
const datos = (l) => `<dl class="datos">${l.map(([t, v, p, tipo = '', icono = E[tipo] || '']) => `<div class="${tipo}"><dt>${t}</dt><dd>${v}</dd><dd class="pie">${icono}${p}</dd></div>`).join('')}</dl>`;
const marca = (t, tipo = 'info', icono = E[tipo] || '') => `<span class="marca ${tipo}">${icono}${t}</span>`;
const aprueba = (v) => (v < APRUEBA ? 'mal' : 'bien');
const nota = (x) => {
  const n = x.notas[1];
  if (deNinos(x.grupo)) return '<span class="gris">Sin notas</span>';
  const f = PARTES.filter((_, i) => !Number.isFinite(n[i])).length;
  return f ? marca(f === PARTES.length ? 'Por poner' : `Faltan ${f}`, 'ojo', E.reloj) : marca(`${media(n)} %`, aprueba(media(n)));
};
// una parte floja no suspende: se refuerza. Solo el total aprueba o suspende
const parte = (v) => (v < APRUEBA ? 'ojo' : 'bien');
const total = (x) => {
  const n = x.notas[1], f = PARTES.filter((_, i) => !Number.isFinite(n[i])).length;
  if (deNinos(x.grupo)) return ['', '<span class="gris">Sin notas</span>'];
  if (f) return ['ojo', `<span class="num">${E.reloj}${f === PARTES.length ? 'Por poner' : `Faltan ${f}`}</span>`];
  const m = media(n);
  return [aprueba(m), `<span class="num">${E[aprueba(m)]}${m} %</span><span class="dice">${m < APRUEBA ? 'Suspenso' : 'Aprobado'}</span>`];
};
const celdaTotal = (x) => { const [tipo, t] = total(x); return `<td class="n lleno ${tipo}" data-t="Total"><div>${t}</div></td>`; };
const nFaltas = (x) => (x.faltas.length ? marca(x.faltas.length, x.faltas.some((f) => f.tipo === 'Falta') ? 'mal' : 'ojo') : '0');
const tipoFalta = (t) => (t === 'Falta' ? marca('Sin avisar', 'mal') : t === 'Llegó tarde' ? marca('Tarde', 'ojo', E.reloj) : marca('Avisada', 'ojo'));
const vacio = (t) => `<p class="cuerpo gris">${t}</p>`;
const quien = () => S.alumnos[S.papel === 'alumna' ? 'martareyes' : S.hijo];
const hijos = () => (S.papel === 'familia' ? seg('Elige un hijo', Object.values(S.alumnos).filter((x) => ['lucaromero', 'hugoromero'].includes(x.id)).map((x) => op(`hijo:${x.id}`, nombreCorto(x), x.id === S.hijo)), 'llena') : '');
const comentario = (x) => tarjeta('Comentario', x.comentario ? `<p class="cuerpo">${esc(x.comentario.texto)}</p>` : vacio('Todavía no hay ninguno.'), x.comentario ? `<span>${esc(x.comentario.quien)}, ${x.comentario.cuando}</span>` : '');
const partes = (n) => `<table class="partes"><thead><tr><th>Parte</th><th class="n">Puntos</th><th class="ancha"><span class="oculto">Gráfico</span></th><th class="n">Nota</th></tr></thead><tbody>${PARTES.map(([p, max], i) => {
  const v = pct(n[i], i);
  return `<tr><th scope="row" lang="en">${esc(p)}</th><td class="n">${n[i]} de ${max}</td><td class="ancha"><div class="barra ${parte(v)}"><i style="width:${v}%"></i></div></td><td class="n lleno ${parte(v)}"><div><span class="num">${E[parte(v)]}${v} %</span></div></td></tr>`;
}).join('')}</tbody><tfoot><tr class="${aprueba(media(n))}"><th scope="row">Total</th><td class="n">${media(n) < APRUEBA ? 'Suspenso' : 'Aprobado'}</td><td class="ancha"></td><td class="n"><div><span class="num">${E[aprueba(media(n))]}${media(n)} %</span></div></td></tr></tfoot></table>`;
const faltasDe = (x) => tarjeta('Faltas y retrasos', x.faltas.length ? `<ul class="lista">${x.faltas.map((f) => `<li><span>${f.dia}</span>${tipoFalta(f.tipo)}</li>`).join('')}</ul>` : `<p class="cuerpo">${marca('Ninguna este curso', 'bien')}</p>`);
const clases = (x) => {
  const g = GRUPOS[x.grupo], yo = S.papel === 'alumna', av = S.avisadas[x.id] || [];
  return `<ul class="lista">${g.prox.map((d) => {
    const si = av.includes(d);
    return `<li><div><strong>${d}</strong>${si ? `<p>${marca(`Avisado, ${yo ? 'no vas' : 'no va'}`, 'ojo')}</p>` : `<p class="gris">${g.hora} a ${g.fin}</p>`}</div>${btn(`noVa:${d}`, si ? (yo ? 'Sí que voy' : 'Sí que va') : yo ? 'No puedo ir' : 'No puede ir', 'boton borde')}</li>`;
  }).join('')}</ul>`;
};
const hayNotas = (x) => (S.publicadas[x.grupo] && completa(x.notas[1]));

/* ---------- familia y alumna mayor ---------- */
const V = {};
V.inicio = () => {
  const x = quien(), g = GRUPOS[x.grupo], yo = S.papel === 'alumna', n = x.notas[1], k3 = deNinos(x.grupo), hay = hayNotas(x);
  const avisos = S.avisos.filter((v) => v.para === 'Todos' || v.para === x.grupo);
  const hoy = S.listaHecha[x.grupo] && S.lista[x.id];
  const cita = S.peticiones.find((p) => p.alumno === x.id && p.cita);
  return cab(yo ? x.nombre : nombreCorto(x), `${HOY}`, hijos())
    + (hoy && hoy !== 'esta' && !yo && !(hoy === 'falta' && avisoHoy(x)) ? `<div class="alerta ${hoy === 'falta' ? 'mal' : 'ojo'}">${hoy === 'falta' ? E.ojo : E.reloj}<p><strong>${nombreCorto(x)} ${hoy === 'falta' ? 'no ha venido hoy a clase' : 'ha llegado tarde hoy a clase'}.</strong> Si pasa algo, escríbenos.</p>${btn('ir:hablar', 'Escribir', 'boton borde')}</div>` : '')
    + (cita ? `<div class="alerta info">${E.dia}<p><strong>Tutoría con ${g.profe}:</strong> ${cita.cita}</p></div>` : '')
    + datos([
      ['Próxima clase', g.hoy ? `Hoy, ${g.hora}` : `${g.prox[0]}, ${g.hora}`, ...(avisoProx(x) ? [`Avisado, ${yo ? 'no vas' : 'no va'}`, 'ojo'] : [`Hasta las ${g.fin}, con ${g.profe}`, g.hoy ? 'info' : '', E.reloj])],
      ['Primer trimestre', k3 ? 'Sin notas' : hay ? `${media(n)} %` : 'Por salir', k3 ? 'Los pequeños no tienen' : hay ? (media(n) >= APRUEBA ? 'Aprobado' : `Suspenso, se aprueba con ${APRUEBA}`) : 'Te avisaremos', hay ? aprueba(media(n)) : k3 ? '' : 'ojo', hay || k3 ? undefined : E.reloj],
      ['Faltas y retrasos', x.faltas.length, !x.faltas.length ? 'Ninguna este curso' : x.faltas.some((f) => f.tipo === 'Falta') ? 'Alguna sin avisar' : 'Este curso', !x.faltas.length ? 'bien' : x.faltas.some((f) => f.tipo === 'Falta') ? 'mal' : 'ojo'],
      ['Grupo', k3 ? x.grupo : g.nivel, k3 ? 'Libro en marzo' : g.tramo === 'Para examen' ? 'Examen oficial en junio' : 'Sin examen oficial', '', E.dia],
    ]) + `<div class="rejilla"><div class="c8">
      ${comentario(x)}
      ${k3 ? '' : tarjeta('Primer trimestre', hay ? partes(n) : vacio(`Aparecerán aquí en cuanto ${g.profe} las publique.`), hay ? btn('ir:hablar', `Preguntar a ${g.profe}`, 'enlace') : '')}
    </div><div class="c4">
      ${tarjeta('Próximas clases', clases(x), btn('ir:horario', 'Ver calendario', 'enlace'))}
      ${tarjeta('Avisos', `<ul class="lista">${avisos.map((v) => `<li><div><p>${esc(v.texto)}</p><p class="gris">${v.cuando}</p></div></li>`).join('')}</ul>`)}
    </div></div>`;
};
V.notas = () => {
  const x = quien(), g = GRUPOS[x.grupo], n = x.notas[S.tri], k3 = deNinos(x.grupo);
  const hay = completa(n) && (S.tri === 2 || S.publicadas[x.grupo]);
  const flojas = hay ? PARTES.filter((_, i) => pct(n[i], i) < APRUEBA).map(([p]) => p) : [];
  return cab('Notas', `${x.nombre}, ${x.grupo}`, hijos()) + `<div class="rejilla"><div class="c8">
    ${k3 ? tarjeta('Los pequeños no tienen notas', '<p class="cuerpo">Al final de cada trimestre se lleva a casa el libro con todos sus trabajos. El próximo, en marzo.</p>')
    : tarjeta(S.tri === 1 ? 'Primer trimestre' : 'Segundo trimestre', hay ? partes(n) : vacio(S.tri === 2 ? 'El examen es en marzo. Las notas saldrán aquí.' : `Aparecerán aquí en cuanto ${g.profe} las publique.`), seg('Trimestre', [1, 2].map((t) => op(`tri:${t}`, `${t}.º`, S.tri === t))))}
    </div><div class="c4">
    ${hay ? tarjeta('Qué reforzar', `<div class="cuerpo"><p class="marcas">${flojas.length ? flojas.map((f) => marca(`<span lang="en">${esc(f)}</span>`, 'ojo')).join('') : marca('Nada, todo por encima del 60', 'bien')}</p>${btn('ir:hablar', `Preguntar a ${g.profe}`, 'boton borde')}</div>`) : ''}
    ${comentario(x)}</div></div>`;
};
// enero empieza en viernes; las clases, el día 8
const calendario = (x) => {
  const dias = GRUPOS[x.grupo].dias.startsWith('Lunes') ? [0, 2] : [1, 3];
  const av = (S.avisadas[x.id] || []).map((d) => Number(d.match(/\d+/)[0]));
  const c = [...Array(4).fill(''), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  while (c.length % 7) c.push('');
  return `<table class="mes"><thead><tr>${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => `<th><abbr title="${d}">${d === 'Miércoles' ? 'X' : d[0]}</abbr></th>`).join('')}</tr></thead><tbody>${Array.from({ length: c.length / 7 }, (_, s) => `<tr>${c.slice(s * 7, s * 7 + 7).map((d, i) => {
    const clase = d > 7 && dias.includes(i), no = av.includes(d);
    return `<td class="${clase ? 'clase' : ''} ${d === 13 ? 'hoy' : ''} ${no ? 'no' : ''}">${d}${d === 13 ? '<span class="oculto">, hoy</span>' : ''}${clase ? `<span class="oculto">, ${no ? 'no va' : 'clase'}</span>` : ''}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table><p class="cuerpo leyenda"><span><i class="clase"></i>Clase</span><span><i class="hoy"></i>Hoy</span><span><i class="no"></i>Avisado, no va</span></p>`;
};
V.horario = () => {
  const x = quien(), g = GRUPOS[x.grupo];
  return cab('Horario', `${x.nombre}, ${x.grupo}. ${g.dias}, de ${g.hora} a ${g.fin}, con ${g.profe}`, hijos()) + `<div class="rejilla"><div class="c8">
    ${tarjeta('Enero', calendario(x))}
    ${tarjeta('Fechas importantes', `<ul class="lista">${(deNinos(x.grupo) ? [['Libro del segundo trimestre', 'Marzo'], ['Fin de las clases', 'Junio']] : [['Examen del segundo trimestre', 'Marzo'], ...(g.tramo === 'Para examen' ? [['Repaso antes del examen oficial', 'Junio'], ['Examen oficial de Cambridge', 'Junio']] : [['Fin de las clases', 'Junio']])]).map(([a, b]) => `<li><span>${a}</span><strong>${b}</strong></li>`).join('')}</ul>`)}
    </div><div class="c4">${tarjeta('Próximas clases', clases(x))}${faltasDe(x)}</div></div>`;
};
V.hablar = () => {
  const x = quien(), yo = S.papel === 'alumna', g = GRUPOS[x.grupo];
  const mias = S.peticiones.filter((p) => p.alumno === x.id).slice().reverse();
  return cab('Mensajes', yo ? `Para ${g.profe}` : `Sobre ${nombreCorto(x)}, para ${g.profe}`, hijos()) + `<div class="rejilla"><div class="c8">
    ${tarjeta('Nuevo mensaje', `<form class="cuerpo" data-envia="pide"><label class="campo">Tu pregunta<textarea name="texto" placeholder="${yo ? '¿Cómo puedo mejorar el Writing?' : '¿Cómo podemos ayudarle en casa?'}" required></textarea></label>
      <div class="pie-form"><fieldset><legend>Prefiero la respuesta</legend>${seg('Prefiero la respuesta', [op('tipo:comentario', 'Por escrito', (S.tipo || 'comentario') === 'comentario'), op('tipo:tutoria', 'En una tutoría', S.tipo === 'tutoria')], 'llena')}</fieldset><button class="boton">Enviar</button></div></form>`)}
    </div><div class="c4">${tarjeta('Enviados', mias.length ? `<ul class="lista">${mias.map((p) => `<li><div><p>${esc(p.texto)}</p>${p.resp ? `<p class="resp"><strong>${esc(p.de)}:</strong> ${esc(p.resp)}</p>` : ''}<p>${p.cita ? marca(p.cita, 'bien', E.dia) : p.resp ? marca('Contestado', 'bien') : marca(p.tipo === 'tutoria' ? 'Falta poner el día' : 'Sin contestar', 'ojo', E.reloj)}</p></div>${p.estado === 'abierta' ? btn(`quita:${p.n}`, 'Cancelar', 'enlace') : ''}</li>`).join('')}</ul>` : vacio('Lo que preguntes se queda aquí, con la respuesta.'))}</div></div>`;
};

/* ---------- profesor ---------- */
const theoVe = () => S.papel === 'theo';
const abiertas = () => S.peticiones.filter((p) => p.estado === 'abierta' && (S.papel === 'theo' || GRUPOS[S.alumnos[p.alumno].grupo].profe === 'Chris'));
const faltanNotas = (g) => (deNinos(g) ? 0 : delGrupo(g).filter((x) => !completa(x.notas[1])).length);
const misGrupos = () => Object.keys(GRUPOS).filter((g) => S.papel === 'theo' || GRUPOS[g].profe === 'Chris');
const opcion = (g, si, t = g) => `<option value="${g}" ${si ? 'selected' : ''}>${t}</option>`;
const eligeGrupo = (l, que = 'grupo', valor = S.grupo, todos = '') => `<select class="elige" data-elige="${que}" aria-label="Grupo">${todos ? opcion('Todos', valor === 'Todos', todos) : ''}${TRAMOS.map((t) => { const q = l.filter((g) => GRUPOS[g].tramo === t); return q.length ? `<optgroup label="${t}">${q.map((g) => opcion(g, g === valor)).join('')}</optgroup>` : ''; }).join('')}</select>`;
const deHoy = () => misGrupos().filter((g) => GRUPOS[g].hoy).sort((a, b) => GRUPOS[a].hora.localeCompare(GRUPOS[b].hora));
const clasesHoy = () => tarjeta('Clases de hoy', `<ul class="lista">${deHoy().map((k) => {
  const g = GRUPOS[k], hecha = S.listaHecha[k], no = delGrupo(k).filter(avisoHoy);
  return `<li><div class="hora"><strong>${g.hora}</strong><span class="gris">${g.fin}</span></div><div class="crece"><strong>${k}</strong><p class="gris">${S.papel === 'theo' ? `${g.profe}, ` : ''}${delGrupo(k).length} alumnos</p>${no.length ? `<p>${marca(`No ${no.length > 1 ? 'vienen' : 'viene'} ${no.map(nombreCorto).join(', ')}`, 'ojo')}</p>` : ''}</div>${hecha ? marca('Lista pasada', 'bien') : ''}${btn(`pasar:${k}`, hecha ? 'Cambiar' : 'Pasar lista', `boton ${hecha || S.papel === 'theo' ? 'borde' : ''}`)}</li>`;
}).join('')}</ul>`, S.papel === 'theo' ? `<span>${deHoy().filter((g) => S.listaHecha[g]).length} de ${deHoy().length} listas pasadas</span>` : '');
const aReforzar = (x) => completa(x.notas[1]) && PARTES.some((_, i) => pct(x.notas[1][i], i) < APRUEBA);
const pendientes = () => {
  const p = abiertas(), l = misGrupos().filter((g) => !deNinos(g) && !S.publicadas[g]).map((g) => [`Notas de ${g}, primer trimestre`, faltanNotas(g) ? `Faltan ${faltanNotas(g)} alumnos` : 'Completas, sin publicar', `poner:${g}`, 'Abrir']);
  if (p.length) l.push([p.length === 1 ? 'Un mensaje sin contestar' : `${p.length} mensajes sin contestar`, p.map((q) => nombreCorto(S.alumnos[q.alumno])).join(', '), 'ir:mensajes', 'Abrir']);
  return tarjeta('Pendiente', l.length ? `<ul class="lista">${l.map(([a, b, h, t]) => `<li class="ojo">${E.reloj}<div class="crece"><strong>${a}</strong><p class="gris">${b}</p></div>${btn(h, t, 'boton borde')}</li>`).join('')}</ul>` : `<p class="cuerpo">${marca('Todo al día', 'bien')}</p>`);
};
const flojos = () => {
  const l = Object.values(S.alumnos).filter((x) => misGrupos().includes(x.grupo) && aReforzar(x)).sort((a, b) => media(a.notas[1]) - media(b.notas[1]));
  return tarjeta('A reforzar', `<div class="tabla ficha"><table><thead><tr><th>Alumno</th><th>Grupo</th><th>Partes</th><th class="n">Total</th></tr></thead><tbody>${l.slice(0, 6).map((x) => {
    const p = esc(PARTES.filter((_, i) => pct(x.notas[1][i], i) < APRUEBA).map(([q]) => q).join(', '));
    return `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td>${x.grupo}</td><td><div class="marcas" lang="en">${p.split(', ').map((q) => marca(q, 'ojo')).join('')}</div></td><td class="resumido">${x.grupo}. <span lang="en">${p}</span></td>${celdaTotal(x)}</tr>`;
  }).join('')}</tbody></table></div>`, btn('verFlojos', `Ver los ${l.length}`, 'enlace'));
};
V.hoy = () => cab('Hoy', HOY) + `<div class="rejilla"><div class="c8">
  ${clasesHoy()}${flojos()}</div><div class="c4">${pendientes()}</div></div>`;
V.lista = () => {
  if (!GRUPOS[S.grupo]?.hoy) S.grupo = deHoy()[0];
  const g = GRUPOS[S.grupo], l = delGrupo(S.grupo);
  const est = (x) => S.lista[x.id] || (avisoHoy(x) ? 'falta' : 'esta');
  const no = l.filter((x) => est(x) === 'falta' && !avisoHoy(x)).length, c = (k) => l.filter((x) => est(x) === k).length;
  return cab('Pasar lista', `${HOY}, de ${g.hora} a ${g.fin}`, `<select class="elige" data-elige="grupo" aria-label="Clase">${deHoy().map((k) => opcion(k, k === S.grupo, `${GRUPOS[k].hora}, ${k}`)).join('')}</select>`) + tarjeta(S.grupo, `<ul class="lista prieta">${l.map((x) => `<li><div><strong>${esc(x.nombre)}</strong>${avisoHoy(x) ? `<p>${marca('Avisó de que no viene', 'ojo')}</p>` : ''}</div>${seg(esc(x.nombre), [['esta', 'Está', 'bien', E.bien], ['tarde', 'Tarde', 'ojo', E.reloj], ['falta', 'Falta', 'mal', E.mal]].map(([k, t, tipo, i]) => op(`marca:${x.id}:${k}`, i + t, est(x) === k, tipo)))}</li>`).join('')}</ul>
  <div class="barra-fin"><p>${no ? `Avisaremos a ${no === 1 ? 'una familia' : `${no} familias`}.` : 'No hay que avisar a nadie.'}</p>${btn('guardaLista', 'Guardar la lista')}</div>`, `<div class="marcas">${marca(`<span class="oculto">Están</span>${c('esta')}`, 'bien')}${marca(`<span class="oculto">Tarde</span>${c('tarde')}`, 'ojo', E.reloj)}${marca(`<span class="oculto">Faltan</span>${c('falta')}`, 'mal')}</div>`);
};
const medias = () => PARTES.map((_, k) => { const v = delGrupo(S.grupo).map((x) => x.notas[1][k]).filter(Number.isFinite); return v.length ? `${Math.round(v.reduce((s, q) => s + pct(q, k), 0) / v.length)} %` : ''; });
const estadoNotas = () => { const f = faltanNotas(S.grupo), pub = S.publicadas[S.grupo]; return (f ? marca(f === 1 ? 'Falta 1 alumno' : `Faltan ${f} alumnos`, 'ojo', E.reloj) : pub ? marca('Publicadas', 'bien') : marca('Sin publicar', 'ojo')) + `<span>${pub ? 'Si cambias una, la familia la ve cambiada.' : f ? 'Al completarlas podrás publicarlas.' : 'Están todas. Las familias aún no las ven.'}</span>`; };
V.poner = () => {
  const mios = misGrupos().filter((g) => !deNinos(g));
  if (!mios.includes(S.grupo)) S.grupo = mios[0];
  const l = delGrupo(S.grupo); S.fila = Math.min(S.fila, l.length - 1);
  const f = faltanNotas(S.grupo), pub = S.publicadas[S.grupo], md = medias();
  return cab('Notas', 'Primer trimestre', eligeGrupo(mios)) + `
  <div class="pasa">${btn('fila:-1', chev(-1), 'boton borde', 'aria-label="Alumno anterior"')}<strong id="cual">${S.fila + 1} de ${l.length}</strong>${btn('fila:1', chev(1), 'boton borde', 'aria-label="Alumno siguiente"')}</div>
  <section class="tarjeta"><div class="tabla notas"><table><thead><tr><th>Alumno</th>${PARTES.map(([p, m]) => `<th class="parte"><span lang="en">${esc(p)}</span><span class="par"><span>Máx. ${m}</span></span></th>`).join('')}<th class="parte"><span>Total</span><span class="par"><span>Mín. ${APRUEBA} %</span></span></th></tr></thead><tbody>${l.map((x, i) => `<tr class="${i === S.fila ? 'actual' : ''}" data-id="${x.id}"><th scope="row">${esc(x.nombre)}</th>${PARTES.map(([p, m], k) => {
    const v = x.notas[1][k];
    return `<td class="celda" data-t="${esc(p)}" data-m="Máximo ${m}"><div class="par ${Number.isFinite(v) && pct(v, k) < APRUEBA ? 'ojo' : ''}"><input class="puntos" type="text" inputmode="numeric" autocomplete="off" value="${Number.isFinite(v) ? v : ''}" data-parte="${k}" aria-label="${esc(p)} de ${esc(x.nombre)}, máximo ${m}"><span class="tanto">${Number.isFinite(v) ? `${pct(v, k)} %` : ''}</span></div></td>`;
  }).join('')}${celdaTotal(x)}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Media del grupo</th>${md.map((v) => `<td class="n">${v}</td>`).join('')}<td></td></tr></tfoot></table></div>
  <div class="barra-fin"><p id="falta" class="marcas">${estadoNotas()}</p>${pub ? '' : btn('publica', 'Publicar a las familias', 'boton', f ? 'disabled' : '')}</div></section>
  <p class="gris ayuda">Escribe los puntos: el porcentaje sale solo. En amarillo, lo que hay que reforzar; aprobar o suspender depende solo del total. Con las flechas o Intro cambias de alumno, y puedes copiar las casillas de Excel y pegarlas aquí.</p>`;
};
V.mensajes = () => {
  const l = abiertas(), hechas = S.peticiones.filter((p) => p.estado === 'hecha' && misGrupos().includes(S.alumnos[p.alumno].grupo)).reverse();
  const de = (x) => (x.id === 'martareyes' ? 'Marta Reyes' : `Familia de ${nombreCorto(x)}`);
  return cab('Mensajes', l.length ? marca(`${l.length} sin contestar`, 'ojo', E.reloj) : marca('Todo contestado', 'bien')) + l.map((p) => {
    const x = S.alumnos[p.alumno], n = x.notas[1], ok = completa(n);
    const baja = ok && PARTES.map(([q], i) => [q, pct(n[i], i)]).sort((a, b) => a[1] - b[1])[0];
    return `<div class="rejilla"><div class="c8">${tarjeta(de(x), `<p class="cuerpo cita">${esc(p.texto)}</p>${p.tipo === 'tutoria'
      ? `<div class="cuerpo"><fieldset><legend>Quiere una tutoría. Elige el día</legend>${seg('Día', CITAS.map((c) => op(`cita:${p.n}:${c}`, c)), 'llena apilada')}</fieldset></div>`
      : `<form class="cuerpo" data-envia="contesta:${p.n}"><label class="campo">Respuesta<textarea name="texto" required></textarea></label><div class="pie-form"><button class="boton">Enviar</button></div></form>`}`, `<span>${x.grupo}${theoVe() ? `, para ${GRUPOS[x.grupo].profe}` : ''}</span>`)}</div>
      <div class="c4">${tarjeta(esc(x.nombre), `<ul class="lista"><li><span>Total</span>${nota(x)}</li>${baja ? `<li><span>Lo más bajo</span>${marca(`<span><span lang="en">${esc(baja[0])}</span>, ${baja[1]} %</span>`, parte(baja[1]))}</li>` : ''}<li><span>Faltas y retrasos</span><strong>${nFaltas(x)}</strong></li></ul>`, btn(`ficha:${x.id}`, 'Ver ficha', 'enlace'))}</div></div>`;
  }).join('') + (hechas.length ? tarjeta('Contestados', `<ul class="lista">${hechas.map((p) => `<li><div><strong>${de(S.alumnos[p.alumno])}</strong><p>${esc(p.texto)}</p>${p.resp ? `<p class="gris">${esc(p.resp)}</p>` : ''}</div>${p.cita ? marca(p.cita, 'bien', E.dia) : marca('Contestado', 'bien')}</li>`).join('')}</ul>`) : '');
};

/* ---------- Theo ---------- */
const mediaGrupo = (k) => { const v = delGrupo(k).filter((x) => completa(x.notas[1])).map((x) => media(x.notas[1])); return v.length ? `${Math.round(v.reduce((a, b) => a + b, 0) / v.length)} %` : ''; };
V.resumen = () => {
  const t = Object.values(S.alumnos), falt = t.filter((x) => S.lista[x.id] === 'falta' && S.listaHecha[x.grupo]).length, pasadas = deHoy().filter((g) => S.listaHecha[g]).length, sin = misGrupos().reduce((s, g) => s + faltanNotas(g), 0);
  return cab('Resumen', HOY) + datos([
    ['Alumnos', t.length, `En ${Object.keys(GRUPOS).length} grupos`],
    ['Faltas de hoy', falt, `${pasadas} de ${deHoy().length} listas pasadas`, falt ? 'mal' : pasadas < deHoy().length ? 'ojo' : 'bien', !falt && pasadas < deHoy().length ? E.reloj : undefined],
    ['Notas por poner', sin, sin ? 'Primer trimestre' : 'Están todas', sin ? 'ojo' : 'bien', sin ? E.reloj : undefined],
    ['Mensajes', abiertas().length, abiertas().length ? 'Sin contestar' : 'Todo contestado', abiertas().length ? 'ojo' : 'bien', abiertas().length ? E.reloj : undefined],
  ]) + `<div class="rejilla"><div class="c8">${clasesHoy()}${tarjeta('Grupos', `<div class="tabla ficha"><table><thead><tr><th>Grupo</th><th>Profesor</th><th>Horario</th><th class="n">Alumnos</th><th class="n">Media</th><th class="fin">Notas</th></tr></thead><tbody>${TRAMOS.map((t) => { const q = Object.entries(GRUPOS).filter(([, g]) => g.tramo === t); return `<tr class="tramo"><th colspan="6">${t}<span>${q.length} grupos, ${q.reduce((s, [k]) => s + delGrupo(k).length, 0)} alumnos</span></th></tr>` + q.map(([k, g]) => {
    const n = delGrupo(k).length, f = faltanNotas(k);
    return `<tr class="pulsa" data-hace="verGrupo:${k}" tabindex="0"><th scope="row">${k}</th><td>${g.profe}</td><td><span class="oculto">${g.dias}</span><span aria-hidden="true">${g.hoy ? 'L y X' : 'M y J'}</span>, ${g.hora}</td><td class="n">${n}</td><td class="n">${mediaGrupo(k)}</td><td class="resumido">${g.profe}. ${g.dias}, ${g.hora}. ${n} alumnos.</td><td class="fin">${deNinos(k) ? '<span class="gris">Sin notas</span>' : f ? marca(`Faltan ${f}`, 'ojo', E.reloj) : S.publicadas[k] ? marca('Publicadas', 'bien') : marca('Sin publicar', 'ojo')}</td></tr>`;
  }).join(''); }).join('')}</tbody></table></div>`)}${flojos()}</div><div class="c4">${pendientes()}${tarjeta('Último aviso', S.avisos[0] ? `<div class="cuerpo"><p>${esc(S.avisos[0].texto)}</p><p class="gris">${S.avisos[0].cuando}</p></div>` : vacio('Ninguno.'), btn('ir:avisos', 'Escribir uno', 'enlace'))}</div></div>`;
};
const filas = () => {
  const llano = (t) => t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const l = Object.values(S.alumnos).filter((x) => misGrupos().includes(x.grupo) && (S.grupo === 'Todos' || x.grupo === S.grupo) && (!S.soloFlojos || aReforzar(x)) && llano(x.nombre).includes(llano(S.buscar))).sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  return l.length ? l.map((x) => `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td>${x.grupo}</td><td>${GRUPOS[x.grupo].profe}</td><td class="n">${nFaltas(x)}</td><td class="resumido">${x.grupo}, con ${GRUPOS[x.grupo].profe}. ${cuantas(x)}.</td>${celdaTotal(x)}</tr>`).join('') : '<tr><td colspan="5">No hay nadie que cumpla esa búsqueda.</td></tr>';
};
V.alumnos = () => {
  const theo = S.papel === 'theo';
  if (S.ficha) {
    const x = S.alumnos[S.ficha], n = x.notas[1], g = GRUPOS[x.grupo];
    return btn('ficha:', `${chev(-1)}Alumnos`, 'enlace vuelve') + cab(esc(x.nombre), `${x.grupo}, con ${g.profe}. ${g.dias}, de ${g.hora} a ${g.fin}`) + `<div class="rejilla"><div class="c8">
      ${tarjeta('Primer trimestre', completa(n) ? partes(n) : vacio(deNinos(x.grupo) ? 'Los pequeños no tienen notas.' : 'Todavía no están completas.'), deNinos(x.grupo) ? '' : btn(`poner:${x.grupo}`, 'Cambiar notas', 'enlace'))}
      ${tarjeta('Comentario para la familia', `<form class="cuerpo" data-envia="comenta:${x.id}"><label class="campo"><span class="oculto">Comentario</span><textarea name="texto" required>${x.comentario ? esc(x.comentario.texto) : ''}</textarea></label><div class="pie-form"><button class="boton">Guardar</button></div></form>`, x.comentario ? `<span>${esc(x.comentario.quien)}, ${x.comentario.cuando}</span>` : '')}
      </div><div class="c4">${faltasDe(x)}</div></div>`;
  }
  if (S.grupo !== 'Todos' && !misGrupos().includes(S.grupo)) S.grupo = 'Todos';
  return cab('Alumnos', '', theo ? btn('alta', S.alta ? 'Cerrar' : 'Añadir alumno', `boton ${S.alta ? 'borde' : ''}`) : '') + `
  ${S.alta && theo ? tarjeta('Alumno nuevo', `<form class="cuerpo filtros" data-envia="alta"><label class="campo">Nombre y apellido<input name="nombre" required autocomplete="off"></label><label class="campo corto">Grupo${eligeGrupo(Object.keys(GRUPOS), 'altaG', S.altaG || 'B1 examen A')}</label><button class="boton">Guardar</button></form>`) : ''}
  <section class="tarjeta"><div class="cuerpo filtros"><label class="campo">Buscar<input id="busca" type="search" value="${esc(S.buscar)}" placeholder="Nombre del alumno" autocomplete="off"></label><label class="campo corto">Grupo${eligeGrupo(misGrupos(), 'grupo', S.grupo, 'Todos los grupos')}</label>${op('soloFlojos', 'Solo a reforzar', S.soloFlojos)}</div>
  <div class="tabla ficha"><table><thead><tr><th>Alumno</th><th>Grupo</th><th>Profesor</th><th class="n">Faltas y retrasos</th><th class="n">Total</th></tr></thead><tbody id="filas">${filas()}</tbody></table></div></section>`;
};
V.avisos = () => cab('Avisos', 'Las familias los ven en su inicio') + `<div class="rejilla"><div class="c8">
  ${tarjeta('Nuevo aviso', `<form class="cuerpo" data-envia="aviso"><label class="campo corto">Para${eligeGrupo(Object.keys(GRUPOS), 'para', S.para || 'Todos', 'Todas las familias')}</label><label class="campo">Texto<textarea name="texto" placeholder="El lunes 18 no hay clase." required></textarea></label><div class="pie-form"><button class="boton">Enviar el aviso</button></div></form>`)}
  </div><div class="c4">${tarjeta('Enviados', `<ul class="lista">${S.avisos.map((v) => `<li><div><p>${esc(v.texto)}</p><p class="gris">${v.para === 'Todos' ? 'Para todos' : `Para ${v.para}`}, ${v.cuando.toLowerCase()}</p></div></li>`).join('')}</ul>`)}</div></div>`;

/* ---------- entrada ---------- */
const entrada = () => `<div class="entrada"><header class="rojo"><svg viewBox="0 0 71 71" aria-hidden="true"><path d="M71 0A71 71 0 0 1 0 71V41A41 41 0 0 0 41 0Z"/></svg><a href="../" aria-label="1english, ir a la web"><img src="../img/logo-blanco.png" alt="" width="144"></a><p class="hola" lang="en">Hello.</p></header>
  <main class="blanco"><form data-envia="entra"><h1 tabindex="-1">Entra en tu academia</h1><label class="campo" style="margin-top:24px">Tu correo<input type="email" name="correo" placeholder="nombre@correo.es" autocomplete="off" required></label><button class="boton">Enviarme el enlace</button><p class="gris">Sin contraseñas: te llega un correo, lo pulsas y ya estás dentro.</p></form>
  <div class="pruebas"><h2>Para probar la maqueta, entra como</h2><div class="opciones">${[['familia', 'Familia'], ['alumna', 'Alumna mayor'], ['profe', 'Profesor'], ['theo', 'Theo']].map(([k, t]) => op(`papel:${k}`, t).replace(' aria-pressed="false"', '')).join('')}</div></div></main></div>`;

/* ---------- pintar ---------- */
const pinta = (foco) => {
  $('#papel').value = S.papel;
  const m = MENU[S.papel];
  if (!m) { $('#app').innerHTML = entrada(); document.title = 'Acceso · 1english'; } else {
    const suelta = S.papel === 'theo' && S.vista === 'lista'; // Theo llega a la lista desde el resumen
    if (!suelta && !m.v.some(([k]) => k === S.vista)) S.vista = m.v[0][0];
    const n = S.papel === 'profe' || S.papel === 'theo' ? abiertas().length : 0;
    $('#app').innerHTML = `<div class="marco"><aside><img class="logo" src="../img/logo-blanco.png" alt="1english"><nav aria-label="Secciones">${m.v.map(([k, t, i]) => btn(`ir:${k}`, `${I[i]}<span>${t}</span>${k === 'mensajes' && n ? `<span class="cuenta" aria-label="${n} sin contestar">${n}</span>` : ''}`, '', k === S.vista ? 'aria-current="page"' : '')).join('')}</nav><div class="quien"><strong>${m.nombre}</strong><br>${m.que}<br>${btn('papel:', 'Salir', '')}</div></aside><div><header class="arriba"><img src="../img/logo-color.png" alt="1english">${btn('papel:', 'Salir', 'enlace')}</header><main>${V[S.vista]()}</main></div></div>`;
    document.title = `${suelta ? 'Pasar lista' : m.v.find(([k]) => k === S.vista)[1]} · 1english`;
  }
  guarda();
  if (foco) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }); }
};
let reloj;
const di = (t) => { const d = $('#dicho'); d.innerHTML = `${E.bien}<span>${esc(t)}</span>`; d.classList.add('sale'); clearTimeout(reloj); reloj = setTimeout(() => d.classList.remove('sale'), 4200); };

/* ---------- lo que hace cada botón ---------- */
const HACE = {
  ir: (v) => { S.vista = v; S.ficha = ''; return true; },
  papel: (p) => { S.papel = p; S.vista = ''; S.ficha = ''; S.grupo = p === 'theo' ? 'Todos' : 'B1 examen A'; S.soloFlojos = false; return true; },
  hijo: (id) => { S.hijo = id; }, tri: (t) => { S.tri = Number(t); }, tipo: (t) => { S.tipo = t; },
  soloFlojos: () => { S.soloFlojos = !S.soloFlojos; }, verFlojos: () => { S.vista = 'alumnos'; S.grupo = 'Todos'; S.soloFlojos = true; return true; },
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
    S.listaHecha[g] = true; S.vista = S.papel === 'theo' ? 'resumen' : 'hoy';
    const no = l.filter((x) => S.lista[x.id] === 'falta' && !avisoHoy(x));
    di(no.length ? `Lista guardada. Avisamos a la familia de ${no.map(nombreCorto).join(', ')}.` : 'Lista guardada.');
    return true;
  },
  fila: (d) => { const n = delGrupo(S.grupo).length; S.fila = (S.fila + Number(d) + n) % n; },
  publica: () => { S.publicadas[S.grupo] = true; di(`Notas de ${S.grupo} publicadas. Ya las ven las familias.`); },
  cita: (n, c) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; p.cita = c; di(`Tutoría puesta: ${c}.`); return true; },
  verGrupo: (g) => { S.vista = 'alumnos'; S.grupo = g; S.buscar = ''; S.soloFlojos = false; return true; },
  ficha: (id) => { S.ficha = id; S.vista = 'alumnos'; if (id === '' && S.papel === 'profe' && !misGrupos().includes(S.grupo)) S.grupo = 'Todos'; return true; },
  alta: () => { S.alta = !S.alta; },
};
const ENVIA = {
  entra: () => di('Esto es una maqueta: elige abajo como quién quieres entrar.'),
  pide: (d) => { S.peticiones.push({ n: Date.now(), alumno: quien().id, tipo: S.tipo || 'comentario', texto: d.texto, estado: 'abierta' }); di('Enviado. Te avisaremos cuando te contesten.'); },
  contesta: (d, n) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; p.resp = d.texto; p.de = MENU[S.papel].nombre; di('Enviado. Ya lo ven en sus mensajes.'); },
  comenta: (d, id) => { S.alumnos[id].comentario = { texto: d.texto, quien: MENU[S.papel].nombre, cuando: 'hoy' }; di('Guardado. La familia ya lo ve.'); },
  aviso: (d) => { S.avisos.unshift({ para: S.para || 'Todos', texto: d.texto, cuando: 'Hoy' }); di('Aviso enviado.'); },
  alta: (d) => { const id = `n${Date.now()}`; S.alumnos[id] = { id, nombre: d.nombre, grupo: S.altaG || 'B1 examen A', notas: { 1: [], 2: [] }, faltas: [], comentario: null }; S.alta = false; di(`${d.nombre} ya está en ${S.altaG || 'B1 examen A'}.`); },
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
document.addEventListener('change', (e) => {
  const q = e.target.dataset?.elige;
  if (!q) return;
  const texto = $('textarea')?.value, nombre = $('[name="nombre"]')?.value;
  S[q] = e.target.value; S.fila = 0;
  pinta();
  if (texto && $('textarea')) $('textarea').value = texto;
  if (nombre && $('[name="nombre"]')) $('[name="nombre"]').value = nombre;
  $(`[data-elige="${q}"]`)?.focus({ preventScroll: true });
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
    const cifras = c.value.replace(/[.,].*$/, '').replace(/\D/g, ''), v = cifras === '' ? null : Math.min(max, Number(cifras));
    if (c.value !== String(v ?? '')) c.value = v ?? '';
    x.notas[1][k] = v;
    const par = c.closest('.par');
    par.classList.toggle('ojo', v !== null && pct(v, k) < APRUEBA);
    $('.tanto', par).textContent = v === null ? '' : `${pct(v, k)} %`;
    $('.lleno', tr).outerHTML = celdaTotal(x);
    $('#falta').innerHTML = estadoNotas();
    if (!S.publicadas[S.grupo]) $('[data-hace="publica"]').disabled = faltanNotas(S.grupo) > 0;
    medias().forEach((t, q) => { $('tfoot', c.closest('table')).querySelectorAll('td')[q].textContent = t; });
    guarda();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('tr[data-hace]')) e.target.click();
  // en la tabla de notas, Intro y las flechas cambian de alumno, como en una hoja de cálculo
  if (['Enter', 'ArrowDown', 'ArrowUp'].includes(e.key) && e.target.dataset?.parte) {
    e.preventDefault();
    const tr = e.target.closest('tr'), s = e.key === 'ArrowUp' ? tr.previousElementSibling : tr.nextElementSibling;
    if (s && s.offsetParent) $(`[data-parte="${e.target.dataset.parte}"]`, s).focus();
  }
});
// pegar un trozo de Excel: cada fila es un alumno y cada columna una parte
document.addEventListener('paste', (e) => {
  const c = e.target;
  if (!c.dataset?.parte) return;
  const t = e.clipboardData.getData('text').replace(/\r/g, '').replace(/\n$/, '');
  if (!/[\t\n]/.test(t)) return;
  e.preventDefault();
  let tr = c.closest('tr'), n = 0;
  t.split('\n').forEach((l) => {
    if (!tr) return;
    // si en el Excel cada parte lleva al lado su porcentaje, esa columna se salta
    let q0 = l.split('\t').filter((v) => !v.includes('%'));
    if (q0.length > PARTES.length - Number(c.dataset.parte) + 1) q0 = q0.filter((_, i) => i % 2 === 0);
    q0.forEach((v, i) => { const q = $(`[data-parte="${Number(c.dataset.parte) + i}"]`, tr); if (q) { q.value = v.trim(); q.dispatchEvent(new Event('input', { bubbles: true })); n += 1; } });
    tr = tr.nextElementSibling;
  });
  di(`${n} notas pegadas.`);
});
document.addEventListener('focusin', (e) => { if (e.target.matches('.puntos')) e.target.select(); });
$('#papel').addEventListener('change', (e) => { HACE.papel(e.target.value); pinta(true); });
pinta();
