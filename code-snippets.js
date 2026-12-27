// Enhance code blocks without changing their text or requiring a network service.
document.querySelectorAll('pre.python, pre.javascript').forEach(function (pre) {
  const name = pre.classList.contains('python') ? 'Python' : 'JavaScript';
  const wrap = document.createElement('div');
  wrap.className = 'snip';
  pre.before(wrap);
  const bar = document.createElement('div');
  bar.className = 'bar';
  const label = document.createElement('span');
  label.textContent = name;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Копіювати';
  bar.append(label, button);
  wrap.append(bar, pre);
  let timer;
  button.addEventListener('click', async function () {
    const text = pre.querySelector('code').textContent;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = text;
      field.style.position = 'fixed';
      field.style.left = '-9999px';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      button.focus();
    }
    button.textContent = copied ? 'Скопійовано' : 'Не вдалося скопіювати';
    clearTimeout(timer);
    timer = setTimeout(function () { button.textContent = 'Копіювати'; }, 1800);
  });
});
