(function () {
  'use strict';

  /* ---------- Translations ---------- */
  var I18N = {
    cs: {
      demo_bar: 'Ukázkový návrh webu pro Red Dragon Tattoo. Texty, ceny a fotky jsou orientační.',
      nav_styles: 'Styly', nav_work: 'Práce', nav_process: 'Jak to probíhá', nav_contact: 'Kontakt',
      cta_book: 'Domluvit konzultaci', cta_styles: 'Naše styly', cta_book_short: 'Domluvit se',
      hero_eyebrow: 'Praha · Jičín',
      hero_title: 'Na detailech<br><em>záleží.</em>',
      hero_lead: 'Tetovací studio ve dvou městech. Přijímáme na objednání, takže se každému věnujeme v klidu a bez spěchu. Konzultaci si domluvíte online za minutu.',
      badge_ig: 'sledujících na Instagramu', badge_studios: 'studia: Praha a Jičín', badge_appt_t: 'Na objednání',
      styles_eyebrow: 'Styly', styles_title: 'Co pro vás uděláme',
      styles_note: 'Ukázkové popisy. Ceny stanovuje studio při konzultaci.', price_consult: 'Cena dle konzultace',
      s1_title: 'Japonské tetování', s1_text: 'Draci, vlny, květy a velké kompozice s čistou linií a sytými barvami.',
      s2_title: 'Malá tetování', s2_text: 'Drobné motivy, písmo a symboly. Často hotovo za jedno sezení.',
      s3_title: 'Rukávy a velké projekty', s3_text: 'Návrh na míru, více sezení a pečlivé plánování celého díla.',
      s4_title: 'Úpravy a cover-up', s4_text: 'Oprava nebo překrytí staršího tetování. Poradíme, co jde a co ne.',
      work_eyebrow: 'Galerie', work_title: 'Naše práce',
      work_note: 'Ukázkové fotky. Na web přijdou skutečné práce studia.',
      proc_eyebrow: 'Jak to probíhá', proc_title: 'Od nápadu k hotovému tetování',
      p1_t: 'Konzultace', p1_p: 'Domluvíte si termín online a popíšete, co chcete. Žádné dohadování po zprávách.',
      p2_t: 'Návrh', p2_p: 'Společně doladíme motiv, velikost a umístění, abyste věděli, co vás čeká.',
      p3_t: 'Sezení', p3_p: 'Tetování v klidu a hygienicky. Na konci dostanete pokyny, jak se o ně starat.',
      p4_t: 'Hojení', p4_p: 'Péče krok za krokem, aby tetování zůstalo ostré a barvy čisté.',
      book_eyebrow: 'Objednávka', book_title: 'Domluvte si konzultaci',
      book_note: 'Ukázka. V ostré verzi se žádost uloží do kalendáře studia a přijde vám potvrzení.',
      f_studio: 'Studio', studio_praha: 'Praha (Nusle)', studio_jicin: 'Jičín',
      f_style: 'Styl', style_other: 'Jiné / nevím',
      f_date: 'Datum konzultace', f_time: 'Čas',
      f_idea: 'Co si představujete (nepovinné)', f_idea_ph: 'Motiv, velikost, místo na těle',
      f_name: 'Jméno', f_phone: 'Telefon', f_submit: 'Odeslat žádost',
      f_pick_date: 'Nejdřív vyberte datum.', f_closed: 'V neděli nekonzultujeme. Vyberte jiný den.',
      f_err: 'Vyplňte prosím datum, čas, jméno a telefon.',
      ok_title: 'Žádost odeslána (ukázka)',
      ok_summary: '{name}, konzultace ({studio}, {style}): {date} v {time}.',
      ok_note: 'Tak by vypadalo potvrzení pro vašeho klienta.', ok_again: 'Zkusit znovu',
      c_eyebrow: 'Kontakt', c_title: 'Najdete nás v Praze a Jičíně',
      c_addr: 'Praha', c_phone: 'Telefon', c_map: 'Otevřít v mapách',
      c_note_eyebrow: 'Jen na objednání',
      c_note: 'Klienty přijímáme výhradně po předchozí domluvě. Vyplňte krátký formulář výše a ozveme se vám s volným termínem.',
      foot_demo: 'Ukázkový návrh webu',
      pkg_btn: 'Co je v balíčku', pkg_title: 'Co dostanete s vlastním webem',
      pkg_1: 'Web v češtině a angličtině', pkg_2: 'Online konzultace 24/7 s volnými termíny',
      pkg_3: 'Galerie prací, styly a mapa', pkg_4: 'Google profil: klienti vás najdou přes vyhledávání',
      pkg_5: 'Funguje skvěle na mobilu', pkg_6: 'Vlastní doména a hosting', pkg_7: 'Úpravy textů a galerie na požádání'
    },
    en: {
      demo_bar: 'Demo website concept for Red Dragon Tattoo. Texts, prices and photos are placeholders.',
      nav_styles: 'Styles', nav_work: 'Work', nav_process: 'How it works', nav_contact: 'Contact',
      cta_book: 'Book a consultation', cta_styles: 'Our styles', cta_book_short: 'Book now',
      hero_eyebrow: 'Prague · Jičín',
      hero_title: 'Details<br><em>matter.</em>',
      hero_lead: 'A tattoo studio in two cities. We work by appointment, so every client gets calm, unhurried attention. Book a consultation online in a minute.',
      badge_ig: 'Instagram followers', badge_studios: 'studios: Prague and Jičín', badge_appt_t: 'By appointment',
      styles_eyebrow: 'Styles', styles_title: 'What we do',
      styles_note: 'Sample descriptions. Prices are set by the studio at the consultation.', price_consult: 'Price at consultation',
      s1_title: 'Japanese tattoo', s1_text: 'Dragons, waves, flowers and large compositions with clean lines and rich colour.',
      s2_title: 'Small tattoos', s2_text: 'Small motifs, lettering and symbols. Often done in a single session.',
      s3_title: 'Sleeves and large projects', s3_text: 'Custom design, several sessions and careful planning of the whole piece.',
      s4_title: 'Touch-ups and cover-ups', s4_text: 'Repair or cover an older tattoo. We will tell you what is possible and what is not.',
      work_eyebrow: 'Gallery', work_title: 'Our work',
      work_note: 'Sample photos. The studio’s real work goes here.',
      proc_eyebrow: 'How it works', proc_title: 'From idea to finished tattoo',
      p1_t: 'Consultation', p1_p: 'Pick a time online and describe what you want. No back-and-forth in messages.',
      p2_t: 'Design', p2_p: 'Together we refine the motif, size and placement, so you know what to expect.',
      p3_t: 'Session', p3_p: 'Tattooing in a calm, hygienic setting. You leave with aftercare instructions.',
      p4_t: 'Healing', p4_p: 'Step-by-step care so the tattoo stays sharp and the colours stay clean.',
      book_eyebrow: 'Booking', book_title: 'Book a consultation',
      book_note: 'Demo. In the live version the request goes to the studio calendar and you receive a confirmation.',
      f_studio: 'Studio', studio_praha: 'Prague (Nusle)', studio_jicin: 'Jičín',
      f_style: 'Style', style_other: 'Other / not sure',
      f_date: 'Consultation date', f_time: 'Time',
      f_idea: 'What do you have in mind (optional)', f_idea_ph: 'Motif, size, place on the body',
      f_name: 'Name', f_phone: 'Phone', f_submit: 'Send request',
      f_pick_date: 'Pick a date first.', f_closed: 'No consultations on Sundays. Please pick another day.',
      f_err: 'Please fill in the date, time, name and phone.',
      ok_title: 'Request sent (demo)',
      ok_summary: '{name}, consultation ({studio}, {style}): {date} at {time}.',
      ok_note: 'This is what the confirmation would look like for your client.', ok_again: 'Try again',
      c_eyebrow: 'Contact', c_title: 'Find us in Prague and Jičín',
      c_addr: 'Prague', c_phone: 'Phone', c_map: 'Open in maps',
      c_note_eyebrow: 'By appointment only',
      c_note: 'We see clients by prior arrangement only. Fill in the short form above and we will get back to you with a free slot.',
      foot_demo: 'Demo website concept',
      pkg_btn: 'What’s in the package', pkg_title: 'What you get with your own website',
      pkg_1: 'Website in Czech and English', pkg_2: 'Online consultations 24/7 with free slots',
      pkg_3: 'Work gallery, styles and a map', pkg_4: 'Google profile: clients find you in search',
      pkg_5: 'Works great on mobile', pkg_6: 'Your own domain and hosting', pkg_7: 'Text and gallery edits on request'
    }
  };

  var DATE_LOCALE = { cs: 'cs-CZ', en: 'en-GB' };
  var lang = 'cs';
  var t = function (key) { return (I18N[lang] && I18N[lang][key]) || I18N.cs[key] || key; };

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === next);
    });
    renderSlots();
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ---------- Booking ---------- */
  var form = document.getElementById('bookForm');
  var dateInput = document.getElementById('fDate');
  var slotsEl = document.getElementById('slots');
  var studioEl = document.getElementById('fStudio');
  var styleEl = document.getElementById('fStyle');
  var errorEl = document.getElementById('formError');
  var successEl = document.getElementById('success');
  var selectedTime = '';

  var iso = function (d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  dateInput.min = iso(new Date());

  // Deterministic "taken" slots so the demo looks real but is stable
  function takenFor(dateStr, time) {
    var s = 0, str = dateStr + time + studioEl.value;
    for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 97;
    return s % 4 === 0;
  }

  function renderSlots() {
    slotsEl.innerHTML = '';
    var val = dateInput.value;
    if (!val) {
      slotsEl.innerHTML = '<span class="slots-empty">' + t('f_pick_date') + '</span>';
      return;
    }
    var d = new Date(val + 'T12:00:00');
    if (d.getDay() === 0) {
      slotsEl.innerHTML = '<span class="slots-empty">' + t('f_closed') + '</span>';
      selectedTime = '';
      return;
    }
    ['12:00', '13:30', '15:00', '16:30', '18:00'].forEach(function (time) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot' + (time === selectedTime ? ' selected' : '');
      b.textContent = time;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', time === selectedTime ? 'true' : 'false');
      if (takenFor(val, time)) { b.disabled = true; }
      b.addEventListener('click', function () { selectedTime = time; renderSlots(); });
      slotsEl.appendChild(b);
    });
  }
  dateInput.addEventListener('change', function () { selectedTime = ''; renderSlots(); });
  studioEl.addEventListener('change', function () { selectedTime = ''; renderSlots(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fName').value.trim();
    var phone = document.getElementById('fPhone').value.trim();
    if (!dateInput.value || !selectedTime || !name || !phone) {
      errorEl.textContent = t('f_err');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;
    var dateText = new Date(dateInput.value + 'T12:00:00').toLocaleDateString(DATE_LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long' });
    document.getElementById('okSummary').textContent = t('ok_summary')
      .replace('{name}', name)
      .replace('{studio}', studioEl.options[studioEl.selectedIndex].textContent)
      .replace('{style}', styleEl.options[styleEl.selectedIndex].textContent)
      .replace('{date}', dateText)
      .replace('{time}', selectedTime);
    form.hidden = true;
    successEl.hidden = false;
  });

  document.getElementById('okAgain').addEventListener('click', function () {
    form.reset();
    selectedTime = '';
    renderSlots();
    successEl.hidden = true;
    form.hidden = false;
  });

  // "Domluvit se" on a style card pre-selects that style
  document.querySelectorAll('[data-style]').forEach(function (a) {
    a.addEventListener('click', function () { styleEl.value = a.getAttribute('data-style'); });
  });

  /* ---------- Package drawer ---------- */
  var pkg = document.getElementById('pkg');
  var pkgToggle = document.getElementById('pkgToggle');
  function setPkg(open) {
    pkg.hidden = !open;
    pkgToggle.setAttribute('aria-expanded', String(open));
  }
  pkgToggle.addEventListener('click', function () { setPkg(pkg.hidden); });
  document.getElementById('pkgClose').addEventListener('click', function () { setPkg(false); });

  applyLang('cs');
})();
