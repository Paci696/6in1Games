const words = ["GALAXY", "MAGE", "ARCANIS", "STAR", "DIMENSION", "PORTAL", "SHARD"];
let hg;
function hgNew() { hg = { word: words[Math.floor(Math.random() * words.length)], guessed: [], wrong: 0, max: 6 }; renderHg(); }
function renderHg() {
    const w = hg.word.split(''); document.getElementById('hg-word').innerHTML = w.map(ch => hg.guessed.includes(ch) ? ch : '_').join(' ');
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''); const lettersDiv = document.getElementById('hg-letters'); lettersDiv.innerHTML = ''; letters.forEach(l => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = l; b.disabled = hg.guessed.includes(l) || hg.over; b.addEventListener('click', () => { hg.guessed.push(l); if (!hg.word.includes(l)) hg.wrong++; checkHg(); renderHg(); }); lettersDiv.appendChild(b); }); document.getElementById('hg-msg').textContent = `Wrong: ${hg.wrong}/${hg.max}`;
}
function checkHg() { if (hg.wrong >= hg.max) { hg.over = true; alert('You lost — word was: ' + hg.word); } if (hg.word.split('').every(ch => hg.guessed.includes(ch))) { hg.over = true; alert('You guessed it!'); } }
document.getElementById('hg-new').addEventListener('click', hgNew); hgNew();