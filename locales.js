window.questLocales = {
  ru: {
    label: 'Русский', short: 'RU', direction: 'ltr', language: 'Язык', mode: 'Режим чтения',
    skip: 'К чтению', flow: 'Читать', original: 'Оригинал', contents: 'Содержание', episodes: 'Эпизоды',
    prev: 'Назад', next: 'Далее', close: 'Закрыть содержание', pages: 'Страницы', page: 'Страница',
    start: 'Начать чтение', resume: 'Продолжить', home: 'К обложке', coming: 'Скоро',
    episode: (number, total) => 'Эпизод ' + number + ' из ' + total,
    originalHelp: 'Страница из печатного PDF. Иллюстрации, облачка и поля расположены как в книге.',
    zoom: 'Увеличить', fit: 'По ширине', verse: 'Слова из Библии', question: 'Вопрос для обсуждения',
    notes: 'Заметки сохраняются в этом браузере.', notesLabel: 'Твои заметки',
    misha: 'Миша', friend: 'Подруга',
    loadError: 'Не удалось открыть выпуск. Проверь, что рядом с index.html есть папка episodes.'
  },
  en: {
    label: 'English', short: 'EN', direction: 'ltr', language: 'Language', mode: 'Reading mode',
    skip: 'Skip to comic', flow: 'Read', original: 'Original', contents: 'Contents', episodes: 'Episodes',
    prev: 'Back', next: 'Next', close: 'Close contents', pages: 'Pages', page: 'Page',
    start: 'Start reading', resume: 'Continue reading', home: 'Back to cover', coming: 'Coming soon',
    episode: (number, total) => 'Episode ' + number + ' of ' + total,
    originalHelp: 'A page from the print PDF. Artwork, speech bubbles and margins match the book.',
    zoom: 'Zoom in', fit: 'Fit width', verse: 'Words from the Bible', question: 'Let’s talk',
    notes: 'Notes are saved in this browser.', notesLabel: 'Your notes',
    misha: 'Misha', friend: 'Friend',
    loadError: 'Could not open the episode. Check that the episodes folder is next to index.html.'
  }
};
