(() => {
  'use strict';
  const mods = document.getElementById('mods');
  if (!mods) return;

  // Fursa Briefs: one study brief per module.
  // Sections marked pack:true are facts taken from what past test takers put in the two Quizlet packs
  // (river_swartz5 and game_chrisallen). They come first because they reflect the real test.
  // The other sections come from the module topics and general research, so treat them as supporting background.
  const L = {
    M1: {
      intro: `How Arab societies learn, get their news and organize: schools, satellite TV and social media, and the Arab Spring they helped fuel.`,
      stats: [[`8.8%`, `of Saudi GDP spent on education`], [`1996`, `Al Jazeera launches`], [`Feb 11, 2011`, `Mubarak resigns`]],
      sections: [
        { t: `Test-taker facts: education and media`, pack: true, items: [
          `Saudi Arabia spends 8.8% of GDP on education, nearly double the global average of 4.6%.`,
          `In Saudi Arabia, kindergarten is not required before Grade 1.`,
          `In Syria, students do not simply choose a general or technical track by their own interests.`,
          `Egypt was the first Arab nation to have its own satellite (Nilesat 101).`,
          `Saudi Arabia opened its first cinema in April 2018 after a 35-year ban.`,
          `Saudi Arabia sent troops into Bahrain in 2011 through the GCC.`
        ] },
        { t: `Arab media`, items: [
          `Al Jazeera, a Qatar-based satellite channel launched in 1996 in Doha, ended state monopolies on Arab broadcasting.`,
          `Historically, many Arab newspapers and broadcasters were created or subsidized by the state.`,
          `After 2011, state media often became less relevant as social media and satellite news took over.`,
          `In one poll, about nine in ten Egyptians and Tunisians said they used Facebook to organize protests and spread awareness.`
        ] },
        { t: `Arab Spring timeline`, items: [
          `Dec 2010: Tunisian street vendor Mohamed Bouazizi sets himself on fire in Sidi Bouzid, and protests spread.`,
          `Jan 14, 2011: Tunisia's President Ben Ali flees to Saudi Arabia.`,
          `Jan 25 to Feb 11, 2011: Egyptians gather in Tahrir Square, Cairo, and Hosni Mubarak resigns on Feb 11.`,
          `2011: Libya's Muammar Gaddafi is overthrown after a civil war and foreign military intervention.`,
          `2011: Yemen's Ali Abdullah Saleh steps down.`,
          `Mar 2011: Saudi Arabia sends troops into Bahrain, and protests against Syria's government begin a path to full-scale civil war.`,
          `Tunisia is most often called the relative success story.`
        ] },
        { t: `Education systems`, items: [
          `Outside the oil-rich Gulf, overcrowded classrooms are commonly reported.`,
          `Critics say rote learning remains central in many school systems.`,
          `Saudi Arabia and the UAE are often cited as recent reform bright spots.`,
          `UNESCO says conflict and displacement disrupt schooling in many Arab States.`
        ] }
      ],
      terms: [[`Rote learning`, ``, `Teaching by memorization`], [`Nilesat 101`, ``, `Egypt's satellite, the first for an Arab nation`], [`Facebook generation`, ``, `Nickname for young Egyptian activists in 2011`]]
    },
    M2: {
      intro: `Hospitality, weddings, food and dress across the Gulf, the Levant and North Africa.`,
      stats: [[`10%`, `standard tip (baksheesh)`], [`3+`, `rounds of mint tea`], [`2015`, `UNESCO lists the majlis`]],
      sections: [
        { t: `Test-taker facts: weddings`, pack: true, items: [
          `Iraq: the nafnoof is the engagement outfit bought by the bride-to-be. The groom does not wear it.`,
          `Yemen: in the women's celebrations, Day 3 is Henna Day and involves a green dress.`,
          `Saudi Arabia: the Shawfa ceremony needs agreement from both bride and groom before the wedding proceeds.`,
          `Saudi Arabia: the Ghumra is a women-only henna party.`
        ] },
        { t: `Test-taker facts: food and dining`, pack: true, items: [
          `Arabs eat at a leisurely pace. Hospitality is a very important quality, guests are always served first, and what matters most is sharing the meal together.`,
          `Lunch is the main meal of the day. Meals usually end with Arab coffee or tea.`,
          `Common appetizers (mezzeh) include hummus and tabbouli. Baklava is the most popular dessert in the Middle East.`,
          `Pork is prohibited by Islamic law. Hookah is used to smoke fruit, flowers or scented tobacco in a communal way.`,
          `The standard tip, or baksheesh, is 10%.`,
          `Egypt: fuul (cooked, mashed fava beans with garlic, lemon, olive oil and salt) is a popular breakfast. Falafel, also called tamiya, is chickpeas or fava beans mashed, shaped into balls and fried.`,
          `Morocco and the Maghreb: couscous is very common. In Morocco meals are often eaten from a central platter by hand with bread, and hosts give a bowl of water and a towel to wash hands first.`,
          `Iraq: dolma (grape leaves stuffed with rice and spices), masgouf (fish from the Tigris), quzi (stuffed roasted lamb), kubba (minced meat, nuts, raisins and spices in rice or bulgur) and sammoon (flat bread rounds). Tea or strong bitter coffee is served in small glasses.`,
          `Lebanon: known for variety and quality, with many vegetarian appetizers (tabouli, hummus, baba ghanouj, olives). Mujaddor is lentils with basil. Kibba niya is raw meat, cracked wheat and spices.`,
          `The Gulf: a mix of Arabic and Indian cooking (ginger, cardamom, pepper, saffron, cumin, cinnamon, curry), with dishes like biryani and chicken curry.`,
          `The Horn of Africa: a blend of Indian, Arabic, French and African cooking, with rice and meat or fish flavored with vanilla, cardamom, black pepper, cloves, nutmeg and cinnamon. The Comoran home brew trembo is coconut milk and fruit juice.`,
          `Tripoli (Lebanon) is known for its sweets, especially those made with cheese.`
        ] },
        { t: `Hospitality`, items: [
          `Majlis literally means a place of sitting. In 2015 UNESCO inscribed the majlis tradition of the UAE, Saudi Arabia, Oman and Qatar.`,
          `Arab coffee (qahwa) is poured from a dallah, often with dates as a sign of welcome. Gently shaking your cup tells the host you have had enough.`,
          `Levantine hosts show hospitality by preparing far more food than needed.`,
          `North African hospitality centers on ceremonial mint tea, and guests are customarily offered at least three rounds.`
        ] },
        { t: `Holidays, dress and regions`, items: [
          `Eid al-Fitr marks the end of Ramadan. Iftar breaks the fast at sunset. Suhoor is the pre-dawn meal.`,
          `Bukhoor (incense) is burned to welcome guests. Falconry is a UNESCO-recognized Gulf tradition.`,
          `Many Gulf men wear the thobe (dishdasha) with a ghutra or keffiyeh. The abaya is the women's cloak. The djellaba is a long hooded robe of North Africa.`,
          `Dabke is the folk line dance of the Levant. The Amazigh (Berber) are the indigenous people of North Africa.`
        ] }
      ],
      terms: [[`Majlis`, `مجلس`, `Place of sitting; gathering room`], [`Qahwa`, `قهوة`, `Arab coffee`], [`Dallah`, `دلة`, `Traditional coffee pot`], [`Baksheesh`, ``, `Tip; standard is 10%`], [`Nafnoof`, ``, `Iraqi bride's engagement outfit`], [`Fuul`, ``, `Egyptian mashed fava bean breakfast`], [`Mezzeh`, ``, `Appetizer spread`], [`Iftar`, `إفطار`, `Meal that breaks the fast`], [`Suhoor`, `سحور`, `Pre-dawn meal`], [`Dabke`, `دبكة`, `Levantine line dance`]]
    },
    M3: {
      intro: `Young populations, jobs, gender, migration and refugees across the Arab region.`,
      stats: [[`65%+`, `under age 30`], [`2018`, `Saudi women allowed to drive`], [`1956`, `Tunisia's Personal Status Code`]],
      sections: [
        { t: `Test-taker facts: refugees and migration`, pack: true, items: [
          `Not all neighboring Arab countries formally recognize Palestinians as legal refugees.`,
          `Jordan is not the largest host of Syrian refugees. Turkey hosts the most.`,
          `Iraq has experienced a significant brain drain as skilled workers left.`,
          `Undocumented workers in Saudi Arabia are not protected by the same labor laws as documented workers.`,
          `The kafala (sponsorship) system ties a migrant worker's legal status to the employer or sponsor.`
        ] },
        { t: `Youth and work`, items: [
          `More than 65 percent of people in the region are under 30 (Arab Barometer). A youth bulge means a large share of the population is young.`,
          `In 2022 about one third of 15-24-year-olds not in school or training were reported jobless.`,
          `Wasta, using personal connections to get jobs or services, shapes hiring.`,
          `Saudization and Emiratization aim to employ more citizens in the private sector. Brain drain is the emigration of skilled people.`
        ] },
        { t: `Women and family law`, items: [
          `Women's labor force participation is among the lowest in the world.`,
          `Saudi Arabia allowed women to drive in 2018.`,
          `Tunisia's 1956 Personal Status Code banned polygamy. Morocco reformed its family code, the Moudawana, in 2004.`
        ] },
        { t: `Refugees and society`, items: [
          `The Zaatari refugee camp is in Jordan. Lebanon has hosted the most refugees per capita.`,
          `UNRWA is the UN agency that serves Palestinian refugees.`,
          `Water scarcity is acute across much of the Arab world. Bahrain's majority population is Shi'a Muslim.`,
          `Lebanon's currency collapsed in an economic crisis that began in 2019. Cairo is the largest city in the Arab world.`
        ] }
      ],
      terms: [[`Wasta`, `واسطة`, `Using connections for jobs or services`], [`Kafala`, `كفالة`, `Employer sponsorship system for migrant workers`], [`Youth bulge`, ``, `Large share of young people`], [`Brain drain`, ``, `Skilled people emigrating`]]
    },
    M4: {
      intro: `Why Arabic is really two languages in one: formal Arabic for writing and news, and regional dialects for daily life.`,
      stats: [[`1959`, `Ferguson names diglossia`], [`400M+`, `Arabic speakers`], [`2011`, `Tamazight official in Morocco`]],
      sections: [
        { t: `Diglossia`, items: [
          `Charles Ferguson introduced the term diglossia in 1959. His study also covered Haitian Creole.`,
          `Modern Standard Arabic (MSA) is the High (H) form, learned through formal schooling and used in news broadcasts.`,
          `Regional dialects are the Low (L) forms. Ferguson noted educated Arabs often claim they never use the colloquial.`,
          `Classical Arabic is most associated with the Qur'an.`
        ] },
        { t: `Dialects and mixing`, items: [
          `Egyptian Arabic is widely understood across the region thanks to Egyptian film and television.`,
          `Maghrebi is often the hardest dialect group for Eastern Arabs to understand, and French strongly influences the Maghreb.`,
          `Code-switching is alternating between varieties or languages in one conversation.`,
          `English often serves as a business lingua franca in the expatriate-heavy Gulf.`,
          `Tamazight became an official language of Morocco in its 2011 constitution.`
        ] },
        { t: `Arabizi`, items: [
          `Arabizi is Arabic written with Latin letters and numerals.`,
          `The numeral 7 commonly stands for ح and 3 for ع.`
        ] }
      ],
      terms: [[`Fusha`, `فصحى`, `Eloquent; the standard form`], [`Ammiyya`, `عامية`, `Colloquial variety`], [`Arabizi`, `عربيزي`, `Arabic in Latin letters and numerals`], [`Diglossia`, ``, `Formal and informal varieties side by side`]]
    },
    M6: {
      intro: `Conflicts and borders, the Arab League and regional groupings, and the cities and landmarks you are expected to place.`,
      stats: [[`22`, `Arab League members`], [`1945`, `League founded, Cairo HQ`], [`6`, `GCC states`]],
      sections: [
        { t: `Test-taker facts: Gulf War and 1973 war`, pack: true, items: [
          `Operation Desert Shield came at the direct request of King Fahd of Saudi Arabia.`,
          `The Desert Storm ground campaign was far shorter than four weeks.`,
          `Retreating Iraqi forces set 732 Kuwaiti oil wells on fire.`,
          `UN Resolution 678 authorized all necessary means to remove Iraq from Kuwait.`,
          `The 1973 war began on Yom Kippur as a deliberate surprise attack on Israel.`,
          `Arab OPEC members imposed an oil embargo on the US and the Netherlands in 1973 for supporting Israel.`,
          `The Camp David Accords (1978) followed the diplomacy after the 1973 war. Egypt and Syria did not permanently recapture Sinai and the Golan Heights in 1973.`
        ] },
        { t: `Test-taker facts: borders and Gaza`, pack: true, items: [
          `The Saudi-Yemen border has not always been clearly defined. One cause of the dispute is ownership of three Red Sea islands, and Yemen's instability makes it worse.`,
          `The 1934 Taif Treaty did not permanently resolve the Saudi-Yemen border dispute.`,
          `Gaza is bordered by Israel to the north and east and by Egypt to the south.`,
          `The Rafah Crossing is the only Gaza-Egypt passage that does not go through Israeli territory.`,
          `The Green Line is not a permanent, internationally recognized border between Israel and Palestine.`,
          `UN Resolutions 242 and 383 are listed as the basis of the Land for Peace principle (many sources cite 242 and 338).`,
          `The Palestinian Authority does not control the Gaza Strip.`
        ] },
        { t: `Test-taker facts: Saudi Arabia and Iran`, pack: true, items: [
          `Saudi Arabia cut ties with Iran in 2016 after its embassy was attacked.`,
          `The 2023 Saudi-Iran normalization was brokered by China.`,
          `Iran backs the Houthi rebels in Yemen's civil war.`
        ] },
        { t: `Test-taker facts: cities and landmarks, Egypt`, pack: true, items: [
          `Cairo: largest city in Egypt, home of the Great Pyramids and the Sphinx.`,
          `Alexandria: second largest city, 225 km northwest of Cairo, founded by Alexander the Great in 331 B.C. Capital of Greco-Roman Egypt, center of learning of the ancient world and home of the Pharos lighthouse (a Seven Wonders site). Known for the Greco-Roman museum, Roman theater and Montazah Palace.`,
          `Ras Muhammed: southern tip of the Sinai Peninsula, known for coral reef and scuba diving.`,
          `Mount Sinai: where Moses received the 10 commandments. Saint Catherine's Monastery sits at its foot, holds the remains of St. Catherine of Alexandria, a 10th century mosque, the Skull House chapel and a large collection of art and manuscripts.`
        ] },
        { t: `Test-taker facts: cities and landmarks, Iraq and Jordan`, pack: true, items: [
          `Babel (Babylon): 90 km south of Baghdad, called the cradle of human civilization. Hammurabi's Code, the Tower of Babel and the Hanging Gardens.`,
          `Ur: 370 km southeast of Baghdad, capital of Sumeria, built around 4000 B.C., birthplace of Abraham, with a pyramid-shaped tower and royal tombs.`,
          `Nimrud: northern Iraq on the eastern bank of the Tigris, palaces of the Assyrian kings. Nineveh: third capital of Assyria, walls with 15 gateways named for Assyrian gods.`,
          `Petra (Jordan): the rose-red city carved into the hills, built by the Nabataeans, a nomadic Bedouin group. The Treasury, Monastery, Amphitheater and Royal Tombs. Seen in Indiana Jones and the Last Crusade.`,
          `Jerash: famous ancient gates. Ma'in Spa: hot springs, 25 miles southwest of Amman. Aqaba: Red Sea resort city, the Las Vegas of Jordan.`
        ] },
        { t: `Test-taker facts: cities and landmarks, Levant`, pack: true, items: [
          `Damascus: one of the world's oldest cities, in southwest Syria, founded about 2000 B.C., capital of the Umayyad empire. The Umayyad Mosque (705 A.D.) once held an Aramean temple, a temple of Jupiter and a church of St. John the Baptist.`,
          `Palmyra: 210 km northeast of Damascus, the Rome of the East, ruled by Queen Zenobia in the 3rd century, with colonnades, an amphitheater and a triumphal arch.`,
          `Aleppo (Haleb): 350 km north of Damascus, second most important Syrian city, established in the third millennium B.C., known for its citadel and National Museum.`,
          `Beirut: largest port city in the eastern Mediterranean and the finance, commerce and tourism center. The Paris of the Middle East. A civil war lasted more than 15 years.`,
          `Baalbeck: 85 km from Beirut, overlooks the Beqqa Valley, with Roman ruins, six well-preserved columns and temples to Jupiter, Venus, Mercury and Bacchus. Hosts a festival in its Great Court.`,
          `The Cedars: ski resorts 120 km from Beirut.`,
          `Jerusalem: the Dome of the Rock (687 A.D.) is here. El Aqsa Mosque in Palestine is the third holiest place for Muslims, the earliest mosque built in Palestine and was rebuilt by the Abbasids after an 8th century earthquake. It expresses the Prophet's Night Journey.`
        ] },
        { t: `Test-taker facts: cities and landmarks, North Africa`, pack: true, items: [
          `Tunis: capital of Tunisia, with the old city, markets and Zitouna Mosque. Carthage: 12.5 miles north of Tunis, built in 814 B.C., fell to Rome in 146 B.C., home of Hannibal in the Punic Wars.`,
          `Morocco: the first country to recognize American independence, a mix of African, Islamic, Arab, Berber and European influences.`,
          `Casablanca: Morocco's financial and industrial capital and its Los Angeles, with 20 miles of Atlantic shoreline, Mohammed V Airport and Mohammed V Mosque.`,
          `Rabat: capital of Morocco, Hassan Tower. Fez: Kasbah and Roman ruins. Marrakech: old markets.`
        ] },
        { t: `Test-taker facts: cities and landmarks, Gulf and Arabia`, pack: true, items: [
          `Dubai: over 30 nationalities, low pollution, traffic and crime, desert, pearl-rich coasts and duty free shops. Abu Dhabi is the UAE capital.`,
          `Riyadh: capital of Saudi Arabia. Jeddah: second largest city on the Red Sea west of Mecca, gateway to Mecca and Medina.`,
          `Mecca: spiritual center of Islam, closed to non-Muslims, with the Kaaba and the Plain of Arafat. Muslims face it in prayer. Medina is the second holiest city, also closed to non-Muslims.`,
          `Madain Saleh: second capital of the Nabataeans, on the ancient trade route linking Arabia with Yemen and Syria, known for rock-cut tombs.`,
          `Sanaa: capital of Yemen, founded around 4000 B.C., possibly by Noah's son Sam, with one of its old city's 10 gateways remaining and a National Museum with relics from the Kingdom of Sheba.`,
          `Kuwait City: the Liberation Tower is 40 meters higher than the Eiffel Tower. Green Island, completed in 1988, is a manmade vacation island with 20 km of coastline.`
        ] },
        { t: `Organizations and history`, items: [
          `The Arab League has 22 members, was founded in 1945 and is headquartered in Cairo.`,
          `The Gulf Cooperation Council (GCC) has six states and includes Oman.`,
          `The 1916 Sykes-Picot Agreement was a British-French accord to divide Ottoman lands.`,
          `Djibouti, in the Horn of Africa, is an Arab League member.`
        ] },
        { t: `Regions and geography`, items: [
          `The Maghreb includes Morocco, Algeria and Tunisia. The Mashriq is the east.`,
          `Algeria is the largest Arab country by area. Egypt is the most populous. Bahrain is the island nation among the GCC.`,
          `Capitals: Beirut (Lebanon), Rabat (Morocco), Khartoum (Sudan).`,
          `The Nile is Egypt's lifeline. Baghdad lies on the Tigris. The Rub' al Khali (Empty Quarter) is mostly in Saudi Arabia.`
        ] }
      ],
      terms: [[`Mashriq`, `مشرق`, `The east of the Arab world`], [`Maghreb`, `مغرب`, `The west: Morocco, Algeria, Tunisia`], [`Sykes-Picot`, ``, `1916 Britain-France plan to divide Ottoman lands`], [`Green Line`, ``, `Armistice line, not a permanent recognized border`], [`Land for Peace`, ``, `Principle tied to UN Resolutions 242 and 338/383`]]
    },
    M7: {
      intro: `The sea lanes, straits, ports and projects that make Arab geography matter to the world economy.`,
      stats: [[`50+`, `cargo ships a day through Suez`], [`~20%`, `of world oil via Hormuz`], [`65%`, `of Saudi sea imports via Jeddah Islamic Port`]],
      sections: [
        { t: `Test-taker facts: chokepoints and ports`, pack: true, items: [
          `The Suez Canal connects the Mediterranean and the Red Sea, not the Persian Gulf. More than 50 cargo ships pass through every day, carrying about 10% of world trade volume.`,
          `About 20% of the world's oil passes through the Strait of Hormuz. Iran has maritime control over the strait.`,
          `Not every Gulf country has a pipeline alternative to Hormuz.`,
          `Jeddah Islamic Port handles about 65% of Saudi Arabia's sea imports.`
        ] },
        { t: `Test-taker facts: national projects and trade`, pack: true, items: [
          `Morocco is the world's third largest producer of phosphates.`,
          `Dubai aims to be the business hub of Western Asia.`,
          `Saudi Arabia joined the WTO in December 2005.`,
          `Saudi Arabia's The Line is in Tabuk province and is 170 km long.`
        ] },
        { t: `Chokepoints`, items: [
          `Suez opened in 1869. Port Said is at its northern end. Other estimates put Suez at 12-15% of global trade by value.`,
          `The Strait of Hormuz connects the Persian Gulf and the Gulf of Oman, between Oman and Iran.`,
          `Bab el-Mandeb means Gate of Tears. It connects the Red Sea with the Gulf of Aden and sits at the Red Sea's southern end.`,
          `Attacks on Red Sea shipping from Yemen since late 2023 pushed many carriers to reroute via the Cape of Good Hope.`
        ] },
        { t: `Ports and hubs`, items: [
          `Jebel Ali port is in Dubai, UAE. Tangier Med port is in Morocco, beside the Strait of Gibraltar.`,
          `Dubai and Doha are major aviation hubs.`,
          `The SUMED pipeline moves oil from the Red Sea to the Mediterranean across Egypt.`,
          `NEOM is a giga-project planned on Saudi Arabia's Red Sea coast.`
        ] }
      ],
      terms: [[`Bab el-Mandeb`, `باب المندب`, `Gate of Tears`], [`Chokepoint`, ``, `Narrow passage that world trade depends on`], [`SUMED`, ``, `Egyptian pipeline from the Red Sea to the Mediterranean`]]
    },
    M9: {
      intro: `Cybersecurity and AI today, plus the medieval Arab scholars and modern space and energy projects behind the topic.`,
      stats: [[`2012`, `Shamoon hits Saudi Aramco`], [`30,000+`, `computers destroyed`], [`2017`, `UAE names first AI minister`]],
      sections: [
        { t: `Test-taker facts: cyber and AI`, pack: true, items: [
          `Saudi Arabia is ranked number 1 in the Arab world by the ITU for cybersecurity readiness.`,
          `The 2012 Shamoon virus attacked Saudi Aramco and destroyed more than 30,000 computers.`,
          `The Syrian Electronic Army carries out pro-government offensive cyber operations against opposition media.`,
          `Iraq does not have well-funded, technically advanced cybersecurity infrastructure.`,
          `Y-CERT is not Saudi Arabia's cybersecurity response team.`,
          `The UAE set up the world's first Ministry of Artificial Intelligence in 2017.`,
          `The Takkom AI system reduced accident deaths by 50% over 5 years.`,
          `Syria's internet penetration rate in 2021 was about 28%.`
        ] },
        { t: `Historic contributions`, items: [
          `The House of Wisdom was in Baghdad.`,
          `Al-Khwarizmi advanced algebra, and his name gave us the word algorithm. Ibn al-Haytham is best known for optics.`,
          `Ibn Sina (Avicenna) wrote The Canon of Medicine. Al-Zahrawi pioneered surgery. Al-Idrisi is famous for geography and mapmaking.`,
          `Fatima al-Fihri founded al-Qarawiyyin in Fez in 859.`
        ] },
        { t: `Modern innovation`, items: [
          `The UAE's Hope Probe studies the atmosphere of Mars and arrived in 2021. The Mohammed bin Rashid Space Centre is in Dubai.`,
          `Prince Sultan bin Salman Al Saud was the first Arab in space, in 1985.`,
          `Barakah in the UAE is the Arab world's first nuclear power plant.`,
          `Masdar City (Abu Dhabi) focuses on clean energy. Morocco's Noor Ouarzazate is a solar complex. Saudi Vision 2030 launched in 2016.`,
          `Education City in Qatar hosts foreign university branches. KAUST is a research university in Saudi Arabia.`
        ] }
      ],
      terms: [[`Shamoon`, ``, `2012 virus that hit Saudi Aramco`], [`ITU`, ``, `UN telecom body that ranks cybersecurity readiness`], [`Algorithm`, ``, `Word derived from al-Khwarizmi's name`], [`Vision 2030`, ``, `Saudi Arabia's long-term diversification plan`]]
    },
    M10: {
      intro: `Oil, rentier states, labor rules, sovereign wealth and the push to diversify.`,
      stats: [[`1960`, `OPEC founded in Baghdad`], [`80-90%`, `of GCC budgets from fossil fuels`], [`~30%`, `of world crude held by the GCC`]],
      sections: [
        { t: `Test-taker facts: labor`, pack: true, items: [
          `Labor unions are illegal in Saudi Arabia.`,
          `Saudi workers can only take part in company-level councils controlled by management.`,
          `Egyptian unions played a key role in the 2011 revolution.`,
          `Syria's only permitted trade union is directly controlled by the Ba'ath Party.`,
          `Kafala ties a migrant worker's legal status to the employer.`
        ] },
        { t: `Test-taker facts: oil and trade`, pack: true, items: [
          `The 1973 oil embargo by Arab OPEC members targeted the US and the Netherlands.`,
          `The Suez Canal carries about 10% of world trade volume, and Hormuz about 20% of the world's oil.`,
          `Saudi Arabia joined the WTO in December 2005.`
        ] },
        { t: `Oil and the state`, items: [
          `A rentier state earns most of its revenue from external rents like oil.`,
          `OPEC was founded in 1960 in Baghdad.`,
          `The Gulf social contract traditionally trades state benefits for political acquiescence.`,
          `In Qatar and the UAE, most residents are expatriates. Algeria is a major natural gas exporter.`
        ] },
        { t: `Wealth funds and diversification`, items: [
          `Sovereign wealth funds: PIF (Saudi Arabia), ADIA (Abu Dhabi), QIA (Qatar).`,
          `Vision 2030 followed the 2014 oil price collapse. Diversification means reducing dependence on hydrocarbons.`,
          `Egypt earns hard currency from Suez Canal revenue. Jordan relies heavily on remittances and aid.`
        ] },
        { t: `Money and finance`, items: [
          `Islamic finance prohibits riba (interest).`,
          `Most GCC currencies are pegged to the US dollar. Egypt's currency is the pound and Morocco's is the dirham.`,
          `The informal economy is work and trade outside formal regulation.`
        ] }
      ],
      terms: [[`Rentier state`, ``, `Lives mainly on external rents such as oil`], [`Riba`, `ربا`, `Interest, prohibited in Islamic finance`], [`PIF`, ``, `Public Investment Fund, Saudi Arabia`], [`Diversification`, ``, `Reducing reliance on oil`]]
    },
    M11: {
      intro: `Arab nationalism, courts and corruption, and how power is organized in monarchies and republics.`,
      stats: [[`1967`, `Six-Day War damages Arab nationalism`], [`7`, `emirates in the UAE`], [`~95%`, `of Syrian judges were Ba'ath (2010)`]],
      sections: [
        { t: `Test-taker facts: Arab nationalism`, pack: true, items: [
          `The main goal of Arab nationalism is to end Western influence in the Arab world.`,
          `The 1967 Six-Day War was a decisive blow to the credibility of Arab nationalism. It did not become stronger and more unified after the Arab Spring.`,
          `The Ba'ath Party was a secular Arab socialist movement, not an Islamist one.`,
          `Gulf monarchies never fully embraced Pan-Arabism because it threatened their dynastic legitimacy.`
        ] },
        { t: `Test-taker facts: courts and corruption`, pack: true, items: [
          `Saudi Arabia: the constitution declares judicial independence, but the king can intervene in judicial matters by royal decree.`,
          `Syria: the 1968 SSSC accepted hearsay as evidence and allowed no procedural appeals. About 95% of Syrian judges were Ba'ath Party members in 2010, per the US State Department.`,
          `Yemen: judges are appointed and removed by the executive branch.`,
          `The UAE is rated the cleanest Arab country by Transparency International.`,
          `Egypt's Emergency Law was not in effect from 1970 to 2005 as the test pack's false statement claims.`
        ] },
        { t: `Monarchies`, items: [
          `Oman and Saudi Arabia are usually classed as absolute monarchies. Oman's ruler is a Sultan.`,
          `Jordan is a constitutional monarchy. Morocco's king is Commander of the Faithful.`,
          `Kuwait's head of state is the Emir, and its elected legislature is the National Assembly. Saudi Arabia's Consultative Council is the Majlis ash-Shura.`,
          `The UAE is a federation of seven emirates with Abu Dhabi as capital. Qatar's emir since 2013 is Tamim bin Hamad Al Thani.`
        ] },
        { t: `Republics and systems`, items: [
          `Lebanon's confessional system allocates offices by religious community. Under the National Pact the president is a Maronite Christian.`,
          `Iraq is a parliamentary republic. The Ba'ath Party long ruled Syria, and Iraq until 2003.`,
          `Egypt's Hosni Mubarak ruled for about 30 years. Mohamed Morsi was removed by the army in July 2013.`
        ] },
        { t: `After 2011`, items: [
          `Tunisia adopted a new constitution in 2014. After Gaddafi's fall, Libya had rival governments and conflict.`,
          `Yemen's civil war began after the Houthi takeover of Sanaa in 2014. Bashar al-Assad's rule in Syria ended in December 2024.`
        ] }
      ],
      terms: [[`Ba'athism`, ``, `Secular Arab socialist movement`], [`Pan-Arabism`, ``, `Unity of the Arab peoples`], [`Confessionalism`, ``, `Offices allocated by religious community`], [`Majlis ash-Shura`, `مجلس الشورى`, `Consultative council`], [`Commander of the Faithful`, ``, `Religious title of Morocco's king`]]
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
    .lm-sec.pack{border-left:4px solid var(--p,#6750a4);}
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
    card.setAttribute('aria-label', mod.n + ' ' + mod.t + ' brief');

    const head = el('div', 'lm-head');
    head.append(el('p', 'lm-eyebrow', mod.n + ' \u00b7 Fursa Brief'), el('h2', '', mod.t), el('p', '', mod.s));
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
      const box = el('section', 'lm-sec' + (sec.pack ? ' pack' : ''));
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
      const mod = (window.AS2_CORE || window.AS2 || []).find(m => m.n === key);
      if (!info || !mod) return;
      const pill = el('button', 'learn-pill');
      pill.type = 'button';
      pill.setAttribute('aria-label', 'Open the Fursa Brief for ' + mod.t);
      const icon = el('span', 'material-symbols-rounded', 'menu_book');
      icon.setAttribute('aria-hidden', 'true');
      pill.append(icon, document.createTextNode('Brief'));
      pill.addEventListener('click', () => open(mod, info, pill));
      cardEl.append(pill);
    });
  }

  new MutationObserver(decorate).observe(mods, { childList: true });
  decorate();
})();
