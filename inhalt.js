/* =====================================================================
   ✏️  INHALT DER EINLADUNG – alle Texte, Bilder und Daten stehen hier.
   ---------------------------------------------------------------------
   Regeln beim Bearbeiten:
   • Texte stehen immer zwischen 'einfachen Anführungszeichen'.
   • Braucht ihr im Text selbst ein ' → schreibt stattdessen ’ (oder \').
   • Hinter jedem Eintrag steht ein Komma – das nicht löschen.
   • de = Deutsch · ru = Russisch · uk = Ukrainisch
   ===================================================================== */

window.HOCHZEIT = {

  // Die Verbindung zur Google-Tabelle steht jetzt in der Datei verbindung.js
  // (so können Test- und Live-Version dieselbe inhalt.js benutzen).

  paar: 'Valeriia & Philipp',
  initialen: 'V & P',

  // Für Countdown & Kalendereintrag (JJJJ-MM-TTTHH:MM:SS)
  start: '2027-05-21T12:00:00',
  ende:  '2027-05-22T01:00:00',

  // Kalenderdatei für iPhone/Apple (wird mit hochgeladen). Ändert sich das Datum,
  // muss auch diese Datei angepasst werden – oder ihr lasst es leer (''), dann wird sie automatisch erzeugt.
  kalenderDatei: 'hochzeit.ics',

  /* ---------------- Orte (in dieser Reihenfolge) ----------------
     Der erste Ort wird auch im Kalendereintrag verwendet. */
  orte: [
    {
      titel: { de: 'Unsere Trauung', ru: 'Наше бракосочетание', uk: 'Наше одруження' },
      text: {
        de: 'Zuerst möchten wir vor Jehova unseren Ehebund schließen. Denn eine Ehe, in der er der Dritte im Bund ist, hält auch in schweren Zeiten fest zusammen (Prediger 4:12).',
        ru: 'Сначала мы хотим заключить брачный союз перед Иеговой. Ведь брак, в котором он третий, остаётся крепким даже в трудные времена (Екклезиаст 4:12).',
        uk: 'Спочатку ми хочемо укласти шлюбний союз перед Єговою. Адже шлюб, у якому він третій, залишається міцним навіть у важкі часи (Екклезіаста 4:12).',
      },
      name: 'Königreichssaal Jehovas Zeugen',
      adresse: 'Ulmer Str. 148, 73431 Aalen',
      karte: 'https://www.google.com/maps/search/?api=1&query=K%C3%B6nigreichssaal+Jehovas+Zeugen+Ulmer+Str.+148+73431+Aalen',
    },
    {
      titel: { de: 'Unsere Feier', ru: 'Наш праздник', uk: 'Наше свято' },
      text: {
        de: 'Danach möchten wir mit euch feiern – so wie auch Jesus mit seinen Jüngern zu einer Hochzeit eingeladen war und sich mit den Gästen freute (Johannes 2:1, 2).',
        ru: 'А затем мы хотим отпраздновать это вместе с вами — ведь и Иисус со своими учениками был приглашён на свадьбу и радовался вместе с гостями (Иоанна 2:1, 2).',
        uk: 'А потім ми хочемо відсвяткувати це разом з вами — адже й Ісус зі своїми учнями був запрошений на весілля і радів разом із гостями (Івана 2:1, 2).',
      },
      name: 'MILO Eventlocation',
      adresse: 'Hölzlestraße 17, 73630 Remshalden',
      karte: 'https://www.google.com/maps/search/?api=1&query=MILO+Eventlocation+H%C3%B6lzlestra%C3%9Fe+17+73630+Remshalden',
    },
  ],

  // Bilder: Dateien mit genau diesen Namen mit hochladen.
  // Fehlt ein Bild, wird es einfach weggelassen.
  bilder: {
    titel: 'hero.jpg',
    // Fotos, die zart im Hintergrund einzelner Seiten liegen (leer lassen = kein Foto)
    hintergrund: {
      kalender:   'foto-kuss.jpg',
      geschichte: 'foto-feuer.jpg',
      antwort:    'foto-landschaft.jpg',
    },
    location: ['location-1.jpg', 'location-2.jpg', 'location-3.jpg', 'location-4.jpg', 'location-5.jpg'],
  },

  hotelLink: 'https://www.google.com/maps/search/Hotels+in+der+N%C3%A4he+von+Remshalden',

  /* ---------------- Dresscode ----------------
     Die Stoff-Kreise werden aus dem Farbcode automatisch als Satin gezeichnet. */
  dresscode: {
    text: {
      de: 'Bitte kleidet euch elegant und dezent – keine Sportkleidung und nichts zu Freizügiges. Wir würden uns sehr freuen, wenn ihr Outfits in den Farben unserer Hochzeit wählt:',
      ru: 'Пожалуйста, оденьтесь элегантно и сдержанно — не в спортивную и не в слишком открытую одежду. Мы будем очень благодарны, если вы выберете наряды в цветах нашей свадьбы:',
      uk: 'Будь ласка, одягніться елегантно і стримано — не в спортивний і не в надто відвертий одяг. Ми будемо дуже вдячні, якщо ви оберете наряди в кольорах нашого весілля:',
    },
    // Hinweis-Kasten unter dem Text
    hinweis: {
      de: 'Um Jehova auch mit unserem Äußeren Ehre zu machen, möchten wir uns festlich und zugleich bescheiden und würdig kleiden (1. Timotheus 2:9, 10).',
      ru: 'Чтобы и своим внешним видом приносить славу Иегове, мы хотим одеться празднично, но при этом скромно и достойно (1 Тимофею 2:9, 10).',
      uk: 'Щоб і своїм зовнішнім виглядом прославляти Єгову, ми хочемо вбратися святково, але водночас скромно й гідно (1 Тимофія 2:9, 10).',
    },
    farben: [
      { farbe: '#999981', de: 'Salbei',       ru: 'Шалфейный',         uk: 'Шавлієвий' },
      { farbe: '#837F62', de: 'Olivgrün',     ru: 'Оливково-зелёный',  uk: 'Оливково-зелений' },
      { farbe: '#C7A197', de: 'Altrosa',      ru: 'Пыльная роза',      uk: 'Пудрова троянда' },
      { farbe: '#DABEB3', de: 'Nude-Rosa',    ru: 'Розовый нюд',       uk: 'Рожевий нюд' },
      { farbe: '#C2AD98', de: 'Warmes Taupe', ru: 'Тёплый тауп',       uk: 'Теплий тауп' },
    ],
  },

  // Sprache, wenn der Browser weder Russisch noch Ukrainisch ist
  standardSprache: 'de',

  /* ---------------- Zeitplan ---------------- */
  zeitplan: [
    { zeit: '12:00', de: 'Ansprache',                                  ru: 'Речь',                                                  uk: 'Промова' },
    { zeit: '13:00', de: 'Fotoshooting des Brautpaares · Sektempfang mit Häppchen für die Gäste',
                     ru: 'Фотосессия молодожёнов · приём с шампанским и закусками для гостей',
                     uk: 'Фотосесія молодят · прийом із шампанським і закусками для гостей' },
    { zeit: '15:00', de: 'Fotos mit den Gästen',                       ru: 'Фотосессия с гостями',                                  uk: 'Фотосесія з гостями' },
    { zeit: '16:00', de: 'Beginn des Programms im Saal',               ru: 'Начало программы в зале',                               uk: 'Початок програми в залі' },
    { zeit: '17:00', de: 'Hochzeitstanz',                              ru: 'Танец молодожёнов',                                     uk: 'Танець молодят' },
    { zeit: '17:40', de: 'Abendessen',                                 ru: 'Ужин',                                                  uk: 'Вечеря' },
    { zeit: '18:30', de: 'Freies Programm',                            ru: 'Свободная программа',                                   uk: 'Вільна програма' },
    { zeit: '21:00', de: 'Hochzeitstorte',                             ru: 'Вынос торта',                                           uk: 'Винос торта' },
  ],

  /* ---------------- Häufige Fragen ---------------- */
  fragen: [
    {
      frage: { de: 'Gibt es Parkplätze an der Location?', ru: 'Есть ли возле локации парковка?', uk: 'Чи є біля локації парковка?' },
      antwort: {
        de: 'Ja, direkt an der Location gibt es viele Parkplätze.',
        ru: 'Да, возле локации много парковочных мест.',
        uk: 'Так, біля локації багато місць для паркування.',
      },
    },
    {
      frage: { de: 'Was können wir schenken?', ru: 'Что подарить?', uk: 'Що подарувати?' },
      antwort: {
        de: 'Eure Anwesenheit ist wirklich das schönste Geschenk, das wir uns wünschen können. Wer uns trotzdem eine kleine Freude machen möchte, kann uns beim Start in unser gemeinsames Leben unterstützen – über einen Beitrag zu unserer Zukunft freuen wir uns sehr.',
        ru: 'Ваше присутствие — это действительно лучший подарок, о котором мы могли бы только мечтать. Но если вы хотите сделать небольшой подарок, вы можете поддержать нас в начале нашей семейной жизни — ваш вклад в наше будущее будет для нас очень приятным.',
        uk: 'Ваша присутність — це справді найкращий подарунок, про який ми могли б лише мріяти. Але якщо ви хочете зробити невеликий подарунок, можете підтримати нас на початку нашого сімейного життя — ваш внесок у наше майбутнє буде для нас дуже приємним.',
      },
    },
    {
      frage: { de: 'Dürfen wir etwas zum Essen beitragen?', ru: 'Можно ли что-то принести к столу?', uk: 'Чи можна щось принести до столу?' },
      antwort: {
        de: 'Sehr gerne! Für Hauptspeisen und Beilagen ist gesorgt. Wir freuen uns aber über jeden, der einen frischen Salat, einen Kuchen oder ein leckeres Dessert mitbringen möchte. Bitte sprecht euch dafür kurz mit einer dieser Personen ab:',
        ru: 'С удовольствием! Основные блюда и гарниры мы берём на себя. Но будем рады каждому, кто захочет принести свежий салат, пирог или вкусный десерт. Пожалуйста, согласуйте это с одним из этих людей:',
        uk: 'Із задоволенням! Основні страви й гарніри ми беремо на себе. Але будемо раді кожному, хто захоче принести свіжий салат, пиріг чи смачний десерт. Будь ласка, домовтеся про це з однією з цих людей:',
      },
      // ✏️ Ansprechpartner fürs Essen (Telefon mit Ländervorwahl, z. B. +49 170 1234567)
      kontakte: [
        { name: 'Ansprechpartner/in 1', telefon: '+49 170 0000001' },
        { name: 'Ansprechpartner/in 2', telefon: '+49 170 0000002' },
      ],
    },
    {
      frage: { de: 'Ihr habt eine Idee fürs Programm?', ru: 'У вас есть идея для программы?', uk: 'Маєте ідею для програми?' },
      antwort: {
        // ✏️ Wachtturm-Stelle und Datum unten noch eintragen
        de: 'Wir freuen uns sehr über eure Ideen und Beiträge! Jeder kann mit seinem Beitrag zu einer fröhlichen Stimmung beitragen – ganz im Sinne unseres glücklichen Gottes (1. Timotheus 1:11; w__ __ S. __). Bitte meldet eure Programmideen bis spätestens 15. März 2027 bei einem unserer Festleiter an:',
        ru: 'Мы будем очень рады вашим идеям и выступлениям! Каждый может своим участием создать радостное настроение — как и подобает служителям счастливого Бога (1 Тимофею 1:11; w__ __ стр. __). Пожалуйста, сообщите о своих идеях до 15 марта 2027 года одному из наших распорядителей:',
        uk: 'Ми дуже раді вашим ідеям і виступам! Кожен може своєю участю створити радісний настрій — як і личить служителям щасливого Бога (1 Тимофія 1:11; w__ __ с. __). Будь ласка, повідомте про свої ідеї до 15 березня 2027 року одному з наших розпорядників:',
      },
      // ✏️ Festleiter
      kontakte: [
        { name: 'Festleiter 1', telefon: '+49 170 0000003' },
        { name: 'Festleiter 2', telefon: '+49 170 0000004' },
      ],
    },
  ],

  /* ---------------- Alle übrigen Texte ----------------
     _one = für eine Person (du), _many = für mehrere (ihr) */
  texte: {

    de: {
      anrufen: 'Anrufen',
      wort_titel: 'Ein letztes Wort',
      wort_text: 'In Kolosser 3:14 lesen wir, dass die Liebe ein vollkommenes Band der Einheit ist. Dieses Band möchten wir an unserem Tag mit allen teilen, die uns lieb sind – mit unserer Familie und unseren Freunden. Danke, dass ihr Teil unseres Lebens seid. Bis ganz bald!',
      kalender_titel: 'Unser Tag', uhr: ' Uhr', weiter: 'Scrollen',
      save_the_date: 'Save the Date',
      dresscode_titel: 'Dresscode', nav_dresscode: 'Dresscode', menue: 'Menü',
      farbe_tippen: 'Tippe auf einen Stoff',
      datum: 'Freitag, 21. Mai 2027',
      ort_kurz: 'Aalen · Remshalden',
      gate_willkommen: 'Herzlich willkommen',
      gate_titel: 'Wir heiraten',
      gate_text: 'Bitte gib deinen Namen ein, um deine persönliche Einladung zu öffnen.',
      gate_label: 'Vor- und Nachname',
      gate_button: 'Einladung öffnen',
      warten: 'Einen Moment …',
      begruessung_one: 'Wir würden uns riesig freuen, diesen besonderen Tag mit dir zu feiern.',
      begruessung_many: 'Wir würden uns riesig freuen, diesen besonderen Tag mit euch zu feiern.',
      tage: 'Tage', stunden: 'Std', minuten: 'Min', sekunden: 'Sek',
      heute: 'Heute ist der große Tag!',
      btn_antworten: 'Zu-/Absagen',
      btn_kalender: 'In den Kalender',
      nav_location: 'Location', nav_geschichte: 'Unsere Geschichte', nav_zeitplan: 'Zeitplan',
      nav_unterkunft: 'Unterkünfte', nav_fragen: 'FAQs', nav_antwort: 'Zusage',
      location_titel: 'Wo wir uns sehen',
      btn_route: 'Route planen',
      geschichte_titel: 'Unsere Geschichte',
      geschichte_text: 'Kennengelernt haben wir uns schon 2022 – damals war von mehr zwischen uns aber noch keine Rede. 2023 stellte sich heraus, dass einer von uns schon Gefühle hatte, und 2026 wurde aus diesen Gefühlen mehr als nur Freundschaft.',
      zeitplan_titel: 'Zeitplan',
      unterkunft_titel: 'Unterkünfte',
      unterkunft_text: 'Wenn ihr von weiter weg anreist, braucht ihr sicher eine Übernachtung. Über den Link findet ihr Unterkünfte in der Nähe.',
      btn_hotels: 'Hotels in der Nähe',
      fragen_titel: 'Häufige Fragen',
      antwort_titel_one: 'Kommst du?',
      antwort_titel_many: 'Kommt ihr?',
      antwort_frist: 'Bitte gebt uns bis zum 1. April 2027 Bescheid.',
      ja_one: 'Ich bin dabei!', ja_many: 'Wir sind dabei!',
      nein_one: 'Ich kann leider nicht', nein_many: 'Wir können leider nicht',
      personen_frage: 'Wie viele Personen kommen?',
      personen: { one: 'Person', other: 'Personen' },
      essen_frage: 'Essenswunsch', essen_waehlen: 'Bitte wählen …', essen_person: 'Person', essen_menue: 'Menü',
      essen: { Fleisch: 'Fleisch', Fisch: 'Fisch', Vegetarisch: 'Vegetarisch', Vegan: 'Vegan' },
      allergien: 'Allergien oder Unverträglichkeiten',
      nachricht: 'Nachricht an uns',
      optional: 'optional',
      senden: 'Antwort senden', sendet: 'Wird gesendet …',
      danke_ja: 'Wie schön!',
      danke_ja_text_one: 'Wir freuen uns riesig auf dich.', danke_ja_text_many: 'Wir freuen uns riesig auf euch.',
      danke_nein: 'Schade!',
      danke_nein_text_one: 'Danke für deine Rückmeldung – wir werden dich vermissen.',
      danke_nein_text_many: 'Danke für eure Rückmeldung – wir werden euch vermissen.',
      zusage_fuer: 'Zusage für', absage: 'Absage',
      aendern: 'Antwort ändern',
      nicht_du: 'Nicht {name}?',
      fuss_one: 'Wir freuen uns auf dich!', fuss_many: 'Wir freuen uns auf euch!',
      f_nicht_gefunden: 'Wir haben deinen Namen leider nicht gefunden. Probier es bitte mit Vor- und Nachnamen – oder melde dich kurz bei uns.',
      f_frist: 'Die Antwortfrist ist leider vorbei – meldet euch gerne direkt bei uns.',
      f_ungueltig: 'Da stimmt etwas mit den Angaben nicht. Bitte prüfe das Formular.',
      f_server: 'Da ist etwas schiefgelaufen. Bitte versuch es gleich nochmal.',
      f_netz: 'Keine Verbindung. Bitte prüfe dein Internet und versuch es nochmal.',
      f_name_leer: 'Bitte gib deinen Namen ein.',
      f_auswahl: 'Bitte wähle oben aus, ob du kommst.',
      f_essen: 'Bitte wähle für jede Person ein Menü.',
    },

    ru: {
      anrufen: 'Позвонить',
      wort_titel: 'Несколько слов напоследок',
      wort_text: 'В Колоссянам 3:14 говорится, что любовь — это совершенные узы единства. Этими узами мы хотим поделиться в наш день со всеми, кто нам дорог, — с нашей семьёй и друзьями. Спасибо, что вы есть в нашей жизни. До скорой встречи!',
      kalender_titel: 'Наш день', uhr: '', weiter: 'Листайте',
      save_the_date: 'Save the Date',
      dresscode_titel: 'Дресс-код', nav_dresscode: 'Дресс-код', menue: 'Меню',
      farbe_tippen: 'Нажмите на ткань',
      datum: 'Пятница, 21 мая 2027',
      ort_kurz: 'Аален · Ремсхальден',
      gate_willkommen: 'Добро пожаловать',
      gate_titel: 'Мы женимся',
      gate_text: 'Пожалуйста, введите своё имя, чтобы открыть личное приглашение.',
      gate_label: 'Имя и фамилия',
      gate_button: 'Открыть приглашение',
      warten: 'Минуточку …',
      begruessung_one: 'Мы будем очень рады разделить этот особенный день с тобой.',
      begruessung_many: 'Мы будем очень рады разделить этот особенный день с вами.',
      tage: 'Дней', stunden: 'Часов', minuten: 'Минут', sekunden: 'Секунд',
      heute: 'Сегодня тот самый день!',
      btn_antworten: 'Ответить',
      btn_kalender: 'В календарь',
      nav_location: 'Место', nav_geschichte: 'Наша история', nav_zeitplan: 'Программа',
      nav_unterkunft: 'Где остановиться', nav_fragen: 'Вопросы', nav_antwort: 'Ответ',
      location_titel: 'Где мы встретимся',
      btn_route: 'Построить маршрут',
      geschichte_titel: 'Наша история',
      geschichte_text: 'Мы познакомились ещё в далёком 2022 году, но тогда о чём-то между нами даже речи не шло. В 2023 году оказалось, что у кого-то из нас уже есть чувства, а в 2026 году эти чувства переросли во что-то большее, чем просто дружба.',
      zeitplan_titel: 'Программа дня',
      unterkunft_titel: 'Где остановиться',
      unterkunft_text: 'Если вы едете издалека, вам наверняка понадобится место для ночлега. По ссылке ниже вы найдёте варианты, где можно остановиться.',
      btn_hotels: 'Отели поблизости',
      fragen_titel: 'Частые вопросы',
      antwort_titel_one: 'Ты придёшь?',
      antwort_titel_many: 'Вы придёте?',
      antwort_frist: 'Пожалуйста, ответьте до 1 апреля 2027 года.',
      ja_one: 'Я приду!', ja_many: 'Мы придём!',
      nein_one: 'К сожалению, не смогу', nein_many: 'К сожалению, не сможем',
      personen_frage: 'Сколько человек придёт?',
      personen: { one: 'человек', few: 'человека', many: 'человек', other: 'человека' },
      essen_frage: 'Выбор блюда', essen_waehlen: 'Выберите …', essen_person: 'Гость', essen_menue: 'Меню',
      essen: { Fleisch: 'Мясо', Fisch: 'Рыба', Vegetarisch: 'Вегетарианское', Vegan: 'Веганское' },
      allergien: 'Аллергии или непереносимость продуктов',
      nachricht: 'Сообщение для нас',
      optional: 'необязательно',
      senden: 'Отправить ответ', sendet: 'Отправляем …',
      danke_ja: 'Как здорово!',
      danke_ja_text_one: 'Мы очень ждём тебя.', danke_ja_text_many: 'Мы очень ждём вас.',
      danke_nein: 'Очень жаль!',
      danke_nein_text_one: 'Спасибо за ответ — нам будет тебя не хватать.',
      danke_nein_text_many: 'Спасибо за ответ — нам будет вас не хватать.',
      zusage_fuer: 'Придут:', absage: 'Не смогут прийти',
      aendern: 'Изменить ответ',
      nicht_du: 'Не {name}?',
      fuss_one: 'Мы ждём тебя!', fuss_many: 'Мы ждём вас!',
      f_nicht_gefunden: 'К сожалению, мы не нашли ваше имя. Попробуйте ввести имя и фамилию — или напишите нам.',
      f_frist: 'К сожалению, срок для ответа уже прошёл — свяжитесь с нами напрямую.',
      f_ungueltig: 'Что-то не так с данными. Пожалуйста, проверьте форму.',
      f_server: 'Что-то пошло не так. Пожалуйста, попробуйте ещё раз.',
      f_netz: 'Нет соединения. Проверьте интернет и попробуйте ещё раз.',
      f_name_leer: 'Пожалуйста, введите своё имя.',
      f_auswahl: 'Пожалуйста, выберите, придёте ли вы.',
      f_essen: 'Пожалуйста, выберите блюдо для каждого гостя.',
    },

    uk: {
      anrufen: 'Подзвонити',
      wort_titel: 'Кілька слів наостанок',
      wort_text: 'У Колосян 3:14 сказано, що любов — це досконалий зв’язок єдності. Цим зв’язком ми хочемо поділитися в наш день з усіма, хто нам дорогий, — з нашою родиною та друзями. Дякуємо, що ви є в нашому житті. До зустрічі!',
      kalender_titel: 'Наш день', uhr: '', weiter: 'Гортайте',
      save_the_date: 'Save the Date',
      dresscode_titel: 'Дрес-код', nav_dresscode: 'Дрес-код', menue: 'Меню',
      farbe_tippen: 'Натисніть на тканину',
      datum: 'Пʼятниця, 21 травня 2027',
      ort_kurz: 'Аален · Ремсгальден',
      gate_willkommen: 'Ласкаво просимо',
      gate_titel: 'Ми одружуємося',
      gate_text: 'Будь ласка, введіть своє імʼя, щоб відкрити особисте запрошення.',
      gate_label: 'Імʼя та прізвище',
      gate_button: 'Відкрити запрошення',
      warten: 'Хвилинку …',
      begruessung_one: 'Ми будемо дуже раді розділити цей особливий день з тобою.',
      begruessung_many: 'Ми будемо дуже раді розділити цей особливий день з вами.',
      tage: 'Днів', stunden: 'Годин', minuten: 'Хвилин', sekunden: 'Секунд',
      heute: 'Сьогодні той самий день!',
      btn_antworten: 'Відповісти',
      btn_kalender: 'До календаря',
      nav_location: 'Місце', nav_geschichte: 'Наша історія', nav_zeitplan: 'Програма',
      nav_unterkunft: 'Де зупинитися', nav_fragen: 'Питання', nav_antwort: 'Відповідь',
      location_titel: 'Де ми зустрінемося',
      btn_route: 'Прокласти маршрут',
      geschichte_titel: 'Наша історія',
      geschichte_text: 'Ми познайомилися ще далекого 2022 року, але тоді про щось між нами навіть не йшлося. У 2023 році виявилося, що в когось із нас уже є почуття, а у 2026 році ці почуття переросли в щось більше, ніж просто дружба.',
      zeitplan_titel: 'Програма дня',
      unterkunft_titel: 'Де зупинитися',
      unterkunft_text: 'Якщо ви їдете здалеку, вам, напевно, знадобиться місце для ночівлі. За посиланням нижче ви знайдете варіанти, де можна зупинитися.',
      btn_hotels: 'Готелі поблизу',
      fragen_titel: 'Часті запитання',
      antwort_titel_one: 'Ти прийдеш?',
      antwort_titel_many: 'Ви прийдете?',
      antwort_frist: 'Будь ласка, дайте відповідь до 1 квітня 2027 року.',
      ja_one: 'Я прийду!', ja_many: 'Ми прийдемо!',
      nein_one: 'На жаль, не зможу', nein_many: 'На жаль, не зможемо',
      personen_frage: 'Скільки осіб прийде?',
      personen: { one: 'особа', few: 'особи', many: 'осіб', other: 'особи' },
      essen_frage: 'Вибір страви', essen_waehlen: 'Оберіть …', essen_person: 'Гість', essen_menue: 'Меню',
      essen: { Fleisch: 'Мʼясо', Fisch: 'Риба', Vegetarisch: 'Вегетаріанське', Vegan: 'Веганське' },
      allergien: 'Алергії чи непереносимість продуктів',
      nachricht: 'Повідомлення для нас',
      optional: 'необовʼязково',
      senden: 'Надіслати відповідь', sendet: 'Надсилаємо …',
      danke_ja: 'Як чудово!',
      danke_ja_text_one: 'Ми дуже чекаємо на тебе.', danke_ja_text_many: 'Ми дуже чекаємо на вас.',
      danke_nein: 'Дуже шкода!',
      danke_nein_text_one: 'Дякуємо за відповідь — нам тебе бракуватиме.',
      danke_nein_text_many: 'Дякуємо за відповідь — нам вас бракуватиме.',
      zusage_fuer: 'Прийдуть:', absage: 'Не зможуть прийти',
      aendern: 'Змінити відповідь',
      nicht_du: 'Не {name}?',
      fuss_one: 'Ми чекаємо на тебе!', fuss_many: 'Ми чекаємо на вас!',
      f_nicht_gefunden: 'На жаль, ми не знайшли ваше імʼя. Спробуйте ввести імʼя та прізвище — або напишіть нам.',
      f_frist: 'На жаль, термін для відповіді вже минув — звʼяжіться з нами напряму.',
      f_ungueltig: 'Щось не так із даними. Будь ласка, перевірте форму.',
      f_server: 'Щось пішло не так. Будь ласка, спробуйте ще раз.',
      f_netz: 'Немає зʼєднання. Перевірте інтернет і спробуйте ще раз.',
      f_name_leer: 'Будь ласка, введіть своє імʼя.',
      f_auswahl: 'Будь ласка, оберіть, чи прийдете ви.',
      f_essen: 'Будь ласка, оберіть страву для кожного гостя.',
    },
  },
};
