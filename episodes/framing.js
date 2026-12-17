// Intrinsic sizes keep each original panel intact and reserve space during loading.
const questMobileWidths = [480, 800];
window.questFrames = {
  'episodes/01/art/01-1.webp': {width: 1049, height: 1499, widths: questMobileWidths, layout: 'portrait', coverFocus: '50% 64%'},
  'episodes/01/art/07-1.webp': {width: 1190, height: 1322, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.25, dialogueSide: {edge: 'left', x: 0.50, y: 0.39}},
  'episodes/01/art/08-1.webp': {width: 1250, height: 521, widths: questMobileWidths, layout: 'panorama', dialogueSide: {edge: 'below'}},
  'episodes/01/art/08-2.webp': {width: 1250, height: 521, widths: questMobileWidths, layout: 'panorama', dialogueSide: {edge: 'below'}, copyAspect: 2},
  'episodes/01/art/09-1.webp': {width: 1250, height: 1081, widths: questMobileWidths, layout: 'landscape', dialogueSpace: 0.3, dialogueSide: {edge: 'both', anchors: [{edge: 'left', x: 0.18, y: 0.54}, {edge: 'right', x: 0.865, y: 0.52}]}},
  'episodes/01/art/10-1.webp': {width: 1250, height: 1112, widths: questMobileWidths, layout: 'landscape', dialogueSpace: 0.22, dialogueSide: {edge: 'left', x: 0.106, y: 0.48}},
  'episodes/01/art/11-1.webp': {width: 1145, height: 1283, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.28, dialogueSide: {line: 1, x: 0.85, y: 0.66}},
  'episodes/01/art/12-1.webp': {width: 1250, height: 1214, widths: questMobileWidths, layout: 'multi-panel', dialogueSide: {x: 0.85, y: 0.72}},
  'episodes/01/art/13-1.webp': {width: 1049, height: 1059, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.3, dialogueSide: {edge: 'both', anchors: [{edge: 'left', x: 0.302, y: 0.64}, {edge: 'right'}]}},
  'episodes/01/art/14-1.webp': {width: 1145, height: 1342, widths: questMobileWidths, layout: 'portrait', dialogueSpace: 0.31},
  'episodes/01/art/15-1.webp': {
    width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama',
    reader: 'episodes/01/art/15-1-mobile.webp'
  },
  'episodes/01/art/15-1-mobile.webp': {width: 1000, height: 800, layout: 'landscape'},
  'episodes/01/art/15-2.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama'},
  'episodes/01/art/15-3.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama'},
  'episodes/01/art/15-4.webp': {width: 1086, height: 294, widths: questMobileWidths, layout: 'panorama'},
  'episodes/01/art/16-1.webp': {width: 1250, height: 752, widths: questMobileWidths, layout: 'landscape'},
  'episodes/01/art/17-1.webp': {width: 1122, height: 1235, widths: questMobileWidths, layout: 'portrait'},
  'series/the-house-that-listens.webp': {width: 1200, height: 1127, widths: questMobileWidths, layout: 'landscape'},
  'series/the-house-that-listens-en.webp': {width: 1200, height: 1200, widths: questMobileWidths, layout: 'landscape', coverFocus: '50% 28%'}
};
