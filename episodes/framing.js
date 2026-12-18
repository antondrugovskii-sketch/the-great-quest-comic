// Intrinsic sizes keep each original panel intact and reserve space during loading.
const questMobileWidths = [480, 800];
window.questFrames = {
  'episodes/01/art/01-1.webp': {width: 1049, height: 1499, widths: questMobileWidths, layout: 'portrait', coverFocus: '50% 64%'},
  'episodes/01/art/07-1.webp': {width: 1190, height: 1322, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.25, dialogueSide: {edge: 'left'}},
  'episodes/01/art/08-1.webp': {width: 1250, height: 521, widths: questMobileWidths, layout: 'panorama', dialogueSide: {edge: 'below'}, reader: 'episodes/01/art/08-1-reader.webp'},
  'episodes/01/art/08-1-reader.webp': {width: 1000, height: 800, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/08-2.webp': {width: 1250, height: 521, widths: questMobileWidths, layout: 'panorama', dialogueSide: {edge: 'below'}, copyAspect: 2},
  'episodes/01/art/09-1.webp': {width: 1250, height: 1081, widths: questMobileWidths, layout: 'landscape', dialogueSpace: 0.3, dialogueSide: {edge: 'both', anchors: [{edge: 'left', x: 0.163, y: 0.54}, {edge: 'right', x: 0.884, y: 0.52}]}},
  'episodes/01/art/10-1.webp': {width: 1250, height: 1112, widths: questMobileWidths, layout: 'landscape', dialogueSpace: 0.22, dialogueSide: {edge: 'left', x: 0.106, y: 0.48}},
  'episodes/01/art/11-1.webp': {width: 1145, height: 1283, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.28, dialogueSide: {line: 1, x: 0.85, y: 0.66}},
  'episodes/01/art/12-1.webp': {width: 1250, height: 1214, widths: questMobileWidths, layout: 'multi-panel', dialogueSide: {x: 0.85, y: 0.72}},
  'episodes/01/art/13-1.webp': {width: 1049, height: 1059, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.3, dialogueSide: {edge: 'both', anchors: [{edge: 'left', x: 0.294, y: 0.64}, {edge: 'right'}]}},
  'episodes/01/art/14-1.webp': {width: 1145, height: 1342, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.31},
  'episodes/01/art/15-1.webp': {
    width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama',
    reader: 'episodes/01/art/15-1-mobile.webp'
  },
  'episodes/01/art/15-1-mobile.webp': {width: 1000, height: 800, layout: 'landscape'},
  'episodes/01/art/15-2.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama', reader: 'episodes/01/art/15-2-reader.webp'},
  'episodes/01/art/15-2-reader.webp': {width: 1000, height: 800, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/15-3.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama', reader: 'episodes/01/art/15-3-reader.webp'},
  'episodes/01/art/15-3-reader.webp': {width: 1000, height: 800, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/15-4.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama', reader: 'episodes/01/art/15-4-reader.webp'},
  'episodes/01/art/15-4-reader.webp': {width: 1000, height: 800, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/16-1.webp': {width: 1250, height: 752, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/17-1.webp': {width: 1122, height: 1235, widths: questMobileWidths, layout: 'portrait'},
  'assets/collections/house-ru.webp': {width: 800, height: 1200, widths: [480], layout: 'portrait'},
  'assets/collections/house-en.webp': {width: 800, height: 1200, widths: [480], layout: 'portrait'},
  'assets/collections/episode-10.webp': {width: 800, height: 1200, widths: [480], layout: 'portrait'},
  'series/the-house-that-listens.webp': {width: 1200, height: 1127, widths: questMobileWidths, layout: 'landscape'},
  'series/the-house-that-listens-en.webp': {width: 1200, height: 1200, widths: questMobileWidths, layout: 'landscape', coverFocus: '50% 28%'}
};


Object.assign(window.questFrames, {
  "episodes/02/art/E02-C01.webp": {
    "layout": "portrait"
  },
  "episodes/02/art/E02-P02-01.webp": {
    "layout": "landscape"
  },
  "episodes/02/art/E02-P02-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    },
    "width": 1254,
    "height": 1254
  },
  "episodes/02/art/E02-P02-03.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "left"
    }
  },
  "episodes/02/art/E02-P03-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "left"
    }
  },
  "episodes/02/art/E02-P03-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P04-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P05-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P05-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P05-03.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P06-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    },
    "width": 1254,
    "height": 1254
  },
  "episodes/02/art/E02-P07-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "left"
    }
  },
  "episodes/02/art/E02-P07-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P08-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P08-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P09-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P09-02.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P10-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/02/art/E02-P10-02.webp": {
    "layout": "landscape",
    "speakerAlignment": "center",
    "dialogueSide": {
      "edge": "below"
    }
  },
  "episodes/02/art/E02-P11-01.webp": {
    "layout": "landscape"
  },
  "episodes/02/art/E02-P12-01.webp": {
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    },
    "width": 1254,
    "height": 1254
  }
});

Object.assign(window.questFrames['episodes/02/art/E02-C01.webp'], {width: 1122, height: 1402, widths: questMobileWidths, coverFocus: '50% 59%'});
Object.assign(window.questFrames['episodes/02/art/E02-P02-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths, reader: 'episodes/02/art/E02-P02-01-r2.webp'});
window.questFrames['episodes/02/art/E02-P02-01-r2.webp'] = {width: 1254, height: 1254, widths: questMobileWidths, layout: 'landscape'};
Object.assign(window.questFrames['episodes/02/art/E02-P02-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P02-03.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P03-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths, dialogueSide: {edge: 'left', x: 0.22, y: 0.30}});
Object.assign(window.questFrames['episodes/02/art/E02-P03-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths, dialogueSide: {edge: 'right', x: 0.87, y: 0.405}});
Object.assign(window.questFrames['episodes/02/art/E02-P04-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P05-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P05-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P05-03.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P06-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P07-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P07-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P08-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P08-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P09-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P09-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P10-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P10-02.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P11-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});
Object.assign(window.questFrames['episodes/02/art/E02-P12-01.webp'], {width: 1254, height: 1254, widths: questMobileWidths});

// Episode 02. Coordinates mark an approach just outside the speaking face.
// For a shared column, only the speaker nearest that edge is eligible.
const episodeTwoSpeech = {
  'P02-02': {dialogueMobile: [.60, .022, .37, .19, .585, .26]},
  'P02-03': {dialogueSide: {edge: 'right', x: .60, y: .305}},
  'P03-01': {dialogueSide: {edge: 'left', x: .22, y: .302}},
  'P03-02': {dialogueSide: {edge: 'right', x: .903, y: .407}},
  'P04-01': {dialogueSide: {edge: 'right', x: .808, y: .281}},
  'P05-01': {dialogueSide: {edge: 'right', x: .729, y: .174}},
  'P05-02': {dialogueSide: {edge: 'left', x: .168, y: .429}},
  'P05-03': {dialogueSide: {edge: 'right', x: .947, y: .451}},
  'P06-01': {dialogueSide: {edge: 'right', line: 1, x: .895, y: .498}},
  'P07-01': {dialogueSide: {edge: 'left', x: .149, y: .450}},
  'P07-02': {dialogueSide: {edge: 'right', x: .964, y: .439}},
  'P08-01': {
    dialogueSide: {edge: 'left', x: .144, y: .525},
    dialogueMobile: [.055, .026, .86, .28, .219, .451]
  },
  'P08-02': {dialogueSide: {edge: 'left', x: .159, y: .292}},
  'P09-01': {
    dialogueDesktop: [.10, .055, .69, .205, .421, .283],
    dialogueMobile: [.075, .024, .85, .22, .421, .283]
  },
  'P09-02': {dialogueSide: {edge: 'left', x: .185, y: .325}},
  'P10-01': {
    dialogueSide: {edge: 'right', x: .662, y: .432},
    dialogueMobile: [.06, .025, .86, .25, .587, .367]
  }
};
for (const [frameId, speech] of Object.entries(episodeTwoSpeech)) {
  if (speech.dialogueSide) speech.dialogueSide.safeEntry = true;
  Object.assign(window.questFrames['episodes/02/art/E02-' + frameId + '.webp'], speech);
}

Object.assign(window.questFrames, {
  "episodes/03/art/E03-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/03/art/E03-P01-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P01-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P02-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/03/art/E03-P02-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P02-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P03-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P03-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P04-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P04-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P05-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P05-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P06-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/03/art/E03-P07-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/03/art/E03-P07-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P07-03.webp": {
    "width": 1671,
    "height": 941,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P08-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueDesktop": [0.445, 0.012, 0.47, 0.13, 0.468, 0.153],
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P08-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P09-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P09-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P09-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/03/art/E03-P10-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/03/art/E03-P11-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/03/art/E03-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/03/art/E03-P01-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.24, "y": 0.309, "safeEntry": true}}, "episodes/03/art/E03-P01-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.903, "y": 0.326, "safeEntry": true}}, "episodes/03/art/E03-P02-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P02-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.297, "y": 0.225, "safeEntry": true}}, "episodes/03/art/E03-P02-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.683, "y": 0.124, "safeEntry": true}}, "episodes/03/art/E03-P03-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.163, "y": 0.276, "safeEntry": true}}, "episodes/03/art/E03-P03-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P04-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.143, "y": 0.331, "safeEntry": true}}, "episodes/03/art/E03-P04-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.672, "y": 0.284, "safeEntry": true}}, "episodes/03/art/E03-P05-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P05-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P06-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P07-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P07-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P07-03.webp": {"width": 1671, "height": 941, "widths": [480, 800]}, "episodes/03/art/E03-P08-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P08-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.938, "y": 0.438, "safeEntry": true}}, "episodes/03/art/E03-P09-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.218, "y": 0.247, "safeEntry": true}}, "episodes/03/art/E03-P09-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P09-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P10-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/03/art/E03-P11-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/04/art/E04-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/04/art/E04-P01-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P01-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P01-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/04/art/E04-P02-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P02-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P03-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P03-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P04-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "speakerAlignment": "start",
    "dialogueSide": {
      "edge": "below"
    }
  },
  "episodes/04/art/E04-P04-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P05-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P05-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P06-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P06-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P07-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P07-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/04/art/E04-P10-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/04/art/E04-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/04/art/E04-P01-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P01-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P01-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P02-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P02-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.85, "y": 0.255, "safeEntry": true}}, "episodes/04/art/E04-P03-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P03-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P04-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P04-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P05-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P05-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P06-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P06-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P07-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P07-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/04/art/E04-P10-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/05/art/E05-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/05/art/E05-P01-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/05/art/E05-P01-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P01-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P02-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/05/art/E05-P02-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P03-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P03-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P04-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P04-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "left", "x": 0.061, "y": 0.257, "safeEntry": true
    }
  },
  "episodes/05/art/E05-P05-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P05-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right", "x": 0.9, "y": 0.386, "safeEntry": true
    }
  },
  "episodes/05/art/E05-P05-04.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P06-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/05/art/E05-P06-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P07-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/05/art/E05-P07-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P07-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P08-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P08-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/05/art/E05-P09-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/05/art/E05-P10-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/05/art/E05-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/05/art/E05-P01-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P01-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P01-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P02-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P02-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P03-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P03-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P04-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.776, "y": 0.247, "safeEntry": true}}, "episodes/05/art/E05-P04-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P05-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P05-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P05-04.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.14, "y": 0.19, "safeEntry": true}}, "episodes/05/art/E05-P06-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P06-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P07-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P07-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P07-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.929, "y": 0.237, "safeEntry": true}}, "episodes/05/art/E05-P08-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.262, "y": 0.276, "safeEntry": true}}, "episodes/05/art/E05-P08-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P09-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/05/art/E05-P10-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

window.questFrames['episodes/05/art/E05-P05-03-art.webp'] = {layout: 'landscape', width: 1254, height: 1254, widths: questMobileWidths};

Object.assign(window.questFrames, {
  "episodes/07/art/E07-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/07/art/E07-P01-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/07/art/E07-P01-02.webp": {
    "width": 1447,
    "height": 1087,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P01-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/07/art/E07-P02-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P02-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P03-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P03-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P04-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P04-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P05-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P05-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P06-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P06-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P06-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/07/art/E07-P07-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P07-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P07-04.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P08-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P08-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P08-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P09-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P09-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/07/art/E07-P09-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/07/art/E07-P10-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/07/art/E07-P11-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/07/art/E07-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/07/art/E07-P01-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P01-02.webp": {"width": 1447, "height": 1087, "widths": [480, 800]}, "episodes/07/art/E07-P01-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P02-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.074, "y": 0.357, "safeEntry": true}}, "episodes/07/art/E07-P02-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P03-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P03-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800], "dialogueSide": {"edge": "left", "x": 0.192, "y": 0.304, "safeEntry": true}}, "episodes/07/art/E07-P04-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P04-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800], "dialogueSide": {"edge": "right", "x": 0.868, "y": 0.26, "safeEntry": true}}, "episodes/07/art/E07-P05-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P05-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P06-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P06-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P06-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P07-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P07-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P07-04.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P08-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P08-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P08-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P09-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P09-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/07/art/E07-P09-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P10-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/07/art/E07-P11-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/06/art/E06-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/06/art/E06-P01-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P01-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P01-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P02-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P02-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P03-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P03-02.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P04-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P04-03.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P05-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P06-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P06-04.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P07-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P07-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P07-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P08-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P08-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P09-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P09-04.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P10-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P10-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P10-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/06/art/E06-P11-01.webp": {
    "width": 1536,
    "height": 1024,
    "layout": "landscape"
  },
  "episodes/06/art/E06-P12-01.webp": {
    "width": 1254,
    "height": 1254,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/06/art/E06-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/06/art/E06-P01-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P01-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P01-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P02-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P02-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P03-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P03-02.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P04-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P04-03.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P05-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P06-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P06-04.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}, "episodes/06/art/E06-P07-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P07-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P07-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P08-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P08-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P09-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P09-04.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P10-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P10-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P10-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/06/art/E06-P11-01.webp": {"width": 1536, "height": 1024, "widths": [480, 800]}, "episodes/06/art/E06-P12-01.webp": {"width": 1254, "height": 1254, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/08/art/E08-C01.webp": {
    "width": 1024,
    "height": 1536,
    "layout": "portrait"
  },
  "episodes/08/art/E08-P01-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/08/art/E08-P01-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P01-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P02-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P02-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P02-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P03-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P03-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P04-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P04-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P04-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P05-01.webp": {
    "width": 1774,
    "height": 887,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P05-02.webp": {
    "width": 1774,
    "height": 887,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P06-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P06-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P06-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P07-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P07-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P07-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/08/art/E08-P08-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/08/art/E08-P09-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/08/art/E08-C01.webp": {"width": 1024, "height": 1536, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/08/art/E08-P01-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P01-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P01-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P02-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P02-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P02-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P03-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P03-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P04-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P04-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P04-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P05-01.webp": {"width": 1774, "height": 887, "widths": [480, 800]}, "episodes/08/art/E08-P05-02.webp": {"width": 1774, "height": 887, "widths": [480, 800]}, "episodes/08/art/E08-P06-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P06-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P06-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P07-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P07-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P07-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P08-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/08/art/E08-P09-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/09/art/E09-C01.webp": {
    "width": 1060,
    "height": 1484,
    "layout": "portrait"
  },
  "episodes/09/art/E09-P01-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/09/art/E09-P01-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P01-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P02-01.webp": {
    "width": 1447,
    "height": 1087,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P02-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P03-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P03-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P04-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P04-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P04-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P05-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P05-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P05-03.webp": {
    "width": 1447,
    "height": 1087,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P06-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P06-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P07-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P07-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P08-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/09/art/E09-P08-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P08-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P09-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/09/art/E09-P09-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/09/art/E09-P10-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/09/art/E09-P11-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/09/art/E09-C01.webp": {"width": 1060, "height": 1484, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/09/art/E09-P01-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P01-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P01-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P02-01.webp": {"width": 1447, "height": 1087, "widths": [480, 800]}, "episodes/09/art/E09-P02-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P03-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P03-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P04-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P04-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P04-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P05-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P05-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P05-03.webp": {"width": 1447, "height": 1087, "widths": [480, 800]}, "episodes/09/art/E09-P06-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P06-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P07-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P07-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P08-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P08-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P08-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P09-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P09-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P10-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/09/art/E09-P11-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/10/art/E10-C01.webp": {
    "width": 1060,
    "height": 1484,
    "layout": "portrait"
  },
  "episodes/10/art/E10-P01-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P01-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P02-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/10/art/E10-P02-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P03-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P04-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/10/art/E10-P04-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P04-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P05-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P05-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P06-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P07-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P07-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P08-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P08-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/10/art/E10-P09-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/10/art/E10-P10-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/10/art/E10-P11-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  }
});

for (const [file, properties] of Object.entries({"episodes/10/art/E10-C01.webp": {"width": 1060, "height": 1484, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/10/art/E10-P01-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P01-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P02-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P02-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P03-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P04-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P04-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P04-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P05-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P05-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P06-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P07-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P07-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P08-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P08-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P09-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P10-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/10/art/E10-P11-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

Object.assign(window.questFrames, {
  "episodes/11/art/E11-C01.webp": {
    "width": 1060,
    "height": 1484,
    "layout": "portrait"
  },
  "episodes/11/art/E11-P01-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P01-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P02-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P03-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P04-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P04-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P05-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P06-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P06-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P06-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  },
  "episodes/11/art/E11-P07-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P07-02.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P08-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P09-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P10-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P10-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "speakerAlignment": "start",
    "dialogueSide": {
      "edge": "left"
    }
  },
  "episodes/11/art/E11-P11-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P11-03.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape",
    "dialogueSide": {
      "edge": "right"
    }
  },
  "episodes/11/art/E11-P12-01.webp": {
    "width": 1448,
    "height": 1086,
    "layout": "landscape"
  }
});

for (const [file, properties] of Object.entries({"episodes/11/art/E11-C01.webp": {"width": 1060, "height": 1484, "widths": [480, 800], "coverFocus": "50% 58%"}, "episodes/11/art/E11-P01-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P01-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P02-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P03-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P04-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P04-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P05-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P06-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P06-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P06-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P07-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P07-02.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P08-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P09-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P10-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P10-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P11-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P11-03.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}, "episodes/11/art/E11-P12-01.webp": {"width": 1448, "height": 1086, "widths": [480, 800]}})) Object.assign(window.questFrames[file], properties);

// Cropping applies to the catalog, while the Reader keeps the full scene.
{
  const positions = {
  "episodes/02/art/E02-P02-03.webp": "50% 50%",
  "episodes/03/art/E03-P02-03.webp": "47% 50%",
  "episodes/10/art/E10-P05-02.webp": "52% 50%",
  "episodes/11/art/E11-P08-01.webp": "49% 50%"
};
  for (const [src, position] of Object.entries(positions)) {
    window.questFrames[src].coverFocus = position;
  }
}

window.questFrames["episodes/10/art/E10-C01-notebook.webp"] = { width: 869, height: 1086, widths: [480, 800], layout: "portrait", coverFocus: "50% 50%" };

// Speaker positions reviewed against the artwork used in the reading view.
window.questSpeechAnchors = {
  "E02-P06-01-line-1": [0.35, 0.44],
  "E02-P10-02-line-1": [0.6, 0.43],
  "E02-P12-01-line-1": [0.53, 0.35],
  "E03-P03-02-line-1": [0.46, 0.27],
  "E03-P05-01-line-1": [0.49, 0.38],
  "E03-P07-03-line-1": [0.49, 0.32],
  "E03-P08-01-line-1": [0.468, 0.17],
  "E03-P09-02-line-1": [0.51, 0.26],
  "E03-P09-03-line-1": [0.43, 0.3],
  "E04-P01-01-line-1": [0.58, 0.43],
  "E04-P01-02-line-1": [0.46, 0.37],
  "E04-P02-01-line-1": [0.26, 0.39],
  "E04-P03-02-line-1": [0.51, 0.39],
  "E04-P04-01-line-1": [0.44, 0.36],
  "E04-P04-02-line-1": [0.65, 0.4],
  "E04-P05-01-line-1": [0.58, 0.19],
  "E04-P05-02-line-1": [0.55, 0.3],
  "E04-P06-01-line-1": [0.42, 0.48],
  "E04-P06-02-line-1": [0.61, 0.57],
  "E04-P07-01-line-1": [0.23, 0.3],
  "E04-P07-02-line-1": [0.38, 0.31],
  "E05-P01-02-line-1": [0.44, 0.35],
  "E05-P01-03-line-1": [0.82, 0.32],
  "E05-P02-02-line-1": [0.53, 0.4],
  "E05-P03-01-line-1": [0.46, 0.41],
  "E05-P03-02-line-1": [0.59, 0.33],
  "E05-P05-01-line-1": [0.76, 0.44],
  "E05-P06-02-line-1": [0.3, 0.36],
  "E05-P07-02-line-1": [0.65, 0.34],
  "E05-P08-02-line-1": [0.76, 0.43],
  "E06-P01-02-line": [0.46, 0.27],
  "E06-P01-03-line": [0.27, 0.36],
  "E06-P02-01-line": [0.29, 0.42],
  "E06-P02-02-line": [0.71, 0.36],
  "E06-P07-01-line": [0.42, 0.4],
  "E06-P07-02-line": [0.34, 0.38],
  "E06-P07-03-line": [0.43, 0.37],
  "E06-P08-02-line": [0.37, 0.33],
  "E06-P08-03-line": [0.63, 0.4],
  "E06-P09-01-line": [0.24, 0.35],
  "E06-P09-04-line": [0.77, 0.36],
  "E06-P10-01-line": [0.32, 0.32],
  "E06-P10-02-line": [0.28, 0.39],
  "E06-P10-03-line": [0.42, 0.25],
  "E07-P02-01-line-1": [0.27, 0.4],
  "E07-P02-02-line-1": [0.41, 0.45],
  "E07-P03-01-line-1": [0.48, 0.51],
  "E07-P03-02-line-1": [0.37, 0.36],
  "E07-P04-01-line-1": [0.53, 0.3],
  "E07-P04-02-line-1": [0.72, 0.32],
  "E07-P05-01-line-1": [0.36, 0.31],
  "E07-P05-02-line-1": [0.54, 0.42],
  "E07-P06-01-line-1": [0.22, 0.3],
  "E07-P06-02-line-1": [0.48, 0.33],
  "E07-P07-01-line-1": [0.71, 0.45],
  "E07-P07-02-line-1": [0.49, 0.43],
  "E07-P08-01-line-1": [0.27, 0.41],
  "E07-P08-02-line-1": [0.69, 0.41],
  "E07-P08-03-line-1": [0.33, 0.39],
  "E07-P09-01-line-1": [0.55, 0.3],
  "E07-P09-02-line-1": [0.7, 0.29],
  "E08-P01-02-line-1": [0.47, 0.36],
  "E08-P01-03-line-1": [0.68, 0.3],
  "E08-P02-01-line-1": [0.46, 0.3],
  "E08-P02-02-line-1": [0.59, 0.28],
  "E08-P02-03-line-1": [0.16, 0.35],
  "E08-P03-01-line-1": [0.23, 0.27],
  "E08-P03-02-line-1": [0.64, 0.5],
  "E08-P04-01-line-1": [0.82, 0.28],
  "E08-P04-02-line-1": [0.45, 0.33],
  "E08-P04-03-line-1": [0.57, 0.32],
  "E08-P05-01-line-1": [0.56, 0.33],
  "E08-P05-02-line-1": [0.4, 0.35],
  "E08-P06-01-line-1": [0.77, 0.36],
  "E08-P06-02-line-1": [0.5, 0.36],
  "E08-P06-03-line-1": [0.55, 0.29],
  "E08-P07-01-line-1": [0.65, 0.37],
  "E08-P07-02-line-1": [0.68, 0.27],
  "E08-P07-03-line-1": [0.59, 0.45],
  "E09-P01-02-line-1": [0.27, 0.3],
  "E09-P01-03-line-1": [0.66, 0.3],
  "E09-P02-01-line-1": [0.47, 0.33],
  "E09-P02-02-line-1": [0.62, 0.35],
  "E09-P03-01-line-1": [0.78, 0.29],
  "E09-P03-02-line-1": [0.18, 0.48],
  "E09-P04-01-line-1": [0.63, 0.34],
  "E09-P04-02-line-1": [0.46, 0.45],
  "E09-P04-03-line-1": [0.76, 0.33],
  "E09-P05-01-line-1": [0.3, 0.55],
  "E09-P05-02-line-1": [0.83, 0.56],
  "E09-P05-03-line-1": [0.76, 0.4],
  "E09-P06-01-line-1": [0.46, 0.46],
  "E09-P06-02-line-1": [0.68, 0.38],
  "E09-P07-01-line-1": [0.41, 0.46],
  "E09-P07-02-line-1": [0.13, 0.36],
  "E09-P08-02-line-1": [0.67, 0.39],
  "E09-P08-03-line-1": [0.25, 0.36],
  "E09-P09-01-line-1": [0.45, 0.34],
  "E10-P01-02-line-1": [0.61, 0.32],
  "E10-P02-02-line-1": [0.39, 0.34],
  "E10-P04-02-line-1": [0.42, 0.28],
  "E10-P04-03-line-1": [0.22, 0.34],
  "E10-P05-01-line-1": [0.34, 0.39],
  "E10-P05-02-line-1": [0.69, 0.31],
  "E10-P06-01-line-1": [0.71, 0.34],
  "E10-P07-01-line-1": [0.44, 0.27],
  "E10-P07-02-line-1": [0.6, 0.29],
  "E10-P08-01-line-1": [0.58, 0.36],
  "E10-P08-02-line-1": [0.45, 0.28],
  "E10-P11-01-line-1": [0.35, 0.35],
  "E11-P01-01-line-1": [0.41, 0.28],
  "E11-P01-02-line-1": [0.37, 0.39],
  "E11-P02-01-line-1": [0.77, 0.3],
  "E11-P03-01-line-1": [0.73, 0.26],
  "E11-P04-01-line-1": [0.42, 0.28],
  "E11-P04-02-line-1": [0.6, 0.26],
  "E11-P05-01-line-1": [0.72, 0.26],
  "E11-P06-01-line-1": [0.66, 0.31],
  "E11-P06-02-line-1": [0.27, 0.25],
  "E11-P07-01-line-1": [0.33, 0.22],
  "E11-P07-02-line-1": [0.72, 0.28],
  "E11-P10-01-line-1": [0.82, 0.38],
  "E11-P10-03-line-1": [0.31, 0.31],
  "E11-P11-01-line-1": [0.46, 0.27],
  "E11-P11-03-line-1": [0.26, 0.3],
};
