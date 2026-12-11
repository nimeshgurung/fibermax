function dragScroll(win) {
  let drag = null;
  let glideId = 0;
  const outside = (node) => !node || node === win.document.body || node.id === 'sheet';
  const scrolls = (node) =>
    ['auto', 'scroll'].includes(win.getComputedStyle(node).overflowY) &&
    node.scrollHeight > node.clientHeight + 1;
  const scrollerOf = (node) => {
    if (outside(node)) return null;
    return scrolls(node) ? node : scrollerOf(node.parentElement);
  };
  const ours = (event) => Boolean(drag) && event.pointerId === drag.id;
  const started = (travel) => drag.moved || Math.abs(travel) >= 6;
  const follow = (event, travel) => {
    if (!drag.moved) win.document.documentElement.style.userSelect = 'none';
    drag.moved = true;
    drag.box.scrollTop = drag.top - travel;
    const elapsed = event.timeStamp - drag.at.time || 16;
    drag.speed = (drag.at.y - event.clientY) / elapsed;
    drag.at = { y: event.clientY, time: event.timeStamp };
    win.getSelection()?.removeAllRanges();
  };
  const flingSpeed = (event) => (event.timeStamp - drag.at.time > 80 ? 0 : drag.speed);
  const swallowClick = () => {
    const swallow = (event) => {
      event.stopPropagation();
      event.preventDefault();
    };
    win.addEventListener('click', swallow, true);
    win.setTimeout(() => win.removeEventListener('click', swallow, true), 0);
  };
  const glide = (box, speed) => {
    let velocity = speed;
    let last = win.performance.now();
    const step = (now) => {
      const elapsed = now - last;
      last = now;
      velocity *= Math.pow(0.95, elapsed / 16);
      if (Math.abs(velocity) < 0.02) return;
      box.scrollTop += velocity * elapsed;
      glideId = win.requestAnimationFrame(step);
    };
    glideId = win.requestAnimationFrame(step);
  };
  const press = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    win.cancelAnimationFrame(glideId);
    const box = scrollerOf(event.target);
    if (!box) return;
    const at = { y: event.clientY, time: event.timeStamp };
    drag = { box, id: event.pointerId, start: event.clientY, top: box.scrollTop, at, speed: 0 };
    drag.moved = false;
  };
  const move = (event) => {
    if (!ours(event)) return;
    if (event.buttons === 0) return release(event);
    const travel = event.clientY - drag.start;
    if (started(travel)) follow(event, travel);
  };
  const release = (event) => {
    if (!ours(event)) return;
    const { box, moved } = drag;
    const speed = flingSpeed(event);
    drag = null;
    if (!moved) return;
    win.document.documentElement.style.userSelect = '';
    swallowClick();
    glide(box, speed);
  };
  win.addEventListener('pointerdown', press, true);
  win.addEventListener('pointermove', move, true);
  win.addEventListener('pointerup', release, true);
  win.addEventListener('pointercancel', release, true);
}

export const DRAG_SCROLL = `<script>(${dragScroll})(window)</script></body>`;
