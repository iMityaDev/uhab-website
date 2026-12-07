const buttons = document.querySelectorAll('.filters button');
const events = document.querySelectorAll('.event');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const platform = button.dataset.platform;
    for (const item of buttons) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    for (const event of events) {
      event.hidden = platform !== 'all' && event.dataset.event !== platform;
    }
  });
}
