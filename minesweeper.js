const msBoard = document.getElementById('ms-board');
let msState;
function msNew() {
    const size = 6, mines = 6; msState = { size, mines, grid: [], revealed: 0, over: false };
    msBoard.style.gridTemplateColumns = `repeat(${size},36px)`; msBoard.innerHTML = '';
    // create grid
    for (let i = 0; i < size * size; i++) msState.grid[i] = { mine: false, adj: 0, rev: false };
    // place mines
    let placed = 0; while (placed < mines) { const i = Math.floor(Math.random() * size * size); if (!msState.grid[i].mine) { msState.grid[i].mine = true; placed++; } }
    // adj counts
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) { const i = r * size + c; if (msState.grid[i].mine) continue; let count = 0; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (dr === 0 && dc === 0) continue; const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < size && cc >= 0 && cc < size) { if (msState.grid[rr * size + cc].mine) count++; } } msState.grid[i].adj = count; }
    // render
    for (let i = 0; i < size * size; i++) { const cell = document.createElement('div'); cell.className = 'cell'; cell.dataset.i = i; cell.addEventListener('click', msReveal); msBoard.appendChild(cell); }
}
function msReveal(e) {
    if (msState.over) return; const i = +e.currentTarget.dataset.i; if (msState.grid[i].rev) return; msState.grid[i].rev = true; const size = msState.size; const cell = msBoard.children[i]; if (msState.grid[i].mine) { cell.textContent = '💥'; cell.style.background = 'rgba(255,0,0,0.12)'; msState.over = true; alert('Boom! Game over.'); return; } msState.revealed++; cell.textContent = msState.grid[i].adj ? msState.grid[i].adj : ''; cell.style.background = 'rgba(255,255,255,0.03)'; if (msState.grid[i].adj === 0) { const r = Math.floor(i / size), c = i % size; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < size && cc >= 0 && cc < size) { const ni = rr * size + cc; if (!msState.grid[ni].rev) { msBoard.children[ni].click(); } } } }
    if (msState.revealed >= msState.size * msState.size - msState.mines) { msState.over = true; alert('You cleared all safe cells — you win!'); }
}
document.getElementById('ms-reset').addEventListener('click', msNew);
msNew();