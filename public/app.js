async function load() {
  const res = await fetch('/api/offers');
  const offers = await res.json();
  const list = document.getElementById('list');
  list.innerHTML = '';
  for (const o of offers) {
    const div = document.createElement('div');
    div.className = 'offer';
    div.innerHTML = `<a href="/r/${o.id}" target="_blank">${escapeHtml(o.title)}</a><div class="meta">${escapeHtml(o.source||'unknown')} • ${o.clicks} clicks</div>`;
    list.appendChild(div);
  }
}

function escapeHtml(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

document.getElementById('scrapeBtn').addEventListener('click', async ()=>{
  const url = document.getElementById('scrapeUrl').value.trim();
  if (!url) return alert('Enter a URL to scrape');
  await fetch('/api/scrape', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ url }) });
  setTimeout(load, 1000);
});

load();
