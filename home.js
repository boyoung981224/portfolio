{
  const A = 'assets/';

  /* ---------- 프로젝트 데이터 ---------- */
  const projects = [
    { no: '01', title: 'YOUNG ART', ko: '영아트', href: 'work01.html', img: '96544e3e83c90eca6dbb8ce0636bf78a.jpg', year: 2026,
      tags: ['branding', 'motion'], desc: '추억을 부드러운 곡선으로 재해석한 문구 브랜드 리브랜딩' },
    { no: '02', title: 'GREEK DAY', ko: '그릭데이', href: 'work02.html', img: 'f3d2ae3a3c272f4a50bb6046b7e29884.jpg', year: 2026, contain: true,
      tags: ['content'], desc: '그리스 여행을 테마로 한 팝업스토어 · 소셜 콘텐츠' },
    { no: '03', title: 'WORLD ENVIRONMENT DAY', ko: '세계 환경의 날', href: 'work03.html', img: 'c055a771ada55f55fc8bebd8ea6f3c9b.jpg', year: 2026,
      tags: ['poster'], desc: '해양 플라스틱 문제를 다룬 환경 캠페인 포스터' },
    { no: '04', title: 'MASRA SUN', ko: '마스라선', href: 'work04.html', img: 'f4e30bf41a08673301c85d7f2d14144c.jpg', year: 2026,
      tags: ['branding', 'packaging'], desc: '모로코 전통에서 영감을 받은 올리브 오일 브랜드' },
    { no: '05', title: 'MILEY', ko: '마일리', href: 'work05.html', img: '251c1f190f2dc63a7907102bcc8e6e97.jpg', year: 2026,
      tags: ['branding'], desc: '바람과 속도, 자유로움을 담은 자전거 브랜드' },
    { no: '06', title: 'MOOD CHOCO', ko: '무드초코', href: 'work06.html', img: '237cc0f11079fd202207fdc051ba9486.jpg', year: 2026,
      tags: ['branding', 'packaging'], desc: '12가지 감정을 담은 수제 초콜릿 브랜드 · 패키지' },
    { no: '07', title: 'GAPPUN', ko: '가뿐', href: 'work07.html', img: '393885939582af6f9a2979ac16a4cd27.jpg', year: 2026,
      tags: ['uxui', 'research'], desc: '기록은 가볍게, 소비는 가뿐하게 — 소비 기록 앱 UX/UI' },
    { no: '08', title: 'a-n-e', ko: 'AI 포스터', href: 'a-n-e.html', img: 'b3d32bfa53453ceb4181be796cb3e887.jpg', year: 2026,
      tags: ['poster', 'coding'], desc: '29주 동안 매주 한 주제로 만든 AI · 코딩 포스터 시리즈' }
  ];
  const TAGS = { branding: 'Branding', packaging: 'Packaging', uxui: 'UX/UI', poster: 'Poster',
    content: 'Content', coding: 'Coding', motion: 'Motion', research: 'Research' };
  const FILTERS = ['all', 'branding', 'packaging', 'uxui', 'poster', 'content'];

  const posters = [
    [1, '환경', 'b3d32bfa53453ceb4181be796cb3e887'], [2, '타이트한', '4a783143e705a0df349b0fbd623a2ecf'],
    [3, '과자', '61eafc552cab34d5163a68f00ce8ca47'], [4, '폭발', '715c283ddea3e76684b1addb35d19b30'],
    [5, '긴장', 'fa6d133e8d270a85b31767a132141eec'], [6, '렌즈', 'bbc347871b2c6568063bc096d070724f'],
    [7, '스파클링', '55dd8f15cf72a11b9d658fd2eaba867c'], [8, '블랭크', '1591cfccc83d8c6e982f8ed7f811a5c1'],
    [9, '비춰진', 'd429da6a825879864719df24223ed41f'], [10, '흐르는', '11a3f1e3be94807d219bf03d07385665'],
    [11, '아지랑이', '382829b7500601840b1d14cfd6702044'], [12, '습한', '1131d130532a102d677a1659579f9f81'],
    [13, '상록', '67f3e28d1ddace57450a971a72933e58'], [14, '풋풋한', '2da145e77601d32a0b25f4a9673cc60b'],
    [15, '선언문', 'a2c47364f54f618264e34d696816f6ff'], [16, '유연한', '6590c49808dbcf624285902d77c9915e'],
    [17, '숨겨진', '23f9d25fc1225cee509d5351453e5759'], [18, '드러나는', 'ef9b391594cb2c88aa609eeb35896e38'],
    [19, '투명하지 않은 맑음', 'af861af0a28a1d4d0d18ee6f35e9b1e6'], [20, '반복되지 않는 반복', 'a9f0384f4bc55e13840faf6e71a689f1'],
    [21, '움직이지 않는 움직임', '50751b4571dd764dd50be2c9f8af6dfc'], [22, '정의 내려지지 않은', '5fdc3119962cfe838f9073d50e517c8a'],
    [23, '완성되지 않은 완성', 'dcb50706e48a634ef419a4c6f9357f70'], [24, '작지만 거대한', '549a34062cfe3b928ded0b82b443e680'],
    [25, '고요함과 터짐', 'f503c51ceb7ee188fab766f5d895f0ed'], [26, '진짜와 가짜 그리고 경계선', '1e611395bdde83ebd1668b8092b1b2a5'],
    [27, '현실과 허구 또는 진짜', '5cba11dcff4538b506a895a7d86757e6'], [28, '규칙과 틈', '746286f76187134b1c328dbc3af2a0c2'],
    [29, '관찰과 개입', '7a23ebaf44dbee7a899577d5f0fc6512']
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const chips = (tags) => tags.map((t) => `<span class="chip c-${t}">${TAGS[t]}</span>`).join('');

  /* ---------- (01) 히어로 : ASCII 배경 + 헤드라인 ---------- */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  let heroOn = true;
  new IntersectionObserver(([en]) => { heroOn = en.isIntersecting; }).observe(hero);

  // ASCII 배경
  const cv = document.getElementById('ascii');
  const ctx = cv.getContext('2d');
  const CH = '#*=+:;.0OXSAEN%@&RU';
  let cols = 0, rows = 0, cells = [];
  const fs = 14;
  function sizeAscii() {
    const d = Math.min(devicePixelRatio || 1, 2);
    cv.width = hero.clientWidth * d;
    cv.height = hero.clientHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    cols = Math.ceil(hero.clientWidth / (fs * 0.62));
    rows = Math.ceil(hero.clientHeight / fs);
    cells = Array.from({ length: cols * rows }, () => Math.random() < 0.42 ? CH[(Math.random() * CH.length) | 0] : ' ');
    drawAscii();
  }
  function drawAscii() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.font = `${fs}px "Courier New", monospace`;
    ctx.textBaseline = 'top';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = cells[r * cols + c];
        if (ch === ' ') continue;
        const dx = c / cols - 0.5, dy = r / rows - 0.46;
        const a = Math.max(0.05, 0.42 - Math.hypot(dx * 1.2, dy) * 0.7);
        ctx.fillStyle = `rgba(17,17,17,${(a*0.55).toFixed(3)})`;
        ctx.fillText(ch, c * fs * 0.62, r * fs);
      }
    }
  }
  const ro = new ResizeObserver(sizeAscii);
  ro.observe(hero);
  if (!still) {
    setInterval(() => {
      if (!heroOn || document.hidden) return;
      for (let k = 0; k < 90; k++) {
        const i = (Math.random() * cells.length) | 0;
        cells[i] = Math.random() < 0.45 ? CH[(Math.random() * CH.length) | 0] : ' ';
      }
      drawAscii();
    }, 140);
  }

  /* ---------- (02) Work : 필터 · 그리드 · 인덱스 ---------- */
  const grid = document.getElementById('grid');
  const table = document.getElementById('index');
  const tbody = table.querySelector('tbody');
  const filterBox = document.getElementById('filters');
  let current = 'all';

  const count = (f) => f === 'all' ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
  filterBox.innerHTML = FILTERS.map((f) =>
    `<button type="button" data-f="${f}" aria-pressed="${f === 'all'}">${f === 'all' ? 'All' : TAGS[f]}<sup>(${count(f)})</sup></button>`).join('');

  function render() {
    const list = projects.filter((p) => current === 'all' || p.tags.includes(current));
    grid.innerHTML = list.map((p) => `
      <a class="card${p.contain ? ' contain' : ''}" href="${p.href}">
        <div class="ph"><img src="${A + p.img}" alt="${esc(p.title)} 대표 이미지" loading="lazy"><span class="no">${p.no}</span></div>
        <div class="row"><h3>${esc(p.title)}<small>${esc(p.ko)}</small></h3><span class="yr">${p.year}</span></div>
        <p class="desc">${esc(p.desc)}</p>
        <div class="chips">${chips(p.tags)}</div>
      </a>`).join('');
    tbody.innerHTML = list.map((p) => `
      <tr class="r" data-href="${p.href}" data-img="${A + p.img}">
        <td class="n">${p.no}</td>
        <td class="t"><a href="${p.href}">${esc(p.title)}</a></td>
        <td><div class="chips">${chips(p.tags)}</div></td>
        <td class="y">${p.year}</td>
      </tr>`).join('');
  }
  render();

  filterBox.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    current = b.dataset.f;
    filterBox.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render();
  });
  // 메뉴: Work 드롭다운 + 분야 바로가기 (index.html#branding 처럼 들어와도 동작)
  const dd = document.querySelector('.dd');
  const ddBtn = dd.querySelector('.dd-btn');
  ddBtn.addEventListener('click', () => {
    const open = !dd.classList.contains('open');
    dd.classList.toggle('open', open);
    ddBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!dd.contains(e.target)) { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false'); }
  });
  function jumpTo(f) {
    const b = filterBox.querySelector(`[data-f="${f}"]`);
    if (b) b.click();
    dd.classList.remove('open');
    ddBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('work').scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  }
  document.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    jumpTo(a.dataset.jump);
    history.replaceState(null, '', '#' + (a.dataset.jump === 'all' ? 'work' : a.dataset.jump));
  }));
  const startHash = location.hash.slice(1);
  if (['branding', 'uxui', 'poster'].includes(startHash)) setTimeout(() => jumpTo(startHash), 60);

  document.querySelectorAll('.views button').forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.view;
    document.querySelectorAll('.views button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    grid.hidden = v !== 'grid';
    table.hidden = v !== 'index';
  }));

  // 인덱스 행: 클릭 이동 + 마우스를 따라오는 미리보기
  const pv = document.getElementById('preview');
  const pvImg = pv.querySelector('img');
  tbody.addEventListener('click', (e) => {
    const tr = e.target.closest('tr.r');
    if (tr && !e.target.closest('a')) location.href = tr.dataset.href;
  });
  tbody.addEventListener('pointerover', (e) => {
    const tr = e.target.closest('tr.r');
    if (!tr || narrow) return;
    pvImg.src = tr.dataset.img;
    pv.classList.add('on');
  });
  tbody.addEventListener('pointerleave', () => pv.classList.remove('on'));
  tbody.addEventListener('pointermove', (e) => {
    pv.style.left = Math.min(e.clientX + 24, innerWidth - 320) + 'px';
    pv.style.top = Math.min(e.clientY - 110, innerHeight - 240) + 'px';
  });

  /* ---------- (03) a-n-e 스트립 ---------- */
  const strip = document.getElementById('strip');
  strip.innerHTML = posters.map(([n, topic, id]) => `
    <a href="a-n-e.html" aria-label="WEEK ${String(n).padStart(2, '0')} ${esc(topic)}">
      <img src="${A + id}.jpg" alt="" loading="lazy">
      <span>WEEK ${String(n).padStart(2, '0')}${n >= 24 ? ' · 코딩' : ''}<b>${esc(topic)}</b></span>
    </a>`).join('');
  // 무한 루프를 위해 같은 포스터 목록을 한 번 더 이어 붙임 (복제본은 보조기기에서 숨김)
  const tpl = strip.innerHTML;
  strip.insertAdjacentHTML('beforeend', tpl);
  [...strip.children].slice(posters.length).forEach((a) => { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; });
  const half = () => strip.children[posters.length].offsetLeft - strip.children[0].offsetLeft;
  const wrap = () => {
    const h = half();
    if (strip.scrollLeft >= h) strip.scrollLeft -= h;
    else if (strip.scrollLeft <= 0) strip.scrollLeft += h;
  };

  // 자동으로 옆으로 흐르기 : 마우스를 올리거나 손으로 만지면 잠시 멈춤
  const SPEED = 40; // px/s
  let hold = false, pauseUntil = 0, pos = 0, lastT = 0;
  strip.addEventListener('pointerenter', () => { hold = true; });
  strip.addEventListener('pointerleave', () => { hold = false; });
  strip.addEventListener('focusin', () => { hold = true; });
  strip.addEventListener('focusout', () => { hold = false; });
  strip.addEventListener('touchstart', () => { pauseUntil = performance.now() + 2500; }, { passive: true });
  strip.addEventListener('scroll', () => { if (Math.abs(strip.scrollLeft - pos) > 2) { pos = strip.scrollLeft; } }, { passive: true });
  const flow = (t) => {
    const dt = Math.min(0.05, (t - (lastT || t)) / 1000); lastT = t;
    if (!still && !hold && t > pauseUntil && !document.hidden) {
      pos += SPEED * dt;
      const h = half();
      if (pos >= h) pos -= h;
      strip.scrollLeft = pos;
    }
    requestAnimationFrame(flow);
  };
  requestAnimationFrame(flow);

  const stepBy = (dir) => {
    const w = strip.firstElementChild.getBoundingClientRect().width + 16;
    pauseUntil = performance.now() + 1500;
    if (dir < 0 && strip.scrollLeft < w * 3) { strip.scrollLeft += half(); pos = strip.scrollLeft; }
    strip.scrollBy({ left: dir * w * 3, behavior: still ? 'auto' : 'smooth' });
    setTimeout(() => { wrap(); pos = strip.scrollLeft; }, 900);
  };
  document.getElementById('prev').addEventListener('click', () => stepBy(-1));
  document.getElementById('next').addEventListener('click', () => stepBy(1));
  strip.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); }
  });
}
