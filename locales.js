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
