(function () {
  'use strict';

  var appRoot = new URL('.', document.currentScript ? document.currentScript.src : document.baseURI).href;

  var trips = [
    {
      id: 'seoul',
      name: '韩国 · 首尔',
      meta: '2026/10/2–6 · 完整行程',
      status: '已归档',
      mark: 'S',
      href: new URL('archive/seoul-2026/03-首尔行程单.html', appRoot).href,
      color: 'linear-gradient(145deg, #3478f6, #84b5ff)'
    },
    {
      id: 'jiangxi',
      name: '江西 · 赣北',
      meta: '2027 元旦 · 四天规划',
      status: '规划中',
      mark: '赣',
      href: new URL('jiangxi.html', appRoot).href,
      color: 'linear-gradient(145deg, #285c50, #82a99e)'
    }
  ];

  var currentTrip = document.body.dataset.trip || '';
  var layer = document.createElement('div');
  layer.className = 'destination-layer';
  layer.setAttribute('aria-hidden', 'true');

  var options = trips.map(function (trip) {
    var current = trip.id === currentTrip ? ' aria-current="page"' : '';
    return '<a class="destination-option" href="' + trip.href + '"' + current + '>' +
      '<span class="destination-option-mark" style="background:' + trip.color + '">' + trip.mark + '</span>' +
      '<span class="destination-option-copy"><strong>' + trip.name + '</strong><span>' + trip.meta + '</span></span>' +
      '<span class="destination-option-status">' + trip.status + '</span>' +
    '</a>';
  }).join('');

  layer.innerHTML =
    '<button type="button" class="destination-backdrop" data-destination-close aria-label="关闭目的地切换"></button>' +
    '<section class="destination-sheet" role="dialog" aria-modal="true" aria-labelledby="destination-title">' +
      '<div class="destination-grabber" aria-hidden="true"></div>' +
      '<div class="destination-sheet-head">' +
        '<div><h2 id="destination-title">切换旅行</h2><p>同一个旅行夹里，不同目的地各自独立。</p></div>' +
        '<button type="button" class="destination-close" data-destination-close aria-label="关闭">×</button>' +
      '</div>' +
      '<div class="traveler-card">' +
        '<div class="traveler-avatar">旅</div>' +
        '<div><strong>我的旅行夹</strong><span>2 个目的地 · 1 个正在规划</span></div>' +
      '</div>' +
      '<p class="destination-label">我的目的地</p>' +
      '<div class="destination-list">' + options + '</div>' +
      '<p class="destination-sheet-note">这里未来可以继续放日期、同行人和偏好设置。切换目的地不会影响原有攻略内容。</p>' +
    '</section>';

  document.body.appendChild(layer);

  function openDestinations() {
    layer.classList.add('is-open');
    layer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeButton = layer.querySelector('.destination-close');
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function closeDestinations() {
    layer.classList.remove('is-open');
    layer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-destinations]').forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      openDestinations();
    });
  });

  layer.querySelectorAll('[data-destination-close]').forEach(function (button) {
    button.addEventListener('click', closeDestinations);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && layer.classList.contains('is-open')) closeDestinations();
  });

  if (window.location.hash === '#switch') setTimeout(openDestinations, 0);

  window.travelApp = {
    openDestinations: openDestinations,
    closeDestinations: closeDestinations
  };
})();

