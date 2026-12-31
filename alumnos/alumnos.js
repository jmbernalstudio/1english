// 1english · maqueta de la zona de alumnos. Nombres, notas y mensajes inventados.
// Los cuatro papeles comparten los mismos datos: lo que hace uno lo ven los demás.

const $ = (s, en = document) => en.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const HOY = 'Miércoles 13 de enero';
const PARTES = [['Reading', 35], ['Gram & Vocab', 89], ['Writing', 20], ['Listening', 20], ['Speaking', 20]];
const APRUEBA = 60;

/* ---------- datos ---------- */
// los 16 grupos de este curso. La letra es la etapa (K, J, T, A), el número el escalón, y la última letra separa
// clases del mismo escalón. Nivel y examen son los suyos; el profesor, la hora y los alumnos, inventados
const GRUPOS = {};
const horario = (profe, mj, hora) => ({ profe, hora, fin: `${Number(hora.slice(0, 2)) + 1}${hora.slice(2)}`, hoy: !mj, dias: mj ? 'Martes y jueves' : 'Lunes y miércoles', prox: mj ? ['Jueves 14', 'Martes 19', 'Jueves 21'] : ['Hoy, miércoles 13', 'Lunes 18', 'Miércoles 20'] });
const HORAS = ['10:30', '11:30', '16:30', '17:30', '18:30', '19:30'];
const NIVELES = ['', 'A1', 'A2', 'B1', 'B2', 'C1'];
const MAXIMO = 14; // alumnos por clase
[['J6A', 'B1', 'Para examen', 'Chris', 0, '18:30', 11], ['J6B', 'B1', 'Para examen', 'Chris', 0, '19:30', 10], ['T4', 'B1', 'Para examen', 'Chris', 1, '18:30', 9], ['A5A', 'B2', 'Para examen', 'Theo', 0, '18:30', 9], ['A5B', 'B2', 'Para examen', 'Theo', 1, '18:30', 9], ['A7', 'C1', 'Para examen', 'Theo', 1, '19:30', 8],
  ['J5A', 'B1', 'Sin examen', 'Theo', 0, '17:30', 10], ['J5B', 'B1', 'Sin examen', 'Chris', 0, '17:30', 11], ['J5C', 'B1', 'Sin examen', 'Chris', 1, '17:30', 10], ['A4', 'B2', 'Sin examen', 'Theo', 0, '19:30', 9], ['A6', 'C1', 'Sin examen', 'Chris', 1, '19:30', 8],
  ['K3', '', 'Niños', 'Chris', 1, '16:30', 8], ['K4', '', 'Niños', 'Theo', 0, '16:30', 9], ['J1', 'A1', 'Niños', 'Theo', 1, '16:30', 9], ['J2', 'A1', 'Niños', 'Chris', 0, '16:30', 10], ['J4', 'A2', 'Niños', 'Theo', 1, '17:30', 10]].forEach(([g, nivel, tramo, profe, mj, hora, plazas]) => {
  GRUPOS[g] = { plazas, nivel, tramo, ...horario(profe, mj, hora) };
});
const TRAMOS = ['Para examen', 'Sin examen', 'Niños'];
const sinNotas = (g) => g.startsWith('K'); // los K no hacen exámenes; desde J1, sí
const conNivel = (g) => (GRUPOS[g].nivel ? `${g}, ${GRUPOS[g].nivel}` : g);
// cuotas: de octubre a mayo, o en tres veces (octubre, enero y abril). Los cobros los apunta secretaría
const LETRAS = 'TRWAGMYFPDXBNJZSQVHLCKE';
const CUOTAS = ['Octubre', 'Noviembre', 'Diciembre', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
const ESTE_MES = 3;
const cobra = (x, m) => m >= x.desde && (x.plan === 'mes' || m % 3 === 0);
const importe = (g, plan) => (g.startsWith('K') ? [45, 110] : GRUPOS[g].nivel === 'C1' ? [65, 160] : [60, 150])[plan === 'mes' ? 0 : 1];
const debe = (x) => CUOTAS.map((_, m) => m).filter((m) => m <= ESTE_MES && cobra(x, m) && !x.pagos[m]);
const inicial = () => {
  const a = {};
  const mete = (grupo, l) => l.forEach(([nombre, notas]) => {
    const id = nombre.toLowerCase().replace(/[^a-z]/g, '');
    a[id] = { id, nombre, grupo, correo: `familia.${nombre.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}@ejemplo.es`, tutor: `${['Rosa', 'Antonio', 'Pilar', 'Manuel', 'Isabel', 'José'][nombre.length % 6]} ${nombre.split(' ')[1]}`, notas: { 1: notas || [], 2: [] }, faltas: [], comentario: null, titular: 'familia' };
  });
  mete('J6A', [['Lucía Romero', [27, 64, 11, 15, 16]], ['Pablo Vega', [30, 75, 15, 17, 14]], ['Inés Soto', [22, 58, 13, 12, 11]], ['Mateo Gil', [18, 49, 10, 13, 15]], ['Carla Ríos', [33, 81, 17, 18, 18]], ['Álvaro Peña', [25, 60, 14, 11, 13]], ['Nerea Cano', [29, 70, 16, 16, 17]], ['Diego Lara', [21, 55, 9, 14, 12]]]);
  mete('J5B', [['Daniel Rubio', [26, 66, 14, 15, 16]], ['Sara Campos', [31, 72, 16, 17, 15]], ['Iván Prieto', [19, 51, null, 12, 13]], ['Laura Moya', [24, 63, null, 14, null]], ['Adrián Sanz', []], ['Celia Bravo', []]]);
  mete('K3', [['Hugo Romero'], ['Vera Luna'], ['Leo Marín'], ['Alma Cruz'], ['Bruno Díez'], ['Noa Vidal']]);
  mete('A7', [['Marta Reyes', [30, 78, 15, 17, 17]], ['Javier Otero', [28, 70, 14, 16, 18]], ['Elena Pardo', [32, 80, 16, 18, 16]], ['Sergio Mora', [24, 61, 12, 13, 15]], ['Rocío Nieto', [29, 74, 15, 15, 17]]]);
  // el resto, hasta llenar cada grupo: siempre salen los mismos
  const N = ['Aitana', 'Marcos', 'Julia', 'Hugo', 'Valeria', 'Martín', 'Paula', 'Izan', 'Claudia', 'Adriana', 'Rubén', 'Candela', 'Gonzalo', 'Irene', 'Óscar', 'Lola', 'Samuel', 'Triana', 'Jorge', 'Ainhoa', 'Raúl', 'Carmen', 'Darío'];
  const A = ['Molina', 'Ortega', 'Serrano', 'Vargas', 'Ibáñez', 'Cortés', 'Lozano', 'Aguilar', 'Benítez', 'Pastor', 'Crespo'];
  let s = 7, n = 0;
  const azar = (min, max) => { s = (s * 16807) % 2147483647; return min + (s % (max - min + 1)); };
  Object.entries(GRUPOS).forEach(([g, { plazas }]) => {
    const l = [];
    for (let k = Object.values(a).filter((x) => x.grupo === g).length; k < plazas; k += 1, n += 1) {
      const nivel = azar(62, 90);
      l.push([`${N[n % N.length]} ${A[n % A.length]}`, sinNotas(g) ? undefined : PARTES.map(([, max]) => Math.min(max, Math.round((max * (nivel + azar(-12, 9))) / 100)))]);
    }
    mete(g, l);
  });
  const id = (n) => Object.values(a).find((x) => x.nombre.startsWith(n));
  id('Lucía').comentario = { texto: 'Se ha soltado mucho hablando. En Writing le faltan conectores: con dos textos cortos a la semana lo sube seguro.', quien: 'Chris', cuando: '17 de diciembre' };
  id('Hugo').comentario = { texto: 'Ya se sabe los colores y los números, y es el primero en salir a cantar. Está muy contento en clase.', quien: 'Chris', cuando: '15 de diciembre' };
  id('Marta').comentario = { texto: 'Muy buen nivel. De aquí a junio toca practicar exámenes con tiempo, sobre todo el Writing.', quien: 'Theo', cuando: '17 de diciembre' };
  id('Lucía').faltas = [{ iso: '2026-12-14', dia: 'Lunes 14 de diciembre', tipo: 'Falta avisada' }];
  id('Marta').titular = 'alumno'; id('Marta').correo = 'marta.reyes@ejemplo.es'; id('Marta').tutor = '';
  ['Lucía Romero', 'Hugo Romero'].forEach((n) => Object.assign(id(n), { correo: 'ana.romero@ejemplo.es', tutor: 'Ana Romero' }));
  id('Marta').faltas = [{ iso: '2026-12-01', dia: 'Martes 1 de diciembre', tipo: 'Llegó tarde' }];
  Object.values(a).filter((x) => !x.comentario).forEach((x, i) => {
    if (i % 6) return;
    const [iso, dia] = GRUPOS[x.grupo].hoy ? [['2027-01-11', 'Lunes 11 de enero'], ['2026-12-16', 'Miércoles 16 de diciembre'], ['2026-12-09', 'Miércoles 9 de diciembre']][i % 3] : [['2027-01-12', 'Martes 12 de enero'], ['2026-12-17', 'Jueves 17 de diciembre'], ['2026-12-10', 'Jueves 10 de diciembre']][i % 3];
    x.faltas = [{ iso, dia, tipo: ['Falta avisada', 'Llegó tarde', 'Falta', 'Falta avisada'][(i / 6) % 4] }];
  });
  // lo que ya se ha enviado a las familias: una copia, aparte del borrador del profesor
  Object.values(a).forEach((x) => { x.enviada = x.notas[1].length && x.grupo !== 'J5B' && x.grupo !== 'A4' ? [...x.notas[1]] : []; });
  Object.values(a).forEach((x, i) => {
    const d = 99999000 + i;
    Object.assign(x, { dni: `${d}${LETRAS[d % 23]}`, telefono: `600 000 ${String(100 + i)}`, plan: i % 4 === 1 ? 'tres' : 'mes', desde: 0, pagos: {} });
    [0, 1, 2, 3].forEach((m) => { if (cobra(x, m) && !(m === 3 && i % 6 === 2) && !(m === 2 && i % 31 === 8)) x.pagos[m] = { como: ['Tarjeta', 'Efectivo', 'Transferencia'][(i + m) % 3], dia: `${m === 3 ? 8 + (i % 5) : 2 + (i % 9)} de ${CUOTAS[m].toLowerCase()}` }; });
  });
  Object.assign(id('Hugo'), { dni: id('Lucía').dni, telefono: id('Lucía').telefono });
  return {
    papel: '', vista: '', cuenta: 'ana.romero@ejemplo.es', hijo: id('Lucía').id, tri: 1, grupo: 'J6A', fila: 0, buscar: '', ficha: '',
    alumnos: a,
    lista: {}, hechas: { 'J5B|2027-01-11': false }, avisadas: {},
    peticiones: [{ n: 1, alumno: id('Inés').id, tipo: 'comentario', texto: 'Le cuesta mucho el Listening. ¿Qué puede hacer en casa?', estado: 'abierta' }, { n: 2, alumno: Object.values(a).find((x) => x.grupo === 'A5A').id, tipo: 'tutoria', texto: 'Queremos saber cómo va para el examen de junio.', estado: 'abierta' }],
    avisos: [{ para: 'Todos', texto: 'Ya están las notas del primer trimestre. Las del segundo salen en marzo.', cuando: '8 de enero' }],
  };
};
const CITAS = ['Martes 19, a las 16:00', 'Jueves 21, a las 16:00', 'Jueves 21, a las 20:00'];

const LLAVE = '1english-maqueta-12';
let S = inicial();
try { const g = JSON.parse(sessionStorage.getItem(LLAVE)); if (g) { S = g; Object.keys(GRUPOS).forEach((k) => delete GRUPOS[k]); Object.assign(GRUPOS, S.grupos); } } catch { /* sin memoria del navegador también funciona */ }
const guarda = () => { try { sessionStorage.setItem(LLAVE, JSON.stringify({ ...S, grupos: GRUPOS })); } catch { /* nada */ } };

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
  grupos: ico('M1 1H9V9H1ZM11 1H19V9H11ZM1 11H9V19H1ZM11 11H19V19H11Z'),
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

// Tres perfiles: familia o alumno, profesor y secretaría.
// Familia y alumno son el mismo. La cuenta es el correo: todos los alumnos con el mismo correo salen juntos.
// Si el alumno es mayor de edad, el correo es el suyo y no se comparte
const ANA = 'ana.romero@ejemplo.es', MARTA = 'marta.reyes@ejemplo.es';
const deCuenta = (correo) => Object.values(S.alumnos).filter((x) => x.correo === correo);
const y = (l) => l.join(', ').replace(/, ([^,]*)$/, ' y $1');
const suya = (x) => x.titular === 'alumno';
const contacto = (x) => (suya(x) ? x.nombre : `la familia de ${nombreCorto(x)}`);
// Theo y Chris tienen el mismo perfil: cada uno ve solo sus grupos, pasa lista, pone notas y contesta.
// Secretaría lleva alumnos, grupos y avisos; las notas y las faltas solo las consulta, y ve lo ya enviado a las familias
const DEPROFE = [['grupos', 'Grupos', 'grupos'], ['mensajes', 'Mensajes', 'habla']];
const MENU = {
  get familia() { const l = deCuenta(S.cuenta), x = quien(); return { nombre: suya(x) ? x.nombre : x.tutor, que: suya(x) ? x.grupo : y(l.map(nombreCorto)), v: [['inicio', 'Inicio', 'casa'], ['notas', 'Notas', 'notas'], ['horario', 'Horario', 'dias'], ['hablar', 'Mensajes', 'habla']] }; },
  profe: { nombre: 'Chris', que: 'Profesor', v: DEPROFE },
  theo: { nombre: 'Theo', que: 'Profesor', v: DEPROFE },
  admin: { nombre: 'Secretaría', que: 'Administración', v: [['grupos', 'Grupos', 'grupos'], ['alumnos', 'Alumnos', 'gente'], ['resumen', 'Resumen', 'notas'], ['avisos', 'Avisos', 'avisa']] },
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
  if (sinNotas(x.grupo)) return '<span class="gris">Sin notas</span>';
  const f = PARTES.filter((_, i) => !Number.isFinite(n[i])).length;
  return f ? marca(f === PARTES.length ? 'Por poner' : `Faltan ${f}`, 'ojo', E.reloj) : marca(`${media(n)} %`, aprueba(media(n)));
};
// una parte floja no suspende: se refuerza. Solo el total aprueba o suspende
const parte = (v) => (v < APRUEBA ? 'ojo' : '');
const total = (x) => {
  const n = admin() ? x.enviada : x.notas[1], f = PARTES.filter((_, i) => !Number.isFinite(n[i])).length;
  if (sinNotas(x.grupo)) return ['', '<span class="gris">Sin notas</span>'];
  if (f && admin()) return ['', '<span class="gris">Sin enviar</span>'];
  if (f) return ['ojo', `<span class="num">${E.reloj}${f === PARTES.length ? 'Por poner' : `Faltan ${f}`}</span>`];
  const m = media(n);
  return [aprueba(m), `<span class="num">${E[aprueba(m)]}${m} %</span><span class="dice">${m < APRUEBA ? 'Suspenso' : 'Aprobado'}</span>`];
};
const celdaTotal = (x) => { const [tipo, t] = total(x); return `<td class="n lleno ${tipo}" data-t="Total"><div>${t}</div></td>`; };
const nFaltas = (x) => (x.faltas.length ? marca(x.faltas.length, x.faltas.some((f) => f.tipo === 'Falta') ? 'mal' : 'ojo') : '0');
const tipoFalta = (t) => (t === 'Falta' ? marca('Sin avisar', 'mal') : t === 'Llegó tarde' ? marca('Tarde', 'ojo', E.reloj) : marca('Avisada', 'ojo'));
const vacio = (t) => `<p class="cuerpo gris">${t}</p>`;
const quien = () => S.alumnos[S.hijo];
const hijos = () => { const l = deCuenta(S.cuenta); return l.length > 1 ? seg('Elige alumno', l.map((x) => op(`hijo:${x.id}`, nombreCorto(x), x.id === S.hijo)), 'llena') : ''; };
const comentario = (x) => tarjeta('Comentario', x.comentario ? `<p class="cuerpo">${esc(x.comentario.texto)}</p>` : vacio('Todavía no hay ninguno.'), x.comentario ? `<span>${esc(x.comentario.quien)}, ${x.comentario.cuando}</span>` : '');
const partes = (n, clase) => `<table class="partes ${clase ? 'con-clase' : ''}"><thead><tr><th>Parte</th><th class="n">Puntos</th><th class="ancha"><span class="oculto">Gráfico</span></th>${clase ? '<th class="n">Clase</th>' : ''}<th class="n">Nota</th></tr></thead><tbody>${PARTES.map(([p, max], i) => {
  const v = pct(n[i], i);
  return `<tr><th scope="row" lang="en">${esc(p)}</th><td class="n">${n[i]} de ${max}</td><td class="ancha"><div class="barra ${parte(v)}"><i style="width:${v}%"></i></div></td>${clase ? `<td class="n gris">${clase[i]} %</td>` : ''}<td class="n lleno ${parte(v)}"><div><span class="num">${E[parte(v)] || ''}${v} %</span></div></td></tr>`;
}).join('')}</tbody><tfoot><tr class="${aprueba(media(n))}"><th scope="row">Total</th><td class="n">${media(n) < APRUEBA ? 'Suspenso' : 'Aprobado'}</td><td class="ancha"></td>${clase ? '<td></td>' : ''}<td class="n"><div><span class="num">${E[aprueba(media(n))]}${media(n)} %</span></div></td></tr></tfoot></table>`;
const faltasDe = (x) => tarjeta('Faltas y retrasos', x.faltas.length ? `<ul class="lista">${x.faltas.map((f) => `<li><span>${f.dia}</span>${tipoFalta(f.tipo)}</li>`).join('')}</ul>` : `<p class="cuerpo">${marca('Ninguna este curso', 'bien')}</p>`);
const clases = (x) => {
  const g = GRUPOS[x.grupo], av = S.avisadas[x.id] || [];
  return `<ul class="lista">${g.prox.map((d) => {
    const si = av.includes(d);
    return `<li><div><strong>${d}</strong>${si ? `<p>${marca('Falta avisada', 'ojo')}</p>` : `<p class="gris">${g.hora} a ${g.fin}</p>`}</div>${btn(`noVa:${d}`, si ? 'Quitar aviso' : 'Avisar falta', 'boton borde')}</li>`;
  }).join('')}</ul>`;
};
const hayNotas = (x) => completa(x.enviada); // la familia solo ve lo enviado

/* ---------- familia o alumno ---------- */
/* ---------- gráficos: uno con aro por pantalla, todo en azul, y color solo en lo que hay que mirar ---------- */
const VUELTA = 2 * Math.PI * 42;
const aro = (v, tipo, dentro, que, clase = '', raya = 0) => `<div class="aro ${clase} ${tipo}" role="img" aria-label="${que}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="pista" cx="50" cy="50" r="42"/>${v > 0 ? `<circle class="arco" cx="50" cy="50" r="42" stroke-dasharray="${(VUELTA * Math.min(100, v)) / 100} ${VUELTA}"/>` : ''}${raya ? `<g transform="rotate(${raya * 3.6} 50 50)"><path class="hueco" d="M50 2V14"/><path class="raya" d="M50 0V16"/></g>` : ''}</svg><span aria-hidden="true">${dentro}</span></div>`;
const aroNota = (v, que, dice) => aro(v, v < APRUEBA ? 'mal' : '', `${v}<small> %</small>${dice ? `<small class="abajo ${aprueba(v)}">${v < APRUEBA ? 'Suspenso' : 'Aprobado'}</small>` : ''}`, `${que}: ${v} %${dice ? (v < APRUEBA ? ', suspenso' : ', aprobado') : ''}`, 'grande', APRUEBA);
const barras = (l, raya) => `<ul class="barras ${raya ? 'con-raya' : ''}">${l.map(([t, v, de, tipo = '', lang]) => `<li><span ${lang ? 'lang="en"' : ''}>${t}</span><div class="barra ${tipo}"><i style="width:${v}%"></i></div><strong>${de}</strong></li>`).join('')}</ul>`;
const dadas = (g, desde = '') => { let n = 0; for (let d = fecha('2026-09-14'); d <= fecha(AHORA); d.setUTCDate(d.getUTCDate() + 1)) { const iso = d.toISOString().slice(0, 10); if (iso >= desde && hayClase(g, iso) && hecha(g, iso)) n += 1; } return n; };
const asiste = (x) => { const n = dadas(x.grupo, x.desde ? '2027-01-08' : ''); return n ? Math.max(0, Math.round(100 * (1 - x.faltas.filter((f) => f.tipo !== 'Llegó tarde').length / n))) : 100; };
const promedio = (l) => (l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : 0);
const euros = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}&nbsp;€`;
// los doce escalones de la academia, dos por nivel
const ESCALONES = [['K3', ''], ['K4', ''], ['J1', 'A1'], ['J2', 'A1'], ['J3', 'A2'], ['J4', 'A2'], ['J5', 'B1'], ['J6', 'B1'], ['A4', 'B2'], ['A5', 'B2'], ['A6', 'C1'], ['A7', 'C1']];
const camino = (x) => {
  const base = x.grupo === 'T4' ? 'J6' : x.grupo.slice(0, 2), i = ESCALONES.findIndex(([q]) => q === base);
  if (i < 0) return '';
  const sig = ESCALONES[i + 1];
  return tarjeta('El camino hasta el C1', `<ol class="camino">${ESCALONES.map(([q, n], m) => `<li class="${m < i ? 'hecho' : m === i ? 'aqui' : ''}" ${m === i ? 'aria-current="step"' : ''}><i style="height:${20 + m * 8}px"></i><span>${m === i ? x.grupo : q}</span>${m % 2 ? '' : `<b>${n || 'Inicio'}</b>`}</li>`).join('')}</ol><p class="cuerpo">${nombreCorto(x)} está en ${x.grupo}. ${sig ? `El siguiente escalón es ${sig[0]}${sig[1] !== ESCALONES[i][1] ? `, ya de ${sig[1]}` : ''}.` : 'Es el último escalón.'}</p>`);
};
const conAro = (total, que, l, dice) => `<div class="con-aro">${aroNota(total, que, dice)}${barras(l, 1)}</div>`;
const resumenNota = (n) => conAro(media(n), 'Total', PARTES.map(([p], i) => { const v = pct(n[i], i); return [esc(p), v, `${v} %`, parte(v), 1]; }), true);

const V = {};
V.inicio = () => {
  const x = quien(), g = GRUPOS[x.grupo], n = x.enviada, k3 = sinNotas(x.grupo), hay = hayNotas(x);
  const avisos = S.avisos.filter((v) => v.para === 'Todos' || v.para === x.grupo);
  const hoy = hecha(x.grupo, AHORA) && x.faltas.some((f) => f.iso === AHORA) && estado(x, AHORA);
  const cita = S.peticiones.find((p) => p.alumno === x.id && p.cita);
  return cab(x.nombre, `${HOY}`, hijos())
    + (hoy && hoy !== 'esta' && !suya(x) && !(hoy === 'falta' && avisoHoy(x)) ? `<div class="alerta ${hoy === 'falta' ? 'mal' : 'ojo'}">${hoy === 'falta' ? E.ojo : E.reloj}<p><strong>${nombreCorto(x)} ${hoy === 'falta' ? 'no ha venido hoy a clase' : 'ha llegado tarde hoy a clase'}.</strong> Si pasa algo, escríbenos.</p>${btn('ir:hablar', 'Escribir', 'boton borde')}</div>` : '')
    + (cita ? `<div class="alerta info">${E.dia}<p><strong>Tutoría con ${g.profe}:</strong> ${cita.cita}</p></div>` : '')
    + datos([
      ['Próxima clase', g.hoy ? `Hoy, ${g.hora}` : `${g.prox[0]}, ${g.hora}`, ...(avisoProx(x) ? ['Falta avisada', 'ojo'] : [`Hasta las ${g.fin}, con ${g.profe}`, g.hoy ? 'info' : '', E.reloj])],
      ['Asistencia', `${asiste(x)} %`, !x.faltas.length ? 'No ha faltado nunca' : `${x.faltas.length} ${x.faltas.length === 1 ? 'falta o retraso' : 'faltas o retrasos'}`, x.faltas.some((f) => f.tipo === 'Falta') ? 'mal' : asiste(x) < 90 ? 'ojo' : '', asiste(x) < 90 ? undefined : E.bien],
      ['Grupo', x.grupo, k3 ? 'Libro en marzo' : g.tramo === 'Para examen' ? `${g.nivel}, examen oficial en junio` : g.nivel ? `Nivel ${g.nivel}` : '', '', E.dia],
    ]) + `<div class="rejilla"><div class="c8">
      ${k3 ? '' : tarjeta('Primer trimestre', hay ? resumenNota(n) : vacio(`Aparecerán aquí en cuanto ${g.profe} las envíe.`), hay ? btn('ir:notas', 'Ver los puntos', 'enlace') : '')}
      ${comentario(x)}
      ${camino(x)}
    </div><div class="c4">
      ${tarjeta('Próximas clases', clases(x), btn('ir:horario', 'Ver calendario', 'enlace'))}
      ${tarjeta('Avisos', `<ul class="lista">${avisos.map((v) => `<li><div><p>${esc(v.texto)}</p><p class="gris">${v.cuando}</p></div></li>`).join('')}</ul>`)}
    </div></div>`;
};
V.notas = () => {
  const x = quien(), g = GRUPOS[x.grupo], n = S.tri === 1 ? x.enviada : [], k3 = sinNotas(x.grupo);
  const hay = completa(n);
  const flojas = hay ? PARTES.filter((_, i) => pct(n[i], i) < APRUEBA).map(([p]) => p) : [];
  return cab('Notas', `${x.nombre}, ${x.grupo}`, hijos()) + `<div class="rejilla"><div class="c8">
    ${k3 ? tarjeta('Los pequeños no tienen notas', '<p class="cuerpo">Al final de cada trimestre se lleva a casa el libro con todos sus trabajos. El próximo, en marzo.</p>')
    : tarjeta(S.tri === 1 ? 'Primer trimestre' : 'Segundo trimestre', hay ? partes(n) : vacio(S.tri === 2 ? 'El examen es en marzo. Las notas saldrán aquí.' : `Aparecerán aquí en cuanto ${g.profe} las envíe.`), seg('Trimestre', [1, 2].map((t) => op(`tri:${t}`, `${t}.º`, S.tri === t))))}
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
    ${tarjeta('Fechas importantes', `<ul class="lista">${(sinNotas(x.grupo) ? [['Libro del segundo trimestre', 'Marzo'], ['Fin de las clases', 'Junio']] : [['Examen del segundo trimestre', 'Marzo'], ...(g.tramo === 'Para examen' ? [['Repaso antes del examen oficial', 'Junio'], ['Examen oficial de Cambridge', 'Junio']] : [['Fin de las clases', 'Junio']])]).map(([a, b]) => `<li><span>${a}</span><strong>${b}</strong></li>`).join('')}</ul>`)}
    </div><div class="c4">${tarjeta('Próximas clases', clases(x))}${faltasDe(x)}</div></div>`;
};
V.hablar = () => {
  const x = quien(), g = GRUPOS[x.grupo];
  const mias = S.peticiones.filter((p) => p.alumno === x.id).slice().reverse();
  return cab('Mensajes', `${x.nombre}. Le llega a ${g.profe}`, hijos()) + `<div class="rejilla"><div class="c8">
    ${tarjeta('Nuevo mensaje', `<form class="cuerpo" data-envia="pide"><label class="campo">Tu pregunta<textarea name="texto" placeholder="¿Qué se puede reforzar en casa?" required></textarea></label>
      <div class="pie-form"><fieldset><legend>Prefiero la respuesta</legend>${seg('Prefiero la respuesta', [op('tipo:comentario', 'Por escrito', (S.tipo || 'comentario') === 'comentario'), op('tipo:tutoria', 'En una tutoría', S.tipo === 'tutoria')], 'llena')}</fieldset><button class="boton">Enviar</button></div></form>`)}
    </div><div class="c4">${tarjeta('Enviados', mias.length ? `<ul class="lista">${mias.map((p) => `<li><div><p>${esc(p.texto)}</p>${p.resp ? `<p class="resp"><strong>${esc(p.de)}:</strong> ${esc(p.resp)}</p>` : ''}<p>${p.cita ? marca(p.cita, 'bien', E.dia) : p.resp ? marca('Contestado', 'bien') : marca(p.tipo === 'tutoria' ? 'Falta poner el día' : 'Sin contestar', 'ojo', E.reloj)}</p></div>${p.estado === 'abierta' ? btn(`quita:${p.n}`, 'Cancelar', 'enlace') : ''}</li>`).join('')}</ul>` : vacio('Lo que preguntes se queda aquí, con la respuesta.'))}</div></div>`;
};

/* ---------- profesor: grupos, un grupo, y dentro alumnos, lista o notas ---------- */
const admin = () => S.papel === 'admin';
const abiertas = () => S.peticiones.filter((p) => p.estado === 'abierta' && (S.papel === 'admin' || GRUPOS[S.alumnos[p.alumno].grupo].profe === MENU[S.papel].nombre));
const faltanNotas = (g) => (sinNotas(g) ? 0 : delGrupo(g).filter((x) => !completa(x.notas[1])).length);
const misGrupos = () => Object.keys(GRUPOS).filter((g) => S.papel === 'admin' || GRUPOS[g].profe === MENU[S.papel].nombre);
const opcion = (g, si, t = g) => `<option value="${g}" ${si ? 'selected' : ''}>${t}</option>`;
const opciones = (l, valor) => TRAMOS.map((t) => { const q = l.filter((g) => GRUPOS[g].tramo === t); return q.length ? `<optgroup label="${t}">${q.map((g) => opcion(g, g === valor, admin() ? `${conNivel(g)} (${delGrupo(g).length})` : conNivel(g))).join('')}</optgroup>` : ''; }).join('');
const eligeGrupo = (l, que = 'grupo', valor = S.grupo, todos = '') => `<select class="elige" data-elige="${que}" aria-label="Grupo">${todos ? opcion('Todos', valor === 'Todos', todos) : ''}${opciones(l, valor)}</select>`;
const porEnviar = (x) => completa(x.notas[1]) && x.notas[1].join() !== x.enviada.join();
const listas = (g) => delGrupo(g).filter(porEnviar);
const yaEnviadas = (g) => delGrupo(g).some((x) => completa(x.enviada));
const aReforzar = (x) => completa(x.notas[1]) && PARTES.some((_, i) => pct(x.notas[1][i], i) < APRUEBA);
// calendario del curso, sin Navidad ni Semana Santa
const AHORA = '2027-01-13';
const MESES = ['septiembre', 'octubre', 'noviembre', 'diciembre', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const fecha = (iso) => new Date(`${iso}T12:00:00Z`);
const enTexto = (iso) => `${DIAS[fecha(iso).getUTCDay()]} ${Number(iso.slice(8))} de ${MESES[(Number(iso.slice(5, 7)) + 3) % 12]}`;
const hayClase = (g, iso) => (GRUPOS[g].hoy ? [1, 3] : [2, 4]).includes(fecha(iso).getUTCDay()) && iso >= '2026-09-14' && iso <= '2027-06-11' && !(iso > '2026-12-21' && iso < '2027-01-08') && !(iso > '2027-03-21' && iso < '2027-03-29');
const hecha = (g, iso) => S.hechas[`${g}|${iso}`] ?? iso < AHORA;
const avisado = (x, iso) => (S.avisadas[x.id] || []).some((d) => iso === `2027-01-${d.match(/\d+/)[0].padStart(2, '0')}`);
const estado = (x, iso) => {
  const f = x.faltas.find((q) => q.iso === iso);
  return S.lista[`${x.id}|${iso}`] || (f ? (f.tipo === 'Llegó tarde' ? 'tarde' : 'falta') : !hecha(x.grupo, iso) && avisado(x, iso) ? 'falta' : 'esta');
};
const sinPasar = (g) => Object.keys(S.hechas).filter((q) => q.startsWith(`${g}|`) && !S.hechas[q]).length;
const VOLVER = { resumen: 'Resumen', grupos: 'Grupos', alumnos: 'Alumnos', mensajes: 'Mensajes' };
const vuelve = (v) => btn(`ir:${v}`, `${chev(-1)}${VOLVER[v] || S.grupo}`, 'enlace vuelve');

V.grupos = () => {
  const l = misGrupos().filter((g) => !admin() || !S.deProfe || GRUPOS[g].profe === S.deProfe), hoy = l.filter((g) => GRUPOS[g].hoy).length;
  return cab('Grupos', `${HOY}. ${admin() ? 'Hay' : 'Tienes'} ${hoy} ${hoy === 1 ? 'clase' : 'clases'} hoy`, admin() ? seg('Profesor', [['', 'Todos'], ['Theo', 'Theo'], ['Chris', 'Chris']].map(([p, t]) => op(`deProfe:${p}`, t, (S.deProfe || '') === p))) + btn('altaGrupo', S.altaGrupo ? 'Cerrar' : 'Añadir grupo', `boton ${S.altaGrupo ? 'borde' : ''}`) : '')
    + (S.altaGrupo && admin() ? tarjeta('Grupo nuevo', campoGrupo(true)) : '')
    + TRAMOS.map((t) => { const q = l.filter((g) => GRUPOS[g].tramo === t); return q.length ? `<section class="tramos"><h2>${t}<span class="gris">${q.length} ${q.length === 1 ? 'grupo' : 'grupos'}</span></h2><ul class="grupos">${q.map((k) => {
      const g = GRUPOS[k], n = delGrupo(k).length, f = !admin() && faltanNotas(k), p = !admin() && sinPasar(k), d = admin() && delGrupo(k).filter((x) => debe(x).length).length;
      return `<li><button type="button" class="grupo" data-hace="verGrupo:${k}"><span class="nombre">${k}${g.nivel ? `<span class="gris">${g.nivel}</span>` : ''}</span><span class="cuando">${g.dias}, ${g.hora}<br>${admin() ? `${g.profe}, ` : ''}${n} alumnos</span><span class="marcas">${g.hoy ? (!admin() && hecha(k, AHORA) ? marca('Lista de hoy pasada', 'bien') : marca(`Hoy, ${g.hora}`)) : ''}${d ? marca(d === 1 ? '1 pago pendiente' : `${d} pagos pendientes`, 'ojo', E.reloj) : ''}${p ? marca(p === 1 ? 'Una lista sin pasar' : `${p} listas sin pasar`, 'ojo') : ''}${f ? marca(`Faltan notas de ${f}`, 'ojo', E.reloj) : !admin() && listas(k).length ? marca('Notas sin enviar', 'ojo') : ''}</span>${chev(1)}</button></li>`;
    }).join('')}</ul></section>` : ''; }).join('');
};
const mes = (g) => {
  const m = S.mes ?? 4, a = m < 4 ? 2026 : 2027, n = m < 4 ? m + 9 : m - 3, pre = `${a}-${String(n).padStart(2, '0')}-`;
  const hueco = (fecha(`${pre}01`).getUTCDay() + 6) % 7, c = [...Array(hueco).fill(0), ...Array.from({ length: new Date(Date.UTC(a, n, 0)).getUTCDate() }, (_, i) => i + 1)];
  while (c.length % 7) c.push(0);
  const celda = (d) => {
    if (!d) return '<td></td>';
    const iso = pre + String(d).padStart(2, '0'), hoy = iso === AHORA;
    if (!hayClase(g, iso)) return `<td>${d}</td>`;
    if (iso > AHORA) return `<td class="clase"><span class="dia">${d}</span><span class="que">Clase</span></td>`;
    const ok = hecha(g, iso), no = delGrupo(g).filter((x) => estado(x, iso) === 'falta').length;
    const [tipo, t] = ok ? ['bien', no ? `${no} ${no === 1 ? 'falta' : 'faltas'}` : 'Todos'] : hoy ? ['ahora', 'Pasar lista'] : ['ojo', 'Sin pasar'];
    return `<td class="${tipo}"><button type="button" data-hace="dia:${iso}"><span class="dia">${d}<span class="oculto"> de ${MESES[m]}</span></span><span class="que">${ok ? E.bien : tipo === 'ojo' ? E.ojo : E.reloj}<span>${t}<span class="oculto">${ok ? (no ? ', lista pasada' : ' vinieron, lista pasada') : ''}</span></span></span></button></td>`;
  };
  return `<section class="tarjeta"><header>${btn('mes:-1', chev(-1), 'boton borde flecha', `aria-label="Mes anterior" ${m ? '' : 'disabled'}`)}<h2 aria-live="polite">${MESES[m][0].toUpperCase() + MESES[m].slice(1)} ${a}</h2>${btn('mes:1', chev(1), 'boton borde flecha', `aria-label="Mes siguiente" ${m < 9 ? '' : 'disabled'}`)}</header>
    <table class="mes listas"><thead><tr>${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => `<th><abbr title="${d}">${d === 'Miércoles' ? 'X' : d[0]}</abbr></th>`).join('')}</tr></thead><tbody>${Array.from({ length: c.length / 7 }, (_, s) => `<tr>${c.slice(s * 7, s * 7 + 7).map(celda).join('')}</tr>`).join('')}</tbody></table>
    <p class="cuerpo leyenda"><span><i class="ahora"></i>Hoy</span><span><i class="bien"></i>Lista pasada</span><span><i class="ojo"></i>Sin pasar</span><span><i class="clase"></i>Próximas clases</span></p></section>`;
};
const PARTE = {
  alumnos: (k) => (admin() ? PARTE.fichas(k) : PARTE.clase(k)),
  fichas: (k) => {
    const l = delGrupo(k).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return (S.alta ? formAlta(k) : '') + tarjeta(`${l.length} de ${MAXIMO} alumnos`, `<div class="tabla ficha"><table><thead><tr><th>Alumno</th><th>Padre o madre</th><th>DNI</th><th>Teléfono</th><th>Correo</th></tr></thead><tbody>${l.map((x) => `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td>${suya(x) ? '<span class="gris">Mayor de edad</span>' : esc(x.tutor)}</td><td>${esc(x.dni)}</td><td>${esc(x.telefono)}</td><td class="correo">${esc(x.correo)}</td><td class="resumido">${suya(x) ? 'Mayor de edad' : esc(x.tutor)}. ${esc(x.telefono)}</td></tr>`).join('') || '<tr><td colspan="5">Todavía no hay alumnos.</td></tr>'}</tbody></table></div>`);
  },
  pagos: (k) => {
    const m = S.mesPago, t = delGrupo(k).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), toca = t.filter((x) => cobra(x, m)), si = toca.filter((x) => x.pagos[m]).length;
    const l = S.soloDeben ? toca.filter((x) => !x.pagos[m]) : t;
    return `<section class="tarjeta"><header>${btn('mesPago:-1', chev(-1), 'boton borde flecha', `aria-label="Mes anterior" ${m ? '' : 'disabled'}`)}<h2 aria-live="polite">${CUOTAS[m]}</h2>${btn('mesPago:1', chev(1), 'boton borde flecha', `aria-label="Mes siguiente" ${m < 7 ? '' : 'disabled'}`)}</header>
      <div class="barra-cobros"><div class="marcas">${marca(si === 1 ? '1 pagado' : `${si} pagados`, 'bien')}${toca.length - si ? marca(`${toca.length - si} ${m > ESTE_MES ? 'por cobrar' : toca.length - si === 1 ? 'pendiente' : 'pendientes'}`, m > ESTE_MES ? 'info' : 'ojo', E.reloj) : ''}</div>${op('soloDeben', 'Solo pendientes', S.soloDeben)}</div>
      <ul class="lista cobros">${l.map((x) => {
        const p = x.pagos[m];
        return `<li><div><strong>${esc(x.nombre)}</strong><p class="gris">${!cobra(x, m) ? (m < x.desde ? `Entró en ${CUOTAS[x.desde].toLowerCase()}` : 'Paga en 3 veces, este mes no le toca') : `${importe(x.grupo, x.plan)} €${x.plan === 'tres' ? ', en 3 pagos' : ''}${p ? `. Pagado el ${p.dia}` : ''}`}</p></div>${cobra(x, m) ? seg(`Pago de ${esc(x.nombre)}`, ['Tarjeta', 'Efectivo', 'Transferencia'].map((q) => op(`paga:${x.id}:${q}`, (p?.como === q ? E.bien : '') + q, p?.como === q, 'bien')), 'llena') : ''}</li>`;
      }).join('') || '<li>No queda nadie por pagar.</li>'}</ul></section><p class="gris ayuda">Pulsa cómo ha pagado y queda apuntado. Si te equivocas, vuelve a pulsar y se quita.</p>`;
  },
  clase: (k) => {
    const t = delGrupo(k), l = t.filter((x) => !S.soloFlojos || aReforzar(x)).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), hay = t.some(aReforzar);
    return tarjeta(`${t.length} alumnos`, `<div class="tabla ficha"><table><thead><tr><th>Alumno</th><th class="n">Faltas y retrasos</th><th class="n">Total</th></tr></thead><tbody>${l.map((x) => `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td class="n">${nFaltas(x)}</td><td class="resumido">${cuantas(x)}</td>${celdaTotal(x)}</tr>`).join('') || '<tr><td colspan="3">Todavía no hay alumnos.</td></tr>'}</tbody></table></div>`, !admin() && (hay || S.soloFlojos) ? op('soloFlojos', 'Solo a reforzar', S.soloFlojos) : '');
  },
  lista: (k) => mes(k),
  notas: () => {
    const l = delGrupo(S.grupo); S.fila = Math.max(0, Math.min(S.fila, l.length - 1));
    const md = medias();
    return l.length ? `  <div class="pasa">${btn('fila:-1', chev(-1), 'boton borde', 'aria-label="Alumno anterior"')}<strong id="cual">${S.fila + 1} de ${l.length}</strong>${btn('fila:1', chev(1), 'boton borde', 'aria-label="Alumno siguiente"')}</div>
  <section class="tarjeta"><div class="tabla notas"><table><thead><tr><th>Alumno</th>${PARTES.map(([p, m]) => `<th class="parte"><span lang="en">${esc(p)}</span><span class="par"><span>Máx. ${m}</span></span></th>`).join('')}<th class="parte"><span>Total</span><span class="par"><span>Mín. ${APRUEBA} %</span></span></th></tr></thead><tbody>${l.map((x, i) => `<tr class="${i === S.fila ? 'actual' : ''}" data-id="${x.id}"><th scope="row">${esc(x.nombre)}<span class="cambio" ${yaEnviadas(S.grupo) && porEnviar(x) ? '' : 'hidden'}>Sin enviar</span></th>${PARTES.map(([p, m], k) => {
    const v = x.notas[1][k];
    return `<td class="celda" data-t="${esc(p)}" data-m="Máximo ${m}"><div class="par ${Number.isFinite(v) && pct(v, k) < APRUEBA ? 'ojo' : ''}"><input class="puntos" type="text" inputmode="numeric" autocomplete="off" value="${Number.isFinite(v) ? v : ''}" data-parte="${k}" aria-label="${esc(p)} de ${esc(x.nombre)}, máximo ${m}"><span class="tanto">${Number.isFinite(v) ? `${pct(v, k)} %` : ''}</span></div></td>`;
  }).join('')}${celdaTotal(x)}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Media del grupo</th>${md.map((v) => `<td class="n">${v}</td>`).join('')}<td></td></tr></tfoot></table></div>
  <div class="barra-fin" id="envio">${estadoNotas()}</div></section>
  <p class="gris ayuda">Escribe los puntos: el porcentaje sale solo y se va guardando. En amarillo, lo que hay que reforzar; aprobar o suspender depende solo del total. Con las flechas o Intro cambias de alumno, y puedes copiar las casillas de Excel y pegarlas aquí.</p>` : tarjeta('Primer trimestre', vacio('Todavía no hay alumnos.'));
  },
  resumen: (k) => {
    const t = delGrupo(k), l = t.filter((x) => completa(x.notas[1])), a = promedio(t.map(asiste)), ok = l.filter((x) => media(x.notas[1]) >= APRUEBA).length;
    if (!t.length) return tarjeta('Resumen', vacio('Todavía no hay alumnos.'));
    const md = PARTES.map(([p], i) => [p, promedio(l.map((x) => pct(x.notas[1][i], i)))]), peor = [...md].sort((p, q) => p[1] - q[1])[0];
    const tramos = [['Menos de 60', 0, 59], ['60 a 69', 60, 69], ['70 a 79', 70, 79], ['80 a 89', 80, 89], ['90 o más', 90, 100]];
    const fijarse = t.map((x) => {
      const n = x.notas[1], f = completa(n) ? PARTES.filter((_, i) => pct(n[i], i) < APRUEBA).map(([p]) => p) : [], q = [];
      if (completa(n) && media(n) < APRUEBA) q.push(`Suspende con ${media(n)} %`);
      if (f.length > 1 || (f.length && q.length)) q.push(`Flojea en ${y(f)}`);
      if (x.faltas.some((v) => v.tipo === 'Falta')) q.push('Ha faltado sin avisar');
      return [x, q];
    }).filter(([, q]) => q.length).sort((p, q) => q[1].length - p[1].length);
    return datos([...(l.length ? [['Aprueban', `${ok} de ${l.length}`, l.length < t.length ? `Faltan notas de ${t.length - l.length}` : 'Primer trimestre', l.length < t.length ? 'ojo' : '', l.length < t.length ? E.reloj : ''], ['Lo que más cuesta', `<span lang="en">${esc(peor[0])}</span>`, `${peor[1]} % de media`]] : []), ['Asistencia', `${a} %`, `${dadas(k)} clases este curso`, a < 90 ? 'ojo' : '']]) + `
    <div class="rejilla"><div class="c8">
      ${l.length ? tarjeta('Media del grupo', conAro(promedio(l.map((x) => media(x.notas[1]))), 'Media del grupo', md.map(([p, v]) => [esc(p), v, `${v} %`, parte(v), 1])), '<span>Primer trimestre</span>') : ''}
      ${l.length ? tarjeta('Dónde está cada alumno', `<ul class="reparto">${tramos.map(([tt, min, max]) => { const q = l.filter((x) => media(x.notas[1]) >= min && media(x.notas[1]) <= max).sort((p, z) => media(p.notas[1]) - media(z.notas[1])); return `<li class="${min ? '' : 'mal'}"><div>${q.map((x) => btn(`ficha:${x.id}`, `<span>${esc(nombreCorto(x))}</span><b>${media(x.notas[1])}</b>`, 'pieza', `title="${esc(x.nombre)}"`)).join('')}</div><p>${tt} %<br><strong>${q.length} ${q.length === 1 ? 'alumno' : 'alumnos'}</strong></p></li>`; }).join('')}</ul>`, '<span class="solo-ancho">Pulsa un nombre para abrir su ficha</span>') : ''}
    </div><div class="c4">${tarjeta('En quién fijarte', fijarse.length ? `<ul class="lista">${fijarse.slice(0, 5).map(([x, q]) => `<li><div><strong>${esc(x.nombre)}</strong>${q.map((v) => `<p class="gris">${esc(v)}</p>`).join('')}</div>${btn(`ficha:${x.id}`, 'Abrir', 'boton borde', `aria-label="Abrir la ficha de ${esc(x.nombre)}"`)}</li>`).join('')}</ul>` : `<p class="cuerpo">${marca('Todos van bien', 'bien')}</p>`)}</div></div>`;
  },
  datos: (k) => tarjeta('Profesor y horario', campoGrupo(false, k)),
};
V.grupo = () => {
  const k = S.grupo, g = GRUPOS[k], tabs = admin() ? [['alumnos', 'Alumnos'], ['pagos', 'Pagos'], ['datos', 'Horario']] : [['resumen', 'Resumen'], ['alumnos', 'Alumnos'], ['lista', 'Lista'], ...(sinNotas(k) ? [] : [['notas', 'Notas']])];
  if (!tabs.some(([t]) => t === S.parte)) S.parte = tabs[0][0];
  return vuelve('grupos') + cab(k, `${g.nivel ? `Nivel ${g.nivel}${g.tramo === 'Para examen' ? ', para examen' : ''}. ` : ''}${g.dias}, de ${g.hora} a ${g.fin}${admin() ? `, con ${g.profe}` : ''}`, !admin() && g.hoy && !hecha(k, AHORA) ? btn(`dia:${AHORA}`, 'Pasar lista de hoy') : admin() && S.parte === 'alumnos' ? botonAlta() : '')
    + `<div class="pestanas" role="group" aria-label="${k}">${tabs.map(([t, n]) => btn(`parte:${t}`, n, 'pestana', `aria-pressed="${S.parte === t}"`)).join('')}</div>` + PARTE[S.parte](k);
};
V.lista = () => {
  const iso = S.dia, l = delGrupo(S.grupo), c = (e) => l.filter((x) => estado(x, iso) === e).length;
  const no = l.filter((x) => estado(x, iso) === 'falta' && !avisado(x, iso) && !suya(x)).length;
  return vuelve('grupo') + cab(enTexto(iso), `Lista de ${S.grupo}, de ${GRUPOS[S.grupo].hora} a ${GRUPOS[S.grupo].fin}`) + tarjeta(`${l.length} alumnos`, `<ul class="lista prieta">${l.map((x) => `<li><div><strong>${esc(x.nombre)}</strong>${avisado(x, iso) ? `<p>${marca('Ha avisado', 'ojo')}</p>` : ''}</div>${seg(esc(x.nombre), [['esta', 'Está', 'bien', E.bien], ['tarde', 'Tarde', 'ojo', E.reloj], ['falta', 'Falta', 'mal', E.mal]].map(([k, t, tipo, i]) => op(`marca:${x.id}:${k}`, i + t, estado(x, iso) === k, tipo)))}</li>`).join('')}</ul>
  <div class="barra-fin"><p>${iso !== AHORA ? '' : no ? `Avisaremos a ${no === 1 ? 'una familia' : `${no} familias`}.` : 'No hay que avisar a nadie.'}</p>${btn('guardaLista', 'Guardar la lista')}</div>`, `<div class="marcas">${marca(`<span class="oculto">Están</span>${c('esta')}`, 'bien')}${marca(`<span class="oculto">Tarde</span>${c('tarde')}`, 'ojo', E.reloj)}${marca(`<span class="oculto">Faltan</span>${c('falta')}`, 'mal')}</div>`);
};
V.ficha = () => {
  const x = S.alumnos[S.ficha], n = admin() ? x.enviada : x.notas[1], g = GRUPOS[x.grupo];
  return vuelve(S.vuelta || 'grupo') + cab(esc(x.nombre), `${x.grupo}, con ${g.profe}. ${g.dias}, de ${g.hora} a ${g.fin}`, admin() && S.baja !== x.id ? btn(`baja:${x.id}`, 'Dar de baja', 'boton borde') : '') + (S.baja === x.id ? `<div class="alerta mal">${E.ojo}<p><strong>¿Dar de baja a ${esc(x.nombre)}?</strong> Se borran sus notas, sus faltas y sus pagos.</p><div class="marcas">${btn('baja:', 'No', 'boton borde')}${btn(`bajaSi:${x.id}`, 'Sí, dar de baja', 'boton peligro')}</div></div>` : '') + `<div class="rejilla"><div class="c8">
    ${admin() ? tarjeta('Pagos', `<ul class="cuotas">${CUOTAS.map((q, m) => { const p = x.pagos[m]; return cobra(x, m) ? `<li><span>${q}</span>${p ? marca(p.como, 'bien') : m <= ESTE_MES ? marca('Pendiente', 'ojo', E.reloj) : '<span class="gris">Por cobrar</span>'}</li>` : ''; }).join('')}</ul>`, btn(`verGrupo:${x.grupo}:pagos`, `${importe(x.grupo, x.plan)} € ${x.plan === 'mes' ? 'al mes' : 'cada pago'}`, 'enlace')) : ''}
    ${tarjeta('Primer trimestre', completa(n) ? (admin() ? partes(n) : partes(n, PARTES.map((_, i) => promedio(delGrupo(x.grupo).filter((q) => completa(q.notas[1])).map((q) => pct(q.notas[1][i], i)))))) : vacio(sinNotas(x.grupo) ? 'Los pequeños no tienen notas.' : admin() ? 'El profesor todavía no las ha enviado.' : 'Todavía no están completas.'), admin() || sinNotas(x.grupo) ? '' : btn(`verGrupo:${x.grupo}:notas`, 'Cambiar notas', 'enlace'))}
    ${admin() ? comentario(x) : tarjeta(`Comentario para ${contacto(x)}`, `<form class="cuerpo" data-envia="comenta:${x.id}"><label class="campo"><span class="oculto">Comentario</span><textarea name="texto" required>${x.comentario ? esc(x.comentario.texto) : ''}</textarea></label><div class="pie-form"><button class="boton">Enviar el comentario</button></div></form>`, x.comentario ? `<span>${esc(x.comentario.quien)}, ${x.comentario.cuando}</span>` : '')}
    </div><div class="c4">${admin() ? tarjeta('Datos', `<form class="cuerpo" data-envia="datos:${x.id}"><label class="campo">Nombre completo del alumno<input name="nombre" value="${esc(x.nombre)}" required autocomplete="off"></label>${acceso(x)}<label class="campo">Grupo<select class="elige" name="grupo">${opciones(Object.keys(GRUPOS), x.grupo)}</select></label>${campoPlan(x)}<div class="pie-form"><button class="boton">Guardar</button></div></form>`) : ''}${faltasDe(x)}${admin() ? '' : '<p class="gris">Para cambiar sus datos o su grupo, habla con secretaría.</p>'}</div></div>`;
};
const medias = () => PARTES.map((_, k) => { const v = delGrupo(S.grupo).map((x) => x.notas[1][k]).filter(Number.isFinite); return v.length ? `${Math.round(v.reduce((s, q) => s + pct(q, k), 0) / v.length)} %` : ''; });
// se guarda solo mientras escribes; a las familias les llega cuando se envía
const familias = (n) => (n === 1 ? 'una familia' : `${n} familias`);
const estadoNotas = () => {
  const g = S.grupo, f = faltanNotas(g), l = listas(g), ya = yaEnviadas(g), n = l.length;
  if (S.confirma && n) return `<p>${ya ? `Le llegará el cambio a ${n === 1 ? esc(contacto(l[0])) : familias(n)}.` : `Las notas les llegarán a ${familias(n)}.`}</p><div class="marcas">${btn('confirma:', 'Todavía no', 'boton borde')}${btn('envia', 'Sí, enviar')}</div>`;
  const [t, q] = f && !ya ? [marca(f === 1 ? 'Falta 1 alumno' : `Faltan ${f} alumnos`, 'ojo', E.reloj), 'Se guarda solo. Las familias no ven nada todavía.']
    : n ? [marca(!ya ? 'Sin enviar' : n === 1 ? '1 cambio sin enviar' : `${n} cambios sin enviar`, 'ojo'), ya ? 'Está guardado. Las familias siguen viendo la nota anterior.' : 'Están todas y guardadas. Las familias no las ven todavía.']
      : [marca('Enviadas', 'bien'), f ? `Falta poner las de ${f === 1 ? '1 alumno' : `${f} alumnos`}.` : 'Las familias tienen estas mismas notas.'];
  return `<p class="marcas" id="falta">${t}<span>${q}</span></p>${n || (f && !ya) ? btn('confirma:si', !ya ? 'Enviar a las familias' : n === 1 ? 'Enviar el cambio' : 'Enviar los cambios', 'boton', f && !ya ? 'disabled' : '') : ''}`;
};
V.mensajes = () => {
  const l = abiertas(), hechas = S.peticiones.filter((p) => p.estado === 'hecha' && misGrupos().includes(S.alumnos[p.alumno].grupo)).reverse();
  const de = (x) => (suya(x) ? x.nombre : `Familia de ${nombreCorto(x)}`);
  return cab('Mensajes', l.length ? marca(`${l.length} sin contestar`, 'ojo', E.reloj) : marca('Todo contestado', 'bien')) + l.map((p) => {
    const x = S.alumnos[p.alumno], n = x.notas[1], ok = completa(n);
    const baja = ok && PARTES.map(([q], i) => [q, pct(n[i], i)]).sort((a, b) => a[1] - b[1])[0];
    return `<div class="rejilla"><div class="c8">${tarjeta(de(x), `<p class="cuerpo cita">${esc(p.texto)}</p>${p.tipo === 'tutoria'
      ? `<div class="cuerpo"><fieldset><legend>Quiere una tutoría. Elige el día</legend>${seg('Día', CITAS.map((c) => op(`cita:${p.n}:${c}`, c)), 'llena apilada')}</fieldset></div>`
      : `<form class="cuerpo" data-envia="contesta:${p.n}"><label class="campo">Respuesta<textarea name="texto" required></textarea></label><div class="pie-form"><button class="boton">Enviar</button></div></form>`}`, `<span>${x.grupo}${admin() ? `, para ${GRUPOS[x.grupo].profe}` : ''}</span>`)}</div>
      <div class="c4">${tarjeta(esc(x.nombre), `<ul class="lista"><li><span>Total</span>${nota(x)}</li>${baja ? `<li><span>Lo más bajo</span>${marca(`<span><span lang="en">${esc(baja[0])}</span>, ${baja[1]} %</span>`, parte(baja[1]) || 'info', E[parte(baja[1])] || '')}</li>` : ''}<li><span>Faltas y retrasos</span><strong>${nFaltas(x)}</strong></li></ul>`, btn(`ficha:${x.id}`, 'Ver ficha', 'enlace'))}</div></div>`;
  }).join('') + (hechas.length ? tarjeta('Contestados', `<ul class="lista">${hechas.map((p) => `<li><div><strong>${de(S.alumnos[p.alumno])}</strong><p>${esc(p.texto)}</p>${p.resp ? `<p class="gris">${esc(p.resp)}</p>` : ''}</div>${p.cita ? marca(p.cita, 'bien', E.dia) : marca('Contestado', 'bien')}</li>`).join('')}</ul>`) : '');
};

/* ---------- secretaría ---------- */
// quién entra, con qué correo y a nombre de quién va la factura; el aviso dice si ese correo ya tiene cuenta
const acceso = (x) => {
  const ad = x && suya(x), v = (k) => `value="${x ? esc(x[k]) : ''}"`;
  return `<label class="campo">¿Es mayor de edad?<select class="elige" name="titular">${opcion('familia', !ad, 'No, entra su padre o madre')}${opcion('alumno', ad, 'Sí, entra el alumno')}</select></label>
  <label class="campo">Correo<input name="correo" type="email" ${v('correo')} data-de="${x ? x.id : ''}" required autocomplete="off"></label>
  <p class="cuenta-de" aria-live="polite">${cuentaDe(x ? x.correo : '', x?.id, ad)}</p>
  <label class="campo" ${ad ? 'hidden' : ''}>Nombre completo del padre o madre<input name="tutor" ${v('tutor')} required autocomplete="off" ${ad ? 'disabled' : ''}></label>
  <label class="campo"><span class="de-quien">${ad ? 'DNI del alumno' : 'DNI del padre o madre'}</span><input name="dni" ${v('dni')} required autocomplete="off" maxlength="9"></label>
  <label class="campo">Teléfono<input name="telefono" type="tel" ${v('telefono')} required autocomplete="off"></label>`;
};
const botonAlta = () => btn('alta', S.alta ? 'Cerrar' : 'Añadir alumno', `boton ${S.alta ? 'borde' : ''}`);
const formAlta = (g) => tarjeta('Alumno nuevo', `<form class="cuerpo alta" data-envia="alta"><div><label class="campo">Nombre completo del alumno<input name="nombre" required autocomplete="off"></label><label class="campo">Grupo<select class="elige" name="grupo">${opciones(Object.keys(GRUPOS), g)}</select></label>${campoPlan()}</div><div>${acceso()}</div><button class="boton">Dar de alta</button></form>`);
const campoPlan = (x) => `<label class="campo">Forma de pago<select class="elige" name="plan">${opcion('mes', !x || x.plan === 'mes', 'Al mes')}${opcion('tres', x && x.plan === 'tres', 'En 3 pagos')}</select></label>`;
const dniMal = (t) => { const m = t.toUpperCase().replace(/[\s-]/g, '').match(/^([XYZ]?)(\d{7,8})([A-Z])$/); return !m || m[1].length + m[2].length !== 8 || LETRAS[Number((m[1] ? 'XYZ'.indexOf(m[1]) : '') + m[2]) % 23] !== m[3]; };
const otros = (correo, id) => deCuenta(correo.trim().toLowerCase()).filter((q) => q.id !== id);
const cuentaDe = (correo, id, adulto) => {
  const l = otros(correo, id);
  if (l.length && (adulto || suya(l[0]))) return marca('Ese correo ya lo usa otra persona', 'mal');
  if (l.length) return `${marca(id && S.alumnos[id].correo === correo ? 'Cuenta compartida' : 'Ya tiene cuenta', 'bien')}<span>${esc(l[0].tutor)}, con ${esc(y(l.map(nombreCorto)))}. ${id && S.alumnos[id].correo === correo ? 'Los ve juntos.' : 'Los verá juntos.'}</span>`;
  return id || !/.@.+\../.test(correo) ? '' : `${marca('Cuenta nueva')}<span>Le llegará un correo para entrar.</span>`;
};
// un correo de adulto no se comparte; si es de una familia, el nombre es el mismo para todos sus hijos
const ocupado = (d, id) => {
  const l = otros(d.correo, id);
  if (l.length && (d.titular === 'alumno' || suya(l[0]))) { di('Ese correo ya lo usa otra persona.', true); return true; }
  if (dniMal(d.dni)) { di('Revisa el DNI: la letra no cuadra con el número.', true); return true; }
  Object.assign(d, { correo: d.correo.toLowerCase(), tutor: d.titular === 'alumno' ? '' : d.tutor, dni: d.dni.toUpperCase().replace(/[\s-]/g, '') });
  l.forEach((q) => Object.assign(q, { tutor: d.tutor, dni: d.dni, telefono: d.telefono }));
  return false;
};
const campoGrupo = (nuevo, k) => {
  const g = GRUPOS[k] || { profe: 'Theo', hora: '16:30', hoy: true };
  const lista = (n, t, l, si) => `<label class="campo corto">${t}<select class="elige" name="${n}">${l.map(([v, q]) => opcion(v, v === si, q || v)).join('')}</select></label>`;
  return `<form class="cuerpo filtros" data-envia="${nuevo ? 'creaGrupo' : `cambiaGrupo:${k}`}">${nuevo ? `<label class="campo">Nombre del grupo<input name="nombre" required maxlength="24" autocomplete="off"></label>${lista('nivel', 'Nivel', NIVELES.map((n) => [n || 'Ninguno']), 'B1')}${lista('tramo', 'Tipo', TRAMOS.map((t) => [t]), 'Sin examen')}` : ''}
    ${lista('profe', 'Profesor', [['Theo'], ['Chris']], g.profe)}${lista('dias', 'Días', [['0', 'Lunes y miércoles'], ['1', 'Martes y jueves']], g.hoy ? '0' : '1')}${lista('hora', 'Hora', HORAS.map((x) => [x]), g.hora)}<button class="boton">Guardar</button></form>`;
};
const alDia = (x) => { const d = debe(x).length; return d ? marca(d === 1 ? `Debe ${CUOTAS[debe(x)[0]].toLowerCase()}` : `Debe ${d} pagos`, 'ojo', E.reloj) : marca('Al día', 'bien'); };
const filas = () => {
  const llano = (t) => t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const l = Object.values(S.alumnos).filter((x) => misGrupos().includes(x.grupo) && (S.grupo === 'Todos' || x.grupo === S.grupo) && (!S.soloDeben || debe(x).length) && llano(x.nombre).includes(llano(S.buscar))).sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  return l.length ? l.map((x) => `<tr class="pulsa" data-hace="ficha:${x.id}" tabindex="0"><th scope="row">${esc(x.nombre)}</th><td>${x.grupo}</td><td>${GRUPOS[x.grupo].profe}</td><td>${esc(x.telefono)}</td><td class="resumido">${x.grupo}, con ${GRUPOS[x.grupo].profe}. ${esc(x.telefono)}</td><td class="fin">${alDia(x)}</td></tr>`).join('') : '<tr><td colspan="5">No hay nadie que cumpla esa búsqueda.</td></tr>';
};
V.alumnos = () => {
  return cab('Alumnos', '', admin() ? botonAlta() : '') + `
  ${S.alta && admin() ? formAlta('J1') : ''}
  <section class="tarjeta"><div class="cuerpo filtros"><label class="campo">Buscar<input id="busca" type="search" value="${esc(S.buscar)}" placeholder="Nombre del alumno" autocomplete="off"></label><label class="campo corto">Grupo${eligeGrupo(misGrupos(), 'grupo', S.grupo, 'Todos los grupos')}</label>${op('soloDeben', 'Solo pagos pendientes', S.soloDeben)}</div>
  <div class="tabla ficha"><table><thead><tr><th>Alumno</th><th>Grupo</th><th>Profesor</th><th>Teléfono</th><th class="fin">Pagos</th></tr></thead><tbody id="filas">${filas()}</tbody></table></div></section>`;
};
V.resumen = () => {
  const t = Object.values(S.alumnos), suma = (m, si) => t.filter((x) => cobra(x, m) && !!x.pagos[m] === si).reduce((a, x) => a + importe(x.grupo, x.plan), 0);
  const mm = CUOTAS.map((q, m) => ({ q, m, si: suma(m, true), no: suma(m, false) })), tope = Math.max(...mm.map((v) => v.si + v.no)), e = mm[ESTE_MES], debido = mm.slice(0, ESTE_MES + 1).reduce((a, v) => a + v.no, 0);
  const deben = t.filter((x) => debe(x).length).length, como = ['Tarjeta', 'Efectivo', 'Transferencia'].map((q) => [q, t.reduce((a, x) => a + Object.values(x.pagos).filter((p) => p.como === q).length * importe(x.grupo, x.plan), 0)]), todo = como.reduce((a, [, v]) => a + v, 0) || 1;
  const g = Object.keys(GRUPOS).map((k) => [k, delGrupo(k).length]), libres = g.reduce((a, [, n]) => a + MAXIMO - n, 0), pc = Math.round((100 * e.si) / (e.si + e.no || 1));
  return cab('Resumen', HOY) + datos([
    ['Al día', `${t.length - deben} de ${t.length}`, 'Alumnos sin pagos atrasados'],
    ['Pendiente de cobrar', euros(debido), deben ? `De ${deben} alumnos` : 'Nada', deben ? 'ojo' : '', deben ? E.reloj : ''],
    ['Plazas libres', libres, `${t.length} alumnos en ${g.length} grupos`],
  ]) + `<div class="rejilla"><div class="c8">
    ${tarjeta('Cobros del curso', `<ul class="meses">${mm.map((v) => `<li class="${v.m > ESTE_MES ? 'luego' : ''}"><div class="columna" role="img" aria-label="${v.q}: cobrados ${v.si} €, ${v.m > ESTE_MES ? 'por cobrar' : 'pendientes'} ${v.no} €"><b>${euros(v.m > ESTE_MES ? v.no : v.si)}</b>${v.no ? `<i class="no" style="--v:${v.no / tope}"></i>` : ''}${v.si ? `<i class="si" style="--v:${v.si / tope}"></i>` : ''}</div><span>${v.q.slice(0, 3)}</span>${v.no && v.m <= ESTE_MES ? marca(`Faltan ${euros(v.no)}`, 'ojo', '') : ''}</li>`).join('')}</ul><p class="cuerpo leyenda"><span><i class="cob"></i>Cobrado</span><span><i class="pen"></i>Pendiente</span><span><i class="lue"></i>Próximos meses</span></p>`)}
  </div><div class="c4">${tarjeta('Enero', `<div class="solo-aro">${aro(pc, '', `${pc}<small> %</small>`, `Cobrado en enero: ${pc} %`, 'grande')}<p>${euros(e.si)} de ${euros(e.si + e.no)}</p>${deben ? btn('verDeben', 'Ver quién debe', 'boton borde') : ''}</div>`)}
  ${tarjeta('Cómo pagan', barras(como.map(([q, v]) => [q, (100 * v) / todo, `${Math.round((100 * v) / todo)} %`])), `<span>${euros(todo)}</span>`)}</div></div>
  ${tarjeta('Plazas por grupo', `<ul class="plazas">${g.map(([k, n]) => `<li>${btn(`verGrupo:${k}`, `<strong>${k}</strong><span class="huecos" aria-hidden="true">${Array.from({ length: MAXIMO }, (_, i) => `<i class="${i < n ? 'si' : ''}"></i>`).join('')}</span><span class="gris">${n >= MAXIMO ? 'Completo' : `${MAXIMO - n} ${MAXIMO - n === 1 ? 'libre' : 'libres'}`}</span>`, 'plaza')}</li>`).join('')}</ul>`, `<span>Máximo ${MAXIMO} por clase</span>`)}`;
};
V.avisos = () => cab('Avisos', 'Las familias los ven en su inicio') + `<div class="rejilla"><div class="c8">
  ${tarjeta('Nuevo aviso', `<form class="cuerpo" data-envia="aviso"><label class="campo corto">Para${eligeGrupo(Object.keys(GRUPOS), 'para', S.para || 'Todos', 'Todas las familias')}</label><label class="campo">Texto<textarea name="texto" placeholder="El lunes 18 no hay clase." required></textarea></label><div class="pie-form"><button class="boton">Enviar el aviso</button></div></form>`)}
  </div><div class="c4">${tarjeta('Enviados', `<ul class="lista">${S.avisos.map((v) => `<li><div><p>${esc(v.texto)}</p><p class="gris">${v.para === 'Todos' ? 'Para todos' : `Para ${v.para}`}, ${v.cuando.toLowerCase()}</p></div></li>`).join('')}</ul>`)}</div></div>`;

/* ---------- entrada ---------- */
const entrada = () => `<div class="entrada"><header class="rojo"><svg viewBox="0 0 71 71" aria-hidden="true"><path d="M71 0A71 71 0 0 1 0 71V41A41 41 0 0 0 41 0Z"/></svg><a href="../" aria-label="1english, ir a la web"><img src="../img/logo-blanco.png" alt="" width="144"></a><p class="hola" lang="en">Hello.</p></header>
  <main class="blanco"><form data-envia="entra"><h1 tabindex="-1">Entra en tu academia</h1><label class="campo" style="margin-top:24px">Tu correo<input type="email" name="correo" placeholder="nombre@correo.es" autocomplete="off" required></label><button class="boton">Enviarme el enlace</button><p class="gris">Sin contraseñas: te llega un correo, lo pulsas y ya estás dentro.</p></form>
  <div class="pruebas"><h2>Para probar la maqueta, entra como</h2><div class="opciones">${[['familia', 'Familia o alumno'], ['profe', 'Profesor'], ['admin', 'Secretaría']].map(([k, t]) => op(`papel:${k}`, t).replace(' aria-pressed="false"', '')).join('')}</div></div></main></div>`;

/* ---------- pintar ---------- */
const n0 = (p) => ['profe', 'theo', 'admin'].includes(p);
const SITIO = ['papel', 'vista', 'grupo', 'parte', 'dia', 'ficha', 'vuelta', 'hijo', 'cuenta'];
const pinta = (foco, atras) => {
  $('#papel').value = S.papel === 'theo' ? 'profe' : S.papel;
  const p = S.papel === 'familia' ? [[`familia:${ANA}`, `Ana, ${deCuenta(ANA).length} hijos`], [`familia:${MARTA}`, 'Marta, adulta']].filter(([v]) => deCuenta(v.slice(8)).length) : n0(S.papel) && !admin() ? [['profe', 'Chris'], ['theo', 'Theo']] : [];
  $('#persona').hidden = !p.length;
  $('#persona').innerHTML = p.map(([v, t]) => opcion(v, v === (S.papel === 'familia' ? `familia:${S.cuenta}` : S.papel), t)).join('');
  const m = MENU[S.papel];
  if (!m) { $('#app').innerHTML = entrada(); document.title = 'Acceso · 1english'; } else {
    const dentro = { grupo: 'grupos', lista: 'grupos', ficha: S.vuelta === 'grupo' ? 'grupos' : S.vuelta }; // pantallas de segundo nivel
    const arriba = !m.v.some(([k]) => k === S.vista) && n0(S.papel) ? dentro[S.vista] : '';
    if (!arriba && !m.v.some(([k]) => k === S.vista)) S.vista = m.v[0][0];
    const donde = arriba || S.vista;
    const n = n0(S.papel) ? abiertas().length : 0;
    $('#app').innerHTML = `<div class="marco"><aside><img class="logo" src="../img/logo-blanco.png" alt="1english"><nav aria-label="Secciones">${m.v.map(([k, t, i]) => btn(`ir:${k}`, `${I[i]}<span>${t}</span>${k === 'mensajes' && n ? `<span class="cuenta" aria-label="${n} sin contestar">${n}</span>` : ''}`, '', k === donde ? 'aria-current="page"' : '')).join('')}</nav><div class="quien"><strong>${m.nombre}</strong><br>${m.que}<br>${btn('papel:', 'Salir', '')}</div></aside><div><header class="arriba"><img src="../img/logo-color.png" alt="1english">${btn('papel:', 'Salir', 'enlace')}</header><main>${V[S.vista]()}</main></div></div>`;
    document.title = `${m.v.find(([k]) => k === donde)[1]} · 1english`;
  }
  guarda();
  // el botón de atrás del navegador sube un nivel
  const sitio = Object.fromEntries(SITIO.map((k) => [k, S[k]]));
  if (!history.state) history.replaceState(sitio, ''); else if (foco && !atras && JSON.stringify(sitio) !== JSON.stringify(history.state)) history.pushState(sitio, ''); else history.replaceState(sitio, '');
  if (foco) { $('main').classList.add('entra'); scrollTo(0, 0); $('h1').focus({ preventScroll: true }); }
};
let reloj;
const di = (t, mal) => { const d = $('#dicho'); d.innerHTML = `${mal ? E.ojo : E.bien}<span>${esc(t)}</span>`; d.classList.add('sale'); clearTimeout(reloj); reloj = setTimeout(() => d.classList.remove('sale'), 4200); };

/* ---------- lo que hace cada botón ---------- */
const HACE = {
  ir: (v) => { S.vista = v; S.baja = ''; S.alta = false; S.soloFlojos = false; if (v === 'alumnos' && S.vuelta !== 'alumnos') { S.grupo = 'Todos'; S.buscar = ''; S.soloDeben = false; } S.vuelta = ''; return true; },
  papel: (p, cuenta = deCuenta(ANA).length ? ANA : MARTA) => { $('#dicho').classList.remove('sale'); Object.assign(S, { cuenta, hijo: (deCuenta(cuenta)[0] || Object.values(S.alumnos)[0]).id, papel: p, vista: '', vuelta: '', grupo: 'Todos', parte: 'alumnos', mes: 4, alta: false, altaGrupo: false, baja: '', deProfe: '', soloDeben: false, mesPago: ESTE_MES, soloFlojos: false }); return true; },
  hijo: (id) => { S.hijo = id; }, tri: (t) => { S.tri = Number(t); }, tipo: (t) => { S.tipo = t; },
  soloFlojos: () => { S.soloFlojos = !S.soloFlojos; }, deProfe: (p) => { S.deProfe = p; }, verDeben: () => { Object.assign(S, { vista: 'alumnos', grupo: 'Todos', buscar: '', soloDeben: true }); return true; },
  verGrupo: (g, parte) => { $('#dicho').classList.remove('sale'); Object.assign(S, { vista: 'grupo', grupo: g, parte: parte || '', confirma: false, alta: false, fila: 0, mes: 4, mesPago: ESTE_MES, soloDeben: false, soloFlojos: false }); return true; },
  mesPago: (d) => { S.mesPago = Math.max(0, Math.min(7, S.mesPago + Number(d))); }, soloDeben: () => { S.soloDeben = !S.soloDeben; },
  paga: (id, como) => {
    const x = S.alumnos[id], m = S.mesPago, p = x.pagos[m];
    if (p?.como === como) { delete x.pagos[m]; di(`Quitado el pago de ${x.nombre}.`); } else { x.pagos[m] = { como, dia: p?.dia || '13 de enero' }; di(`${x.nombre}, ${CUOTAS[m].toLowerCase()} pagado.`); }
  },
  parte: (t) => { S.confirma = false; S.alta = false; S.parte = t; S.soloFlojos = false; }, mes: (d) => { S.mes = Math.max(0, Math.min(9, S.mes + Number(d))); },
  dia: (iso) => { S.dia = iso; S.vista = 'lista'; return true; },
  noVa: (d) => {
    const x = quien(), l = S.avisadas[x.id] || (S.avisadas[x.id] = []), i = l.indexOf(d);
    if (i < 0) { l.push(d); di(`Avisado. ${GRUPOS[x.grupo].profe} lo verá al pasar lista.`); } else { l.splice(i, 1); di('Aviso quitado.'); }
  },
  quita: (n) => { S.peticiones = S.peticiones.filter((p) => p.n !== Number(n)); di('Cancelado.'); },
  marca: (id, k) => { S.lista[`${id}|${S.dia}`] = k; },
  guardaLista: () => {
    const g = S.grupo, iso = S.dia, l = delGrupo(g), e = l.map((x) => estado(x, iso));
    l.forEach((x, i) => {
      x.faltas = x.faltas.filter((f) => f.iso !== iso);
      if (e[i] !== 'esta') x.faltas.push({ iso, dia: enTexto(iso), tipo: e[i] === 'tarde' ? 'Llegó tarde' : avisado(x, iso) ? 'Falta avisada' : 'Falta' });
      x.faltas.sort((p, q) => q.iso.localeCompare(p.iso));
      delete S.lista[`${x.id}|${iso}`];
    });
    S.hechas[`${g}|${iso}`] = true; S.vista = 'grupo'; S.parte = 'lista';
    const no = l.filter((x, i) => e[i] === 'falta' && !avisado(x, iso) && !suya(x));
    di(iso === AHORA && no.length ? `Lista guardada. Avisamos a la familia de ${no.map(nombreCorto).join(', ')}.` : 'Lista guardada.');
    return true;
  },
  fila: (d) => { const n = delGrupo(S.grupo).length; S.fila = (S.fila + Number(d) + n) % n; },
  confirma: (v) => { S.confirma = !!v; },
  envia: () => { const l = listas(S.grupo); l.forEach((x) => { x.enviada = [...x.notas[1]]; }); S.confirma = false; di(`Enviado a ${familias(l.length)}.`); },
  cita: (n, c) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; p.cita = c; di(`Tutoría puesta: ${c}.`); return true; },
  altaGrupo: () => { S.altaGrupo = !S.altaGrupo; },
  baja: (id) => { S.baja = id; },
  bajaSi: (id) => { const x = S.alumnos[id]; delete S.alumnos[id]; S.peticiones = S.peticiones.filter((p) => p.alumno !== id); S.baja = ''; S.vista = S.vuelta || 'grupos'; di(`${x.nombre} está de baja.`); return true; },
  ficha: (id) => { S.vuelta = S.vista; S.ficha = id; S.vista = 'ficha'; if (S.vuelta === 'mensajes') S.grupo = S.alumnos[id].grupo; return true; },
  alta: () => { S.alta = !S.alta; },
};
const lleno = (g) => { if (delGrupo(g).length < MAXIMO) return false; di(`${g} está completo: ya son ${MAXIMO}.`, true); return true; };
const choca = (d, k) => {
  const otro = Object.entries(GRUPOS).find(([q, g]) => q !== k && g.profe === d.profe && g.hora === d.hora && g.hoy === (d.dias === '0'));
  if (otro) di(`${d.profe} ya tiene ${otro[0]} a esa hora.`, true);
  return !!otro;
};
const ENVIA = {
  entra: () => di('Esto es una maqueta: elige abajo como quién quieres entrar.', true),
  pide: (d) => { S.peticiones.push({ n: Date.now(), alumno: quien().id, tipo: S.tipo || 'comentario', texto: d.texto, estado: 'abierta' }); di('Enviado. Te avisaremos cuando te contesten.'); },
  contesta: (d, n) => { const p = S.peticiones.find((q) => q.n === Number(n)); p.estado = 'hecha'; p.resp = d.texto; p.de = MENU[S.papel].nombre; di('Enviado. Ya lo ven en sus mensajes.'); },
  comenta: (d, id) => { S.alumnos[id].comentario = { texto: d.texto, quien: admin() ? GRUPOS[S.alumnos[id].grupo].profe : MENU[S.papel].nombre, cuando: 'hoy' }; di(`Enviado. Ya lo ve ${contacto(S.alumnos[id])}.`); },
  aviso: (d) => { S.avisos.unshift({ para: S.para || 'Todos', texto: d.texto, cuando: 'Hoy' }); di('Aviso enviado.'); },
  alta: (d) => {
    if (lleno(d.grupo) || ocupado(d)) return false;
    const junto = otros(d.correo);
    const id = `n${Date.now()}`;
    S.alumnos[id] = { id, nombre: d.nombre, correo: d.correo, titular: d.titular, tutor: d.tutor, dni: d.dni, telefono: d.telefono, plan: d.plan, desde: ESTE_MES, pagos: {}, grupo: d.grupo, notas: { 1: [], 2: [] }, enviada: [], faltas: [], comentario: null };
    S.alta = false; di(`${d.nombre} ya está en ${d.grupo}. ${junto.length ? `Se suma a la cuenta de ${d.tutor}.` : 'Le llega el correo para entrar.'}`);
  },
  datos: (d, id) => {
    const x = S.alumnos[id];
    if ((d.grupo !== x.grupo && lleno(d.grupo)) || ocupado(d, id)) return false;
    di(d.grupo !== x.grupo ? `${d.nombre} pasa a ${d.grupo}, con ${GRUPOS[d.grupo].profe}.` : 'Datos guardados.');
    Object.assign(x, d);
  },
  cambiaGrupo: (d, k) => {
    if (choca(d, k)) return false;
    Object.assign(GRUPOS[k], horario(d.profe, Number(d.dias), d.hora));
    di(`${k} queda con ${d.profe}, ${GRUPOS[k].dias.toLowerCase()} a las ${d.hora}.`);
  },
  creaGrupo: (d) => {
    const k = d.nombre.replace(/[:"'<>&`]/g, '');
    if (!k || GRUPOS[k]) { di('Ya hay un grupo con ese nombre.', true); return false; }
    if (choca(d)) return false;
    GRUPOS[k] = { plazas: 0, nivel: d.nivel === 'Ninguno' ? '' : d.nivel, tramo: d.tramo, ...horario(d.profe, Number(d.dias), d.hora) };
    S.altaGrupo = false; S.deProfe = ''; di(`${k} creado.`);
  },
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
  if (ENVIA[que](d, n) === false) return; // no se ha podido: se queda lo escrito
  if (que !== 'entra') pinta(true);
});
document.addEventListener('input', (e) => {
  const c = e.target;
  if (c.name === 'correo' && c.form.titular || c.name === 'titular') {
    const f = c.form, adulto = f.titular.value === 'alumno', id = f.correo.dataset.de, l = otros(f.correo.value, id);
    f.tutor.disabled = adulto; f.tutor.closest('label').hidden = adulto;
    $('.de-quien', f).textContent = adulto ? 'DNI del alumno' : 'DNI del padre o madre';
    if (c.name === 'titular') ['correo', 'dni', 'telefono'].forEach((k) => { f[k].value = adulto === suya(S.alumnos[id] || {}) ? f[k].defaultValue : ''; }); // al pasar a adulto, sus propios datos
    if (!adulto && l.length && !suya(l[0])) ['tutor', 'dni', 'telefono'].forEach((k) => { f[k].value = l[0][k]; });
    $('.cuenta-de', f).innerHTML = cuentaDe(f.correo.value, id, adulto);
  }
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
    S.confirma = false;
    $('#envio').innerHTML = estadoNotas();
    $('.cambio', tr).hidden = !(yaEnviadas(S.grupo) && porEnviar(x));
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
addEventListener('popstate', (e) => { if (e.state) { Object.assign(S, e.state); if (S.vista === 'ficha' && !S.alumnos[S.ficha]) S.vista = ''; pinta(true, true); } });
['#papel', '#persona'].forEach((q) => $(q).addEventListener('change', (e) => { HACE.papel(...e.target.value.split(':')); pinta(true); $(q).focus(); }));
pinta();
