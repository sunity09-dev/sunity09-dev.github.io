'use strict';
const projects = {
  mov: {
    task: 'Помочь зрителю решить, что посмотреть, когда в голове есть только примерное описание фильма или планы на вечер.',
    solution: [
      ['Поиск по описанию', 'Связал каталог кинотеатра с базой TMDB и реализовал поиск по свободному запросу. Можно описать фильм своими словами, даже если не помнишь название.'],
      ['Подборки для разных зрителей', 'Для совместного просмотра добавил выбор настроения и компании. Например, можно попросить что-нибудь лёгкое для вечера с друзьями. Для персональных рекомендаций сервис учитывает оценки, которые зритель поставил фильмам.'],
      ['История просмотра', 'Разделил отложенные фильмы и начатые просмотры. Фильм на будущее можно сохранить в списке «Посмотреть позже», а для начатого плеер запоминает место остановки.']
    ],
    stack: ['SvelteKit', 'TypeScript', 'NestJS', 'MongoDB', 'TMDB API']
  },
  bigon: {
    task: 'Дать покупателю возможность найти товар или услугу рядом с домом, уточнить детали и договориться с продавцом прямо на площадке.',
    solution: [
      ['Каталог и карта', 'Разработал каталог с фильтрами, карточки объявлений и поиск на карте. Покупатель может оценить, удобно ли ему добираться до продавца, и сохранить несколько вариантов в избранном.'],
      ['Встроенный чат', 'Разработал полноценный чат между покупателями и продавцами. В списке диалогов видно последнее сообщение и сколько сообщений осталось непрочитанными. Внутри переписки добавил отметки о доставке и прочтении.'],
      ['Уведомления и кабинет продавца', 'Настроил уведомления о новых сообщениях, чтобы продавец мог следить за перепиской, пока работает с каталогом. В личном кабинете собрал управление объявлениями, заказами и отзывами.']
    ],
    stack: ['Vue 3', 'Vuex', 'Tailwind CSS', 'Leaflet']
  },
  crm: {
    task: 'В юридической компании один отдел принимает заявку с сайта, а другой консультирует клиента. При передаче дела важно сохранить договорённости и ограничить доступ к данным клиента.',
    solution: [
      ['Карточка обращения', 'Объединил источник заявки, статус, переписку и задачи со сроками. При смене ответственного история остаётся в карточке. Юрист видит, что уже обсудили с клиентом и когда нужно связаться с ним снова.'],
      ['Иерархия ролей и права доступа', 'Реализовал многоуровневую иерархию ролей. Для каждой роли отдельно настраиваются права на просмотр списка заявок, открытие карточек и изменение данных. Например, сотруднику можно разрешить загружать документы, сохранив право удаления только за руководителем.'],
      ['Обновления по WebSocket', 'Настроил передачу данных в реальном времени через Socket.IO. Когда один сотрудник меняет статус обращения, коллеги с доступом к нему сразу видят новый статус без перезагрузки страницы.']
    ],
    stack: ['Vue 3', 'Quasar', 'Vuex', 'NestJS', 'MongoDB', 'WebSocket', 'Socket.IO']
  },
  foto: {
    task: 'Объединить продажу фототоваров и заказ печати в одной витрине. Для печати покупателю нужно выбрать формат снимков и указать количество экземпляров.',
    solution: [
      ['Каталог и серверный API', 'Разработал витрину и API на NestJS. Сервер отдаёт дерево категорий, загружает товары по страницам и передаёт в карточку характеристики и доступные варианты конкретного товара.'],
      ['Параметры печати', 'Связал выбор размера в карточке с данными каталога. Покупатель видит доступные для этой позиции форматы и указывает, сколько экземпляров нужно напечатать.'],
      ['Прототип оформления заказа', 'Подготовил прототип корзины, где можно проверить выбранные параметры, количество и общую стоимость. На следующем шаге покупатель выбирает способ оплаты и решает, забрать заказ самостоятельно или оформить доставку.']
    ],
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
  select('.solution').replaceChildren(...item.solution.flatMap(([title, description]) => {
    const heading = document.createElement('h3');
    const paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = description;
    return [heading, paragraph];
  }));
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
