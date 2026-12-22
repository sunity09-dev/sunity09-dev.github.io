'use strict';
const projects = {
  mov: {
    task: 'Помочь зрителю выбрать фильм, даже если он не знает названия и может описать только настроение.',
    solution: 'Разработал интерфейс и серверную часть кинотеатра. Связал каталог с базой фильмов TMDB, добавил поиск по свободному запросу, подборки и историю просмотров. Зритель может отложить фильм или вернуться к просмотру с места остановки.',
    stack: ['SvelteKit', 'TypeScript', 'NestJS', 'MongoDB']
  },
  bigon: {
    task: 'Дать покупателю возможность найти товар поблизости и связаться с продавцом прямо на площадке.',
    solution: 'Разработал интерфейсы каталога, фильтров и карточки товара. Подключил поиск по карте, избранное и сообщения. Для продавцов реализовал управление объявлениями, заказами и отзывами в личном кабинете.',
    stack: ['Vue 3', 'Vuex', 'Tailwind CSS', 'Leaflet']
  },
  crm: {
    task: 'Сохранить историю обращения, когда заявку с сайта принимают в одном отделе, а консультацию проводит другой специалист.',
    solution: 'Собрал в карточке обращения источник заявки, статус, переписку и задачи со сроками. Настроил передачу обращения между сотрудниками. Следующий специалист видит, о чём уже договорились с клиентом и что нужно сделать дальше.',
    stack: ['Vue 3', 'Quasar', 'Vuex', 'Socket.IO']
  },
  foto: {
    task: 'Объединить фотопечать и продажу сопутствующих товаров в одной витрине с выбором параметров заказа.',
    solution: 'Разработал каталог и серверный API для него. Подготовил прототип корзины и оформления заказа с выбором способа оплаты, самовывоза или доставки. Покупатель может проверить параметры товаров и общую стоимость перед оформлением.',
    stack: ['SvelteKit', 'TypeScript', 'NestJS']
  }
};

const select = selector => document.querySelector(selector);
const menu = select('.menu');
const nav = select('#nav');
function setMenu(open) {
  nav.classList.toggle('visible', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.onclick = () => { const open = !nav.classList.contains('visible'); setMenu(open); if (open) nav.firstElementChild.focus({preventScroll:true}); };
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:761px)').addEventListener('change', () => setMenu(false));

const switches = document.querySelectorAll('[data-view]');
switches.forEach(button => button.onclick = () => {
  select('#cards').className = button.dataset.view;
  switches.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
});
const modal = select('dialog');
document.querySelectorAll('.project').forEach(button => button.onclick = () => {
  const item = projects[button.dataset.id];
  const image = button.querySelector('img');
  select('.screen').src = image.src;
  select('.screen').alt = image.alt;
  select('#modal-title').textContent = button.querySelector('strong').textContent;
  select('.subtitle').textContent = button.querySelector('.info span').textContent;
  select('.task').textContent = item.task;
  select('.solution').textContent = item.solution;
  select('dialog .stack').replaceChildren(...item.stack.map(label => {
    const li = document.createElement('li');
    li.textContent = label;
    return li;
  }));
  modal.showModal();
  modal.scrollTop = 0;
});
select('.close').onclick = () => modal.close();
modal.addEventListener('click', e => {
  const r = modal.getBoundingClientRect();
  if (e.target === modal && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) modal.close();
});

let timeout;
select('.handle').onclick = async () => {
  const label = select('.handle span');
  const handle = '@s_unityy';
  clearTimeout(timeout);
  try {
    await navigator.clipboard.writeText(handle);
    label.textContent = 'Скопировано';
    timeout = setTimeout(() => { label.textContent = handle }, 1800);
  } catch {
    label.textContent = handle;
    const range = document.createRange();
    range.selectNodeContents(label);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    if (!document.execCommand('copy')) window.prompt('Скопируйте ник в Telegram', handle);
  }
};

const shineEnabled = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('pointermove', event => {
    if (!shineEnabled.matches || event.pointerType === 'touch') return;
    const x = event.clientX - button.getBoundingClientRect().left;
    button.style.setProperty('--shine', x + 'px');
  });
  button.addEventListener('pointerleave', () => button.style.removeProperty('--shine'));
});

function startCodeStream(container) {
  const lines = [
    'import { ref, computed } from "vue"',
    'const projects = await fetchProjects()',
    'const active = ref(null)',
    'const filter = ref("all")',
    'const search = ref("")',
    'export function usePortfolio(items) {',
    '  const visible = computed(() => {',
    '    return items.filter(({ tags }) =>',
    '      filter.value === "all" || tags.includes(filter.value)',
    '    )',
    '  })',
    '  const cache = new Map()',
    '  async function openProject(id) {',
    '    const data = await api.get("/projects/" + id)',
    '    active.value = data',
    '    cache.set(id, data)',
    '    await router.push({ name: "project", params: { id } })',
    '  }',
    '  return { visible, openProject, active }',
    '}',
    'const app = createApp(Portfolio)',
    'app.use(router)',
    'app.mount("#app")',
    'async function fetchProjects() {',
    '  const response = await fetch("/projects")',
    '  return response.json()',
    '}'
  ];
  const symbols = '01abcdef.+$#=*{}[]  ';
  const noise = length => Array.from({length}, () => symbols[Math.floor(Math.random() * symbols.length)]).join('');
  const track = document.createElement('div');
  track.className = 'code-track';
  const rows = lines.map((code, index) => {
    const row = document.createElement('div');
    row.dataset.line = String(index + 1).padStart(2, '0');
    row.append(code, document.createElement('span'));
    row.lastChild.textContent = '   ' + noise(60);
    track.append(row);
    return row;
  });
  container.append(track);

  let index = 13;
  let typed = 39;
  function render() {
    const row = rows[index];
    row.className = 'active';
    row.firstChild.data = lines[index].slice(0, typed);
    row.lastChild.textContent = noise(6) + row.lastChild.textContent.slice(6);
  }
  render();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let timer;
  function tick() {
    if (typed < lines[index].length) {
      typed++;
      render();
      timer = setTimeout(tick, 45 + Math.random() * 45);
      return;
    }
    rows[index].className = '';
    rows[index].lastChild.textContent = '   ' + noise(60);
    index = (index + 1) % lines.length;
    typed = lines[index].search(/\S/) + 1;
    track.append(track.firstChild);
    track.animate([{translate:'0 1lh'}, {translate:'0 0'}], {duration:320, easing:'ease-out'});
    render();
    timer = setTimeout(tick, 350);
  }
  function updatePlayback() {
    clearTimeout(timer);
    if (visible && !document.hidden && !reduced.matches) timer = setTimeout(tick, 500);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(container);
  reduced.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
}

startCodeStream(select('.code-stream'));
