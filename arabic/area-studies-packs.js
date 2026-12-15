(function () {
  'use strict';
  // Packs are OFF by default. The ids the user turned on are stored here.
  var KEY = 'as2-packs-on';
  function on() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }

  var TF = [
    ['T','Operation Desert Shield came at the direct request of King Fahd of Saudi Arabia.'],
    ['F','The ground campaign of Desert Storm lasted approximately 4 weeks.'],
    ['T','Iraq set 732 Kuwaiti oil wells on fire as it retreated during Desert Storm.'],
    ['F','Saddam Hussein would have controlled 35% of world oil by taking Kuwait and Saudi Arabia.'],
    ['T','UN Resolution 678 authorized "all necessary means" to remove Iraq from Kuwait.'],
    ['T','The 1973 war started on Yom Kippur as a deliberate surprise tactic against Israel.'],
    ['T','Arab OPEC members imposed an oil embargo on the US and Netherlands for supporting Israel in 1973.'],
    ['T','The Camp David Accords (1978) were a direct result of the diplomatic process that followed the 1973 war.'],
    ['F','Egypt and Syria permanently recaptured the Sinai and Golan Heights in 1973.'],
    ['F','The historical border between Saudi Arabia and Yemen has always been clearly defined.'],
    ['T','One cause of the Saudi-Yemen dispute is disputed ownership of three islands in the Red Sea.'],
    ['F','The Taif Treaty of 1934 permanently resolved the Saudi-Yemen border dispute.'],
    ['T','Political instability in Yemen contributed to worsening the border situation with Saudi Arabia.'],
    ['T','The Gaza Strip is bordered by Israel to the north and east, and Egypt to the south.'],
    ['T','The Rafah Crossing bypasses Israel: it is the only Gaza-Egypt passage not going through Israeli territory.'],
    ['F','The Green Line is the permanent internationally recognized border between Israel and Palestine.'],
    ['T','UN Resolutions 242 and 383 form the basis of the "Land for Peace" principle.'],
    ['F','The Palestinian Authority controls the Gaza Strip.'],
    ['T','More than 50 cargo ships pass through the Suez Canal every day.'],
    ['T','Approximately 20% of the world\'s oil passes through the Strait of Hormuz.'],
    ['F','The Suez Canal connects the Mediterranean Sea to the Persian Gulf.'],
    ['T','Iran has maritime control over the Strait of Hormuz.'],
    ['F','All Gulf countries have pipeline alternatives to the Strait of Hormuz.'],
    ['T','Saudi Arabia is ranked #1 by the ITU in the Arab world for cybersecurity readiness.'],
    ['T','The 2012 Shamoon virus attacked Saudi Aramco and destroyed over 30,000 computers.'],
    ['T','The Syrian Electronic Army conducts pro-government offensive cyber operations against opposition media.'],
    ['F','Iraq has well-funded and technically advanced cybersecurity infrastructure.'],
    ['F','Y-CERT is Saudi Arabia\'s cybersecurity response team.'],
    ['T','The primary goal of Arab nationalism is to end Western influence in the Arab world.'],
    ['T','The 1967 Six-Day War was a decisive blow to the credibility of Arab nationalism.'],
    ['F','Arab nationalism became stronger and more unified after the Arab Spring.'],
    ['T','The Ba\'ath Party was a secular Arab socialist movement, not an Islamist one.'],
    ['T','Gulf monarchies never fully embraced Pan-Arabism because it threatened their dynastic legitimacy.'],
    ['T','Saudi Arabia\'s king can intervene in judicial matters via royal decrees despite the constitution declaring judicial independence.'],
    ['T','Syria\'s SSSC (1968) accepted hearsay as evidence and allowed no procedural appeals.'],
    ['T','The UAE is rated the cleanest Arab country by Transparency International.'],
    ['T','Yemen\'s judges are appointed and removed by the executive branch.'],
    ['F','Egypt\'s Emergency Law was in effect from 1970 to 2005.'],
    ['T','~95% of Syrian judges were Ba\'ath Party members as of 2010, per the US State Department.'],
    ['T','Saudi Arabia spends 8.8% of GDP on education, nearly double the global average of 4.6%.'],
    ['F','In Syria, students choose general vs. technical track based on their own interests.'],
    ['T','Egypt was the first Arab nation to have its own satellite (Nilesat 101).'],
    ['T','Saudi Arabia opened its first cinema in April 2018 after a 35-year ban.'],
    ['F','In Saudi Arabia, kindergarten attendance is required before Grade 1.'],
    ['T','In Iraqi weddings, the nafnoof is the engagement outfit purchased by the bride-to-be.'],
    ['T','In Yemeni women\'s celebrations, Day 3 (Henna Day) involves a green dress.'],
    ['F','Palestinian brides wear jewel-toned dresses at weddings.'],
    ['T','Saudi Arabia\'s Shawfa ceremony requires mutual agreement from both bride and groom before the wedding proceeds.'],
    ['T','In Saudi Arabia, the Ghumra is a women-only henna party.'],
    ['F','In Iraqi weddings, the nafnoof is worn by the groom.'],
    ['F','All neighboring Arab countries formally recognize Palestinians as legal refugees.'],
    ['T','Iraq has experienced a significant brain drain as skilled workers left the country.'],
    ['T','Undocumented workers in Saudi Arabia are not protected by the same labor laws as documented workers.'],
    ['F','The largest host of Syrian refugees is Jordan.']
  ];

  var FB = [
    ['Saudi Arabia severed diplomatic ties with Iran in ___ after its embassy was attacked.','2016',['2016']],
    ['The 2023 Saudi-Iran normalization was brokered by ___.','China',['China']],
    ['Iran backs the ___ rebel group in Yemen\'s civil war.','Houthi',['Houthi','Houthis']],
    ['Saudi Arabia sent troops into Bahrain in 2011 through which organization?','GCC',['GCC','Gulf Cooperation Council']],
    ['The Suez Canal carries approximately ___% of world trade volume.','10%',['10%','10']],
    ['Approximately ___% of world\'s oil passes through the Strait of Hormuz.','20%',['20%','20']],
    ['Jeddah Islamic Port handles ___% of Saudi Arabia\'s sea imports.','65%',['65%','65']],
    ['Morocco is the 3rd largest producer in the world of ___.','Phosphates',['Phosphates','Phosphate']],
    ['Dubai aims to be the business hub of ___ Asia.','Western',['Western']],
    ['The 1973 oil embargo targeted the US and ___.','Netherlands',['Netherlands','The Netherlands','Holland']],
    ['Saudi Arabia joined the WTO in December ___.','2005',['2005']],
    ['Saudi Arabia\'s "The Line" is located in ___ province and is ___ km long.','Tabuk / 170 km',['Tabuk / 170 km','Tabuk 170','Tabuk, 170 km']],
    ['The 2012 virus that attacked Saudi Aramco was called ___.','Shamoon',['Shamoon']],
    ['The UAE established the world\'s first Ministry of ___ in 2017.','Artificial Intelligence (AI)',['Artificial Intelligence (AI)','Artificial Intelligence','AI']],
    ['The Takkom AI system reduced accident deaths by ___% over 5 years.','50%',['50%','50']],
    ['Syria\'s internet penetration rate (2021) was approximately ___%.','28%',['28%','28']],
    ['Labor unions are completely ___ in Saudi Arabia.','Illegal / prohibited',['Illegal / prohibited','Illegal','Prohibited']],
    ['Workers in Saudi Arabia can only participate in company-level ___ controlled by management.','Councils',['Councils','Council']],
    ['Egyptian unions played a key role in the ___ revolution.','2011',['2011']],
    ['Syria\'s only permitted trade union is directly controlled by the ___ Party.','Ba\'ath',['Ba\'ath','Baath']],
    ['The Kafala (sponsorship) system ties migrant workers\' legal status to their ___.','Employer',['Employer','Sponsor']]
  ];

  var PACKS = [
    { id: 'core', name: 'AI-generated module quizzes (M1\u2013M11)', by: '', note: 'Original module question bank' },
    {
      id: 'rs5-area-studies-s2',
      name: 'Area Studies Test Semester 2',
      by: 'river_swartz5',
      url: 'https://quizlet.com/user/river_swartz5/sets',
      note: 'Quizlet set by river_swartz5 (' + (TF.length + FB.length) + ' questions)',
      mod: {
        id: 'rs5-s2', n: 'RS5', t: 'Area Studies Test Semester 2', s: 'Quizlet pack by river_swartz5', pack: true,
        mc: TF.map(function (c) { var t = c[0] === 'T'; return [c[1], t ? 'True' : 'False', t ? 'False' : 'True']; }),
        fb: FB
      }
    }
  ];

  // Fill-in-the-blank questions become multiple choice: same prompt and answer, plus 3 wrong options.
  function convertFb(mods) {
    var cls = function (a) { a = String(a); return /^\d{4}$/.test(a) ? 'y' : /^\d+%$/.test(a) ? 'p' : /^\d+$/.test(a) ? 'n' : 't'; };
    var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    var pool = { y: [], p: [], n: [], t: [] }, all = [];
    mods.forEach(function (m) { (m.fb || []).forEach(function (x) { var a = String(x[1]); if (all.indexOf(a) < 0) { all.push(a); pool[cls(a)].push(a); } }); });
    mods.forEach(function (m) {
      if (!m.fb || !m.fb.length) return;
      m.fb.forEach(function (x) {
        var ans = String(x[1]), c = cls(ans), opts = [];
        var bad = [ans].concat(x[2] || []).map(function (v) { return String(v).toLowerCase(); });
        var add = function (v) { v = String(v); if (opts.length < 3 && bad.indexOf(v.toLowerCase()) < 0 && opts.indexOf(v) < 0) opts.push(v); };
        var n = parseInt(ans, 10);
        if (c === 'y') shuf([n - 1, n + 1, n - 2, n + 2, n - 3, n + 3, n - 5, n + 5]).forEach(add);
        if (c === 'p') shuf([n - 5, n + 5, n - 10, n + 10, n * 2]).filter(function (v) { return v > 0 && v <= 100; }).forEach(function (v) { add(v + '%'); });
        if (c === 'n') shuf([n - 1, n + 1, n + 2, n * 2, n + 10]).filter(function (v) { return v > 0; }).forEach(add);
        shuf(pool[c]).forEach(add);
        shuf(all).forEach(add);
        m.mc.push([x[0], ans].concat(opts));
      });
      m.fb = [];
    });
  }

  // Which pack ids are on (nothing is on by default).
  function onIds() { return on(); }
  function allIds() { return (window.AS2_PACKS || PACKS).map(function (p) { return p.id; }); }
  function offIds() { var o = onIds(); return allIds().filter(function (id) { return o.indexOf(id) < 0; }); }

  // The page that lists the briefs, and any direct link to a single module quiz, need every module available.
  // Only the general quiz (module=all) is limited to the packs that are switched on.
  var sp = '';
  try { sp = new URLSearchParams(location.search).get('module') || ''; } catch (e) {}
  var everything = !!document.getElementById('mods') || (sp !== '' && sp !== 'all');

  var core = window.AS2 || [];
  convertFb(core.concat(PACKS.filter(function (p) { return p.mod; }).map(function (p) { return p.mod; })));
  var chosen = onIds();
  var out = ((everything || chosen.indexOf('core') >= 0) ? core : []).concat(
    PACKS.filter(function (p) { return p.mod && (everything || chosen.indexOf(p.id) >= 0); }).map(function (p) { return p.mod; })
  );

  window.AS2_CORE = core;
  window.AS2 = out;
  window.AS2_PACKS = PACKS;
  // as2Off: ids that are currently off (used for the chips). as2PackOff: used when loading packs, empty when everything is loaded.
  window.as2Off = offIds;
  window.as2PackOff = function () { return everything ? [] : offIds(); };
  window.as2SetPack = function (id, turnOn) {
    var cur = onIds().filter(function (x) { return x !== id; });
    if (turnOn) cur.push(id);
    try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch (e) {}
  };
})();
