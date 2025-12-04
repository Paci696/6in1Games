const icons = ['🍒', '🍋', '🔔', '⭐', '7️⃣'];
function slotSpin() {
    const r1 = document.getElementById('r1'), r2 = document.getElementById('r2'), r3 = document.getElementById('r3'); const a = [randIcon(), randIcon(), randIcon()]; r1.textContent = ''; r2.textContent = ''; r3.textContent = ''; let i = 0; const t = setInterval(() => { if (i < 10) { r1.textContent = icons[Math.floor(Math.random() * icons.length)]; r2.textContent = icons[Math.floor(Math.random() * icons.length)]; r3.textContent = icons[Math.floor(Math.random() * icons.length)]; } else { clearInterval(t); r1.textContent = a[0]; r2.textContent = a[1]; r3.textContent = a[2]; checkSlots(a); } i++; }, 80);
}
function randIcon() { return icons[Math.floor(Math.random() * icons.length)]; }
function checkSlots(a) { const msg = document.getElementById('slot-msg'); if (a[0] === a[1] && a[1] === a[2]) msg.textContent = 'Jackpot! You win!'; else if (a[0] === a[1] || a[1] === a[2] || a[0] === a[2]) msg.textContent = 'Nice — two of a kind.'; else msg.textContent = 'No win — try again.'; }
document.getElementById('slot-spin').addEventListener('click', slotSpin);
