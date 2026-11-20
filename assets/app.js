/* SchoolPlan — школьный планер на чистом JavaScript.
   Все данные остаются в браузере. Код открыт для изучения и улучшений. */
(() => {
  'use strict';

  const STORE = 'schoolplan-state-v1';
  const DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
  const WEEK_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const DEFAULT_SUBJECTS = ['Алгебра', 'Геометрия', 'Русский язык', 'Литература', 'История', 'География', 'Биология', 'Физика', 'Информатика', 'Английский язык', 'Обществознание', 'Физкультура', 'ИЗО', 'Музыка'];
  const PAGE_NAMES = { overview:'Главная', schedule:'Расписание', tasks:'Домашние задания', calendar:'Календарь событий', focus:'Таймер занятий', achievements:'Мои достижения', settings:'Настройки' };
  const ICONS = {
    graduation:'<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3.5 3 8.5 3 12 0v-5"/><path d="M22 10v7"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2m4 0h2m-8 4h2"/>',
    checklist:'<path d="m4 7 2 2 4-4M13 7h7M4 17l2 2 4-4M13 17h7"/>',
    timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 2M9 2h6M19 5l2 2"/>',
    award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.5 1.5 0 0 0 .3 1.65l.1.11-2 2-.11-.1a1.5 1.5 0 0 0-1.65-.3l-.16.07-.4 1.57h-3l-.39-1.57-.17-.07a1.5 1.5 0 0 0-1.65.3l-.11.1-2-2 .1-.11a1.5 1.5 0 0 0 .3-1.65l-.07-.16-1.57-.4v-3l1.57-.39.07-.17a1.5 1.5 0 0 0-.3-1.65l-.1-.11 2-2 .11.1a1.5 1.5 0 0 0 1.65.3l.17-.07L11.5 6h3l.4 1.57.16.07a1.5 1.5 0 0 0 1.65-.3l.11-.1 2 2-.1.11a1.5 1.5 0 0 0-.3 1.65l.07.17 1.57.39v3l-1.57.4Z" transform="translate(-1 -1)"/>',
    sparkles:'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3ZM5 17l.7 1.3L7 19l-1.3.7L5 21l-.7-1.3L3 19l1.3-.7L5 17ZM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7L19 17Z"/>',
    shield:'<path d="m12 22 7-4V6l-7-4-7 4v12l7 4Z"/><path d="m9 12 2 2 4-4"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    moon:'<path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5 8.5 8.5 0 1 0 20.5 14.1Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    x:'<path d="M5 5 19 19M19 5 5 19"/>',
    edit:'<path d="M12 20h9M4 17.5V20h3l10.6-10.6-3-3L4 17.5ZM14.5 6.5l2.8-2.8a2 2 0 0 1 2.8 2.8l-2.8 2.8"/>',
    trash:'<path d="M4 7h16M10 11v7m4-7v7M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    book:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1ZM12 6v14"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    flag:'<path d="M5 22V3m0 1c6-4 9 4 15 0v12c-6 4-9-4-15 0"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    chart:'<path d="M3 21h18M6 17v-6m6 6V5m6 12v-9"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    'chevron-left':'<path d="m15 18-6-6 6-6"/>',
    'chevron-right':'<path d="m9 18 6-6-6-6"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    upload:'<path d="M12 20V8m-5 5 5-5 5 5M4 7V3h16v4"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    play:'<path d="m8 5 12 7-12 7V5Z"/>',
    pause:'<path d="M7 5v14M17 5v14"/>',
    reset:'<path d="M4 12a8 8 0 1 0 3-6M4 4v6h6"/>',
    star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2l-5-4.9 6.9-1L12 2Z"/>',
    zap:'<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
    'list-check':'<path d="m3 6 2 2 3-3M12 7h9M3 16l2 2 3-3M12 17h9"/>',
    'coffee':'<path d="M4 7h13v8a6 6 0 0 1-13 0V7Zm13 2h2a3 3 0 0 1 0 6h-2M3 22h17"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 10h18c0-3-3-3-3-10M10 21h4"/>',
    archive:'<path d="M3 5h18v5H3zM5 10v11h14V10M10 14h4"/>',
    heart:'<path d="M12 21S3 15 3 9a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 6-9 12-9 12Z"/>'
  };
  const svg = (name, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[name] || ICONS.info}</svg>`;
  const icon = (name) => svg(name);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const str = (value, max = 150) => String(value == null ? '' : value).trim().slice(0, max);
  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const two = (n) => String(n).padStart(2, '0');
  const dateISO = (d) => `${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`;
  const dateOf = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!m) return null; const d = new Date(+m[1], +m[2]-1, +m[3], 12); return d.getFullYear() === +m[1] && d.getMonth() === +m[2]-1 && d.getDate() === +m[3] ? d : null; };
  const dateValid = (s) => !!dateOf(s);
  const dayDiff = (iso) => { const d = dateOf(iso); if (!d) return 9999; const t = new Date(); t.setHours(12,0,0,0); return Math.round((d.getTime()-t.getTime())/86400000); };
  const shiftISO = (delta) => { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+delta); return dateISO(d); };
  const prettyDate = (iso, options = { day:'numeric', month:'short' }) => { const d = dateOf(iso); return d ? new Intl.DateTimeFormat('ru-RU',options).format(d) : 'Без даты'; };
  const weekday = () => (new Date().getDay()+6)%7;
  const timeValid = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
  const taskDueText = (iso) => { const n=dayDiff(iso); return n<0?'Просрочено':n===0?'Сегодня':n===1?'Завтра':prettyDate(iso); };
  const duePill = (task) => task.done ? 'pill-green' : dayDiff(task.due)<0 ? 'pill-red' : dayDiff(task.due)<=1 ? 'pill-amber' : 'pill-neutral';
  const sortTasks = (a,b) => (+a.done)-(+b.done) || a.due.localeCompare(b.due) || a.title.localeCompare(b.title,'ru');
  const completedCount = () => state.tasks.filter(x=>x.done).length;
  const percent = () => state.tasks.length ? Math.round(completedCount()/state.tasks.length*100) : 0;

  function baseState() { return { version:1, name:'Ученик', grade:'7 класс', theme:'light', accent:'violet', demo:false, schedule:[], tasks:[], events:[], focusSessions:0, focusMinutesTotal:0, focusMinutes:25, timer:{ mode:'focus', remainingMs:25*60000, endAt:null, running:false } }; }
  function exampleState() {
    const s=baseState(), subjects=[['Алгебра','08:30','214'],['Русский язык','09:25','318'],['История','10:20','205'],['Физика','11:25','307'],['Английский язык','12:20','411'],['Информатика','13:15','112']];
    s.demo=true;
    for (let day=0;day<5;day++) {
      const offset = day%3;
      subjects.slice(0,day===4?5:6).forEach((x,i) => s.schedule.push({id:uid(),day,subject:subjects[(i+offset)%subjects.length][0],time:x[1],room:subjects[(i+offset)%subjects.length][2]}));
    }
    s.tasks=[
      {id:uid(), title:'Решить № 456–460',subject:'Алгебра',due:shiftISO(1),priority:'normal',notes:'Повторить правило перед решением.',done:false},
      {id:uid(), title:'Прочитать § 12 и ответить на вопросы',subject:'История',due:shiftISO(2),priority:'normal',notes:'',done:false},
      {id:uid(), title:'Подготовиться к словарному диктанту',subject:'Английский язык',due:shiftISO(3),priority:'high',notes:'Повторить новые слова.',done:false},
      {id:uid(), title:'Выполнить упражнение 125',subject:'Русский язык',due:shiftISO(0),priority:'normal',notes:'',done:true},
      {id:uid(), title:'Прочитать рассказ',subject:'Литература',due:shiftISO(0),priority:'normal',notes:'',done:true}
    ];
    s.events=[ {id:uid(),title:'Контрольная по алгебре',subject:'Алгебра',date:shiftISO(4),type:'test',notes:'Линейные уравнения'}, {id:uid(),title:'Проверочная по истории',subject:'История',date:shiftISO(7),type:'test',notes:'Параграфы 10–12'} ];
    return s;
  }
  function normalize(raw) {
    const b=baseState(); if (!raw || typeof raw!=='object' || Array.isArray(raw)) throw Error('Неверный формат данных');
    b.name=str(raw.name,35)||'Ученик'; b.grade=str(raw.grade,35)||'7 класс';
    b.theme=['light','dark'].includes(raw.theme)?raw.theme:'light';
    b.accent=['violet','blue','mint','pink','orange'].includes(raw.accent)?raw.accent:'violet';
    b.demo=raw.demo===true; b.focusSessions=clamp(Number.parseInt(raw.focusSessions,10)||0,0,1000000); b.focusMinutesTotal=clamp(Number.parseInt(raw.focusMinutesTotal,10)||0,0,10000000);
    b.focusMinutes=[15,25,45].includes(raw.focusMinutes)?raw.focusMinutes:25;
    const t=raw.timer && typeof raw.timer==='object'?raw.timer:{};
    const mode=['focus','short','long'].includes(t.mode)?t.mode:'focus';
    const maxMs=(mode==='focus'?b.focusMinutes:mode==='short'?5:15)*60000;
    b.timer={mode,remainingMs:clamp(Number.isFinite(Number(t.remainingMs)) && t.remainingMs!==undefined ? Number(t.remainingMs) : maxMs,0,maxMs),endAt:Number.isFinite(Number(t.endAt)) && Number(t.endAt)>0?Number(t.endAt):null,running:t.running===true && !!t.endAt};
    if (Array.isArray(raw.schedule)) b.schedule=raw.schedule.slice(0,500).filter(x=>x && typeof x==='object').map(x=>({ id:str(x.id,60)||uid(), day:clamp(Number(x.day)||0,0,6), subject:str(x.subject,65), time:timeValid(x.time)?x.time:'08:30', room:str(x.room,35) })).filter(x=>x.subject);
    if (Array.isArray(raw.tasks)) b.tasks=raw.tasks.slice(0,1000).filter(x=>x && typeof x==='object').map(x=>({ id:str(x.id,60)||uid(),title:str(x.title,160),subject:str(x.subject,65)||'Другое',due:dateValid(x.due)?x.due:shiftISO(0),priority:x.priority==='high'?'high':'normal',notes:str(x.notes,800),done:x.done===true })).filter(x=>x.title);
    if (Array.isArray(raw.events)) b.events=raw.events.slice(0,500).filter(x=>x && typeof x==='object').map(x=>({id:str(x.id,60)||uid(),title:str(x.title,150),subject:str(x.subject,65)||'Другое',date:dateValid(x.date)?x.date:shiftISO(0),type:x.type==='other'?'other':'test',notes:str(x.notes,500)})).filter(x=>x.title);
    return b;
  }
  let state;
  try { const saved=localStorage.getItem(STORE); state=saved?normalize(JSON.parse(saved)):exampleState(); }
  catch (e) { console.warn('SchoolPlan: could not read localStorage',e); state=exampleState(); }
  const ui = { view:'overview', scheduleDay:weekday(), calendarMonth:new Date(new Date().getFullYear(), new Date().getMonth(),1), selectedDate:dateISO(new Date()), taskFilter:'active', taskSearch:'', editor:null, toastTimeout:null };
  function save() { try { localStorage.setItem(STORE,JSON.stringify(state)); return true; } catch(e) { console.warn('Storage unavailable:',e); showToast('Не удалось сохранить данные в браузере. Сделай резервную копию.'); return false; } }
  function renderIcons(root=document) { $$('[data-icon]',root).forEach(el=>{ el.innerHTML=svg(el.dataset.icon); }); }
  function applyAppearance() { document.body.dataset.theme=state.theme; document.body.dataset.accent=state.accent; document.documentElement.style.colorScheme=state.theme; $('meta[name="theme-color"]').setAttribute('content',state.theme==='dark'?'#111827':'#f7f8fd'); const quick=$('[data-action="quick-theme"] [data-icon]'); if(quick)quick.dataset.icon=state.theme==='dark'?'sun':'moon'; $('#profileInitial').textContent=(state.name||'У').trim().charAt(0).toUpperCase(); renderIcons(); }
  function showToast(message) { const toast=$('#toast'); toast.textContent=message; toast.classList.add('is-visible'); clearTimeout(ui.toastTimeout); ui.toastTimeout=setTimeout(()=>toast.classList.remove('is-visible'),3600); }
  function paint(view=ui.view) { const p={overview:renderOverview,schedule:renderSchedule,tasks:renderTasks,calendar:renderCalendar,focus:renderFocus,achievements:renderAchievements,settings:renderSettings}[view]; if (p) p(); renderIcons($(`#page-${view}`)); }
  function navigate(view) { if(!PAGE_NAMES[view])return; ui.view=view; $$('.page').forEach(p=>p.classList.toggle('is-visible',p.dataset.page===view)); $$('.nav-link').forEach(btn=>{ const on=btn.dataset.view===view; btn.classList.toggle('is-active',on); if(on)btn.setAttribute('aria-current','page'); else btn.removeAttribute('aria-current'); }); $('#breadcrumb').textContent=PAGE_NAMES[view]; document.body.classList.remove('sidebar-open'); $('#mobileBackdrop').hidden=true; $('#menuToggle').setAttribute('aria-expanded','false'); paint(); window.scrollTo({top:0,behavior:'instant'}); }
  function heading(title,subtitle,button='') { return `<div class="page-title-row"><div><h1 class="page-title">${esc(title)}</h1><p class="page-subtitle">${esc(subtitle)}</p></div>${button}</div>`; }
  function actionBtn(action,text,klass='btn btn-primary',extra='') { return `<button type="button" class="${klass}" data-action="${action}" ${extra}>${text}</button>`; }
  function zeroState(emoji,title,description,button='') { return `<div class="empty-state"><div class="empty-emoji">${emoji}</div><h3>${esc(title)}</h3><p>${esc(description)}</p>${button}</div>`; }
  function statTile(label,value,note,ico,style='') { return `<div class="metric-card card"><div><p class="metric-label">${label}</p><p class="metric-value">${value}</p><div class="metric-note">${note}</div></div><div class="metric-icon ${style}">${icon(ico)}</div></div>`; }
  function panel(title,inside,linkLabel='',linkView='') { return `<article class="card card-pad"><div class="card-heading"><h2>${title}</h2>${linkLabel?`<button type="button" class="text-link" data-view="${linkView}">${esc(linkLabel)} ›</button>`:''}</div>${inside}</article>`; }
  function compactTask(task,edit=false) { return `<div class="task-row"><button type="button" class="task-check ${task.done?'is-done':''}" data-action="toggle-task" data-id="${esc(task.id)}" aria-label="${task.done?'Вернуть в невыполненные':'Отметить выполненным'}: ${esc(task.title)}" aria-pressed="${task.done}">${task.done?icon('check'):''}</button><div class="row-main"><p class="row-title ${task.done?'is-done':''}">${esc(task.title)}</p><div class="row-meta"><span>${esc(task.subject)}</span><span>·</span><span>${taskDueText(task.due)}</span></div></div>${edit?`<div class="row-actions"><button type="button" data-action="edit-task" data-id="${esc(task.id)}" aria-label="Изменить задание">${icon('edit')}</button></div>`:`<span class="pill ${duePill(task)}">${task.done?'Готово':taskDueText(task.due)}</span>`}</div>`; }
  function lessonCompact(l,number) { return `<div class="lesson-row"><div class="lesson-number">${number}</div><div class="row-main"><div class="lesson-subject">${esc(l.subject)}</div><div class="row-meta"><span>${l.room?'Кабинет '+esc(l.room):'Кабинет не указан'}</span></div></div><span class="lesson-time">${esc(l.time)}</span></div>`; }
  function upcomingEvents() { return state.events.filter(e=>dayDiff(e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date)); }
  function renderOverview() {
    const todayLessons=state.schedule.filter(x=>x.day===weekday()).sort((a,b)=>a.time.localeCompare(b.time));
    const open=state.tasks.filter(x=>!x.done).sort(sortTasks),upcoming=upcomingEvents(), done=completedCount(),pct=percent();
    const greet=new Date().getHours()<11?'Доброе утро':new Date().getHours()<18?'Хорошего дня':'Добрый вечер';
    const demo=state.demo?`<div class="demo-banner">${icon('info')}<span>Сейчас показаны примеры уроков и заданий. Их можно редактировать или удалить, чтобы начать со своего расписания.</span><button type="button" data-action="clear-demo">Начать с чистого листа</button></div>`:'';
    const tasksHtml=open.length?`<div class="task-list">${open.slice(0,4).map(t=>compactTask(t)).join('')}</div>`:zeroState('🎉','Всё выполнено','Новых заданий пока нет.',actionBtn('add-task','Добавить задание','btn btn-outline btn-sm'));
    const lessonsHtml=todayLessons.length?`<div class="lesson-list">${todayLessons.map((l,i)=>lessonCompact(l,i+1)).join('')}</div>`:zeroState('📚','На сегодня уроков нет','Добавь предметы в своё расписание.',actionBtn('add-lesson','Добавить урок','btn btn-outline btn-sm'));
    const eventHtml=upcoming.length?`<div class="event-list">${upcoming.slice(0,2).map(e=>`<div class="event-row"><span class="event-marker">${icon('flag')}</span><div class="row-main"><div class="row-title">${esc(e.title)}</div><div class="row-meta">${esc(e.subject)} · ${prettyDate(e.date)}</div></div><span class="pill ${dayDiff(e.date)<=2?'pill-amber':'pill-purple'}">${dayDiff(e.date)===0?'Сегодня':dayDiff(e.date)+' дн.'}</span></div>`).join('')}</div>`:zeroState('🗓️','Впереди спокойно','Контрольных и событий пока нет.');
    $('#overviewContent').innerHTML=`<div class="overview-hero"><div class="hero-copy"><span class="hero-kicker">✦ ТВОЙ ПОМОЩНИК В УЧЁБЕ</span><h1>${greet}, ${esc(state.name)}! 👋</h1><p>Маленькие шаги каждый день приводят к большим результатам.</p><div class="hero-actions"><button class="hero-button" type="button" data-action="add-task">${icon('plus')} Добавить задание</button><button class="hero-button secondary" type="button" data-view="schedule">${icon('calendar')} Моё расписание</button></div></div><div class="hero-art" aria-hidden="true"><div class="art-sheet"><div class="art-line"></div><div class="art-line"></div><div class="art-line"></div></div><span class="art-circle">✨</span></div></div>${demo}<div class="stats-grid">${statTile('Уроков сегодня',todayLessons.length,'По расписанию','book')}${statTile('Активных заданий',open.length,'Осталось выполнить','checklist','amber')}${statTile('Выполнено',done,'Из '+state.tasks.length+' заданий','check','green')}${statTile('Ближайших событий',upcoming.length,'Впереди','flag','pink')}</div><div class="overview-columns"><div class="panel-stack">${panel('Ближайшие домашние задания',tasksHtml,'Все задания','tasks')}${panel('Уроки сегодня',lessonsHtml,'Расписание','schedule')}</div><div class="panel-stack">${panel('Твой прогресс',`<p class="page-subtitle">Отмечай выполненные задания и следи за результатом.</p><div class="progress-header"><strong>${pct}%</strong><span>${done} из ${state.tasks.length}</span></div><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Выполнение домашних заданий"><div class="progress-fill" style="width:${pct}%"></div></div><p class="progress-caption">${pct===100&&state.tasks.length?'Отличная работа! Все задания выполнены. 🎉':'Каждое выполненное задание приближает к цели.'}</p>`)}${panel('Скоро важные события',eventHtml,'Календарь','calendar')}</div></div>`;
  }
  function renderSchedule() {
    const lessons=state.schedule.filter(x=>x.day===ui.scheduleDay).sort((a,b)=>a.time.localeCompare(b.time));
    const tabs=DAYS.map((day,i)=>`<button type="button" class="day-tab ${i===ui.scheduleDay?'is-active':''}" data-action="select-day" data-day="${i}" aria-pressed="${i===ui.scheduleDay}">${day.slice(0,2)}</button>`).join('');
    const list=lessons.length?`<div>${lessons.map((l,i)=>`<div class="schedule-lesson"><span class="schedule-step">${i+1}</span><span class="lesson-bar"></span><div><h3>${esc(l.subject)}</h3><p>${esc(l.time)} ${l.room?'· Каб. '+esc(l.room):''}</p></div><div class="row-actions"><button type="button" data-action="edit-lesson" data-id="${esc(l.id)}" aria-label="Изменить урок">${icon('edit')}</button><button type="button" class="delete" data-action="delete-lesson" data-id="${esc(l.id)}" aria-label="Удалить урок">${icon('trash')}</button></div></div>`).join('')}</div>`:zeroState('☀️','В этот день нет уроков','Добавь первый урок в расписание.',actionBtn('add-lesson','Добавить урок','btn btn-outline btn-sm'));
    $('#scheduleContent').innerHTML=heading('Моё расписание','Управляй уроками на каждый день недели.',actionBtn('add-lesson',`${icon('plus')} Добавить урок`))+`<div class="day-tabs" role="group" aria-label="День недели">${tabs}</div><div class="schedule-day-layout">${panel(DAYS[ui.scheduleDay]+' · '+lessons.length+' '+plural(lessons.length,'урок','урока','уроков'),list)}<aside class="card card-pad note-card"><div class="note-illustration">${icon('book')}</div><h3>Пусть всё будет по плану ✨</h3><p>Запиши свои предметы и кабинеты один раз. Расписание будет повторяться каждую неделю.</p><p>Можно редактировать и удалять уроки, а также добавлять уроки на субботу и воскресенье.</p></aside></div>`;
  }
  function plural(n,a,b,c) { const k=Math.abs(n)%100, j=k%10; return k>10&&k<20?c:j===1?a:j>=2&&j<=4?b:c; }
  function renderTasks() {
    const filters=[['all','Все'],['active','Активные'],['done','Выполненные'],['overdue','Просроченные']];
    $('#tasksContent').innerHTML=heading('Домашние задания','Записывай задания и отмечай то, что уже готово.',actionBtn('add-task',`${icon('plus')} Новое задание`))+`<div class="task-tools"><div class="search-wrap">${icon('search')}<input type="search" id="taskSearch" placeholder="Поиск по предметам и заданиям" value="${esc(ui.taskSearch)}" aria-label="Поиск заданий" /></div><select class="field" id="taskFilter" aria-label="Фильтр заданий">${filters.map(([k,v])=>`<option value="${k}" ${ui.taskFilter===k?'selected':''}>${v}</option>`).join('')}</select></div><article class="card card-pad"><div class="card-heading"><h2>Список заданий</h2><span class="pill pill-purple">Всего ${state.tasks.length}</span></div><div id="taskListBody"></div></article>`;
    renderTaskList();
  }
  function renderTaskList() {
    let tasks=state.tasks.filter(t=>{
      const matchFilter=ui.taskFilter==='all'||ui.taskFilter==='active'&&!t.done||ui.taskFilter==='done'&&t.done||ui.taskFilter==='overdue'&&!t.done&&dayDiff(t.due)<0;
      const q=ui.taskSearch.trim().toLocaleLowerCase('ru'); return matchFilter && (!q||`${t.title} ${t.subject} ${t.notes}`.toLocaleLowerCase('ru').includes(q));
    }).sort(sortTasks);
    const el=$('#taskListBody'); if (!el) return;
    el.innerHTML=`<p class="task-count">Найдено: ${tasks.length}</p>${tasks.length?tasks.map(t=>`<div class="task-full-row"><button type="button" class="task-check ${t.done?'is-done':''}" data-action="toggle-task" data-id="${esc(t.id)}" aria-label="${t.done?'Вернуть в невыполненные':'Отметить выполненным'}: ${esc(t.title)}" aria-pressed="${t.done}">${t.done?icon('check'):''}</button><div class="row-main"><p class="row-title ${t.done?'is-done':''}">${esc(t.title)}</p><div class="row-meta"><span class="pill pill-purple">${esc(t.subject)}</span><span class="pill ${duePill(t)}">${t.done?'Выполнено':taskDueText(t.due)}</span>${t.priority==='high'?'<span class="pill pill-red">Важно</span>':''}</div>${t.notes?`<p class="task-notes">${esc(t.notes)}</p>`:''}</div><div class="row-actions"><button type="button" data-action="edit-task" data-id="${esc(t.id)}" aria-label="Редактировать задание">${icon('edit')}</button><button type="button" data-action="delete-task" class="delete" data-id="${esc(t.id)}" aria-label="Удалить задание">${icon('trash')}</button></div></div>`).join(''):zeroState('🔍','Заданий не найдено',state.tasks.length?'Попробуй другой фильтр или запрос.':'Создай первое домашнее задание.',!state.tasks.length?actionBtn('add-task','Добавить задание','btn btn-outline btn-sm'):'' )}`;
  }
  function eventsForDate(iso) { return state.events.filter(e=>e.date===iso).sort((a,b)=>a.title.localeCompare(b.title,'ru')); }
  function tasksForDate(iso) { return state.tasks.filter(t=>t.due===iso).sort(sortTasks); }
  function renderCalendar() {
    const month=ui.calendarMonth, y=month.getFullYear(),m=month.getMonth();
    const offset=(new Date(y,m,1).getDay()+6)%7, cells=[];
    for(let i=0;i<42;i++) {
      const dt=new Date(y,m,1-offset+i),iso=dateISO(dt),ev=eventsForDate(iso),tasks=tasksForDate(iso),markers=[...ev.map(e=>({name:e.title,isTask:false})),...tasks.map(t=>({name:t.title,isTask:true}))];
      cells.push(`<button type="button" class="calendar-day ${dt.getMonth()!==m?'is-outside':''} ${iso===ui.selectedDate?'is-selected':''} ${iso===shiftISO(0)?'is-today':''}" data-action="select-calendar-date" data-date="${iso}" aria-label="${prettyDate(iso,{day:'numeric',month:'long',year:'numeric'})}, событий ${ev.length}, заданий ${tasks.length}" aria-pressed="${iso===ui.selectedDate}"><span class="day-number">${dt.getDate()}</span>${markers.slice(0,2).map(t=>`<span class="calendar-event-dot ${t.isTask?'is-task':''}" title="${esc(t.name)}">${esc(t.name)}</span>`).join('')}${markers.length>2?`<span class="calendar-more">+${markers.length-2} ещё</span>`:''}</button>`);
    }
    const dayEvents=eventsForDate(ui.selectedDate),dayTasks=tasksForDate(ui.selectedDate);
    const agenda=dayEvents.length||dayTasks.length?`<div class="day-agenda">${dayEvents.map(e=>`<div class="agenda-item"><div class="agenda-top"><span class="pill ${e.type==='test'?'pill-amber':'pill-purple'}">${e.type==='test'?'Контрольная':'Событие'}</span><div class="row-actions"><button type="button" data-action="edit-event" data-id="${esc(e.id)}" aria-label="Изменить событие">${icon('edit')}</button><button type="button" class="delete" data-action="delete-event" data-id="${esc(e.id)}" aria-label="Удалить событие">${icon('trash')}</button></div></div><strong>${esc(e.title)}</strong><small>${esc(e.subject)}${e.notes?' · '+esc(e.notes):''}</small></div>`).join('')}${dayTasks.map(t=>`<div class="agenda-item"><div class="agenda-top"><span class="pill ${t.done?'pill-green':'pill-purple'}">${t.done?'Готово':'Задание'}</span><div class="row-actions"><button type="button" data-action="edit-task" data-id="${esc(t.id)}" aria-label="Изменить задание">${icon('edit')}</button></div></div><strong>${esc(t.title)}</strong><small>${esc(t.subject)}</small></div>`).join('')}</div>`:zeroState('🗓️','Ничего не запланировано','На выбранный день событий пока нет.');
    const title=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric'}).format(month);
    $('#calendarContent').innerHTML=heading('Календарь событий','Отмечай контрольные и важные школьные даты.',actionBtn('add-event',`${icon('plus')} Добавить событие`))+`<div class="calendar-layout"><article class="card card-pad"><div class="calendar-header"><h2>${esc(title)}</h2><div class="calendar-header-actions"><button class="btn btn-outline btn-sm" type="button" data-action="calendar-today">Сегодня</button><button class="icon-button" type="button" data-action="calendar-prev" aria-label="Предыдущий месяц">${icon('chevron-left')}</button><button class="icon-button" type="button" data-action="calendar-next" aria-label="Следующий месяц">${icon('chevron-right')}</button></div></div><div class="calendar-grid" role="group" aria-label="Календарь на ${esc(title)}">${WEEK_SHORT.map(d=>`<span class="calendar-weekday">${d}</span>`).join('')}${cells.join('')}</div><div class="calendar-legend"><span><i class="legend-bullet"></i>Контрольные и события</span><span><i class="legend-bullet task"></i>Домашние задания</span></div></article><aside class="card card-pad"><h2 class="selected-date-title">${prettyDate(ui.selectedDate,{weekday:'long',day:'numeric',month:'long'})}</h2>${agenda}<div style="margin-top:18px">${actionBtn('add-event',`${icon('plus')} Событие на этот день`,'btn btn-outline btn-sm')}</div></aside></div>`;
  }
  function durationOf(mode=state.timer.mode) { return mode==='focus'?state.focusMinutes:mode==='short'?5:15; }
  function remainingNow() { return state.timer.running?Math.max(0,state.timer.endAt-Date.now()):state.timer.remainingMs; }
  function renderFocus() {
    const t=state.timer, left=remainingNow(), modes=[['focus','Занятия'],['short','Короткий отдых'],['long','Длинный отдых']];
    $('#focusContent').innerHTML=heading('Таймер занятий','Работай с перерывами: так легче сохранять концентрацию.')+`<div class="focus-layout"><article class="card focus-center"><div class="timer-modes">${modes.map(([key,label])=>`<button type="button" class="timer-mode ${t.mode===key?'is-active':''}" data-action="timer-mode" data-mode="${key}" aria-pressed="${t.mode===key}">${label}</button>`).join('')}</div><div class="timer-ring" id="timerRing"><div class="timer-ring-inner"><span class="timer-hint">${t.mode==='focus'?'ВРЕМЯ УЧИТЬСЯ':'ВРЕМЯ ОТДОХНУТЬ'}</span><span class="timer-time" id="timerDisplay">${clockTime(left)}</span><p class="timer-caption">${t.mode==='focus'?'Ты справишься!':'Восстанови силы ✨'}</p></div></div><div class="timer-buttons"><button class="btn btn-primary" type="button" data-action="timer-toggle" id="timerToggle">${icon(t.running?'pause':'play')} ${t.running?'Пауза':'Начать'}</button><button class="btn btn-outline" type="button" data-action="timer-reset">${icon('reset')} Сбросить</button></div><p class="page-subtitle">Таймер продолжает отсчёт, даже если переключиться на другую вкладку.</p></article><aside class="panel-stack"><article class="card card-pad"><div class="card-heading"><h2>Мой результат</h2></div><div class="focus-summary"><div class="focus-stat"><b>${state.focusSessions}</b><span>Завершено занятий</span></div><div class="focus-stat"><b>${state.focusMinutesTotal}</b><span>Минут сосредоточенной работы</span></div></div><p class="progress-caption">Время засчитывается после завершения занятия по таймеру.</p><div style="margin-top:20px"><label class="setting-label" for="focusPreset">Длительность занятия</label><select id="focusPreset" class="field" style="width:100%">${[15,25,45].map(n=>`<option value="${n}" ${state.focusMinutes===n?'selected':''}>${n} минут</option>`).join('')}</select></div></article><article class="card card-pad"><div class="card-heading"><h2>Советы для учёбы</h2></div><div class="tip-list"><div class="tip-item">${icon('check')} Выбери одно задание и сосредоточься только на нём.</div><div class="tip-item">${icon('bell')} Убери отвлекающие уведомления.</div><div class="tip-item">${icon('coffee')} После занятий делай короткий перерыв.</div></div></article></aside></div>`;
    updateTimerVisual();
  }
  function clockTime(ms) { const sec=Math.ceil(Math.max(0,ms)/1000); return `${two(Math.floor(sec/60))}:${two(sec%60)}`; }
  function updateTimerVisual() { const display=$('#timerDisplay'); if (!display || ui.view!=='focus') return; const ms=remainingNow(); display.textContent=clockTime(ms); const ring=$('#timerRing'); if(ring)ring.style.setProperty('--progress',`${clamp((1-ms/(durationOf()*60000))*100,0,100)}%`); }
  function timerTick() { const t=state.timer; if(!t.running)return; if(Date.now()>=t.endAt) { const finishedMode=t.mode; t.running=false;t.endAt=null;t.remainingMs=0; if(finishedMode==='focus'){state.focusSessions++;state.focusMinutesTotal+=state.focusMinutes;}save(); if(ui.view==='focus')paint(); showToast(finishedMode==='focus'?'Отлично! Занятие закончено. Пора отдохнуть. 🎉':'Перерыв завершён. Можно продолжить учёбу.'); } else updateTimerVisual(); }
  const badges=() => {
    const done=completedCount();
    const templates=[
      ['first','🌟','Первый успех','Выполни первое домашнее задание.',done>=1,`${Math.min(done,1)}/1`],
      ['five','🏆','Пять побед','Выполни 5 домашних заданий.',done>=5,`${Math.min(done,5)}/5`],
      ['ten','💎','Мастер заданий','Выполни 10 домашних заданий.',done>=10,`${Math.min(done,10)}/10`],
      ['plan','📚','Мастер расписания','Добавь не меньше 5 уроков.',state.schedule.length>=5,`${Math.min(state.schedule.length,5)}/5`],
      ['calendar','📅','Организатор','Запланируй первое событие.',state.events.length>=1,`${Math.min(state.events.length,1)}/1`],
      ['focus','⏰','Начало концентрации','Заверши 1 занятие по таймеру.',state.focusSessions>=1,`${Math.min(state.focusSessions,1)}/1`],
      ['focus5','🚀','Звезда концентрации','Заверши 5 занятий по таймеру.',state.focusSessions>=5,`${Math.min(state.focusSessions,5)}/5`],
      ['all','🎯','Всё по плану','Выполни все задания (не меньше трёх).',state.tasks.length>=3&&done===state.tasks.length,`${done}/${Math.max(state.tasks.length,3)}`]
    ]; return templates.map(([id,emoji,title,desc,earned,progress])=>({id,emoji,title,desc,earned,progress}));
  };
  function renderAchievements() {
    const b=badges(),earned=b.filter(x=>x.earned).length;
    $('#achievementsContent').innerHTML=heading('Мои достижения','Получай награды за полезные привычки и успехи в учёбе.')+`<div class="achievement-progress card"><div><strong>Открыто наград: ${earned} из ${b.length}</strong><p class="page-subtitle">Продолжай выполнять задания и пользоваться таймером.</p></div><span class="pill pill-purple">${Math.round(earned/b.length*100)}%</span></div><div class="progress-track" style="margin:12px 0 23px" role="progressbar" aria-label="Награды" aria-valuenow="${earned}" aria-valuemin="0" aria-valuemax="${b.length}"><div class="progress-fill" style="width:${earned/b.length*100}%"></div></div><div class="badge-grid">${b.map(x=>`<article class="achievement-card card ${x.earned?'':'is-locked'}"><span class="achievement-emblem" aria-hidden="true">${x.emoji}</span><h3>${x.title}</h3><p>${x.desc}</p><span class="achievement-state">${x.earned?'✓ Получено':'🔒 '+x.progress}</span></article>`).join('')}</div>`;
  }
  function renderSettings() {
    $('#settingsContent').innerHTML=heading('Настройки','Настрой планер под себя и управляй своими данными.')+`<div class="settings-grid"><section class="card card-pad setting-section"><h2>Мой профиль</h2><p>Имя отображается на главной странице.</p><div class="setting-control"><label class="setting-label" for="studentName">Как тебя зовут?</label><input id="studentName" class="field" maxlength="35" value="${esc(state.name)}" required /></div><div class="setting-control"><label class="setting-label" for="studentGrade">Класс</label><input id="studentGrade" class="field" maxlength="35" value="${esc(state.grade)}" required /></div><button class="btn btn-primary" type="button" data-action="save-profile">${icon('check')} Сохранить профиль</button></section><section class="card card-pad setting-section"><h2>Оформление сайта</h2><p>В любой момент меняй дизайн. Выбор сохраняется после перезагрузки.</p><div class="theme-options"><button type="button" class="theme-option ${state.theme==='light'?'is-selected':''}" data-theme-select="light" aria-pressed="${state.theme==='light'}"><div class="theme-preview light"><span class="preview-line"></span><div class="preview-cards"><span></span><span></span></div></div><span class="theme-name">Современный</span><small>Светлая тема</small></button><button type="button" class="theme-option ${state.theme==='dark'?'is-selected':''}" data-theme-select="dark" aria-pressed="${state.theme==='dark'}"><div class="theme-preview dark"><span class="preview-line"></span><div class="preview-cards"><span></span><span></span></div></div><span class="theme-name">Технологичный</span><small>Тёмная тема</small></button></div><div style="margin-top:20px"><label class="setting-label">Цветовые акценты</label><div class="accent-options" role="group" aria-label="Выбрать цвет сайта">${[['violet','Фиолетовый'],['blue','Голубой'],['mint','Мятный'],['pink','Розовый'],['orange','Оранжевый']].map(([k,n])=>`<button type="button" class="accent-option ${state.accent===k?'is-selected':''}" data-accent-select="${k}" aria-label="${n}" aria-pressed="${state.accent===k}">${state.accent===k?icon('check'):''}</button>`).join('')}</div></div></section><section class="card card-pad setting-section"><h2>Мои данные</h2><p>Все изменения хранятся только в этом браузере. На другом устройстве можно восстановить их из резервной копии.</p><div class="data-actions"><div class="data-action-row"><div><strong>Скачать резервную копию</strong><small>Сохранить задания, уроки, события и настройки в JSON.</small></div><button type="button" class="btn btn-outline btn-sm" data-action="export">${icon('download')} Скачать</button></div><div class="data-action-row"><div><strong>Восстановить резервную копию</strong><small>Заменить текущие данные данными из файла JSON.</small></div><button type="button" class="btn btn-outline btn-sm" data-action="import">${icon('upload')} Импорт</button></div><div class="data-action-row"><div><strong>Очистить планер</strong><small>Удалить все записи на этом устройстве. Сначала сделай резервную копию.</small></div><button type="button" class="btn btn-danger btn-sm" data-action="clear-all">${icon('trash')} Очистить</button></div></div></section><section class="card card-pad setting-section"><h2>О проекте SchoolPlan</h2><p>Это учебный веб-проект по информатике для 7 класса.</p><div class="note-card"><div class="tip-item">${icon('shield')} Не требуется регистрация. Данные не отправляются на сервер.</div><div class="tip-item">${icon('check')} Сайт написан на HTML, CSS и JavaScript.</div><div class="tip-item">${icon('heart')} Для работы нужен только современный браузер.</div></div><p style="margin-top:22px">SchoolPlan · Версия 1.0</p></section></div>`;
  }
  function subjectDatalist() { const names=new Set([...DEFAULT_SUBJECTS,...state.schedule.map(x=>x.subject),...state.tasks.map(x=>x.subject)]); return `<datalist id="subjectsList">${[...names].map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>`; }
  function formItem(label,field,help='') { return `<div class="form-item"><label for="${field.match(/id="([^"]+)/)?.[1] || 'field'}">${label}</label>${field}${help?`<span class="field-help">${help}</span>`:''}</div>`; }
  function input(name,val,opts='') { return `<input class="field" id="f-${name}" name="${name}" value="${esc(val)}" ${opts}>`; }
  function openEditor(type,id='') {
    const source=({task:state.tasks,lesson:state.schedule,event:state.events})[type]; if(!source)return;
    const current=source.find(x=>x.id===id)||null; ui.editor={type,id:current?current.id:null};
    const labels={task:'домашнее задание',lesson:'урок',event:'событие'};
    $('#dialogTitle').textContent=`${current?'Редактировать':'Добавить'} ${labels[type]}`;
    const subject=formItem('Предмет',input('subject',current?.subject||'',`required maxlength="65" list="subjectsList" placeholder="Например, Алгебра"`));
    let fields='';
    if (type==='task') {
      fields=formItem('Что нужно сделать?',input('title',current?.title||'',`required maxlength="160" placeholder="Решить задания № 1–5"`))+subject+`<div class="form-two">${formItem('Сдать до',input('due',current?.due||shiftISO(1),'type="date" required'))}${formItem('Важность',`<select class="field" id="f-priority" name="priority"><option value="normal" ${current?.priority!=='high'?'selected':''}>Обычное</option><option value="high" ${current?.priority==='high'?'selected':''}>Важное</option></select>`)}</div>`+formItem('Заметка (по желанию)',`<textarea class="field" id="f-notes" name="notes" maxlength="800" placeholder="Что нужно повторить?">${esc(current?.notes||'')}</textarea>`);
    } else if (type==='lesson') {
      fields=subject+`<div class="form-two">${formItem('День недели',`<select class="field" id="f-day" name="day">${DAYS.map((d,i)=>`<option value="${i}" ${i===(current?.day??ui.scheduleDay)?'selected':''}>${d}</option>`).join('')}</select>`)}${formItem('Время начала',input('time',current?.time||'08:30','type="time" required'))}</div>`+formItem('Кабинет (по желанию)',input('room',current?.room||'','maxlength="35" placeholder="Например, 214"'));
    } else {
      fields=formItem('Название',input('title',current?.title||'',`required maxlength="150" placeholder="Контрольная по алгебре"`))+subject+`<div class="form-two">${formItem('Дата',input('date',current?.date||ui.selectedDate,'type="date" required'))}${formItem('Тип',`<select class="field" id="f-type" name="type"><option value="test" ${current?.type!=='other'?'selected':''}>Контрольная</option><option value="other" ${current?.type==='other'?'selected':''}>Другое событие</option></select>`)}</div>`+formItem('Описание (по желанию)',`<textarea class="field" id="f-notes" name="notes" maxlength="500" placeholder="Темы для повторения">${esc(current?.notes||'')}</textarea>`);
    }
    $('#editorFields').innerHTML=fields+subjectDatalist();
    const dialog=$('#editorDialog'); if(typeof dialog.showModal==='function')dialog.showModal(); else dialog.setAttribute('open','');
    const first=$('#editorFields [required]'); if(first)first.focus();
  }
  function closeEditor() { const d=$('#editorDialog'); if(d.open && typeof d.close==='function')d.close();else d.removeAttribute('open'); ui.editor=null; }
  function submitEditor(e) {
    e.preventDefault(); if (!ui.editor)return;
    const f=$('#editorForm'); if(!f.reportValidity())return;
    const values=Object.fromEntries(new FormData(f).entries());
    const {type,id}=ui.editor; const group=type==='task'?'tasks':type==='lesson'?'schedule':'events';
    const old=state[group].find(x=>x.id===id); const item={id:old?.id||uid()};
    if(type==='task') {
      item.title=str(values.title,160); item.subject=str(values.subject,65); item.due=values.due; item.priority=values.priority==='high'?'high':'normal'; item.notes=str(values.notes,800); item.done=old?.done===true;
      if(!item.title||!item.subject||!dateValid(item.due))return showToast('Заполни название, предмет и дату.');
    } else if(type==='lesson') {
      item.subject=str(values.subject,65); item.day=Number(values.day); item.time=values.time; item.room=str(values.room,35);
      if(!item.subject||!Number.isInteger(item.day)||item.day<0||item.day>6||!timeValid(item.time))return showToast('Проверь предмет, день и время.');
    } else {
      item.title=str(values.title,150);item.subject=str(values.subject,65);item.date=values.date;item.type=values.type==='other'?'other':'test';item.notes=str(values.notes,500);
      if(!item.title||!item.subject||!dateValid(item.date))return showToast('Проверь название, предмет и дату.');
    }
    state[group]=id?state[group].map(x=>x.id===id?item:x):[...state[group],item];
    save();closeEditor();paint();showToast(id?'Изменения сохранены ✓':'Запись добавлена ✓');
  }
  function removeItem(type,id) { const group=type==='task'?'tasks':type==='lesson'?'schedule':'events'; const found=state[group].find(x=>x.id===id); if(!found)return; if(!confirm(`Удалить «${found.title||found.subject}»?`))return; state[group]=state[group].filter(x=>x.id!==id);save();paint();showToast('Запись удалена'); }
  function clearPlanner() { if(!confirm('Удалить все уроки, задания, события и результаты таймера на этом устройстве? Это действие нельзя отменить.'))return; const prev=state;state=baseState();state.name=prev.name;state.grade=prev.grade;state.theme=prev.theme;state.accent=prev.accent;save();applyAppearance();paint();showToast('Планер очищен. Можно начать заново.'); }
  function exportBackup() { const backup={app:'SchoolPlan',format:1,exportedAt:new Date().toISOString(),data:state};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`schoolplan-backup-${shiftISO(0)}.json`;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Резервная копия сохранена'); }
  async function importBackup(file) {
    if(!file)return; if(file.size>1024*1024) return showToast('Файл слишком большой (больше 1 МБ).');
    try { const raw=JSON.parse(await file.text());const data=raw?.app==='SchoolPlan'?raw.data:raw;if(!data||!Array.isArray(data.schedule)||!Array.isArray(data.tasks)||!Array.isArray(data.events))throw Error('Это не резервная копия SchoolPlan');const candidate=normalize(data);if(!confirm('Заменить текущие данные содержимым резервной копии?'))return;state=candidate;save();applyAppearance();navigate('overview');showToast('Данные восстановлены ✓'); }
    catch(e) { console.error('Import failed:',e);showToast('Не удалось прочитать файл. Проверь, что это копия SchoolPlan.'); }
  }
  function handleAction(action,el) {
    const id=el.dataset.id;
    switch(action) {
      case 'add-task':openEditor('task');break;
      case 'edit-task':openEditor('task',id);break;
      case 'delete-task':removeItem('task',id);break;
      case 'toggle-task': { const task=state.tasks.find(t=>t.id===id);if(task){task.done=!task.done;save();paint();showToast(task.done?'Молодец! Задание выполнено 🎉':'Задание снова активно');} break; }
      case 'add-lesson':openEditor('lesson');break;
      case 'edit-lesson':openEditor('lesson',id);break;
      case 'delete-lesson':removeItem('lesson',id);break;
      case 'add-event':openEditor('event');break;
      case 'edit-event':openEditor('event',id);break;
      case 'delete-event':removeItem('event',id);break;
      case 'close-dialog':closeEditor();break;
      case 'select-day':ui.scheduleDay=Number(el.dataset.day);paint();break;
      case 'calendar-prev':ui.calendarMonth=new Date(ui.calendarMonth.getFullYear(),ui.calendarMonth.getMonth()-1,1);paint();break;
      case 'calendar-next':ui.calendarMonth=new Date(ui.calendarMonth.getFullYear(),ui.calendarMonth.getMonth()+1,1);paint();break;
      case 'calendar-today':ui.calendarMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);ui.selectedDate=shiftISO(0);paint();break;
      case 'select-calendar-date': { const d=el.dataset.date;if(dateValid(d)){ui.selectedDate=d;const day=dateOf(d);ui.calendarMonth=new Date(day.getFullYear(),day.getMonth(),1);paint();}break; }
      case 'timer-mode': { const mode=el.dataset.mode;if(!['focus','short','long'].includes(mode))break;state.timer={mode,remainingMs:(mode==='focus'?state.focusMinutes:mode==='short'?5:15)*60000,running:false,endAt:null};save();paint();break; }
      case 'timer-toggle': { const t=state.timer;if(t.running){t.remainingMs=remainingNow();t.endAt=null;t.running=false;} else {if(t.remainingMs<=0)t.remainingMs=durationOf()*60000;t.endAt=Date.now()+t.remainingMs;t.running=true;}save();paint();break; }
      case 'timer-reset':state.timer={mode:state.timer.mode,running:false,endAt:null,remainingMs:durationOf()*60000};save();paint();break;
      case 'quick-theme':state.theme=state.theme==='light'?'dark':'light';save();applyAppearance();if(ui.view==='settings')paint();showToast(state.theme==='dark'?'Включена технологичная тёмная тема':'Включена современная светлая тема');break;
      case 'save-profile': { const name=str($('#studentName')?.value,35),grade=str($('#studentGrade')?.value,35);if(!name||!grade)return showToast('Укажи имя и класс.');state.name=name;state.grade=grade;save();applyAppearance();showToast('Профиль сохранён ✓');break; }
      case 'clear-all':case 'clear-demo':clearPlanner();break;
      case 'export':exportBackup();break;
      case 'import':$('#importInput').click();break;
      default:break;
    }
  }
  document.addEventListener('click',e=>{
    const theme=e.target.closest('[data-theme-select]');if(theme){state.theme=theme.dataset.themeSelect;save();applyAppearance();paint();return;}
    const accent=e.target.closest('[data-accent-select]');if(accent){state.accent=accent.dataset.accentSelect;save();applyAppearance();paint();return;}
    const nav=e.target.closest('[data-view]');if(nav){navigate(nav.dataset.view);return;}
    const act=e.target.closest('[data-action]');if(act){handleAction(act.dataset.action,act);}
  });
  document.addEventListener('input',e=>{if(e.target.id==='taskSearch'){ui.taskSearch=e.target.value;renderTaskList();}});
  document.addEventListener('change',e=>{
    if(e.target.id==='taskFilter'){ui.taskFilter=e.target.value;renderTaskList();}
    if(e.target.id==='focusPreset'){const n=Number(e.target.value);if([15,25,45].includes(n)){state.focusMinutes=n;state.timer={mode:'focus',remainingMs:n*60000,running:false,endAt:null};save();paint();showToast('Длительность занятия изменена');}}
  });
  $('#editorForm').addEventListener('submit',submitEditor);
  $('#editorDialog').addEventListener('close',()=>{ui.editor=null;});
  $('#editorDialog').addEventListener('click',e=>{if(e.target===$('#editorDialog'))closeEditor();});
  $('#menuToggle').addEventListener('click',()=>{const open=document.body.classList.toggle('sidebar-open');$('#mobileBackdrop').hidden=!open;$('#menuToggle').setAttribute('aria-expanded',String(open));});
  $('#mobileBackdrop').addEventListener('click',()=>{document.body.classList.remove('sidebar-open');$('#mobileBackdrop').hidden=true;$('#menuToggle').setAttribute('aria-expanded','false');});
  $('#importInput').addEventListener('change',async e=>{await importBackup(e.target.files[0]);e.target.value='';});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)timerTick();});
  setInterval(timerTick,1000);
  applyAppearance();
  $('#todayChip').textContent=new Intl.DateTimeFormat('ru-RU',{weekday:'short',day:'numeric',month:'long'}).format(new Date());
  navigate('overview');
  timerTick();
  window.SchoolPlan={version:'1.0',getStatistics:()=>({tasks:state.tasks.length,done:completedCount(),lessons:state.schedule.length,events:state.events.length,focusSessions:state.focusSessions})};
})();