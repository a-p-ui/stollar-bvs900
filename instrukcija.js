
const tasks = [...document.querySelectorAll('#vedliai article')];
const taskNav = document.querySelector('nav');
const selectedStep = new Map();

for (const article of tasks) {
  const title = article.querySelector('h2');
  const steps = [...article.querySelectorAll('.steps li')];
  const back = document.createElement('a');
  back.href = '#uzduotys';
  back.className = 'back';
  back.textContent = '← Visos užduotys';
  title.before(back);

  const count = document.createElement('p');
  count.className = 'counter';
  title.after(count);
  const pager = document.createElement('div');
  pager.className = 'pager';
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = 'Atgal';
  const next = document.createElement('button');
  next.type = 'button';
  pager.append(previous, next);
  article.append(pager);
  article.querySelector('.steps').classList.add('guided');

  function showStep(index, moveFocus) {
    selectedStep.set(article.id, index);
    count.textContent = 'Žingsnis ' + (index + 1) + ' iš ' + steps.length;
    previous.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? 'Baigti užduotį' : 'Kitas žingsnis';
    steps.forEach((step, number) => { step.hidden = number !== index; });
    if (moveFocus) {
      const heading = steps[index].querySelector('h3');
      heading.tabIndex = -1;
      heading.focus();
    }
  }
  previous.addEventListener('click', () => showStep(selectedStep.get(article.id) - 1, true));
  next.addEventListener('click', () => {
    const index = selectedStep.get(article.id) + 1;
    if (index === steps.length) {
      showStep(0, false);
      location.hash = 'uzduotys';
    } else {
      showStep(index, true);
    }
  });
  showStep(0, false);
}

function showTask(moveFocus) {
  const choice = tasks.find(article => '#' + article.id === location.hash);
  for (const article of tasks) article.hidden = article !== choice;
  for (const link of taskNav.querySelectorAll('a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (choice && moveFocus) choice.querySelector('h2').focus();
  if (!choice && moveFocus && location.hash === '#uzduotys') document.querySelector('#rinkis').focus();
}
window.addEventListener('hashchange', () => showTask(true));
showTask(false);

const descriptions = document.querySelector('.key-descriptions');
const keys = document.querySelector('.keys');
const marker = document.getElementById('skydelio-zyme');
const keyPositions = [14, 30, 68, 80, 92, 49];
const help = document.createElement('p');
help.className = 'key-help';
help.id = 'mygtuko-paaiskinimas';
help.setAttribute('aria-live', 'polite');
keys.after(help);

for (const [index, description] of [...descriptions.querySelectorAll('details')].entries()) {
  const key = document.createElement('button');
  key.type = 'button';
  key.textContent = description.querySelector('summary').textContent;
  key.setAttribute('aria-controls', help.id);
  key.addEventListener('click', () => {
    for (const button of keys.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === key));
    }
    help.textContent = description.querySelector('p').textContent;
    marker.style.setProperty('--x', keyPositions[index] + '%');
    marker.style.setProperty('--y', '52%');
  });
  keys.append(key);
}
descriptions.hidden = true;
keys.hidden = false;
keys.querySelector('button').click();
