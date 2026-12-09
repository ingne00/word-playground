// ?lang=en 이면 작품 페이지의 문구를 영어로 바꾼다. 그리기 코드는 window.LANG_EN 을 보고 캔버스 글자만 바꾼다.
(function () {
  const en = new URLSearchParams(location.search).get('lang') === 'en';
  window.LANG_EN = en;
  if (!en) return;
  document.documentElement.lang = 'en';
  const page = location.pathname.split('/').pop() || 'index.html';
  const T = {
    'garden.html': {
      title: 'Word Garden', no: '01 · Garden',
      lead: 'Plant a word and it grows a tree of its own.<br>The same word always grows the same tree.',
      buttons: ['Plant'], ph: 'e.g. 별, 바다, 고양이',
      legend: 'The word decides the season, the angle of the branches and how often they split. The tree grows layer by layer from the trunk, and the leaves come last.',
    },
    'musicbox.html': {
      title: 'Word Music Box', no: '02 · Music box',
      lead: 'Type a sentence and each Hangul syllable becomes a note.<br>The vowel sets the pitch, the first consonant the touch, the final consonant the length.',
      buttons: ['Play', 'Stop'], ph: 'e.g. 오늘도 수고했어',
      legend: '<b>Vowel</b> ㅏ·ㅑ·ㅣ ring high and bright, ㅓ·ㅗ sit in the middle, ㅜ·ㅡ ring low.<br><b>First consonant</b> tense ones (ㄲㄸㅃㅆㅉ) strike hard, aspirated ones (ㅊㅋㅌㅍㅎ) sound sharp, silent ㅇ is softest.<br><b>Final consonant</b> makes the note longer; ㄴ·ㄹ·ㅁ·ㅇ linger longest. A space is a rest.',
    },
    'stars.html': {
      title: 'Word Constellations', no: '03 · Stars',
      lead: 'Each syllable becomes a star,<br>and the stars of one word join into a constellation.',
      buttons: ['Launch'], ph: 'e.g. 오늘도 수고했어',
      legend: '<b>Vowel</b> height of the star (ㅏ·ㅣ high, ㅜ·ㅡ low) · <b>Final consonant</b> brightness (ㄴ·ㄹ·ㅁ·ㅇ brightest)<br><b>First consonant</b> starlight: tense is gold, aspirated is blue, silent ㅇ is pink. Each space starts a new constellation.',
    },
    'bojagi.html': {
      title: 'Word Bojagi', no: '04 · Bojagi',
      lead: 'Each syllable becomes a scrap of cloth, sewn into one bojagi,<br>the Korean patchwork wrapping cloth.',
      buttons: ['Sew'], ph: 'e.g. 오늘도 수고했어',
      legend: '<b>Vowel</b> colour of the cloth · <b>Final consonant</b> size of the patch (ㄴ·ㄹ·ㅁ·ㅇ largest)<br><b>First consonant</b> pattern: tense is dotted, aspirated is striped, silent ㅇ is a circle.',
    },
    'poster.html': {
      title: 'One Sheet', no: '05 · One sheet',
      lead: 'Gather the tree, the tune, the stars and the bojagi of one word<br>into a single picture you can save.',
      buttons: ['Make'], ph: 'e.g. 사랑해',
      legend: 'The four pieces are loaded out of sight, and the last frame each one draws is copied onto one sheet.<br>The saved picture is 1080 × 1350, the portrait size Instagram uses.',
    },
    'seal.html': {
      title: 'Word Seal', no: '06 · Seal',
      lead: 'Type a name or a word and it is carved into a seal stamp.<br>The same word always makes the same seal.',
      buttons: ['Stamp'], ph: 'e.g. 홍길동, 바다',
      legend: 'As on old seals, the characters read <b>down the right column first</b>, then the left. Three syllables get a fourth, 印 (seal), to fill the square.<br><b>Final consonants</b> set the border width, <b>tense and aspirated consonants</b> add wear, and the <b>vowels</b> set the tilt.',
    },
    'duet.html': {
      title: 'Word Duet', no: '07 · Duet',
      lead: 'Two names, or two lines spoken to each other, sing at the same time.<br>The upper voice sings as in the music box; the lower voice sings an octave below.',
      buttons: [], ph: '',
      legend: 'The rules are the same as in the <a href="musicbox.html?lang=en">music box</a>: the vowel sets the pitch, the first consonant the touch, the final consonant the length.<br>Only the five notes of the pentatonic scale are used, so the two voices never clash.',
    },
    'chimes.html': {
      title: 'Word Chimes', no: '09 · Chimes',
      lead: 'Each syllable becomes one metal rod hanging from the eaves.<br>Brush them with a finger or the mouse, or let the wind blow.',
      buttons: ['Hang'], ph: 'e.g. 바람이 분다',
      legend: 'The <b>vowel</b> sets the length and pitch of the rod: the shorter, the higher (the same five notes as the music box).<br>No <b>final consonant</b> rings clear and short, ㄴ·ㄹ·ㅁ·ㅇ ring long, any other sounds dull. <b>Tense and aspirated consonants</b> make the metal brighter.',
    },
    'kite.html': {
      title: 'Word Kite', no: '10 · Kite',
      lead: 'The syllables colour a Korean shield kite, one part at a time.<br>The same word always flies the same kite.',
      buttons: ['Fly'], ph: 'e.g. 설날',
      legend: 'From the first syllable on, they colour the <b>crown · head band · ears · waist band · skirt · hole rim</b>. Parts left over stay plain white paper.<br>The <b>vowel</b> sets the colour, the <b>final consonant</b> how much is painted, and <b>tense or aspirated consonants</b> add stripes. Every syllable past the sixth makes the wind stronger.',
    },
    'sansu.html': {
      title: 'Word Landscape', no: '08 · Landscape',
      lead: 'Each syllable becomes one ridge of mountains.<br>The first syllable is the farthest ridge, the last one the nearest.',
      buttons: ['Paint'], ph: 'e.g. 봄날은 간다',
      legend: 'The <b>vowel</b> sets the height of the mountain (ㅣ highest, ㅡ lowest). No <b>final consonant</b> gives a rounded hill, ㄴ·ㄹ·ㅁ·ㅇ a gentle one, any other a rocky one.<br><b>Tense and aspirated consonants</b> sharpen the peak and add rock texture. A final <b>ㅇ</b> brings out the moon; otherwise the sun rises. Every <b>space</b> sends a bird across the sky.',
    },
  }[page];
  if (!T) return;
  const $ = s => document.querySelector(s);
  document.title = T.title;
  $('.brand').lastChild.textContent = 'Word Playground';
  $('.brand').href = 'en/index.html';
  const names = { 'garden.html': 'Garden', 'musicbox.html': 'Music box', 'duet.html': 'Duet', 'chimes.html': 'Chimes', 'stars.html': 'Stars', 'bojagi.html': 'Bojagi', 'seal.html': 'Seal', 'sansu.html': 'Landscape', 'kite.html': 'Kite', 'poster.html': 'One sheet', 'log.html': 'Log' };
  document.querySelectorAll('.nav a').forEach(a => {
    const h = a.getAttribute('href');
    a.textContent = names[h] || a.textContent;
    a.href = h === 'log.html' ? 'en/log.html' : h + '?lang=en';
  });
  $('.page-head .no').textContent = T.no;
  $('.page-head h1').textContent = T.title;
  $('.page-head p').innerHTML = T.lead;
  document.querySelectorAll('.word-form button').forEach((b, i) => { if (T.buttons[i]) b.textContent = T.buttons[i]; });
  const input = $('.word-form input');
  if (input) input.placeholder = T.ph;
  if (input) input.setAttribute('aria-label', 'Words to turn into ' + T.title.replace('Word ', '').toLowerCase());
  $('.legend').innerHTML = T.legend;
})();
