let value = 0;
const count = document.getElementById('count');
document.getElementById('increment').addEventListener('click', () => { count.textContent = ++value; });
document.getElementById('reset').addEventListener('click', () => { value = 0; count.textContent = value; });
