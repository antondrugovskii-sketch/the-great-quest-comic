window.questLocales = {
  ru: {
    label: 'Русский', short: 'RU', direction: 'ltr', language: 'Язык', mode: 'Режим чтения',
    welcome: {
      title: 'LUMEN · Студия христианских комиксов',
      tagline: ['Истории,', 'несущие свет.'],
      welcomeDescription: 'Комиксы о дружбе, вере и выборе.',
      openComics: 'Открыть комиксы',
      support: 'Поддержать проект',
      supportShort: 'Поддержать',
      supportStatus: 'Мы готовим возможность добровольной поддержки LUMEN. Все опубликованные комиксы доступны бесплатно.',
      selectLanguage: 'Выбрать язык',
      toggleTheme: 'Оформление страницы',
      skip: 'Перейти к каталогу',
      home: 'Приветственная страница',
      art: 'Двое друзей читают комикс среди осенних городских пейзажей.',
      logo: 'LUMEN Christian Comics Studio'
    },
    skip: 'К чтению', flow: 'Читать', original: 'Оригинал', contents: 'Содержание', episodes: 'Эпизоды',
    prev: 'Назад', next: 'Далее', close: 'Закрыть содержание', pages: 'Страницы', page: 'Страница',
    start: 'Начать квест', resume: 'Продолжить', restart: 'Начать заново', moreActions: 'Другие действия', home: 'Все комиксы', coming: 'Скоро',
    readDescription: 'Читать описание',
    aboutSeries: 'О серии', editionCredits: 'Команда и выходные данные',
    coverPage: 'Обложка', openerPage: 'Вступление',
    library: 'Выбери серию', allSeries: 'Все серии', seriesEpisodes: 'К эпизодам серии',
    showEpisodes: 'Смотреть эпизоды', download: 'Скачать PDF', downloadOriginal: 'Скачать оригинал PDF',
    untitledEpisode: (number) => 'Эпизод ' + number,
    readingGuide: {
      title: 'Как читать комиксы LUMEN',
      intro: 'Начните с одной сцены. В кадре можно заметить то, чего герой не говорит вслух.',
      panels: [
        ['Самостоятельно', '5–10 минут', 'Прочитай сцену и выбери кадр, который хочется рассмотреть. Назови одну деталь, по которой понятно настроение героя. Запиши вопрос к нему или отправь его другу.', 'Что бы ты сделал на его месте?'],
        ['С ребёнком', '10–15 минут', 'Дайте подростку выбрать сцену и прочитайте реплики по ролям. Остановитесь перед решением героя. Выслушайте версии друг друга, затем откройте следующий кадр.', 'Что в кадре подсказывает, почему герой так поступил?'],
        ['С группой', '20–30 минут', 'Покажите сцену на общем экране или раздайте распечатку. В парах придумайте два решения и их возможные последствия. Соберите варианты и выберите один шаг, который можно попробовать на неделе.', 'Какое решение помогло бы сохранить отношения?']
      ],
      quick: 'Есть две минуты? Возьмите один кадр и задайте один открытый вопрос.',
      example: 'Пример для разговора',
      formats: 'В браузере или на бумаге',
      formatHelp: 'Читайте в браузере с телефона, планшета или компьютера. Для встречи скачайте PDF и в настройках печати выберите страницы одной сцены. Для группы хватит одной копии на пару.',
      formatHelpUpcoming: 'Пока серия готовится, эти способы можно попробовать на первом эпизоде «Великого квеста». Он доступен в браузере и в PDF.',
      browser: 'Читать в браузере',
      sample: 'Открыть «Великий квест»',
      status: 'Серия готовится к выходу. Ниже рабочие названия и анонсы эпизодов.',
      previewStatus: 'В разработке'
    },
    mentors: 'Родителям и наставникам', mentorRead: 'Читать вместе', mentorDiscuss: 'Обсудить', mentorPractice: 'Попробовать на неделе',
    count: (number) => number + (number % 100 >= 11 && number % 100 <= 14 ? ' эпизодов' : number % 10 === 1 ? ' эпизод' : [2, 3, 4].includes(number % 10) ? ' эпизода' : ' эпизодов'),
    episode: (number, total) => 'Эпизод ' + number + ' из ' + total,
    readingPart: (number, total) => 'Экран ' + number + ' из ' + total,
    originalAbout: 'О формате', originalHelp: 'Страница из печатного PDF. Иллюстрации, облачка и поля расположены как в книге.',
    zoom: 'Увеличить', fit: 'Вписать страницу', verse: 'Слова из Библии', question: 'Вопрос для обсуждения',
    openReading: 'Открыть полный отрывок', returnToStory: 'Вернуться к сцене',
    notes: 'Заметки сохраняются в этом браузере.', notesLabel: 'Твои заметки', notesPrompt: 'Напиши здесь свои мысли…',
    nextEpisode: 'Следующий эпизод', readNextEpisode: 'Читать следующий эпизод', viewNextEpisode: 'Выпуск в каталоге',
    misha: 'Миша', friend: 'Подруга', innerVoice: 'про себя',
    settings: 'Настройки чтения', closeDialog: 'Закрыть', textSize: 'Размер текста',
    theme: 'Тема', themeSystem: 'Как в системе', themeLight: 'Светлая тема', themeDark: 'Тёмная тема',
    hideControls: 'Скрыть панели', showControls: 'Показать панели', fullImage: 'Открыть изображение целиком',
    imageError: 'Изображение не загрузилось.', retry: 'Повторить', zoomOut: 'Уменьшить',
    scene: 'Сцена', readProgress: 'Прогресс чтения',
    loadError: 'Не удалось открыть выпуск. Попробуй обновить страницу.'
  },
  en: {
    label: 'English', short: 'EN', direction: 'ltr', language: 'Language', mode: 'Reading mode',
    welcome: {
      title: 'LUMEN · Christian Comics Studio',
      tagline: ['Stories that', 'carry light.'],
      welcomeDescription: 'Comics about friendship, faith, and choice.',
      openComics: 'Explore comics',
      support: 'Support the project',
      supportShort: 'Support',
      supportStatus: 'We’re preparing a way to support LUMEN voluntarily. All published comics are available to read for free.',
      selectLanguage: 'Choose a language',
      toggleTheme: 'Page appearance',
      skip: 'Skip to the comics library',
      home: 'Welcome page',
      art: 'Two friends discover a comic together against an autumn city backdrop.',
      logo: 'LUMEN Christian Comics Studio'
    },
    skip: 'Skip to comic', flow: 'Read', original: 'Original', contents: 'Contents', episodes: 'Episodes',
    prev: 'Back', next: 'Next', close: 'Close contents', pages: 'Pages', page: 'Page',
    start: 'Start the quest', resume: 'Continue reading', restart: 'Start over', moreActions: 'More actions', home: 'All comics', coming: 'Coming soon',
    readDescription: 'Read description',
    aboutSeries: 'About the series', editionCredits: 'Team and publication details',
    coverPage: 'Cover', openerPage: 'Introduction',
    library: 'Choose a series', allSeries: 'All series', seriesEpisodes: 'Back to series',
    showEpisodes: 'View episodes', download: 'Download PDF', downloadOriginal: 'Download original PDF',
    untitledEpisode: (number) => 'Episode ' + number,
    readingGuide: {
      title: 'How to read LUMEN comics',
      intro: 'Start with one scene. A panel can show you something a character leaves unsaid.',
      panels: [
        ['On your own', '5–10 minutes', 'Read a scene and choose one panel to look at closely. Find a detail that reveals how a character feels. Write down a question you would ask them or send it to a friend.', 'What would you do in their place?'],
        ['With your teen', '10–15 minutes', 'Let your teen choose a scene and take turns voicing the characters. Pause before the character makes a choice. Share your ideas, then turn to the next panel.', 'What in the panel helps explain the character’s choice?'],
        ['With a group', '20–30 minutes', 'Show a scene on a shared screen or hand out a printout. In pairs, think of two choices and what might follow from each. Share your ideas and pick one small action to try this week.', 'Which choice might help repair the relationship?']
      ],
      quick: 'Only have two minutes? Pick a single panel and ask one open-ended question.',
      example: 'A conversation starter',
      formats: 'In your browser or on paper',
      formatHelp: 'Read in your browser on a phone, tablet or computer. For a meeting, download the PDF and select the pages for one scene in the print dialog. One copy per pair is enough for a group.',
      formatHelpUpcoming: 'While this series is in development, try these ideas with the first episode of The Great Quest, available in your browser and as a PDF.',
      browser: 'Read in your browser',
      sample: 'Open The Great Quest',
      status: 'The series is in development. Explore the working titles and episode previews below.',
      previewStatus: 'In development'
    },
    mentors: 'For parents and mentors', mentorRead: 'Read together', mentorDiscuss: 'Talk it over', mentorPractice: 'Try it this week',
    count: (number) => number + (number === 1 ? ' episode' : ' episodes'),
    episode: (number, total) => 'Episode ' + number + ' of ' + total,
    readingPart: (number, total) => 'Screen ' + number + ' of ' + total,
    originalAbout: 'About this view', originalHelp: 'A page from the print PDF. Artwork, speech bubbles and margins match the book.',
    zoom: 'Zoom in', fit: 'Fit page', verse: 'Words from the Bible', question: 'Let’s talk',
    openReading: 'Open the full reading', returnToStory: 'Back to the scene',
    notes: 'Notes are saved in this browser.', notesLabel: 'Your notes', notesPrompt: 'Write your thoughts here…',
    nextEpisode: 'Next episode', readNextEpisode: 'Read the next episode', viewNextEpisode: 'View episode in catalog',
    misha: 'Misha', friend: 'Friend', innerVoice: 'to herself',
    settings: 'Reading settings', closeDialog: 'Close', textSize: 'Text size',
    theme: 'Theme', themeSystem: 'Use system setting', themeLight: 'Light mode', themeDark: 'Dark mode',
    hideControls: 'Hide controls', showControls: 'Show controls', fullImage: 'View full image',
    imageError: 'The image couldn’t load.', retry: 'Retry', zoomOut: 'Zoom out',
    scene: 'Scene', readProgress: 'Reading progress',
    loadError: 'Could not open the episode. Try refreshing the page.'
  }
};
window.lumenLanguages = {
  entries: window.questLocales,
  fallback: 'en',
  welcomeOnly: ['Привет!', 'Hello!', '¡Hola!', 'Hej!', 'Bonjour!', 'Hallo!', 'Ciao!', 'Olá!', '你好！', 'こんにちは', '안녕하세요', 'שלום', 'مرحبًا'],
  choose(explicit, saved) {
    for (const preferred of [explicit, saved, ...(navigator.languages ?? [])]) {
      if (!preferred) continue;
      const key = Object.keys(this.entries).find(code =>
        code.toLowerCase() === preferred.toLowerCase() ||
        code.toLowerCase() === preferred.toLowerCase().split('-')[0]);
      if (key) return key;
    }
    return this.fallback;
  },
  welcome(code) {
    return {...this.entries[this.fallback].welcome, ...this.entries[code]?.welcome};
  }
};
