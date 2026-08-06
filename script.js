(function () {
  // ----- Filtros -----
  var buttons = document.querySelectorAll('.f');
  var cards = document.querySelectorAll('.card');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-f');
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      cards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.classList.toggle('hide', !match);
      });
    });
  });

  // ----- Modal de detalle -----
  var modal = document.getElementById('modal');
  if (!modal || !window.PRODUCTS) return;
  var mImg = document.getElementById('m-img');
  var mName = document.getElementById('m-name');
  var mDesc = document.getElementById('m-desc');
  var mPrice = document.getElementById('m-price');
  var mPara = document.getElementById('m-para');
  var mModo = document.getElementById('m-modo');
  var mReco = document.getElementById('m-reco');
  var mWa = document.getElementById('m-wa');
  var mU1 = document.getElementById('m-u1');
  var mU6 = document.getElementById('m-u6');
  var mU12 = document.getElementById('m-u12');
  var lastFocused = null;

  function openModal(id) {
    var p = window.PRODUCTS[id];
    if (!p) return;
    mImg.src = p.img; mImg.alt = p.name;
    mName.textContent = p.name;
    mDesc.textContent = p.desc;
    mPrice.textContent = p.price;
    mPara.textContent = p.para;
    mModo.textContent = p.modo;
    mReco.textContent = p.reco;
    if (mU1) mU1.textContent = p.u1;
    if (mU6) mU6.textContent = p.u6;
    if (mU12) mU12.textContent = p.u12;
    mWa.href = p.wa;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(function () { modal.classList.add('open'); });
    var x = modal.querySelector('.modal-x');
    if (x) x.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () { modal.hidden = true; }, 200);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('[data-nomodal]')) return;
      openModal(card.getAttribute('data-id'));
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.getAttribute('data-id'));
      }
    });
  });

  modal.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
