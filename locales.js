window.questLocales = {
  ru: {
    label: 'Русский', short: 'RU', direction: 'ltr', language: 'Язык', mode: 'Режим чтения',
    skip: 'К чтению', flow: 'Читать', original: 'Оригинал', contents: 'Содержание', episodes: 'Эпизоды',
    prev: 'Назад', next: 'Далее', close: 'Закрыть содержание', pages: 'Страницы', page: 'Страница',
    start: 'Начать чтение', resume: 'Продолжить', home: 'Все комиксы', coming: 'Скоро',
    library: 'Выбери серию', allSeries: 'Все серии', seriesEpisodes: 'К эпизодам серии',
    showEpisodes: 'Смотреть эпизоды', download: 'Скачать PDF', downloadOriginal: 'Скачать оригинал PDF',
    untitledEpisode: (number) => 'Эпизод ' + number,
    mentors: 'Родителям и наставникам', mentorRead: 'Читать вместе', mentorDiscuss: 'Обсудить', mentorPractice: 'Попробовать на неделе',
    count: (number) => number + (number % 100 >= 11 && number % 100 <= 14 ? ' эпизодов' : number % 10 === 1 ? ' эпизод' : [2, 3, 4].includes(number % 10) ? ' эпизода' : ' эпизодов'),
    episode: (number, total) => 'Эпизод ' + number + ' из ' + total,
    readingPart: (number, total) => 'Экран ' + number + ' из ' + total,
    originalAbout: 'О формате', originalHelp: 'Страница из печатного PDF. Иллюстрации, облачка и поля расположены как в книге.',
    zoom: 'Увеличить', fit: 'Вписать страницу', verse: 'Слова из Библии', question: 'Вопрос для обсуждения',
    notes: 'Заметки сохраняются в этом браузере.', notesLabel: 'Твои заметки',
    misha: 'Миша', friend: 'Подруга',
    loadError: 'Не удалось открыть выпуск. Попробуй обновить страницу.'
  },
  en: {
    label: 'English', short: 'EN', direction: 'ltr', language: 'Language', mode: 'Reading mode',
    skip: 'Skip to comic', flow: 'Read', original: 'Original', contents: 'Contents', episodes: 'Episodes',
    prev: 'Back', next: 'Next', close: 'Close contents', pages: 'Pages', page: 'Page',
    start: 'Start reading', resume: 'Continue reading', home: 'All comics', coming: 'Coming soon',
    library: 'Choose a series', allSeries: 'All series', seriesEpisodes: 'Back to series',
    showEpisodes: 'View episodes', download: 'Download PDF', downloadOriginal: 'Download original PDF',
    untitledEpisode: (number) => 'Episode ' + number,
    mentors: 'For parents and mentors', mentorRead: 'Read together', mentorDiscuss: 'Talk it over', mentorPractice: 'Try it this week',
    count: (number) => number + (number === 1 ? ' episode' : ' episodes'),
    episode: (number, total) => 'Episode ' + number + ' of ' + total,
    readingPart: (number, total) => 'Screen ' + number + ' of ' + total,
    originalAbout: 'About this view', originalHelp: 'A page from the print PDF. Artwork, speech bubbles and margins match the book.',
    zoom: 'Zoom in', fit: 'Fit page', verse: 'Words from the Bible', question: 'Let’s talk',
    notes: 'Notes are saved in this browser.', notesLabel: 'Your notes',
    misha: 'Misha', friend: 'Friend',
    loadError: 'Could not open the episode. Try refreshing the page.'
  }
};
