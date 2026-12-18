(() => {
  function overlayTail(panel, group, bubble, art, outer, tails) {
    // Coordinates describe clear artwork, not the surrounding stage. Fall
    // back to the signed balloon when a translation or font size cannot fit.
    if (bubble.dataset.delivery) return;
    const slot = panel.hasAttribute('data-desktop-overlay') ? panel.dataset.desktopBalloon : panel.dataset.mobileBalloon;
    const [slotX, slotY, slotWidth, slotHeight, tipX, tipY] = slot.split(',').map(Number);
    panel.style.setProperty('--mobile-bubble-left', art.left + art.width * slotX + 'px');
    panel.style.setProperty('--mobile-bubble-top', art.top + art.height * slotY + 'px');
    panel.style.setProperty('--mobile-bubble-width', art.width * slotWidth + 'px');
    panel.dataset.mobileOverlay = '';
    const label = bubble.querySelector('.block-label');
    label?.classList.add('visually-hidden');
    const box = group.getBoundingClientRect();
    const x = art.left + art.width * tipX;
    const y = art.top + art.height * tipY;
    const baseY = box.bottom - outer.top - 1;
    const baseX = Math.max(box.left - outer.left + 14, Math.min(x, box.right - outer.left - 14));
    if (box.height > art.height * slotHeight || y - baseY < 7 ||
        y - baseY > art.height * .27 || Math.abs(x - baseX) > art.width * .14) {
      delete panel.dataset.mobileOverlay;
      label?.classList.remove('visually-hidden');
      return;
    }
    const tail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const midY = (baseY + y) / 2;
    tail.setAttribute('d', `M ${baseX - 6} ${baseY} Q ${baseX - 6} ${midY} ${x} ${y} Q ${baseX + 6} ${midY} ${baseX + 6} ${baseY}`);
    tails.append(tail);
    bubble.dataset.tail = 'overlay';
    return true;
  }

  function pointTowardSpeaker(tails, panel, bubble, rect, boxes, art, outer, side) {
    if (!bubble.hasAttribute('data-speaker-x') || bubble.dataset.delivery) return;
    const targetX = art.left + art.width * Number(bubble.dataset.speakerX);
    const targetY = art.top + art.height * Number(bubble.dataset.speakerY);
    const local = {left: rect.left - outer.left, right: rect.right - outer.left,
      top: rect.top - outer.top, bottom: rect.bottom - outer.top};
    const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
    const x = side
      ? (targetX < local.left ? local.left + 1 : local.right - 1)
      : clamp(targetX, local.left + 18, local.right - 18);
    const y = side
      ? clamp(targetY, local.top + 18, local.bottom - 18)
      : local.top + 1;
    const reach = 13;
    const tipX = side ? x + Math.sign(targetX - x) * reach : x + clamp((targetX - x) * .25, -7, 7);
    const tipY = side ? y + clamp((targetY - y) * .25, -7, 7) : y - reach;
    const a = side ? [x, y - 7] : [x - 7, y];
    const b = side ? [x, y + 7] : [x + 7, y];
    const xMin = Math.min(a[0], b[0], tipX) + outer.left;
    const xMax = Math.max(a[0], b[0], tipX) + outer.left;
    const yMin = Math.min(a[1], b[1], tipY) + outer.top;
    const yMax = Math.max(a[1], b[1], tipY) + outer.top;
    if (boxes.some(other => other.bubble !== bubble &&
        xMin < other.rect.right && xMax > other.rect.left &&
        yMin < other.rect.bottom && yMax > other.rect.top)) return;
    const tail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tail.setAttribute('d', `M ${a.join(' ')} L ${tipX} ${tipY} L ${b.join(' ')}`);
    tails.append(tail);
    bubble.dataset.tail = 'short';
  }

  function positionTails(panel) {
    const image = panel.querySelector('img');
    if (!image?.naturalWidth) return;
    const group = panel.querySelector('.bubble-group');
    const outer = panel.getBoundingClientRect();
    const balloons = [...group.querySelectorAll(':scope > .speech-balloon')];
    const layout = getComputedStyle(panel);
    const side = layout.getPropertyValue('--speech-on-side').trim() === 'yes';
    const fillWidth = layout.getPropertyValue('--speech-fill-width').trim() === 'yes';
    if (!fillWidth) delete panel.dataset.mobileOverlay;
    if (!side) delete panel.dataset.desktopOverlay;
    // A direct tail from the first balloon could cut through the second in a stack.
    const stacked = balloons.length > 1 && getComputedStyle(group).gridTemplateColumns.split(' ').length === 1;
    const directBalloons = new Set(balloons.filter((bubble, index) =>
      bubble.hasAttribute('data-tail-bend-x') && !(stacked && index < balloons.length - 1)
    ));
    for (const bubble of balloons) {
      if (!side || !bubble.hasAttribute('data-side-x')) {
        bubble.querySelector('.block-label')?.classList.toggle('visually-hidden',
          !side && !fillWidth && directBalloons.has(bubble));
      }
    }
    const fit = () => {
      const box = image.getBoundingClientRect();
      // Project onto the visible artwork inside the image element's contain box.
      const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      return {
        width, height, left: box.left - outer.left + (box.width - width) / 2,
        top: box.top - outer.top + (box.height - height) / 2
      };
    };
    if (side || fillWidth) delete panel.dataset.overlay;
    else if (panel.dataset.clearTop) {
      panel.dataset.overlay = '';
      const full = fit();
      const bubbleWidth = Math.max(0, Math.min(outer.width - 16, full.width * 1.32));
      panel.style.setProperty('--bubble-left', (outer.width - bubbleWidth) / 2 + 'px');
      panel.style.setProperty('--bubble-top', full.top + 8 + 'px');
      panel.style.setProperty('--bubble-width', bubbleWidth + 'px');
      const clear = full.height * Number(panel.dataset.clearTop);
      const margin = directBalloons.size ? 12 : 28;
      if (group.offsetHeight + margin > clear) delete panel.dataset.overlay;
    }
    const balloonsHeight = side && panel.dataset.sideLayout === 'both'
      ? Math.max(...balloons.map(bubble => bubble.offsetHeight))
      : group.offsetHeight;
    panel.style.setProperty('--balloons-height', (panel.hasAttribute('data-overlay') ? 0 : balloonsHeight) + 'px');
    if (fillWidth && !panel.hasAttribute('data-mobile-balloon') && matchMedia('(width < 42rem)').matches) {
      const dock = document.querySelector('.dock');
      const imageHeight = image.clientWidth * image.naturalHeight / image.naturalWidth;
      const padding = parseFloat(layout.paddingTop) + parseFloat(layout.paddingBottom);
      const gap = parseFloat(layout.rowGap);
      const available = dock?.getBoundingClientRect().top - (outer.top + scrollY)
        - balloonsHeight - padding - gap - 8;
      // Fit a nearly complete scene without cropping or materially shrinking the art.
      if (dock?.offsetHeight && available < imageHeight && available >= imageHeight * .85) {
        panel.style.setProperty('--phone-art-height', Math.floor(available) + 'px');
      } else {
        panel.style.removeProperty('--phone-art-height');
      }
    }
    const tails = panel.querySelector('.dialogue-tails');
    tails.replaceChildren();
    for (const bubble of balloons) delete bubble.dataset.tail;
    if (side && panel.hasAttribute('data-desktop-balloon') && balloons.length === 1) {
      panel.dataset.desktopOverlay = '';
      if (overlayTail(panel, group, balloons[0], fit(), outer, tails)) return;
      delete panel.dataset.desktopOverlay;
    }
    if (fillWidth && panel.hasAttribute('data-mobile-balloon') && balloons.length === 1 &&
        overlayTail(panel, group, balloons[0], fit(), outer, tails)) return;

    const art = fit();
    const {width, height, left, top} = art;
    // Measure every balloon before toggling labels, which can change its height.
    const boxes = balloons.map(bubble => ({bubble, rect: bubble.getBoundingClientRect()}));
    for (const {bubble, rect} of boxes) {
      if (fillWidth || (side ? !bubble.hasAttribute('data-side-x') : !bubble.hasAttribute('data-x'))) {
        pointTowardSpeaker(tails, panel, bubble, rect, boxes, art, outer, side);
        continue;
      }
      const targetX = left + width * Number(side ? bubble.dataset.sideX : bubble.dataset.x);
      const targetY = top + height * Number(side ? bubble.dataset.sideY : bubble.dataset.y);
      const tail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (side) {
        const fromLeft = bubble.dataset.sideEdge === 'left';
        const x = fromLeft ? rect.right - outer.left - 1 : rect.left - outer.left + 1;
        const y = Math.max(rect.top - outer.top + 18, Math.min(targetY, rect.bottom - outer.top - 18));
        const xMin = Math.min(x, targetX) + outer.left;
        const xMax = Math.max(x, targetX) + outer.left;
        const yMin = Math.min(y - 7, targetY) + outer.top;
        const yMax = Math.max(y + 7, targetY) + outer.top;
        // The Bézier curves stay within these bounds. Ignore the one-pixel
        // attachment inside the border when stacked balloons share an edge.
        const obstructed = boxes.some(other => other.bubble !== bubble &&
          xMin < other.rect.right - 1 && xMax > other.rect.left + 1 &&
          yMin < other.rect.bottom && yMax > other.rect.top);
        const pointsOutward = fromLeft ? targetX > x : targetX < x;
        bubble.querySelector('.block-label')?.classList.toggle('visually-hidden', !obstructed && pointsOutward);
        if (obstructed || !pointsOutward) {
          pointTowardSpeaker(tails, panel, bubble, rect, boxes, art, outer, side);
          continue;
        }
        const bendX = (x + targetX) / 2;
        if (bubble.hasAttribute('data-safe-entry')) {
          // A reviewed horizontal corridor inside the artwork. Make the
          // vertical turn in the gap outside it, regardless of text wraps.
          const entryX = fromLeft ? left : left + width;
          const gapX = (x + entryX) / 2;
          if ((fromLeft && x >= entryX) || (!fromLeft && x <= entryX)) {
            bubble.querySelector('.block-label')?.classList.remove('visually-hidden');
            continue;
          }
          tail.setAttribute('d', `M ${x} ${y - 6} Q ${gapX} ${y - 6} ${entryX} ${targetY - 3} L ${targetX} ${targetY} L ${entryX} ${targetY + 3} Q ${gapX} ${y + 6} ${x} ${y + 6}`);
        } else {
          tail.setAttribute('d', `M ${x} ${y - 7} Q ${bendX} ${y - 7} ${targetX} ${targetY} Q ${bendX} ${y + 7} ${x} ${y + 7}`);
        }
        tails.append(tail);
        bubble.dataset.tail = 'side';
        continue;
      }
      const bendX = directBalloons.has(bubble) ? bubble.dataset.tailBendX : undefined;
      const baseX = bendX === undefined ? targetX : left + width * Number(bendX);
      const x = Math.max(rect.left - outer.left + 16, Math.min(baseX, rect.right - outer.left - 16));
      const y = rect.bottom - outer.top - 1;
      const dx = targetX - x;
      const dy = targetY - y;
      const length = Math.hypot(dx, dy) || 1;
      const maxReach = stacked && bubble.nextElementSibling ? 12 : 19;
      const reach = Math.min(maxReach, Math.max(7, panel.hasAttribute('data-overlay') ? targetY - y : top - y));
      const tipX = x + dx * reach / length;
      const tipY = y + dy * reach / length;
      if (bendX !== undefined && dy > 10) {
        const bendY = y + dy * .7;
        const approachX = targetX - Math.sign(dx) * 12;
        tail.setAttribute('d', `M ${x - 8} ${y} C ${x - 8} ${bendY} ${approachX - 4} ${targetY - 19} ${targetX} ${targetY} C ${approachX + 4} ${targetY - 22} ${x + 8} ${bendY} ${x + 8} ${y}`);
      } else {
        tail.setAttribute('d', `M ${x - 7} ${y} L ${tipX} ${tipY} L ${x + 7} ${y}`);
      }
      tails.append(tail);
      bubble.dataset.tail = 'above';
    }
  }
  function observeDialoguePanel(panel) {
    const image = panel.querySelector('img');
    const update = () => positionTails(panel);
    const observer = new ResizeObserver(update);
    image.addEventListener('load', update);
    window.addEventListener('resize', update);
    observer.observe(image);
    panel.querySelectorAll('.speech-balloon').forEach(bubble => observer.observe(bubble));
    update();
    return () => {
      observer.disconnect();
      image.removeEventListener('load', update);
      window.removeEventListener('resize', update);
    };
  }

  window.observeDialoguePanel = observeDialoguePanel;
  document.querySelectorAll('.dialogue-panel').forEach(observeDialoguePanel);
})();
