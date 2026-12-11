(function () {
  'use strict';
  var P = window.AS2_PACKS;
  if (!P || !window.as2PackOff || !Array.isArray(window.AS2)) return;

  var G = [
    ['p', `Cairo`, [`The three Great Pyramids and Sphinx are located here:`, `Largest city in Egypt:`]],
    ['p', `Alexandria`, [`Second largest city in Egypt:`, `A city 225 km NW from Cairo`, `Economic, cultural and commercial center of Egypt is this city:`, `The city founded by Alexander the Great in 331 B.C.`, `The capital of Greco-Roman Egypt`, `The center of learning of the ancient world`, `Was home to Pharos, the ancient lighthouse (one of the Seven Wonders of the Ancient World)`, `The city known for its Greco-Roman museum, Roman theater, Montazah Palace, boardwalk`]],
    ['p', `Ras Muhammed`, [`The city at the southern tip of the Sinai Peninsula`, `The city known for its coral reef, rare colorful fish, scuba diving`]],
    ['p', `Mount Sinai (part of the holy mountains)`, [`The place where Moses was given the 10 commandments`]],
    ['p', `Saint Catherine's Monastery`, [`The structure located at the foot of Mount Sinai`, `The structure built to hold the remains of St. Catherine of Alexandria`, `The structure that contains a 10th century mosque and a small chapel called Skull House which holds the skulls of deceased monks`]],
    ['p', `art and manuscripts`, [`Saint Catherine's Monastery has large collection of ______.`]],
    ['p', `Babel (Babylon)`, [`The city located 90 km south of Baghdad`, `The city that is considered the cradle of human civilization`, `King Hammurabi created the Code of Hammurabi, the first constitution known to man, while ruling here`, `The location/city of the tower of Babel`, `The location/city of the hanging gardens`]],
    ['p', `Ur`, [`The city located 370 km SE of Baghdad`, `The capital of Sumeria`, `A city built around 4000 B.C in modern-day Iraq`, `The city that is the birthplace of Abraham`, `The city known for pyramid-shaped tower and royal tombs`]],
    ['p', `Nimrud`, [`The city located in Northern Iraq on Eastern bank of Tigris River`, `The city known for palaces of Assyrian Kings`]],
    ['p', `Nineveh`, [`The city that was the third capital of Assyria`, `The city known for walls set with 15 gateways named after Assyrian Gods`]],
    ['p', `Petra`, [`The city built in Pre-Roman times by the Nabataeans, a group of nomadic Bedouins`, `The "rose-red city" carved into the hills of the Arabian Desert`, `The city known for the Treasury, Monastery, Amphitheater, and Royal Tombs`, `The ancient city shown in the film Indiana Jones and the Last Crusade`]],
    ['p', `Jerash`, [`The city known for its famous ancient Gates`]],
    ['p', `Ma'in Spa`, [`The place located 25 miles SW from Amman`, `The area known for its hot springs`]],
    ['p', `Aqaba`, [`The resort city with nightclubs, beaches and water sports located on the red sea ("Las Vegas" of Jordan)`]],
    ['p', `Damascus`, [`The city that is one of oldest cities in world - in SW Syria`, `The city that was the capital of the Umayyad/Islamic Empire`, `The Syrian city founded approximately 2000 B.C.`, `The city known for its Umayyad Mosque built in 705 A.D. (at different times was site of Aramean temple, temple to Jupiter, and Church of St. John the Baptist)`]],
    ['p', `Palmyra`, [`The city 210 km. northeast of Damascus, located on the outskirts of Tadmor`, `The city that was known as "The Rome of the East"`, `The city that was ruled by Queen Zenobia who conquered Roman provinces from Egypt to Asia Minor in the 3rd century`, `The ancient city that was a trading stop for the tribes on the road between Iraq and Syria`, `The city known for 2 miles of temples and colonnades, amphitheater, baths, triumphal arch and symmetrical roads`]],
    ['p', `Aleppo (Haleb)`, [`The city 350 km north of Damascus`, `The Syrian city that was established in the third millennium B.C.`, `The city known for its National Museum, Ummayad Mosque, citadel`, `The second most important city in Syria`]],
    ['p', `Beirut`, [`The largest port city in the eastern Mediterranean`, `The city that is the center for finance, commerce and tourism in Mid-East`, `The city that is the economic and cultural center for Lebanon`, `The city known as "The Paris of the Middle East"`, `The city where civil war lasted for more than 15 years`, `The city known for the American University, National Museum, casinos, night clubs`]],
    ['p', `Baalbeck`, [`The city located 85 km from Beirut`, `The city that looks down on Beqqa Valley`, `The city known for Roman ruins with its six well-preserved columns and its temples to Gods, such as Jupiter, Venus, Mercury, and Bacchus, especially the Great Temple (to Saturn)`, `The Lebanese city known for its Ummayad Mosque`, `This city is home to a Festival that is held in its Great Court complex`]],
    ['p', `The Cedars`, [`The ski resorts located 120 km from Beirut`]],
    ['p', `Dome of the Rock`, [`The famous mosque built in 687 A.D. located in Jerusalem`]],
    ['p', `Jerusalem`, [`The city where the Dome of the Rock is located`]],
    ['p', `El Aqsa Mosque`, [`The 3rd holiest place for Muslims`, `The earliest mosque built in Palestine`, `This structure was rebuilt by the Abbasids (original was destroyed by earthquake in 8th century)`, `This structure is an architectural expression of the Prophet's Night Journey to Heaven`]],
    ['p', `Palestine`, [`The El Aqsa Mosque is located in:`]],
    ['p', `Tunis`, [`The capital city of Tunisia`, `The city known for old city, markets, Ottoman museums, Zitouna Mosque, amusement park, zoo`]],
    ['p', `Carthage`, [`The city located 12.5 miles north of Tunis`, `The city that was built in 814 B.C. and fell to Rome in 146 B.C`, `The city that battled Rome during Punic Wars - Hannibal was a famous general from this place during this time`]],
    ['p', `Tunisia`, [`The city of Carthage is located in the modern-day country of:`]],
    ['p', `Morocco`, [`The 1st country to recognize the independence of America`, `The country developed with a mix of African, Islamic, Arab, Berber and European influences`, `The country known for Roman ruins, medieval cities, Berber fortresses, and Islamic monuments`]],
    ['p', `Casablanca`, [`The city that has 20 miles of shoreline along Atlantic coast`, `The city that is considered "Morocco's Los Angeles"`, `The city that is the financial and industrial capital of Morocco`, `The city that is the location of Mohammed V Airport (a former US Air Force Base)`, `The city known for Mohammed V Mosque`]],
    ['p', `Rabat`, [`The city known for Hassan Tower, Archaeological Museum`, `The capital of Morocco`]],
    ['p', `Fez`, [`The city known for Kasbah and Roman ruins`]],
    ['p', `Marrakech`, [`The city known for its old markets`]],
    ['p', `Dubai`, [`The city with a diverse population with over 30 different nationalities represented`, `The city that is low in pollution, traffic jams and crime`, `The city that is oil-rich and a large tourist destination city`, `The city known for its vast desert, pearl-rich coasts, and duty free shops`]],
    ['p', `Abu Dhabi`, [`The capital of the UAE`]],
    ['p', `Riyadh`, [`The capital city of Saudi Arabia`]],
    ['p', `Jeddah`, [`The 2nd largest city in Saudi Arabia located along Red Sea west of Mecca`, `The gateway city to Mecca and Medina`, `The city known for Ottoman buildings, tourism, boardwalk`]],
    ['p', `Mecca`, [`The city which is the spiritual center of Islam, forbidden to non-Muslims`, `The city known for the Kaaba and Plain of Arafat`, `Muslims world-wide face towards this city during prayer`]],
    ['p', `Medina`, [`The 2nd holiest city in Islam, forbidden to non-Muslims`]],
    ['p', `Madain Saleh`, [`The 2nd capital of the Nabataeans, which used to control NW Arabia`, `The city located on ancient trade route linking Arabian peninsula with Yemen and Syria`, `The city known for rock-cut tombs in hills`]],
    ['p', `Sanaa`, [`The capital city of Yemen`, `The city founded around 4000 B.C., possibly by Noah's son, Sam`, `The city that has one of its old city's 10 gateways still remaining`, `This city's old city is known for its houses, markets, baths, and mosques`, `One of oldest mosques in Islamic world is found in this city`, `The city whose National Museum has relics dating back to the Kingdom of Sheba`]],
    ['p', `Kuwait City`, [`This city is known for the Liberation Tower, one of the tallest towers in the world and is 40 meters higher than the Eiffel Tower`]],
    ['p', `Green Island`, [`The manmade island connected to Kuwait City that spans 20 kilometer of coastline was completed in 1988`, `The major vacation destination for Kuwaiti people`, `The island known for open theater, tourist tower, children's castle`]],
    ['p', `Tripoli`, [`The city known for its sweets, especially those made from cheese`]],
    ['f', `Leisurely`, [`The pace at which Arabs eat`]],
    ['f', `Hummus and tabbouli`, [`Common appetizers include (mezzeh)`]],
    ['f', `Baklava`, [`The most popular dessert in the middle east`]],
    ['f', `Arab coffee or tea`, [`Meals in the middle east usually end with this:`]],
    ['f', `Hospitality`, [`A very important quality to Arabs`]],
    ['f', `Guests`, [`When serving a meal, these people are always served first`]],
    ['f', `Sharing them together`, [`The most important thing about meals in the middle east`]],
    ['f', `Lunch`, [`The main meal of the day in Arab countries`]],
    ['f', `Pork`, [`Eating this is prohibited by Islamic law:`]],
    ['f', `Hookah`, [`This is used to smoke fruit or flowers or scented tobacco in a community fashion`]],
    ['f', `10%`, [`The standard tip or baksheesh`]],
    ['f', `Fuul`, [`The Egyptian food made of cooked & mashed fava beans blended with garlic, lemon, olive oil and salt, usually eaten with bread and vegetables`, `A Popular breakfast in Egypt`]],
    ['f', `Falafel`, [`This is made of chick peas or fava beans which are mashed, shaped into balls and then fried (Tamiya)`]],
    ['f', `Couscous`, [`Very common food in Morocco and other North African (Maghreb) countries`]],
    ['f', `Morocco`, [`In this country meals are often eaten from a central serving platter using hands and pita to eat with, the hosts will provide a bowl of water and towel to wash hands with before eating`]],
    ['f', `Iraq`, [`This country's cuisine is rich and varied, including kebabs, dolmas, masgouf, quzi, kubba, and sammoon`, `Usually tea or strong and bitter Arab coffee is served in small glasses in this country:`]],
    ['f', `Dolma`, [`The dish with grape leaves stuffed with rice and spices`]],
    ['f', `Masgouf`, [`The food made using fish from Tigris River`]],
    ['f', `Quzi`, [`The dish with stuffed roasted lamb`]],
    ['f', `Kubba`, [`The dish with minced meat, nuts, raisins and spices wrapped in rice or bulgar`]],
    ['f', `Sammoon`, [`The flat rounds of bread in Iraq`]],
    ['f', `Lebanon`, [`This country's cuisine is known for its variety and quality, many appetizers here are vegetarian such as Tabouli, Hummus, Baba Ghanouj and Olives`]],
    ['f', `Mujaddor`, [`The Lebanese dish made of lentils and basil`]],
    ['f', `Kibba Niya`, [`The Lebanese dish made of raw meat, cracked wheat and spices`]],
    ['f', `the Gulf`, [`The food from this region is a mix of Arabic and Indian cuisine`, `The common spices used in this area are ginger, cardamom, pepper, saffron, cumin, cinnamon, and curry`, `Indian dishes such as biryani and chicken curry are popular in this area`]],
    ['f', `the Horn of Africa`, [`The cuisine in this area is a blend of Indian, Arabic, French and African cooking`, `Most food from this area includes a combo of rice and meat or fish, flavored with locally grown spices such as vanilla, cardamom, black pepper, cloves, nutmeg and cinnamon`]],
    ['f', `Comoran Trembo`, [`The home brew of coconut milk and fruit juice, famous in the Horn of Africa`]]
  ];

  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var pools = { p: [], f: [] };
  G.forEach(function (g) { if (pools[g[0]].indexOf(g[1]) < 0) pools[g[0]].push(g[1]); });

  var mc = [];
  G.forEach(function (g) {
    g[2].forEach(function (q) {
      var wrong = shuffle(pools[g[0]].filter(function (x) { return x !== g[1]; })).slice(0, 3);
      mc.push([q].concat([g[1]], wrong));
    });
  });

  var pack = {
    id: 'gc-msa-s2',
    name: 'DLI MSA Semester 2 Area Studies',
    by: 'game_chrisallen',
    url: 'https://quizlet.com/user/game_chrisallen/sets',
    note: 'Quizlet set by game_chrisallen (' + mc.length + ' questions)',
    mod: { id: 'gc-s2', n: 'GC', t: 'DLI MSA Semester 2 Area Studies', s: 'Quizlet pack by game_chrisallen (from the study guide)', pack: true, mc: mc, fb: [] }
  };
  P.push(pack);
  if (window.as2PackOff().indexOf(pack.id) < 0) window.AS2.push(pack.mod);
})();

document.write('<script src="area-studies-packs-3.js"><\/script>');
