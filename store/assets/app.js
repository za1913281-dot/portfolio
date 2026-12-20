/* Abu Kayan Store · demo storefront logic */
(function () {
  var LS = 'abk_cart_v1';

  function money(n) { return Number(n).toLocaleString('en-US'); }
  function getCart() {
    try { return JSON.parse(localStorage.getItem(LS)) || []; } catch (e) { return []; }
  }
  function setCart(c) {
    localStorage.setItem(LS, JSON.stringify(c));
    syncBadge();
  }
  function count() { return getCart().reduce(function (s, i) { return s + i.qty; }, 0); }
  function find(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function addToCart(id, qty) {
    qty = qty || 1;
    var c = getCart(), i = c.map(function (x) { return x.id; }).indexOf(id);
    if (i > -1) { c[i].qty += qty; } else { c.push({ id: id, qty: qty }); }
    setCart(c);
    toast('اتضاف للسلة');
  }
  function syncBadge() {
    var n = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      el.style.display = n ? 'grid' : 'none';
    });
  }
  function toast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;inset-inline:0;bottom:22px;margin:auto;width:max-content;max-width:80%;' +
      'background:linear-gradient(180deg,#f7e0ac,#dcaa58);color:#1d1607;font-weight:900;font-size:12.5px;' +
      'padding:10px 18px;border-radius:12px;z-index:99;box-shadow:0 18px 40px -18px rgba(0,0,0,.9);' +
      'transition:opacity .3s,transform .3s;opacity:0;transform:translateY(8px)';
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = '1'; t.style.transform = 'translateY(0)'; });
    setTimeout(function () {
      t.style.opacity = '0'; t.style.transform = 'translateY(8px)';
      setTimeout(function () { t.remove(); }, 320);
    }, 1500);
  }

  var CHECK = '<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';

  function coverHTML(p) {
    return '<div class="cover" style="--c1:' + p.c1 + ';--c2:' + p.c2 + '">' +
      '<span class="tag">' + p.catLabel + '</span>' +
      '<div class="ic">' + (ICONS[p.icon] || '') + '</div></div>';
  }
  function cardHTML(p) {
    return '<a class="card" href="product.html?id=' + p.id + '">' +
      coverHTML(p) +
      '<div class="cb"><h3>' + p.name + '</h3><p>' + p.desc + '</p>' +
      '<div class="price-row"><div class="price">' + money(p.price) + ' <small>ج.م · تجريبي</small></div>' +
      '<button class="add" type="button" data-add="' + p.id + '" aria-label="أضف للسلة">' + PLUS + '</button></div>' +
      '</div></a>';
  }

  /* ---------- home ---------- */
  function initHome() {
    var grid = document.getElementById('grid');
    var chips = document.getElementById('chips');
    var search = document.getElementById('search');
    var countEl = document.getElementById('pcount');
    var state = { cat: 'all', q: '' };

    chips.innerHTML = CATS.map(function (c, i) {
      return '<button class="chip' + (i === 0 ? ' on' : '') + '" type="button" data-cat="' + c.id + '">' + c.label + '</button>';
    }).join('');

    function draw() {
      var q = state.q.trim().toLowerCase();
      var list = PRODUCTS.filter(function (p) {
        var okCat = state.cat === 'all' || p.cat === state.cat;
        var okQ = !q || (p.name + ' ' + p.desc + ' ' + p.catLabel).toLowerCase().indexOf(q) > -1;
        return okCat && okQ;
      });
      grid.innerHTML = list.length ? list.map(cardHTML).join('') :
        '<div class="empty" style="grid-column:1/-1"><b>مفيش نتائج</b><p>جرّب كلمة تانية أو صنف تاني.</p></div>';
      if (countEl) countEl.textContent = list.length + ' خدمة';
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      chips.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
      draw();
    });
    search.addEventListener('input', function () { state.q = search.value; draw(); });
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      addToCart(b.getAttribute('data-add'), 1);
    });
    draw();
  }

  /* ---------- product ---------- */
  function initProduct() {
    var id = new URLSearchParams(location.search).get('id');
    var p = id ? find(id) : null;
    var root = document.getElementById('pd');
    if (!p) {
      root.innerHTML = '<div class="empty" style="grid-column:1/-1"><b>الخدمة مش موجودة</b>' +
        '<p>يمكن اللينك قديم. ارجع للمتجر واختار من القائمة.</p>' +
        '<a class="btn btn-gold" href="index.html">رجوع للمتجر</a></div>';
      return;
    }
    document.title = p.name + ' · متجر أبو كيان';
    document.getElementById('crumb').textContent = p.name;
    var qty = 1;
    root.innerHTML =
      '<div class="big cover" style="--c1:' + p.c1 + ';--c2:' + p.c2 + '">' +
      '<span class="tag">' + p.catLabel + '</span><div class="ic">' + (ICONS[p.icon] || '') + '</div></div>' +
      '<div><h2>' + p.name + '</h2><p class="lead">' + p.desc + '</p>' +
      '<div class="amount">' + money(p.price) + ' <small>ج.م · سعر تجريبي</small></div>' +
      '<ul class="specs">' + p.bullets.map(function (b) { return '<li>' + CHECK + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
      '<div class="buy"><div class="qty"><button type="button" data-q="-1">−</button><span id="qv">1</span><button type="button" data-q="1">+</button></div>' +
      '<button class="btn btn-gold" type="button" id="addBtn">أضف للسلة</button>' +
      '<button class="btn btn-ghost" type="button" id="buyBtn">اطلب دلوقتي</button></div>' +
      '<p class="note">المتجر ده نسخة عرض: الأسعار تجريبية، ومفيش دفع حقيقي ولا طلب بيتبعت لأي حد.</p></div>';

    root.addEventListener('click', function (e) {
      var q = e.target.closest('[data-q]');
      if (q) {
        qty = Math.max(1, Math.min(99, qty + Number(q.getAttribute('data-q'))));
        document.getElementById('qv').textContent = qty;
        return;
      }
      if (e.target.closest('#addBtn')) { addToCart(p.id, qty); return; }
      if (e.target.closest('#buyBtn')) { addToCart(p.id, qty); location.href = 'cart.html'; }
    });
  }

  /* ---------- cart ---------- */
  function initCart() {
    var box = document.getElementById('cartBox');
    var sum = document.getElementById('cartSum');
    function draw() {
      var c = getCart();
      if (!c.length) {
        box.innerHTML = '<div class="empty"><b>السلة فاضية</b><p>اختار خدمة من المتجر وابدأ.</p>' +
          '<a class="btn btn-gold" href="index.html">شوف الخدمات</a></div>';
        if (sum) sum.innerHTML = '';
        return;
      }
      box.innerHTML = c.map(function (it) {
        var p = find(it.id); if (!p) return '';
        return '<div class="ci"><div class="thumb cover" style="--c1:' + p.c1 + ';--c2:' + p.c2 + '">' +
          '<div class="ic">' + (ICONS[p.icon] || '') + '</div></div>' +
          '<div><h4>' + p.name + '</h4><small>' + money(p.price) + ' ج.م × ' + it.qty + '</small></div>' +
          '<div class="right"><div class="line">' + money(p.price * it.qty) + ' ج.م</div>' +
          '<div class="qty"><button type="button" data-dec="' + p.id + '">−</button><span>' + it.qty + '</span>' +
          '<button type="button" data-inc="' + p.id + '">+</button></div>' +
          '<button class="rm" type="button" data-rm="' + p.id + '">إزالة</button></div></div>';
      }).join('');
      var total = c.reduce(function (s, it) { var p = find(it.id); return s + (p ? p.price * it.qty : 0); }, 0);
      sum.innerHTML = '<div class="totals"><div class="row"><span>عدد الخدمات</span><span>' + count() + '</span></div>' +
        '<div class="row big"><span>الإجمالي (تجريبي)</span><span>' + money(total) + ' ج.م</span></div>' +
        '<p class="note" style="margin-bottom:12px">الإجمالي تجريبي للعرض. الطلب الحقيقي بيتحدد بعد ما نتكلم في التفاصيل — واتساب 01005703783.</p>' +
        '<a class="btn btn-gold btn-block" href="checkout.html">إتمام الطلب</a>' +
        '<a class="btn btn-ghost btn-block" href="index.html" style="margin-top:8px">كمّل تسوق</a></div>';
    }
    box.addEventListener('click', function (e) {
      var c = getCart(), id, i;
      var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
      if (inc) { id = inc.getAttribute('data-inc'); i = c.map(function (x) { return x.id; }).indexOf(id); c[i].qty = Math.min(99, c[i].qty + 1); setCart(c); draw(); }
      else if (dec) {
        id = dec.getAttribute('data-dec'); i = c.map(function (x) { return x.id; }).indexOf(id);
        c[i].qty -= 1; if (c[i].qty < 1) c.splice(i, 1); setCart(c); draw();
      } else if (rm) {
        id = rm.getAttribute('data-rm'); c = c.filter(function (x) { return x.id !== id; }); setCart(c); draw();
      }
    });
    draw();
  }

  /* ---------- checkout ---------- */
  function initCheckout() {
    var form = document.getElementById('coForm');
    var sumBox = document.getElementById('coSum');
    var main = document.getElementById('coMain');
    var c = getCart();

    if (!c.length) {
      main.innerHTML = '<div class="empty"><b>السلة فاضية</b><p>مفيش حاجة تتعمل عليها طلب.</p>' +
        '<a class="btn btn-gold" href="index.html">شوف الخدمات</a></div>';
      return;
    }
    var total = c.reduce(function (s, it) { var p = find(it.id); return s + (p ? p.price * it.qty : 0); }, 0);
    sumBox.innerHTML = c.map(function (it) {
      var p = find(it.id); if (!p) return '';
      return '<div class="row"><span>' + p.name + ' × ' + it.qty + '</span><span>' + money(p.price * it.qty) + ' ج.م</span></div>';
    }).join('') +
      '<div class="row big"><span>الإجمالي (تجريبي)</span><span>' + money(total) + ' ج.م</span></div>' +
      '<p class="note" style="margin-top:10px">المبلغ ده تجريبي للعرض — مفيش أي دفع حقيقي.</p>';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), phone = form.phone.value.replace(/\D/g, '');
      if (name.length < 2) { form.name.focus(); toast('اكتب الاسم'); return; }
      if (phone.length < 10) { form.phone.focus(); toast('اكتب رقم موبايل صح'); return; }
      var ref = 'ABK-' + String(Date.now()).slice(-6);
      setCart([]);
      main.innerHTML = '<div class="ok-panel"><div class="tick">' + CHECK + '</div>' +
        '<b>العرض خلص — مفيش طلب حقيقي اتعمل</b>' +
        '<p>ده متجر عرض: مفيش أي طلب اتبعت لأي حد، ومفيش أي مبلغ اتحصل، ومفيش رقم طلب حقيقي. ' +
        'لو عايز تنفّذ الخدمة فعلاً، كلّمني على واتساب <b style="display:inline;font-size:inherit">01005703783</b> وأنا أرد عليك بنفسي.</p>' +
        '<a class="btn btn-gold" href="https://wa.me/201005703783" rel="noopener">كلّمني على واتساب — 01005703783</a>' +
        '<a class="btn btn-ghost" href="index.html" style="margin-top:8px">رجوع للمتجر</a></div>';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncBadge();
    var page = document.body.getAttribute('data-page');
    if (page === 'home') initHome();
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'checkout') initCheckout();
  });
})();
