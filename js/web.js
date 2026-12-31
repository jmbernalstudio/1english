// 1english · comportamiento de la web. Sin dependencias.

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, en = document) => en.querySelector(s);
const $$ = (s, en = document) => [...en.querySelectorAll(s)];

/* ---------- menú: blanco al bajar ---------- */
{
  const menu = $('.menu');
  const mira = () => menu.classList.toggle('bajado', scrollY > 40);
  addEventListener('scroll', mira, { passive: true });
  mira();
}

/* ---------- carrusel de cursos: da la vuelta sin fin ---------- */
{
  const pista = $('.pista');
  const nombres = $$('.nombres button');
  const total = nombres.length;
  pista.append(...$$('.curso', pista).map((c) => c.cloneNode(true))); // dos juegos para que nunca se vea el final
  const cursos = $$('.curso', pista);
  const modulo = (a, b) => ((a % b) + b) % b;
  let i = 0;

  const pinta = () => {
    cursos.forEach((c, j) => {
      const pos = i - 2 + modulo(j - i + 2, cursos.length);
      c.style.setProperty('--pos', pos);
      c.classList.toggle('activo', pos === i);
      c.setAttribute('aria-hidden', pos !== i);
    });
    pista.style.setProperty('--i', i);
    nombres.forEach((b, j) => b.setAttribute('aria-current', j === modulo(i, total)));
  };
  const ir = (n) => { i = n; pinta(); };

  $$('[data-mover]').forEach((b) => b.addEventListener('click', () => ir(i + Number(b.dataset.mover))));
  nombres.forEach((b, j) => b.addEventListener('click', () => {
    let d = j - modulo(i, total); // por el camino más corto
    if (d > 2) d -= total;
    if (d < -1) d += total;
    ir(i + d);
  }));

  // arrastrar con el ratón o el dedo
  let toque = null;
  const suelta = () => { pista.classList.remove('arrastrando'); pista.style.removeProperty('--arrastre'); };
  pista.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    toque = { x: e.clientX, t: Date.now(), dx: 0, mueve: false };
  });
  pista.addEventListener('pointermove', (e) => {
    if (!toque) return;
    toque.dx = e.clientX - toque.x;
    if (!toque.mueve) {
      if (Math.abs(toque.dx) < 8) return;
      toque.mueve = true;
      pista.setPointerCapture(e.pointerId);
      pista.classList.add('arrastrando');
    }
    pista.style.setProperty('--arrastre', toque.dx + 'px');
  });
  addEventListener('pointerup', () => {
    if (!toque) return;
    const { dx, t, mueve } = toque;
    toque = null;
    if (!mueve) return; // un clic sin arrastrar no hace nada
    suelta();
    const rapido = Math.abs(dx) / Math.max(1, Date.now() - t) > 0.4 && Math.abs(dx) > 24;
    if (Math.abs(dx) > 120 || rapido) ir(i - Math.sign(dx));
  });
  addEventListener('pointercancel', () => { toque = null; suelta(); });

  // dos dedos en el trackpad
  let suma = 0, ultimo = 0, espera = 0;
  pista.addEventListener('wheel', (e) => {
    const x = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if (Math.abs(x) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
    const ahora = Date.now();
    if (ahora - ultimo > 160) suma = 0;
    ultimo = ahora;
    if (ahora < espera) return;
    suma += x;
    if (Math.abs(suma) > 40) { espera = ahora + 650; ir(i + Math.sign(suma)); suma = 0; }
  }, { passive: true });

  pinta();
}

/* ---------- formulario: prepara el mensaje de WhatsApp ---------- */
{
  const WHATSAPP = '34621372569';
  const MINIMO = 'Damos clase desde los 5 años.';
  const f = $('.nivel form');
  const { nombre, edad } = f.elements;
  const paraMi = () => f.elements.quien.value === 'mi';
  const pon = (k, t) => { const x = $(`[data-texto="${k}"]`, f); if (x.textContent !== t) x.textContent = t; };

  const saludo = () => {
    const h = new Date().getHours();
    return h >= 6 && h < 14 ? 'buenos días' : h >= 14 && h < 21 ? 'buenas tardes' : 'buenas noches';
  };

  const mensaje = () => {
    const n = nombre.value.trim();
    const a = Number(edad.value) >= 5 ? `${edad.value} años` : '';
    const base = Number(f.elements.base.value);
    if (paraMi()) {
      const yo = n ? `Mi nombre es ${n}${a ? ` y tengo ${a}` : ''}. ` : a ? `Tengo ${a}. ` : '';
      return `Hola, ${saludo()}. ${yo}Me gustaría hacer una prueba de nivel. ` +
        ['Nunca he dado clases de inglés.', 'Ya he dado clases de inglés antes.', 'Tengo un certificado de inglés.'][base];
    }
    return `Hola, ${saludo()}. ${n ? `Mi nombre es ${n}. ` : ''}Me gustaría que le hicierais una prueba de nivel a mi ${f.elements.quien.value}${a ? `, que tiene ${a}` : ''}. ` +
      ['Nunca ha dado clases de inglés.', 'Ya ha dado clases de inglés antes.', 'Tiene un certificado de inglés.'][base];
  };

  const falta = (campo) => {
    const v = campo.value.trim();
    if (campo === nombre) return v ? '' : 'Escribe tu nombre.';
    if (!v) return paraMi() ? 'Pon tu edad.' : 'Pon su edad.';
    return Number(v) < 5 ? MINIMO : Number(v) > 99 ? 'Hasta 99 años.' : '';
  };
  const error = (campo) => $(`#error-${campo.name}`);
  const marca = (campo, t) => {
    error(campo).textContent = t;
    campo.closest('.campo-caja').classList.toggle('mal', !!t);
    campo.setAttribute('aria-invalid', !!t);
  };

  const pinta = () => {
    const yo = paraMi();
    pon('mensaje', `«${mensaje()}»`);
    pon('edad', yo ? 'Tu edad' : 'Su edad');
    pon('antes', yo ? '¿Has dado inglés antes?' : '¿Ha dado inglés antes?');
    pon('titulo', yo ? 'Tengo un certificado' : 'Tiene un certificado');
    [nombre, edad].forEach((c) => { if (error(c).textContent) marca(c, falta(c)); });
  };

  $$('[data-sumar]', f).forEach((b) => b.addEventListener('click', () => {
    const v = parseInt(edad.value, 10);
    const n = Number.isNaN(v) ? 5 : v + Number(b.dataset.sumar);
    edad.value = Math.min(99, Math.max(5, n));
    pinta();
    if (n < 5) error(edad).textContent = MINIMO;
  }));
  edad.addEventListener('blur', () => {
    const v = parseInt(edad.value, 10);
    if (v < 5) { edad.value = 5; pinta(); error(edad).textContent = MINIMO; }
    if (v > 99) { edad.value = 99; pinta(); }
  });
  f.addEventListener('input', pinta);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const mal = [nombre, edad].filter((c) => { const t = falta(c); marca(c, t); return t; });
    if (mal.length) { mal[0].focus(); return; }
    open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener');
  });
  pinta();
}

/* ---------- dudas: una abierta cada vez ---------- */
{
  const dudas = $$('button.duda');
  dudas.forEach((d) => d.addEventListener('click', () => dudas.forEach((x) => x.setAttribute('aria-expanded', x === d))));
}

/* ---------- 92 %: cien puntos que se llenan a la vez que el número ---------- */
{
  const DURA = 2.6;
  $('.puntos').innerHTML = Array.from({ length: 100 }, (_, n) => {
    const x = (9 + (n % 20) * 28.6).toFixed(1), y = (9 + Math.floor(n / 20) * 28.6).toFixed(1);
    const si = n < 92 ? ` class="si" style="--cuando: ${(DURA * (1 - Math.sqrt(1 - n / 92))).toFixed(3)}s"` : '';
    return `<circle${si} cx="${x}" cy="${y}" r="9"/>`;
  }).join('');
}

/* ---------- movimiento al llegar a cada sección ---------- */
if (!quieto && 'IntersectionObserver' in window) {
  // una sola vez
  const vista = new IntersectionObserver((l) => l.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visto'); vista.unobserve(e.target); }
  }), { threshold: 0.35 });
  $$('main > section:not(.portada)').forEach((s) => { s.classList.add('espera'); vista.observe(s); });

  // el 92 % se repite al volver
  const a = $('.aprobados');
  a.classList.add('a-cero');
  new IntersectionObserver((l) => {
    const e = l.at(-1);
    if (e.intersectionRatio >= 0.6) a.classList.add('cuenta');
    else if (!e.isIntersecting) a.classList.remove('cuenta');
  }, { threshold: [0, 0.6] }).observe(a);
}

/* ---------- ondas de voz en los botones ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.boton').forEach((b) => {
    const ondas = document.createElement('span');
    ondas.className = 'ondas';
    ondas.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) {
      const onda = document.createElement('i');
      onda.style.setProperty('--orden', i);
      ondas.append(onda);
    }
    if (b.matches('.boton-blanco')) {
      const copia = document.createElement('span');
      copia.className = 'texto-blanco';
      copia.setAttribute('aria-hidden', 'true');
      copia.append(...[...b.childNodes].map((n) => n.cloneNode(true)));
      b.append(copia);
      b.addEventListener('pointerenter', () => b.style.setProperty('--ancho', b.offsetWidth + 'px'));
    }
    b.append(ondas);
    b.classList.add('con-ondas');
  });
}
