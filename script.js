document.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => {
    const game = c.dataset.game; document.getElementById('menu').classList.add('hidden');
    document.getElementById(game).classList.remove('hidden');
}));
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.getElementById('menu').classList.remove('hidden');
}));