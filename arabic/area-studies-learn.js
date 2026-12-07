(() => {
  'use strict';
  const mods = document.getElementById('mods');
  if (!mods) return;

  // Study notes per module, written from the same research as the question bank (not from course materials).
  const L = {
    M1: {
      intro: 'How Arab societies learn, get their news and organized in 2011: schools, satellite TV and social media, and the Arab Spring they helped fuel.',
      stats: [['1996', 'Al Jazeera launches'], ['Dec 2010', 'Arab Spring begins'], ['Feb 11, 2011', 'Mubarak resigns']],
      sections: [
        { t: 'Arab media', items: [
          'Al Jazeera, a Qatar-based satellite channel launched in 1996 in Doha, ended state monopolies on Arab broadcasting.',
          'Historically, many Arab newspapers and broadcasters were created or subsidized by the state.',
          'After 2011, state media often became less relevant as social media and satellite news took over.',
          'In one poll, about nine in ten Egyptians and Tunisians said they used Facebook to organize protests and spread awareness.'
        ] },
        { t: 'Arab Spring timeline', items: [
          'Dec 2010: Tunisian street vendor Mohamed Bouazizi sets himself on fire in Sidi Bouzid, and protests spread.',
          'Jan 14, 2011: Tunisia\'s President Ben Ali flees to Saudi Arabia.',
          'Jan 25 to Feb 11, 2011: Egyptians gather in Tahrir Square, Cairo, and Hosni Mubarak resigns on Feb 11.',
          '2011: Libya\'s Muammar Gaddafi is overthrown after a civil war and foreign military intervention.',
          '2011: Yemen\'s Ali Abdullah Saleh steps down.',
          'Mar 2011: Saudi Arabia sends troops into Bahrain, and protests against Syria\'s government begin a path to full-scale civil war.',
          'Tunisia is most often called the relative success story.'
        ] },
        { t: 'Education', items: [
          'Outside the oil-rich Gulf, overcrowded classrooms are commonly reported.',
          'Critics say rote learning remains central in many school systems.',
          'Saudi Arabia and the UAE are often cited as recent reform bright spots.',
          'UNESCO says conflict and displacement disrupt schooling in many Arab States.'
        ] }
      ],
      terms: [['Rote learning', '', 'Teaching by memorization'], ['Facebook generation', '', 'Nickname for young Egyptian activists in 2011']]
    },
    M2: {
      intro: 'Hospitality, holidays, dress and dance across the Gulf, the Levant and North Africa.',
      stats: [['2015', 'UNESCO lists the majlis'], ['3+', 'rounds of mint tea'], ['4', 'majlis countries']],
      sections: [
        { t: 'Hospitality', items: [
          'Majlis literally means a place of sitting. In 2015 UNESCO inscribed the majlis tradition of the UAE, Saudi Arabia, Oman and Qatar.',
          'Arab coffee (qahwa) is poured from a dallah, often with dates as a sign of welcome.',
          'Gently shaking your cup tells the host you have had enough.',
          'Levantine hosts show hospitality by preparing far more food than needed.',
          'North African hospitality centers on ceremonial mint tea, and guests are customarily offered at least three rounds.'
        ] },
        { t: 'Holidays and food', items: [
          'Eid al-Fitr marks the end of Ramadan.',
          'Iftar is the meal that breaks the fast at sunset. Suhoor is the pre-dawn meal before fasting.',
          'Bukhoor (incense) is burned to welcome guests.',
          'Falconry is a UNESCO-recognized tradition strongly associated with the Gulf.'
        ] },
        { t: 'Dress, dance and regions', items: [
          'Many Gulf men wear the thobe (dishdasha), a long robe, with a ghutra or keffiyeh headscarf.',
          'The abaya is the women\'s cloak. The djellaba is a long hooded robe of North Africa.',
          'Dabke is the folk line dance of the Levant. Other dances: tanoura, ardah, raqs sharqi.',
          'The Maghreb includes Morocco, Algeria and Tunisia. The Levant includes Lebanon, Syria and Jordan.',
          'The Amazigh (Berber) are the indigenous people of North Africa.'
        ] }
      ],
      terms: [['Majlis', 'مجلس', 'Place of sitting; gathering room'], ['Qahwa', 'قهوة', 'Arab coffee'], ['Dallah', 'دلة', 'Traditional coffee pot'], ['Finjaan', 'فنجان', 'Small coffee cup'], ['Bukhoor', 'بخور', 'Incense'], ['Iftar', 'إفطار', 'Meal that breaks the fast'], ['Suhoor', 'سحور', 'Pre-dawn meal'], ['Thobe', 'ثوب', 'Long robe'], ['Dabke', 'دبكة', 'Levantine line dance']]
    },
    M3: {
      intro: 'Young populations, jobs, gender, migration and refugees across the Arab region.',
      stats: [['65%+', 'under age 30'], ['2018', 'Saudi women allowed to drive'], ['1956', 'Tunisia\'s Personal Status Code']],
      sections: [
        { t: 'Youth and work', items: [
          'More than 65 percent of people in the region are under 30 (Arab Barometer). A youth bulge means a large share of the population is young.',
          'In 2022 about one third of 15-24-year-olds not in school or training were reported jobless.',
          'Wasta, using personal connections to get jobs or services, shapes hiring.',
          'Saudization and Emiratization aim to employ more citizens in the private sector.',
          'Brain drain is the emigration of skilled and educated people.'
        ] },
        { t: 'Women and family law', items: [
          'Women\'s labor force participation is among the lowest in the world.',
          'Saudi Arabia allowed women to drive in 2018.',
          'Tunisia\'s 1956 Personal Status Code banned polygamy.',
          'Morocco reformed its family code, the Moudawana, in 2004.'
        ] },
        { t: 'Migration and refugees', items: [
          'Under the kafala system, a migrant worker\'s legal status is tied to a sponsoring employer. It is most associated with the Gulf.',
          'The Zaatari refugee camp is in Jordan. Lebanon has hosted the most refugees per capita.',
          'UNRWA is the UN agency that serves Palestinian refugees.',
          'Water scarcity is acute across much of the Arab world. Bahrain\'s majority population is Shi\'a Muslim.',
          'Lebanon\'s currency collapsed in an economic crisis that began in 2019. Cairo is the largest city in the Arab world.'
        ] }
      ],
      terms: [['Wasta', 'واسطة', 'Using connections for jobs or services'], ['Kafala', 'كفالة', 'Employer sponsorship system for migrant workers'], ['Youth bulge', '', 'Large share of young people'], ['Brain drain', '', 'Skilled people emigrating']]
    },
    M4: {
      intro: 'Why Arabic is really two languages in one: formal Arabic for writing and news, and regional dialects for daily life.',
      stats: [['1959', 'Ferguson names diglossia'], ['400M+', 'Arabic speakers'], ['2011', 'Tamazight official in Morocco']],
      sections: [
        { t: 'Diglossia', items: [
          'Charles Ferguson introduced the term diglossia in 1959. His study also covered Haitian Creole.',
          'Modern Standard Arabic (MSA) is the High (H) form, learned through formal schooling and used in news broadcasts.',
          'Regional dialects are the Low (L) forms. Ferguson noted educated Arabs often claim they never use the colloquial.',
          'Classical Arabic is most associated with the Qur\'an.'
        ] },
        { t: 'Dialects and mixing', items: [
          'Egyptian Arabic is widely understood across the region thanks to Egyptian film and television.',
          'Maghrebi is often the hardest dialect group for Eastern Arabs to understand, and French strongly influences the Maghreb.',
          'Code-switching is alternating between varieties or languages in one conversation.',
          'English often serves as a business lingua franca in the expatriate-heavy Gulf.',
          'Tamazight became an official language of Morocco in its 2011 constitution.'
        ] },
        { t: 'Arabizi', items: [
          'Arabizi is Arabic written with Latin letters and numerals.',
          'The numeral 7 commonly stands for ح and 3 for ع.'
        ] }
      ],
      terms: [['Fusha', 'فصحى', 'Eloquent; the standard form'], ['Ammiyya', 'عامية', 'Colloquial variety'], ['Arabizi', 'عربيزي', 'Arabic in Latin letters and numerals'], ['Diglossia', '', 'Formal and informal varieties side by side']]
    },
    M6: {
      intro: 'The Arab League, regional groupings, big countries, borders and rivers.',
      stats: [['22', 'Arab League members'], ['1945', 'League founded, Cairo HQ'], ['6', 'GCC states']],
      sections: [
        { t: 'Organizations and history', items: [
          'The Arab League has 22 members, was founded in 1945 and is headquartered in Cairo.',
          'The Gulf Cooperation Council (GCC) has six states and includes Oman.',
          'The 1916 Sykes-Picot Agreement was a British-French accord to divide Ottoman lands.',
          'Djibouti, in the Horn of Africa, is an Arab League member.'
        ] },
        { t: 'Regions', items: [
          'The Maghreb includes Morocco, Algeria and Tunisia. The Mashriq is the east.',
          'Algeria is the largest Arab country by area. Egypt is the most populous.',
          'Bahrain is the island nation among the GCC states.'
        ] },
        { t: 'Capitals and geography', items: [
          'Capitals: Beirut (Lebanon), Rabat (Morocco), Khartoum (Sudan).',
          'The Nile is Egypt\'s lifeline. Baghdad lies on the Tigris.',
          'The Sahara covers much of North Africa. The Rub\' al Khali (Empty Quarter) is mostly in Saudi Arabia.',
          'Egypt borders both the Mediterranean and the Red Sea.'
        ] }
      ],
      terms: [['Mashriq', 'مشرق', 'The east of the Arab world'], ['Maghreb', 'مغرب', 'The west: Morocco, Algeria, Tunisia'], ['Sykes-Picot', '', '1916 Britain-France plan to divide Ottoman lands']]
    },
    M7: {
      intro: 'The sea lanes, straits, ports and projects that make Arab geography matter to the world economy.',
      stats: [['1869', 'Suez Canal opens'], ['12-15%', 'of global trade via Suez'], ['~30%', 'of seaborne crude via Hormuz (2015)']],
      sections: [
        { t: 'Chokepoints', items: [
          'The Suez Canal links the Red Sea and the Mediterranean. Port Said is at its northern end.',
          'The Strait of Hormuz connects the Persian Gulf and the Gulf of Oman, between Oman and Iran, and is the world\'s most important oil chokepoint.',
          'Bab el-Mandeb means Gate of Tears. It connects the Red Sea with the Gulf of Aden and sits at the Red Sea\'s southern end.',
          'Attacks on Red Sea shipping from Yemen since late 2023 pushed many carriers to reroute via the Cape of Good Hope.'
        ] },
        { t: 'Ports and hubs', items: [
          'Jebel Ali port is in Dubai, UAE. Jeddah is a major Saudi Red Sea port.',
          'Tangier Med port is in Morocco, beside the Strait of Gibraltar.',
          'Dubai and Doha are major aviation hubs.',
          'The SUMED pipeline moves oil from the Red Sea to the Mediterranean across Egypt.',
          'NEOM is a giga-project planned on Saudi Arabia\'s Red Sea coast.'
        ] }
      ],
      terms: [['Bab el-Mandeb', 'باب المندب', 'Gate of Tears'], ['Chokepoint', '', 'Narrow passage that world trade depends on'], ['SUMED', '', 'Egyptian pipeline from the Red Sea to the Mediterranean']]
    },
    M9: {
      intro: 'From the medieval Arab scholars who shaped algebra, optics and medicine to the space and energy projects of today.',
      stats: [['859', 'al-Qarawiyyin founded'], ['2016', 'Saudi Vision 2030 launched'], ['2021', 'Hope Probe reaches Mars']],
      sections: [
        { t: 'Historic contributions', items: [
          'The House of Wisdom was in Baghdad.',
          'Al-Khwarizmi advanced algebra, and his name gave us the word algorithm.',
          'Ibn al-Haytham is best known for optics.',
          'Ibn Sina (Avicenna) wrote The Canon of Medicine. Al-Zahrawi pioneered surgery.',
          'Al-Idrisi is famous for geography and mapmaking.',
          'Fatima al-Fihri founded al-Qarawiyyin in Fez in 859.'
        ] },
        { t: 'Modern innovation', items: [
          'The UAE\'s Hope Probe studies the atmosphere of Mars and arrived in 2021. The Mohammed bin Rashid Space Centre is in Dubai.',
          'Prince Sultan bin Salman Al Saud was the first Arab in space, in 1985.',
          'Barakah in the UAE is the Arab world\'s first nuclear power plant.',
          'Masdar City (Abu Dhabi) focuses on sustainability and clean energy. Morocco\'s Noor Ouarzazate is a solar complex.',
          'Education City in Qatar hosts foreign university branches. KAUST is a research university in Saudi Arabia.',
          'Dubai Internet City is a technology hub. NEOM plans a linear city called The Line.'
        ] }
      ],
      terms: [['Algorithm', '', 'Word derived from al-Khwarizmi\'s name'], ['Canon of Medicine', '', 'Ibn Sina\'s major medical work'], ['Vision 2030', '', 'Saudi Arabia\'s long-term diversification plan']]
    },
    M10: {
      intro: 'Oil, rentier states, sovereign wealth and the push to diversify.',
      stats: [['1960', 'OPEC founded in Baghdad'], ['80-90%', 'of GCC budgets from fossil fuels'], ['~30%', 'of world crude held by the GCC']],
      sections: [
        { t: 'Oil and the state', items: [
          'A rentier state earns most of its revenue from external rents like oil.',
          'OPEC was founded in 1960 in Baghdad.',
          'The Gulf social contract traditionally trades state benefits for political acquiescence.',
          'In Qatar and the UAE, most residents are expatriates.',
          'Algeria is a major natural gas exporter in North Africa.'
        ] },
        { t: 'Wealth funds and diversification', items: [
          'Sovereign wealth funds: PIF (Saudi Arabia), ADIA (Abu Dhabi), QIA (Qatar).',
          'Vision 2030 followed the 2014 oil price collapse.',
          'Economic diversification means reducing dependence on hydrocarbons.',
          'Egypt earns hard currency from Suez Canal revenue. Jordan relies heavily on remittances and aid.'
        ] },
        { t: 'Money and finance', items: [
          'Islamic finance prohibits riba (interest).',
          'Most GCC currencies are pegged to the US dollar.',
          'Egypt\'s currency is the pound and Morocco\'s is the dirham.',
          'The informal economy is work and trade outside formal regulation.'
        ] }
      ],
      terms: [['Rentier state', '', 'Lives mainly on external rents such as oil'], ['Riba', 'ربا', 'Interest, prohibited in Islamic finance'], ['PIF', '', 'Public Investment Fund, Saudi Arabia'], ['Diversification', '', 'Reducing reliance on oil']]
    },
    M11: {
      intro: 'Monarchies, republics and confessional systems, and how power is organized in Arab states.',
      stats: [['7', 'emirates in the UAE'], ['~30 yrs', 'Mubarak\'s rule'], ['Dec 2024', 'Assad\'s rule ends']],
      sections: [
        { t: 'Monarchies', items: [
          'Oman and Saudi Arabia are usually classed as absolute monarchies. Oman\'s ruler is a Sultan.',
          'Jordan is a constitutional monarchy. Morocco\'s king is Commander of the Faithful.',
          'Kuwait\'s head of state is the Emir, and its elected legislature is the National Assembly.',
          'Saudi Arabia\'s Consultative Council is the Majlis ash-Shura.',
          'The UAE is a federation of seven emirates with Abu Dhabi as capital. Qatar\'s emir since 2013 is Tamim bin Hamad Al Thani.'
        ] },
        { t: 'Republics and systems', items: [
          'Lebanon\'s confessional system allocates offices by religious community. Under the National Pact the president is a Maronite Christian.',
          'Iraq is a parliamentary republic. The Ba\'ath Party long ruled Syria, and Iraq until 2003.',
          'Egypt\'s Hosni Mubarak ruled for about 30 years. Mohamed Morsi was removed by the army in July 2013.'
        ] },
        { t: 'After 2011', items: [
          'Tunisia adopted a new constitution in 2014.',
          'After Gaddafi\'s fall, Libya experienced rival governments and conflict.',
          'Yemen\'s civil war began after the Houthi takeover of Sanaa in 2014.',
          'Bashar al-Assad\'s rule in Syria ended in December 2024.'
        ] }
      ],
      terms: [['Confessionalism', '', 'Offices allocated by religious community'], ['Majlis ash-Shura', 'مجلس الشورى', 'Consultative council'], ['Commander of the Faithful', '', 'Religious title of Morocco\'s king']]
    }
  };

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  const style = document.createElement('style');
  style.textContent = `
    .mod{position:relative;}
    .mod > span:nth-child(2){padding-right:96px;}
    .learn-pill{position:absolute;top:14px;right:14px;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px 0 10px;border:0;border-radius:999px;background:var(--pc,#e9ddff);color:var(--opc,#21005d);font-size:.8rem;font-weight:800;}
    .learn-pill:hover{filter:brightness(.96);}
    .learn-pill .material-symbols-rounded{font-size:19px;}
    .lm-back{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;background:rgb(0 0 0 / .55);animation:lm-fade .18s ease;}
    .lm-card{position:relative;display:flex;flex-direction:column;width:min(100%,680px);max-height:min(90dvh,860px);overflow:hidden;border-radius:28px;background:var(--s,#fffbfe);color:var(--ink,#1c1b1f);box-shadow:0 18px 60px rgb(0 0 0 / .4);animation:lm-pop .22s ease;}
    .lm-head{padding:22px 68px 18px 22px;background:var(--pc,#e9ddff);color:var(--opc,#21005d);}
    .lm-eyebrow{margin:0 0 6px;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;}
    .lm-head h2{margin:0;font-size:1.35rem;line-height:1.2;letter-spacing:-.02em;}
    .lm-head p{margin:6px 0 0;font-size:.85rem;opacity:.85;}
    .lm-close{position:absolute;top:12px;right:12px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgb(255 255 255 / .35);color:inherit;}
    .lm-close:hover{background:rgb(255 255 255 / .6);}
    .lm-body{overflow-y:auto;padding:20px 22px 8px;overscroll-behavior:contain;}
    .lm-intro{margin:0 0 16px;font-size:.98rem;line-height:1.6;}
    .lm-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 20px;}
    .lm-stat{padding:12px 8px;border:1px solid var(--ov,#cac4d0);border-radius:16px;background:var(--sl,#f7f2fa);text-align:center;}
    .lm-stat b{display:block;color:var(--p,#6750a4);font-size:1.15rem;line-height:1.2;}
    .lm-stat span{display:block;margin-top:4px;color:var(--v,#49454f);font-size:.72rem;line-height:1.3;}
    .lm-sec{margin:0 0 14px;padding:14px 16px;border-radius:18px;background:var(--sl,#f7f2fa);}
    .lm-sec h3{margin:0 0 8px;color:var(--v,#49454f);font-size:.74rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;}
    .lm-sec ul{margin:0;padding-left:18px;}
    .lm-sec li{margin:0 0 7px;font-size:.92rem;line-height:1.55;}
    .lm-sec li:last-child{margin-bottom:0;}
    .lm-terms{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px;margin:0;}
    .lm-term{padding:10px 12px;border:1px solid var(--ov,#cac4d0);border-radius:14px;background:var(--s,#fffbfe);}
    .lm-term b{display:flex;justify-content:space-between;gap:8px;align-items:baseline;font-size:.88rem;}
    .lm-term b span{font-family:"Noto Sans Arabic",sans-serif;font-size:1.05rem;color:var(--p,#6750a4);}
    .lm-term small{display:block;margin-top:3px;color:var(--v,#49454f);font-size:.78rem;line-height:1.4;}
    .lm-foot{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:14px 22px calc(16px + env(safe-area-inset-bottom));border-top:1px solid var(--ov,#cac4d0);background:var(--s,#fffbfe);}
    @keyframes lm-fade{from{opacity:0}to{opacity:1}}
    @keyframes lm-pop{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
    @media(prefers-reduced-motion:reduce){.lm-back,.lm-card{animation:none;}}
    @media(max-width:480px){.lm-stats{grid-template-columns:1fr;}.lm-head h2{font-size:1.2rem;}}
  `;
  document.head.append(style);

  let active = null;

  function close() {
    if (!active) return;
    const { overlay, opener, onKey } = active;
    document.removeEventListener('keydown', onKey, true);
    overlay.remove();
    document.documentElement.style.overflow = '';
    active = null;
    if (opener) opener.focus();
  }

  function open(mod, info, opener) {
    if (active) close();
    const overlay = el('div', 'lm-back');
    const card = el('div', 'lm-card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', mod.n + ' ' + mod.t);

    const head = el('div', 'lm-head');
    head.append(el('p', 'lm-eyebrow', mod.n + ' study guide'), el('h2', '', mod.t), el('p', '', mod.s));
    const x = el('button', 'lm-close');
    x.type = 'button';
    x.setAttribute('aria-label', 'Close');
    const xi = el('span', 'material-symbols-rounded', 'close');
    xi.setAttribute('aria-hidden', 'true');
    x.append(xi);
    x.addEventListener('click', close);

    const body = el('div', 'lm-body');
    body.append(el('p', 'lm-intro', info.intro));
    const stats = el('div', 'lm-stats');
    info.stats.forEach(s => { const t = el('div', 'lm-stat'); t.append(el('b', '', s[0]), el('span', '', s[1])); stats.append(t); });
    body.append(stats);
    info.sections.forEach(sec => {
      const box = el('section', 'lm-sec');
      box.append(el('h3', '', sec.t));
      const ul = el('ul');
      sec.items.forEach(item => ul.append(el('li', '', item)));
      box.append(ul);
      body.append(box);
    });
    if (info.terms && info.terms.length) {
      const box = el('section', 'lm-sec');
      box.append(el('h3', '', 'Key terms'));
      const grid = el('div', 'lm-terms');
      info.terms.forEach(t => {
        const item = el('div', 'lm-term');
        const name = el('b', '', t[0]);
        if (t[1]) { const ar = el('span', '', t[1]); ar.lang = 'ar'; ar.dir = 'rtl'; name.append(ar); }
        item.append(name, el('small', '', t[2]));
        grid.append(item);
      });
      box.append(grid);
      body.append(box);
    }

    const foot = el('div', 'lm-foot');
    const quiz = el('a', 'btn', 'Quiz this module');
    quiz.href = 'area-studies-quiz.html?module=' + encodeURIComponent(mod.id) + '&n=5';
    const done = el('button', 'btn alt', 'Close');
    done.type = 'button';
    done.addEventListener('click', close);
    foot.append(quiz, done);

    card.append(head, x, body, foot);
    overlay.append(card);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    const onKey = e => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      const focusable = [...card.querySelectorAll('button,a[href]')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    document.documentElement.style.overflow = 'hidden';
    document.body.append(overlay);
    active = { overlay, opener, onKey };
    x.focus();
  }

  function decorate() {
    mods.querySelectorAll('.mod').forEach(cardEl => {
      if (cardEl.querySelector('.learn-pill')) return;
      const num = cardEl.querySelector('.num');
      const key = num ? num.textContent.trim() : '';
      const info = L[key];
      const mod = (window.AS2 || []).find(m => m.n === key);
      if (!info || !mod) return;
      const pill = el('button', 'learn-pill');
      pill.type = 'button';
      pill.setAttribute('aria-label', 'Learn about ' + mod.t);
      const icon = el('span', 'material-symbols-rounded', 'menu_book');
      icon.setAttribute('aria-hidden', 'true');
      pill.append(icon, document.createTextNode('Learn'));
      pill.addEventListener('click', () => open(mod, info, pill));
      cardEl.append(pill);
    });
  }

  new MutationObserver(decorate).observe(mods, { childList: true });
  decorate();
})();
