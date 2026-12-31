// 1english · comportamiento de la web. Sin dependencias.

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, en = document) => en.querySelector(s);
const $$ = (s, en = document) => [...en.querySelectorAll(s)];
const ancha = matchMedia('(min-width: 1200px)'); // ordenador; por debajo, tableta y móvil

/* ---------- menú: blanco al bajar ---------- */
{
  const menu = $('.menu');
  const mira = () => menu.classList.toggle('bajado', scrollY > 40);
  addEventListener('scroll', mira, { passive: true });
  mira();

  // móvil y tableta: el menú a pantalla completa. El «1» se monta y te metes dentro; al cerrar, se desmonta
  const boton = $('.abre-menu');
  const nav = $('nav', menu);
  const telon = $('.telon');
  const uno = $('svg', telon);
  const [arco, palo, base] = $$('path', telon);
  const enlaces = $$('.enlace', nav);
  const pie = $('.menu-contacto', nav);
  const fondo = $$('.franja, main, .pie');
  const PEQUE = 'scale(.3)';
  const LLENO = () => `scale(${Math.max(innerWidth / 120, innerHeight * 1.08 / 224) * 1.15})`; // el palo tapa la pantalla
  let pasos = [], alFinal = null;

  const mueve = (el, fotogramas, duration, delay = 0, easing = 'linear') =>
    pasos.push(el.animate(fotogramas, { duration, delay, easing, fill: 'both' }));
  const estado = (si) => {
    menu.classList.toggle('abierto', si);
    menu.classList.remove('cerrando');
    document.documentElement.classList.toggle('sin-scroll', si);
    fondo.forEach((f) => { f.inert = si; });
  };
  const limpia = () => { pasos.forEach((p) => p.cancel()); pasos = []; };
  // termina de golpe lo que esté a medias
  const remata = () => { const f = alFinal; alFinal = null; if (f) f(); };
  const espera = (f) => {
    alFinal = f;
    Promise.all(pasos.map((p) => p.finished)).then(() => { if (alFinal === f) remata(); }, () => {});
  };

  const abre = () => {
    remata();
    estado(true);
    boton.setAttribute('aria-expanded', true);
    boton.setAttribute('aria-label', 'Cerrar el menú');
    if (quieto) return;
    const sale = 'cubic-bezier(.23, 1, .32, 1)';
    mueve(telon, { opacity: [0, 1] }, 150);
    mueve(arco, { transform: ['rotate(-180deg)', 'none'], opacity: [0, 1] }, 500, 50, sale);
    mueve(palo, { transform: ['translateY(-300px)', 'none'] }, 400, 200, sale);
    mueve(base, { transform: ['translateX(-300px)', 'none'] }, 400, 320, sale);
    mueve(uno, { transform: [PEQUE, LLENO()] }, 420, 690, 'cubic-bezier(.7, 0, .6, 1)');
    mueve(nav, { opacity: [0, 1] }, 200, 1040);
    enlaces.forEach((e, n) => mueve(e, { transform: ['translateY(100%)', 'none'], clipPath: ['inset(0 -10% 100% 0)', 'inset(0 -10% 0% 0)'] }, 500, 1040 + n * 50, sale));
    mueve(pie, { opacity: [0, 1] }, 300, 1300);
    espera(limpia);
  };

  const cierra = (animado = true) => {
    if (!menu.classList.contains('abierto') || menu.classList.contains('cerrando')) return;
    remata();
    boton.setAttribute('aria-expanded', false);
    boton.setAttribute('aria-label', 'Abrir el menú');
    if (quieto || !animado) { estado(false); return; }
    menu.classList.add('cerrando');
    const cae = 'cubic-bezier(.6, 0, .9, .4)';
    mueve(nav, { opacity: [1, 0] }, 200);
    mueve(uno, { transform: [LLENO(), PEQUE] }, 480, 120, 'cubic-bezier(.3, 0, .1, 1)');
    mueve(base, { transform: ['none', 'translateX(300px)'] }, 300, 640, cae);
    mueve(palo, { transform: ['none', 'translateY(420px)'] }, 320, 700, cae);
    mueve(arco, { transform: ['none', 'rotate(180deg)'], opacity: [1, 1, 0] }, 340, 740, cae);
    mueve(telon, { opacity: [1, 0] }, 220, 900);
    espera(() => { estado(false); limpia(); });
  };

  boton.addEventListener('click', () => {
    if (menu.classList.contains('abierto') && !menu.classList.contains('cerrando')) cierra();
    else abre();
  });
  // un enlace a una sección: la página se coloca por debajo y, al irse el «1», ya estás allí
  $$('nav a, .logo', menu).forEach((a) => a.addEventListener('click', (e) => {
    if (!menu.classList.contains('abierto')) return;
    const destino = a.hash && $(a.hash);
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'instant' });
      history.pushState(null, '', a.hash);
    }
    cierra(!!destino);
  }));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { cierra(); boton.focus(); }
  });
  ancha.addEventListener('change', () => cierra(false));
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
    if (Math.abs(dx) > Math.min(120, innerWidth * 0.2) || rapido) ir(i - Math.sign(dx));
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

/* ---------- dudas: solo una abierta a la vez ---------- */
{
  const dudas = $$('button.duda');
  let repaso = 0;
  const abierta = (d) => d.getAttribute('aria-expanded') === 'true';
  dudas.forEach((d) => d.addEventListener('click', () => {
    const abrir = ancha.matches || !abierta(d); // en móvil y tableta, tocar la abierta la cierra
    dudas.forEach((x) => x.setAttribute('aria-expanded', x === d && abrir));
    // al cerrarse una de encima, la tocada sube; si acaba tapada por el menú, se baja la página lo justo.
    // Una sola vez y al terminar: mover el scroll mientras se anima da tirones en el móvil.
    clearTimeout(repaso);
    if (!ancha.matches) repaso = setTimeout(() => {
      const sobra = d.getBoundingClientRect().top - $('.menu').offsetHeight - 16;
      if (sobra < 0) scrollBy({ top: sobra, behavior: quieto ? 'instant' : 'smooth' });
    }, 420);
  }));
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
  const alVer = (elementos, margen) => {
    const vista = new IntersectionObserver((l) => l.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visto'); vista.unobserve(e.target); }
    }), { rootMargin: `0px 0px -${margen}% 0px` });
    elementos.forEach((s) => { s.classList.add('espera'); vista.observe(s); });
  };
  alVer($$('main > section:not(.portada)'), 35);
  alVer($$('.camino'), 8);

  // el 92 % se repite al volver
  const a = $('.aprobados');
  const numero = $('.cifra span', a);
  const DURA = 2600; // lo mismo que tardan los puntos
  let cuadro = 0;
  const cuenta = () => {
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min(1, Math.max(0, ahora - inicio) / DURA);
      numero.textContent = Math.round(92 * (1 - (1 - t) ** 2));
      if (t < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
  };
  numero.textContent = 0;
  // empieza cuando se ve más de la mitad, o todo lo que quepa en pantallas bajas
  const parte = Math.min(ancha.matches ? 0.6 : 0.55, (innerHeight * 0.6) / a.offsetHeight);
  a.classList.add('a-cero');
  new IntersectionObserver((l) => {
    const e = l.at(-1);
    if (e.intersectionRatio >= parte && !a.classList.contains('cuenta')) { a.classList.add('cuenta'); cuenta(); }
    else if (!e.isIntersecting) { a.classList.remove('cuenta'); cancelAnimationFrame(cuadro); numero.textContent = 0; }
  }, { threshold: [0, parte] }).observe(a);
}

/* ---------- ondas de voz en los botones ---------- */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.boton').forEach((b) => {
    const ondas = document.createElement('span');
    ondas.className = 'ondas';
    ondas.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) {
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

/* ---------- icono de la pestaña: se monta el «1» en rojo y, a partir de él, la torre ----------
   Los navegadores no reproducen un GIF aquí, así que se dibuja cada paso y se cambia el icono.
   Safari suele dejar fijo el de siempre. Con la pestaña de fondo, se queda la torre entera. */
if (!quieto) {
  const icono = $('#icono');
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = 32;
  const c = lienzo.getContext('2d');
  // con el navegador en oscuro, los mismos colores más claros para que se vean
  const oscuro = matchMedia('(prefers-color-scheme: dark)');
  const colores = () => (oscuro.matches ? ['#F0566F', '#93A5E0'] : ['#D62A4A', '#2C449B']);
  const VUELTA = 7000, ENTERA = 2100, SALE = 6000;
  const G = Math.PI / 2;
  const entre = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  const dibuja = (t) => {
    const [rojo, azul] = colores();
    // lo que le falta a cada pieza para estar en su sitio: 1 fuera, 0 colocada
    const falta = (a, b, x, y) => (1 - entre(t, a, b)) ** 3 + entre(t, x, y) ** 3;
    const anillo = (desde, hasta) => {
      c.beginPath();
      c.arc(16, 19, 6, desde, hasta);
      c.arc(16, 19, 3, hasta, desde, true);
      c.fill();
    };
    c.clearRect(0, 0, 32, 32);

    // la torre, en azul
    c.fillStyle = azul;
    const vuelta = 3 * G * (1 - falta(1000, 1600, 6200, 6500));
    if (vuelta > 0.02) anillo(G, G + vuelta);
    c.fillRect(6 - 18 * falta(800, 1200, 6250, 6550), 29, 10, 3);
    c.fillRect(10, 25 + 8 * falta(1000, 1300, 6200, 6450), 3, 4);
    c.fillRect(10, 10 - 14 * falta(1450, 1800, 6100, 6400), 12, 2);
    const techo = -14 * falta(1650, ENTERA, SALE, 6300);
    c.beginPath();
    c.moveTo(16, techo);
    c.lineTo(22, 9 + techo);
    c.lineTo(10, 9 + techo);
    c.fill();

    // el «1», en rojo: el arco gira, el palo cae y la base entra
    c.fillStyle = rojo;
    const arco = 1 - falta(0, 450, 6450, 6750);
    if (arco > 0.02) anillo(0, G * arco);
    c.fillRect(19, 25 - 30 * falta(200, 600, 6500, 6800), 3, 4);
    c.fillRect(16 + 18 * falta(400, 800, 6550, 6850), 29, 10, 3);
    icono.href = lienzo.toDataURL();
  };

  let inicio = 0, reloj = 0;
  const paso = () => {
    const t = (performance.now() - inicio) % VUELTA;
    dibuja(t);
    // entera no hace falta redibujar: espera hasta que toque salir
    reloj = setTimeout(paso, t > ENTERA && t < SALE - 80 ? SALE - t : 80);
  };
  const cambia = () => {
    clearTimeout(reloj);
    if (document.hidden) { dibuja(ENTERA); return; }
    inicio = performance.now() - ENTERA - 50; // empieza ya montada
    paso();
  };
  document.addEventListener('visibilitychange', cambia);
  addEventListener('load', () => {
    $$('link[rel="icon"]').forEach((l) => { if (l !== icono) l.remove(); }); // con varios, el navegador elige otro y no se mueve
    cambia();
  });
}
