document.addEventListener('DOMContentLoaded', () => {
  const value = document.getElementById('value');
  const decreaseBtn = document.querySelector('.decrease');
  const resetBtn = document.querySelector('.reset');
  const increaseBtn = document.querySelector('.increase');
  let count = 0;

  function updateDisplay() {
    value.textContent = count;
  }

  function resetColors() {
    value.classList.remove('text-success', 'text-danger', 'text-primary');
  }

  function pulse() {
    value.classList.add('pulse');
    setTimeout(() => value.classList.remove('pulse'), 400);
  }

  increaseBtn.addEventListener('click', () => {
    count++;
    resetColors();
    value.classList.add('text-success'); // green
    updateDisplay();
    pulse();
  });

  decreaseBtn.addEventListener('click', () => {
    count--;
    resetColors();
    value.classList.add('text-danger'); // red
    updateDisplay();
    pulse();
  });

  resetBtn.addEventListener('click', () => {
    count = 0;
    resetColors();
    value.classList.add('text-primary'); // blue
    updateDisplay();
    pulse();
  });
});