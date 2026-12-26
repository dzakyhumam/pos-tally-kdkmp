const PRODUCTS = [
  { cat: "MIE & MINUMAN/SUSU", name: "INDOMIE GORENG SPECIAL PLUS", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "INDOMIE AYAM BAWANG (-3)", diff: "-3" },
  { cat: "MIE & MINUMAN/SUSU", name: "INDOMIE SOTO", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "INDOMIE AYAM GEPREK", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "INDOMIE GRG RENDANG", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SEDAAP MIE GORENG BAG 91GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SEDAAP MIE CUP GORENG 85 GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SEDAAP MIE SOTO BAG 76GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SEDAAP MIE AYAM BAWANG BAG 71GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK STRAWBERRY 225/250ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK FULL CREAM 225/250ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK MATCHA 225/250ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK CHOCOLATE 225/250ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK STRAWBERRY 125ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK CHOCOLATE 125ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "UHT MILK MARIE REGAL 125ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SUSU STERIL INDOMILK STRAW 190 ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SUSU UHT INDOMILK KIDS CHOCO 115 ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SUSU UHT INDOMILK KIDS STRAW 115 ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SUSU KENTAL MANIS INDOMILK PLAIN 370G", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "KENTAL MANIS INDOMILK COKLAT SACHET 37G", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "KENTAL MANIS INDOMILK PUTIH SACHET 37G", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "KRIMER KENTAL MANIS TIGA SAPI PLAIN 490GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CAFFINO RTD MILKY ESPRESSO 190ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CAFFINO RTD OAT CAPPUCCINO 190ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CAFFINO RTD OAT MARIE LATTE 190ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "MT - GOLDA CAPPUCCINO BTL 200ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "MT - FLORIDINA ORANGE 350ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "ICHI OCHA MELATI", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "HYDROPLUS", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "MT - AQUVIVA BTL 700ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CLUB 600ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CLUB GALON 15LT", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "CLUB 1500ML", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "TUBRUK GADJAH MANIS RTG (12X10) 23 G", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "KOPI TOP GULA AREN 22G PACK 20", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SARIWANGI ASLI RLTB (25X1.85G)", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "FOX'S Berries OFW Bag 125g", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "FOX's Fruits OFW Bag 125g", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "MADU TJ SACHET ORIGINAL 20G", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "GO-DAY MINUMAN JELLY RASA MANGGA", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "GO-DAY BERAS KRISPI RASA PEDAS", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "GO-DAY KREKERS BERAS RASA AYAM PEDAS", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "GO-DAY KREKERS BERAS (RICE CRACKERS)", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "VIP RUMPUT LAUT 28GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "VIP SAPI PANGGANG 28GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "S VIP HOT SPICY 28GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "S VIP RUMPUT LAUT 28GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "POTABEE REGULAR BBQ BEEF 65GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "SOSIS EAT 40GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "PROMINA BC MILKY BERAS MERAH 120GR", diff: null },
  { cat: "MIE & MINUMAN/SUSU", name: "PROMINA BC SMOOTH KACANG HIJAU 120GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SUNLIGHT HDW STD LIQ LIME POUCH 24X260ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SUNLIGHT LIME 120GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SUNLIGHT LIME CREAM SCH RL 30X175GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DOWNY SUNRISE 24ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DOWNY MYSTIQUE 24ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DOWNY PASSION RF 550ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DOWNY MYSTIQUE RF 550ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DOWNY SUNRISE RF 550ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SOKLIN LIQUID DET LAVENDER PCH 525ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SOKLIN POWDER SOFT PURPLE BAG 700GR NP", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SOKLIN LIQUID DET PERFUME BAG 700ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DAIA POWDER VIOLET 800GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "DAIA POWDER ROMANTIC PINK 800GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "ROYALE SWEET FLORAL POUCH 680ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SO SOFT LIQDET ROSE&WATERLILY BTL 700ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SO SOFT LIQDET SWEET PEONY BTL 700ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "LIFEBUOY SHP STRONG&SHINY SCH 9ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "LIFEBUOY SH ANTI KETOMBE", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "ORAL B SHINY CLEAN ARJUN S35", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "ORAL B ALL R.123 M40 3'S", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PEPSODENT WHITE NEW 70G", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PEPSODENT WHITE 190GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "CIPTADENT TP MAXI 12 CM 190GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "MOLTO RINSE COND STD LIQUID PURE 10ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "MOLTO AIO BLUE", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "EKONOMI PENCUCI PIRING J NIPIS PCH 650ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "MAMA LEMON JERUK NIPIS PCH 690GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PANTENE SHP HAIRFALL 10GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PANTENE SHP AD 10GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PANTENE SHP AD 145ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "PANTENE SHP HAIRFALL 145ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "H&S SHP MENTHOL 10GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "H&S SHP COOL MENTHOL 145ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "REJOICE SHP RICH 10GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "REJOICE SHP AD 3 IN 1 135ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "CLEAR MENTHOL", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "ZINC SHAMPOO REFRESHING COOL BTL 170ML", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SUNSILK SHP SILKYSMOOTH", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "SUNSILK GLOSSY BLACK", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "NUVO FAMILY BODY WASH MERAH PCH 400 GR", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "GENKI MOKO MOKO PANTS NP L3", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "GENKI MOKO MOKO PANTS NP M3", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "GIL BLUE II UG HC 48'S 1/12/48", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "REXONA ICE COOL", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "REXONA FREE SPIRIT", diff: null },
  { cat: "PERLENGKAPAN RUMAH TANGGA", name: "GAS LPG 3KG", diff: null },
  { cat: "SEMBAKO", name: "BERAS SPHP 5KG", diff: null },
  { cat: "SEMBAKO", name: "MINYAKITA 1 L", diff: null },
  { cat: "SEMBAKO", name: "FORTUNE POUCH 1L", diff: null },
  { cat: "SEMBAKO", name: "FORTUNE POUCH 2L", diff: null },
  { cat: "SEMBAKO", name: "SIIP POUCH 0,9 L", diff: null },
  { cat: "SEMBAKO", name: "SIIP POUCH 1,8 L", diff: null },
  { cat: "SEMBAKO", name: "MINYAK GORENG BIMOLI 2L", diff: null },
  { cat: "SEMBAKO", name: "TERIGU SEGITIGA BIRU 1 KG", diff: null },
  { cat: "SEMBAKO", name: "TEPUNG MILA 1KG", diff: null },
  { cat: "SEMBAKO", name: "TEPUNG SIIP 1KG", diff: null },
  { cat: "SEMBAKO", name: "RAJA GULA 1KG", diff: null },
  { cat: "SEMBAKO", name: "INDOFOOD SAMBAL EKSTRA PEDAS PET135ML", diff: null },
  { cat: "SEMBAKO", name: "SANTAN KARA 65ML", diff: null },
  { cat: "SEMBAKO", name: "MAMAKOKO SANTAN CAIR 65ML NIO", diff: null },
  { cat: "SEMBAKO", name: "BLUEBAND SACHET 18GR", diff: null },
  { cat: "SEMBAKO", name: "BLUEBAND 5 IN 1", diff: null },
  { cat: "SEMBAKO", name: "MARGARIN PALMIA 200GR SCH", diff: null },
  { cat: "SEMBAKO", name: "GARAM REFINA", diff: null },
  { cat: "SEMBAKO", name: "BUMBU RACIK AYAM GORENG", diff: null },
  { cat: "SEMBAKO", name: "BUMBU RACIK SAYUR SOP", diff: null },
  { cat: "SEMBAKO", name: "BUMBU RACIK NASI GORENG", diff: null },
  { cat: "SEMBAKO", name: "BUMBU RACIK IKAN GORENG", diff: null },
  { cat: "SEMBAKO", name: "FOOD KECAP SEDAAP SPC REF728G TOPLES", diff: null },
  { cat: "SEMBAKO", name: "INDOFOOD KECAP MANIS REFIL 77G (BELI 2 GRATIS 1)", diff: null },
  { cat: "SEMBAKO", name: "INDOFOOD KECAP MANIS REFIL 520ML", diff: null },
  { cat: "SEMBAKO", name: "BANGO MANIS 77GR", diff: null },
  { cat: "SEMBAKO", name: "BANGO MANIS 24GR", diff: null },
  { cat: "SEMBAKO", name: "ROYCO BEEF 7.5 GR", diff: null },
  { cat: "SEMBAKO", name: "ROYCO AYAM 7.5 GR", diff: null },
  { cat: "SEMBAKO", name: "ROYCO AYAM 90GR", diff: null },
  { cat: "PUPUK", name: "UREA", diff: null },
  { cat: "PUPUK", name: "NPK 15-10-12", diff: null },
  { cat: "OBAT", name: "NEW DIATABS ATTAPULGITE 4x25 TAB", diff: null },
  { cat: "OBAT", name: "MICONAZOLE 2%", diff: null },
  { cat: "OBAT", name: "ALPARA", diff: null },
  { cat: "OBAT", name: "IBUPROFEN SUSPENSI (IMFAR)", diff: null },
  { cat: "OBAT", name: "ENERVON C FC TAB", diff: null },
  { cat: "OBAT", name: "BRONKRIS ELIKSIR 60ML", diff: null },
  { cat: "OBAT", name: "OBH 60ML (MOLEX)", diff: null },
  { cat: "OBAT", name: "ALLERIN EXPECTORANT 60ML", diff: null },
  { cat: "OBAT", name: "ANTASIDA DOEN SUSP (CASPER)", diff: null },
  { cat: "OBAT", name: "ANTASIDA DOEN TS (CASPER)", diff: null },
  { cat: "OBAT", name: "DEGIROL LOZ @ 100", diff: null },
  { cat: "OBAT", name: "PARACETAMOL SYR 120MG/5ML", diff: null },
  { cat: "OBAT", name: "PARACETAMOL TABLET", diff: null },
  { cat: "OBAT", name: "ENKASARI HERBAL BTL 120ML", diff: null },
  { cat: "OBAT", name: "VICEE ORANGE TAB", diff: null },
  { cat: "OBAT", name: "VICEE LEMON TAB", diff: null },
  { cat: "OBAT", name: "BEDAK SALICYL 2% 60GR", diff: null },
  { cat: "OBAT", name: "MARCKS CLASSIC CRÈME 40GR", diff: null },
  { cat: "OBAT", name: "MARCKS CLASSIC NATURAL BEIGE 40GR", diff: null }
];

// Auto-generate nomor urut sesuai posisi array
PRODUCTS.forEach((p, i) => {
  p.no = i + 1;
});

const state = {
  qty: Array(PRODUCTS.length).fill(0),
  history: [],
  recent: [],
  query: "",
  onlyPositive: false
};

const els = {
  itemCount: document.getElementById("itemCount"),
  undoBtn: document.getElementById("undoBtn"),
  resetBtn: document.getElementById("resetBtn"),
  copyBtn: document.getElementById("copyBtn"),
  searchInput: document.getElementById("searchInput"),
  onlyPositiveToggle: document.getElementById("onlyPositiveToggle"),
  recentList: document.getElementById("recentList"),
  productList: document.getElementById("productList"),
  toast: document.getElementById("toast")
};

let toastTimer = null;

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1800);
}

function pushRecent(index) {
  state.recent = [index, ...state.recent.filter((i) => i !== index)].slice(0, 5);
}

function setQty(index, nextVal, recordHistory = true) {
  const cleanVal = Math.max(0, Math.floor(Number(nextVal) || 0));
  const prevVal = state.qty[index];
  if (cleanVal === prevVal) return;

  if (recordHistory) {
    state.history.push({ index, prevVal });
  }
  state.qty[index] = cleanVal;
  pushRecent(index);
  render();
}

function addQty(index, delta) {
  setQty(index, state.qty[index] + delta, true);
}

function undo() {
  const last = state.history.pop();
  if (!last) return;
  state.qty[last.index] = last.prevVal;
  render();
  showToast(`Undo: #${PRODUCTS[last.index].no} jadi ${last.prevVal || "kosong"}`);
}

function resetAll() {
  const hasAny = state.qty.some((v) => v > 0);
  if (!hasAny && state.recent.length === 0) return;
  if (!confirm("Reset semua Qty (Sell) jadi kosong?")) return;

  state.qty.fill(0);
  state.history = [];
  state.recent = [];
  render();
  showToast("Semua qty di-reset ke kosong");
}

function renderRecent() {
  if (state.recent.length === 0) {
    els.recentList.innerHTML = `<span class="muted">Belum ada</span>`;
    return;
  }
  els.recentList.innerHTML = state.recent
    .map((idx) => {
      const p = PRODUCTS[idx];
      const q = state.qty[idx];
      return `<button type="button" class="recent-chip" data-recent-idx="${idx}">#${p.no} ${p.name} (${q > 0 ? q : "-"})</button>`;
    })
    .join("");
}

function renderProducts() {
  const q = state.query.trim().toLowerCase();

  const filtered = PRODUCTS.map((p, idx) => ({ p, idx })).filter(({ p, idx }) => {
    if (state.onlyPositive && state.qty[idx] <= 0) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q) ||
      String(p.no) === q
    );
  });

  if (filtered.length === 0) {
    els.productList.innerHTML = `<div class="muted" style="padding:16px;text-align:center;">Nggak ada produk yang cocok.</div>`;
    return;
  }

  els.productList.innerHTML = filtered
    .map(({ p, idx }) => {
      const qVal = state.qty[idx];
      const activeClass = qVal > 0 ? "has-qty" : "";
      const diffBadge = p.diff ? `<span class="badge-diff">SELISIH ${p.diff}</span>` : "";

      return `
        <div class="product-row ${activeClass}" data-idx="${idx}">
          <div class="row-no">${p.no}</div>
          <div class="row-info">
            <span class="row-name">${p.name}</span>
            <span class="badge-cat">${p.cat}</span>
            ${diffBadge}
          </div>
          <div class="row-controls">
            <button type="button" class="step-btn" data-action="add" data-delta="-1">-1</button>
            <button type="button" class="step-btn" data-action="add" data-delta="1">+1</button>
            <button type="button" class="step-btn" data-action="add" data-delta="2">+2</button>
            <button type="button" class="step-btn" data-action="clear" title="Kosongin">×</button>
            <input
              type="number"
              min="0"
              step="1"
              class="qty-input"
              value="${qVal > 0 ? qVal : ""}"
              placeholder="0"
              aria-label="Qty Sell ${p.name}"
            />
          </div>
        </div>
      `;
    })
    .join("");
}

function render() {
  const totalSold = state.qty.reduce((sum, v) => sum + v, 0);
  els.itemCount.textContent = `${PRODUCTS.length} item · total terjual ${totalSold}`;
  els.undoBtn.disabled = state.history.length === 0;
  renderRecent();
  renderProducts();
}

async function copyColumnForExcel() {
  const columnText = state.qty.map((v) => (v > 0 ? v : "")).join("\n");
  try {
    await navigator.clipboard.writeText(columnText);
    showToast(`Copied ${state.qty.length} baris Qty (Sell) — siap Ctrl+V`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = columnText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(`Copied ${state.qty.length} baris Qty (Sell)`);
  }
}

els.productList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const row = btn.closest(".product-row");
  if (!row) return;
  const idx = Number(row.dataset.idx);

  if (btn.dataset.action === "clear") {
    setQty(idx, 0, true);
    return;
  }

  const delta = Number(btn.dataset.delta);
  addQty(idx, delta);
});

els.productList.addEventListener("change", (e) => {
  const input = e.target.closest(".qty-input");
  if (!input) return;
  const row = input.closest(".product-row");
  if (!row) return;
  const idx = Number(row.dataset.idx);
  setQty(idx, input.value, true);
});

els.recentList.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-recent-idx]");
  if (!chip) return;
  const idx = Number(chip.dataset.recentIdx);
  addQty(idx, 1);
});

els.searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  renderProducts();
});

els.onlyPositiveToggle.addEventListener("change", (e) => {
  state.onlyPositive = e.target.checked;
  renderProducts();
});

els.undoBtn.addEventListener("click", undo);
els.resetBtn.addEventListener("click", resetAll);
els.copyBtn.addEventListener("click", copyColumnForExcel);

render();