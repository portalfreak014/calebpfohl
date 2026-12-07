(() => {
  'use strict';
  // Arabic words for each module guide: [Arabic, transliteration, English]
  const W = {
    M1: [['الجزيرة', 'al-Jazīra', 'the island / peninsula (Al Jazeera)'], ['ثورة', 'thawra', 'revolution'], ['الربيع العربي', 'ar-rabīʿ al-ʿarabī', 'the Arab Spring'], ['ميدان', 'maydan', 'square'], ['مظاهرة', 'muẓāhara', 'demonstration, protest'], ['إعلام', 'iʿlām', 'media'], ['صحيفة', 'ṣaḥīfa', 'newspaper'], ['مدرسة', 'madrasa', 'school'], ['تعليم', 'taʿlīm', 'education'], ['حرية', 'ḥurriyya', 'freedom'], ['كرامة', 'karāma', 'dignity'], ['استقالة', 'istiqāla', 'resignation']],
    M2: [['ضيافة', 'ḍiyāfa', 'hospitality'], ['ضيف', 'ḍayf', 'guest'], ['كرم', 'karam', 'generosity'], ['مجلس', 'majlis', 'sitting room, gathering place'], ['قهوة', 'qahwa', 'coffee'], ['دلة', 'dalla', 'traditional coffee pot'], ['تمر', 'tamr', 'dates (fruit)'], ['شاي', 'shāy', 'tea'], ['بخور', 'bukhūr', 'incense'], ['إفطار', 'ifṭār', 'breaking the fast'], ['سحور', 'suḥūr', 'pre-dawn meal'], ['عيد', 'ʿīd', 'holiday, feast'], ['ثوب', 'thawb', 'long robe'], ['عباءة', 'ʿabāʾa', 'abaya, cloak'], ['دبكة', 'dabka', 'dabke dance']],
    M3: [['شباب', 'shabāb', 'youth'], ['بطالة', 'baṭāla', 'unemployment'], ['عمل', 'ʿamal', 'work'], ['عامل', 'ʿāmil', 'worker'], ['مهاجر', 'muhājir', 'migrant'], ['هجرة', 'hijra', 'migration, emigration'], ['لاجئ', 'lājiʾ', 'refugee'], ['مخيم', 'mukhayyam', 'camp'], ['كفالة', 'kafāla', 'sponsorship system'], ['واسطة', 'wāṣiṭa', 'connections, influence'], ['مساواة', 'musāwāt', 'equality'], ['أسرة', 'usra', 'family'], ['فقر', 'faqr', 'poverty'], ['مياه', 'miyāh', 'water']],
    M4: [['لغة', 'lugha', 'language'], ['لهجة', 'lahja', 'dialect'], ['فصحى', 'fuṣḥā', 'standard, eloquent Arabic'], ['عامية', 'ʿāmmiyya', 'colloquial Arabic'], ['عربي', 'ʿarabī', 'Arabic; Arab'], ['كلمة', 'kalima', 'word'], ['حرف', 'ḥarf', 'letter'], ['قواعد', 'qawāʿid', 'grammar, rules'], ['كتابة', 'kitāba', 'writing'], ['نطق', 'nuṭq', 'pronunciation'], ['ترجمة', 'tarjama', 'translation'], ['مصطلح', 'muṣṭalaḥ', 'term'], ['قرآن', 'qurʾān', 'the Qur\'an']],
    M6: [['دولة', 'dawla', 'country, state'], ['عاصمة', 'ʿāṣima', 'capital'], ['حدود', 'ḥudūd', 'borders'], ['جامعة الدول العربية', 'jāmiʿat ad-duwal al-ʿarabiyya', 'the Arab League'], ['خليج', 'khalīj', 'gulf'], ['نهر', 'nahr', 'river'], ['بحر', 'baḥr', 'sea'], ['جبل', 'jabal', 'mountain'], ['صحراء', 'ṣaḥrāʾ', 'desert'], ['شرق', 'sharq', 'east'], ['غرب', 'gharb', 'west'], ['شمال', 'shamāl', 'north'], ['جنوب', 'janūb', 'south'], ['مغرب', 'maghrib', 'the west; Morocco'], ['مشرق', 'mashriq', 'the east']],
    M7: [['قناة السويس', 'qanāt as-suways', 'Suez Canal'], ['قناة', 'qanāt', 'canal, channel'], ['مضيق', 'maḍīq', 'strait'], ['ميناء', 'mīnāʾ', 'port'], ['سفينة', 'safīna', 'ship'], ['تجارة', 'tijāra', 'trade'], ['نفط', 'naft', 'oil'], ['أنبوب', 'unbūb', 'pipe, pipeline'], ['البحر الأحمر', 'al-baḥr al-aḥmar', 'the Red Sea'], ['البحر المتوسط', 'al-baḥr al-mutawassiṭ', 'the Mediterranean Sea'], ['باب المندب', 'bāb al-mandab', 'Gate of Tears (strait)'], ['مطار', 'maṭār', 'airport'], ['طريق', 'ṭarīq', 'road, route'], ['مشروع', 'mashrūʿ', 'project']],
    M9: [['علم', 'ʿilm', 'science, knowledge'], ['عالم', 'ʿālim', 'scholar, scientist'], ['جبر', 'jabr', 'algebra'], ['طب', 'ṭibb', 'medicine'], ['جراحة', 'jirāḥa', 'surgery'], ['بصريات', 'baṣariyyāt', 'optics'], ['فلك', 'falak', 'astronomy'], ['مكتبة', 'maktaba', 'library'], ['جامعة', 'jāmiʿa', 'university'], ['اختراع', 'ikhtirāʿ', 'invention'], ['فضاء', 'faḍāʾ', 'space'], ['مسبار', 'misbār', 'probe'], ['طاقة', 'ṭāqa', 'energy'], ['شمسي', 'shamsi', 'solar']],
    M10: [['اقتصاد', 'iqtiṣād', 'economy'], ['نفط', 'naft', 'oil'], ['غاز', 'ghāz', 'gas'], ['عملة', 'ʿumla', 'currency'], ['ميزانية', 'mīzāniyya', 'budget'], ['استثمار', 'istithmār', 'investment'], ['صندوق', 'ṣundūq', 'fund; box'], ['مصرف', 'maṣrif', 'bank'], ['ربا', 'ribā', 'interest (usury)'], ['ضريبة', 'ḍarība', 'tax'], ['تنويع', 'tanwīʿ', 'diversification'], ['تصدير', 'taṣdīr', 'export'], ['استيراد', 'istīrād', 'import'], ['سعر', 'siʿr', 'price']],
    M11: [['حكومة', 'ḥukūma', 'government'], ['دولة', 'dawla', 'state, country'], ['ملك', 'malik', 'king'], ['أمير', 'amīr', 'emir, prince'], ['سلطان', 'sulṭān', 'sultan'], ['رئيس', 'raʾīs', 'president, head'], ['وزير', 'wazīr', 'minister'], ['برلمان', 'barlamān', 'parliament'], ['مجلس الشورى', 'majlis ash-shūrā', 'consultative council'], ['دستور', 'dustūr', 'constitution'], ['انتخابات', 'intikhābāt', 'elections'], ['حزب', 'ḥizb', 'political party'], ['جمهورية', 'jumhūriyya', 'republic'], ['طائفة', 'ṭāʼifa', 'sect, religious community']]
  };

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  const style = document.createElement('style');
  style.textContent = `
    .lm-words{margin:0 0 14px;padding:14px 16px;border-radius:18px;background:var(--pc,#e9ddff);color:var(--opc,#21005d);}
    .lm-words h3{margin:0;font-size:.74rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;}
    .lm-words > p{margin:4px 0 12px;font-size:.82rem;opacity:.85;}
    .lm-wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;}
    .lm-word{position:relative;padding:12px;border-radius:16px;background:var(--s,#fffbfe);color:var(--ink,#1c1b1f);}
    .lm-word .ar{display:block;padding-right:34px;font-family:"Noto Sans Arabic","Noto Sans",sans-serif;font-size:1.45rem;font-weight:700;line-height:1.35;text-align:right;}
    .lm-word .tr{display:block;margin-top:4px;color:var(--p,#6750a4);font-size:.8rem;font-style:italic;}
    .lm-word .en{display:block;margin-top:2px;font-size:.82rem;line-height:1.35;}
    .lm-say{position:absolute;top:8px;left:8px;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:var(--pc,#e9ddff);color:var(--opc,#21005d);}
    .lm-say:hover{filter:brightness(.95);}
    .lm-say .material-symbols-rounded{font-size:20px;}
  `;
  document.head.append(style);

  function say(text) {
    if (window.FursaVoice) { window.FursaVoice.speak(text); return; }
    import('./tts-voice.js').then(() => { if (window.FursaVoice) window.FursaVoice.speak(text); }).catch(() => {});
  }

  function build(words) {
    const box = el('section', 'lm-words');
    box.append(el('h3', '', 'Key words in Arabic'), el('p', '', 'Tap the speaker to hear each word.'));
    const grid = el('div', 'lm-wgrid');
    words.forEach(w => {
      const card = el('div', 'lm-word');
      const ar = el('span', 'ar', w[0]);
      ar.lang = 'ar';
      ar.dir = 'rtl';
      const btn = el('button', 'lm-say');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Hear ' + w[1]);
      const icon = el('span', 'material-symbols-rounded', 'volume_up');
      icon.setAttribute('aria-hidden', 'true');
      btn.append(icon);
      btn.addEventListener('click', () => say(w[0]));
      card.append(ar, el('span', 'tr', w[1]), el('span', 'en', w[2]), btn);
      grid.append(card);
    });
    box.append(grid);
    return box;
  }

  function decorate(card) {
    if (card.dataset.words) return;
    const key = (card.getAttribute('aria-label') || '').split(' ')[0];
    const body = card.querySelector('.lm-body');
    if (!W[key] || !body) return;
    card.dataset.words = '1';
    body.append(build(W[key]));
  }

  new MutationObserver(records => {
    records.forEach(r => r.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      const card = n.matches && n.matches('.lm-card') ? n : n.querySelector && n.querySelector('.lm-card');
      if (card) decorate(card);
    }));
  }).observe(document.body, { childList: true });
})();
