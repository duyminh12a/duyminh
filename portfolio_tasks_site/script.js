document.addEventListener('DOMContentLoaded', () => {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // New recommendation form
  const form = document.getElementById('recoForm');
  const input = document.getElementById('recoInput');
  const list = document.getElementById('recoList');
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('closePopup');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;

    const bq = document.createElement('blockquote');
    bq.className = 'reco';
    bq.textContent = `“${text}” — Anonymous`;
    list.appendChild(bq);

    // Show confirmation popup
    popup.classList.remove('hidden');
    input.value = '';
    input.blur();
  });

  closeBtn.addEventListener('click', () => popup.classList.add('hidden'));
  popup.addEventListener('click', (e) => {
    if(e.target === popup){ popup.classList.add('hidden'); }
  });

  // Clicking home icon scrolls to top
  document.getElementById('homeIcon').addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
});