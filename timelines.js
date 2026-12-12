(() => {
  const button = document.querySelector('.tl-heading button');
  const timeline = document.getElementById('milestones');
  button.hidden = false;
  button.addEventListener('click', () => {
    const compact = timeline.classList.toggle('compact');
    button.setAttribute('aria-expanded', String(!compact));
    button.textContent = compact ? 'Show details' : 'Hide details';
  });
})();
