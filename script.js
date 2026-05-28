// ── TRADE DATA ──────────────────────────────────────────────────────────────
const trades = [
  {
    id: 1,
    name: "Reliance Industries",
    ticker: "RELIANCE",
    exchange: "NSE",
    sector: "Energy & Retail",
    qty: 5,
    buyPrice: 2840.50,
    sellPrice: 2965.00,
    buyDate: "2024-01-08",
    sellDate: "2024-01-22",
    status: "Closed"
  },
  {
    id: 2,
    name: "Infosys Ltd",
    ticker: "INFY",
    exchange: "NSE",
    sector: "Information Technology",
    qty: 12,
    buyPrice: 1510.75,
    sellPrice: 1458.20,
    buyDate: "2024-01-10",
    sellDate: "2024-01-29",
    status: "Closed"
  },
  {
    id: 3,
    name: "HDFC Bank",
    ticker: "HDFCBANK",
    exchange: "NSE",
    sector: "Banking & Finance",
    qty: 10,
    buyPrice: 1620.00,
    sellPrice: 1742.50,
    buyDate: "2024-01-12",
    sellDate: "2024-02-05",
    status: "Closed"
  },
  {
    id: 4,
    name: "Tata Motors",
    ticker: "TATAMOTORS",
    exchange: "NSE",
    sector: "Automobile",
    qty: 20,
    buyPrice: 718.40,
    sellPrice: 812.75,
    buyDate: "2024-01-15",
    sellDate: "2024-02-08",
    status: "Closed"
  },
  {
    id: 5,
    name: "Sun Pharmaceutical",
    ticker: "SUNPHARMA",
    exchange: "NSE",
    sector: "Pharmaceuticals",
    qty: 8,
    buyPrice: 1232.00,
    sellPrice: 1195.50,
    buyDate: "2024-01-18",
    sellDate: "2024-02-12",
    status: "Closed"
  },
  {
    id: 6,
    name: "Wipro Ltd",
    ticker: "WIPRO",
    exchange: "NSE",
    sector: "Information Technology",
    qty: 18,
    buyPrice: 488.60,
    sellPrice: 541.20,
    buyDate: "2024-01-22",
    sellDate: "2024-02-16",
    status: "Closed"
  }
];

// Computed fields
trades.forEach(t => {
  t.invested = +(t.qty * t.buyPrice).toFixed(2);
  t.revenue = +(t.qty * t.sellPrice).toFixed(2);
  t.pnl = +(t.revenue - t.invested).toFixed(2);
  t.pnlPct = +((t.pnl / t.invested) * 100).toFixed(2);
});

const totalInvested = trades.reduce((s, t) => s + t.invested, 0);
const totalRevenue  = trades.reduce((s, t) => s + t.revenue, 0);
const totalPnL      = +(totalRevenue - totalInvested).toFixed(2);
const totalPnLPct   = +((totalPnL / totalInvested) * 100).toFixed(2);
const winners       = trades.filter(t => t.pnl > 0);
const losers        = trades.filter(t => t.pnl < 0);
const bestTrade     = trades.reduce((a, b) => a.pnl > b.pnl ? a : b);
const worstTrade    = trades.reduce((a, b) => a.pnl < b.pnl ? a : b);

// ── FORMATTERS ───────────────────────────────────────────────────────────────
const inr = n => `₹${Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const sign = n => n >= 0 ? '+' : '−';
const cls  = n => n >= 0 ? 'pnl-positive' : 'pnl-negative';
const pctCls = n => n >= 0 ? 'up' : 'down';

// ── STATS CARDS ──────────────────────────────────────────────────────────────
function renderStats() {
  document.getElementById('stat-portfolio').textContent = inr(100000);
  document.getElementById('stat-invested').textContent  = inr(totalInvested);

  const pnlEl = document.getElementById('stat-pnl');
  pnlEl.textContent = `${sign(totalPnL)}${inr(totalPnL)}`;
  pnlEl.className = `stat-value ${totalPnL >= 0 ? 'green' : 'red'}`;
  const pnlCard = pnlEl.closest('.stat-card');
  pnlCard.classList.add(totalPnL >= 0 ? 'green' : 'red');

  const rEl = document.getElementById('stat-return');
  rEl.textContent = `${sign(totalPnLPct)}${Math.abs(totalPnLPct)}%`;
  rEl.className = `stat-value ${totalPnLPct >= 0 ? 'green' : 'red'}`;

  document.getElementById('stat-win').textContent =
    `${winners.length}W / ${losers.length}L`;
  document.getElementById('stat-accuracy').textContent =
    `${((winners.length / trades.length) * 100).toFixed(0)}% Win Rate`;
}

// ── TABLE ────────────────────────────────────────────────────────────────────
function renderTable() {
  const tbody = document.querySelector('#trades-tbody');
  tbody.innerHTML = '';

  trades.forEach((t, i) => {
    const row = document.createElement('tr');
    row.style.animationDelay = `${0.3 + i * 0.05}s`;
    row.innerHTML = `
      <td>
        <span class="stock-name">${t.ticker}</span>
        <span class="stock-sector">${t.name}</span>
        <span class="stock-exchange">${t.exchange}</span>
      </td>
      <td><span class="qty-badge">×${t.qty}</span></td>
      <td>${inr(t.buyPrice)}</td>
      <td>${inr(t.sellPrice)}</td>
      <td>${inr(t.invested)}</td>
      <td class="${cls(t.pnl)}">${sign(t.pnl)}${inr(t.pnl)}</td>
      <td>
        <span class="pct-badge ${pctCls(t.pnlPct)}">
          ${sign(t.pnlPct)}${Math.abs(t.pnlPct)}%
        </span>
      </td>
      <td><span class="status-badge closed">${t.status}</span></td>
    `;
    tbody.appendChild(row);
  });

  // Footer
  document.getElementById('foot-invested').textContent = inr(totalInvested);
  const footPnl = document.getElementById('foot-pnl');
  footPnl.textContent = `${sign(totalPnL)}${inr(totalPnL)}`;
  footPnl.className = cls(totalPnL);
  document.getElementById('foot-pct').innerHTML =
    `<span class="pct-badge ${pctCls(totalPnLPct)}">${sign(totalPnLPct)}${Math.abs(totalPnLPct)}%</span>`;
}

// ── BAR CHART ─────────────────────────────────────────────────────────────────
function renderBarChart() {
  const container = document.getElementById('bar-chart');
  container.innerHTML = '';
  const maxAbs = Math.max(...trades.map(t => Math.abs(t.pnl)));

  trades.forEach(t => {
    const pct = Math.abs(t.pnl) / maxAbs * 100;
    const div = document.createElement('div');
    div.className = 'bar-row';
    div.innerHTML = `
      <span class="bar-label">${t.ticker}</span>
      <div class="bar-track">
        <div class="bar-fill ${t.pnl >= 0 ? 'green' : 'red'}"
             data-width="${pct}" style="width:0"></div>
      </div>
      <span class="bar-val ${cls(t.pnl)}">${sign(t.pnl)}${inr(t.pnl)}</span>
    `;
    container.appendChild(div);
  });

  // Animate bars after a small delay
  setTimeout(() => {
    container.querySelectorAll('.bar-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  }, 600);
}

// ── DONUT CHART ───────────────────────────────────────────────────────────────
const DONUT_COLORS = [
  '#3fb950', '#58a6ff', '#d29922', '#bc8cff', '#f85149', '#56d364'
];

function renderDonut() {
  const r = 60, cx = 70, cy = 70, circumference = 2 * Math.PI * r;
  const total = totalInvested;
  let offset = 0;
  const paths = [];
  const legend = [];

  trades.forEach((t, i) => {
    const share = t.invested / total;
    const dash  = circumference * share;
    const gap   = circumference - dash;
    paths.push(`
      <circle cx="${cx}" cy="${cy}" r="${r}"
        fill="none" stroke="${DONUT_COLORS[i]}"
        stroke-width="16"
        stroke-dasharray="${dash} ${gap}"
        stroke-dashoffset="${-offset}"
        transform="rotate(-90 ${cx} ${cy})"
        opacity="0.85"/>
    `);
    offset += dash;
    legend.push(`
      <div class="legend-item">
        <div class="legend-dot" style="background:${DONUT_COLORS[i]}"></div>
        <span class="legend-name">${t.ticker}</span>
        <span class="legend-pct">${(share*100).toFixed(1)}%</span>
      </div>
    `);
  });

  document.getElementById('donut-svg').innerHTML = `
    <svg class="donut-svg" width="140" height="140" viewBox="0 0 140 140">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
        stroke="#21262d" stroke-width="16"/>
      ${paths.join('')}
      <text x="${cx}" y="${cy - 6}" text-anchor="middle"
        font-size="10" fill="#8b949e" font-family="JetBrains Mono">Invested</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle"
        font-size="9" fill="#e6edf3" font-family="Syne, sans-serif" font-weight="700">
        ₹${(totalInvested/1000).toFixed(0)}K
      </text>
    </svg>
  `;
  document.getElementById('donut-legend').innerHTML = legend.join('');
}

// ── SUMMARY REPORT ────────────────────────────────────────────────────────────
function renderReport() {
  // Portfolio overview
  document.getElementById('rpt-initial').textContent    = '₹1,00,000.00';
  document.getElementById('rpt-invested').textContent   = inr(totalInvested);
  document.getElementById('rpt-revenue').textContent    = inr(totalRevenue);
  document.getElementById('rpt-net-pnl').textContent    = `${sign(totalPnL)}${inr(totalPnL)}`;
  document.getElementById('rpt-net-pnl').className      = `report-line-val ${totalPnL >= 0 ? 'green' : 'red'}`;
  document.getElementById('rpt-return').textContent     = `${sign(totalPnLPct)}${Math.abs(totalPnLPct)}%`;
  document.getElementById('rpt-return').className       = `report-line-val ${totalPnLPct >= 0 ? 'green' : 'red'}`;
  document.getElementById('rpt-trades').textContent     = trades.length;
  document.getElementById('rpt-winners').textContent    = `${winners.length} trades`;
  document.getElementById('rpt-losers').textContent     = `${losers.length} trades`;
  document.getElementById('rpt-accuracy').textContent   = `${((winners.length/trades.length)*100).toFixed(0)}%`;
  document.getElementById('rpt-best').textContent       = `${bestTrade.ticker} (+${inr(bestTrade.pnl)})`;
  document.getElementById('rpt-best').className         = 'report-line-val green';
  document.getElementById('rpt-worst').textContent      = `${worstTrade.ticker} (−${inr(Math.abs(worstTrade.pnl))})`;
  document.getElementById('rpt-worst').className        = 'report-line-val red';

  // Avg win / avg loss
  const avgWin  = winners.reduce((s,t) => s + t.pnl, 0) / winners.length;
  const avgLoss = losers.reduce((s,t)  => s + t.pnl, 0) / losers.length;
  document.getElementById('rpt-avg-win').textContent  = `+${inr(avgWin)}`;
  document.getElementById('rpt-avg-loss').textContent = `−${inr(Math.abs(avgLoss))}`;
  document.getElementById('rpt-rr').textContent       = (Math.abs(avgWin / avgLoss)).toFixed(2) + ':1';
}

// ── TICKER TAPE ────────────────────────────────────────────────────────────────
function renderTicker() {
  const items = [
    ...trades.map(t => ({ sym: t.ticker, val: t.pnlPct, up: t.pnl >= 0 })),
    { sym: 'SENSEX', val: 1.23, up: true },
    { sym: 'NIFTY50', val: 0.87, up: true },
    { sym: 'BANKEX', val: -0.34, up: false },
    { sym: 'MIDCAP', val: 2.11, up: true },
    { sym: 'IT INDEX', val: -0.56, up: false },
    { sym: 'PHARMA', val: 0.42, up: true }
  ];

  const doubled = [...items, ...items];
  const html = doubled.map(i => `
    <span class="ticker-item">
      <span class="ticker-sym">${i.sym}</span>
      <span class="${i.up ? 'ticker-up' : 'ticker-down'}">${i.up ? '▲' : '▼'} ${Math.abs(i.val).toFixed(2)}%</span>
    </span>
  `).join('');

  document.getElementById('ticker-inner').innerHTML = html;
}

// ── CSV EXPORT ─────────────────────────────────────────────────────────────────
function exportCSV() {
  const headers = ['#','Ticker','Company','Exchange','Sector','Qty','Buy Price (₹)','Sell Price (₹)','Invested (₹)','P&L (₹)','Return (%)','Status'];
  const rows = trades.map(t => [
    t.id, t.ticker, t.name, t.exchange, t.sector,
    t.qty, t.buyPrice, t.sellPrice,
    t.invested.toFixed(2), t.pnl.toFixed(2), t.pnlPct.toFixed(2), t.status
  ]);
  const csvContent = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = 'mock_portfolio_trades.csv';
  a.click(); URL.revokeObjectURL(url);
}

// ── PRINT REPORT ──────────────────────────────────────────────────────────────
function printReport() { window.print(); }

// ── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderTable();
  renderBarChart();
  renderDonut();
  renderReport();
  renderTicker();

  document.getElementById('btn-export').addEventListener('click', exportCSV);
  document.getElementById('btn-print').addEventListener('click', printReport);
});