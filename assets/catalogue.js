/* POV Labs — data catalogue (standalone, not part of the official site)
   Everything in CATALOGUE is public: anyone can read this file. Keep prices, supplier names,
   device model names and recording locations out of it. Volumes are indicative until confirmed. */
(function () {
  'use strict';

  /* Requests go to FORM_ENDPOINT (FormSubmit, a form-to-email service); the address at the end is
     the inbox. Clear it to fall back to opening a pre-filled email to CONTACT_EMAIL. */
  var CONFIG = {
    CONTACT_EMAIL: 'hi@pov-labs.com',
    FORM_ENDPOINT: 'https://formsubmit.co/ajax/hi@novocollective.org'
  };

  var CATALOGUE = {
    stats: [
      ['250,000+ h', 'egocentric video across our libraries'],
      ['70,000+ h', 'of it non-household'],
      ['~1,000 h', 'verified and ready to ship now'],
      ['22 · 157', 'industries · continuous tasks']
    ],

    // how fast custom capture runs. Indicative, scoped per project.
    capacity: [
      ['2,000–3,000 h a month', 'from one capture team, head-mounted'],
      ['Up to ~10,000 h a month', 'with partner teams capturing in parallel'],
      ['150–200 devices', 'deployed at once, hundreds of hours a day, depending on the task'],
      ['Your devices', 'capacity follows how many you can supply']
    ],

    // the largest ready-to-ship blocks (non-household, stereo). Indicative, confirmed in the quote.
    blocks: [
      ['Industrial production-line assembly', '~300 h'],
      ['Workshop and craft manufacturing', '~190 h'],
      ['Retail shelf stocking', '~125 h'],
      ['Electronics, appliance and phone repair', '~120 h'],
      ['Automotive repair and maintenance', '~100 h'],
      ['Commercial kitchen preparation', '~95 h'],
      ['Warehouse logistics and parcel sorting', '~70 h'],
      ['Long tail: hair and beauty, farm picking, pharmacy, fit-out, hotel cleaning', 'on request']
    ],

    groups: [
      ['all', 'All'], ['make', 'Manufacturing'], ['craft', 'Workshops and crafts'], ['repair', 'Repair'],
      ['retail', 'Retail'], ['food', 'Food'], ['logistics', 'Logistics'], ['service', 'Services'],
      ['field', 'Field and site work'], ['home', 'Household']
    ],

    industries: [
      { id: 'IND-01', g: 'make', name: 'Phone accessory and plastics manufacturing', tasks: ['Back-panel adhesive and component assembly', 'Camera-module assembly with tweezers', 'Trimming and deburring moulded parts', 'Visual inspection, sorting and boxing'] },
      { id: 'IND-02', g: 'make', name: 'Electronics and lighting assembly', tasks: ['Through-hole PCB insertion and soldering', 'Small-appliance and LED fixture assembly', 'Power-adapter function test and bagging'] },
      { id: 'IND-03', g: 'make', name: 'Garment and textile manufacturing', tasks: ['Lockstitch and overlock sewing', 'Fabric cutting and pattern marking', 'Heat-sealing seams', 'Thread trimming', 'Folding, sizing and bagging'] },
      { id: 'IND-04', g: 'make', name: 'Footwear, toys and household goods', tasks: ['Doll assembly and dressing', 'Boxing and case sealing', 'Trimming moulded slippers', 'Pairing and bagging', 'Cutlery wiping and boxing'] },
      { id: 'IND-05', g: 'make', name: 'Metal fabrication', tasks: ['Frame welding', 'Cutting, drilling, bending and grinding', 'Filler and spray painting'] },
      { id: 'IND-06', g: 'craft', name: 'Woodworking and stone carving', tasks: ['Sawing and planing', 'Door-frame and panel furniture assembly', 'Rattan weaving', 'Stone engraving and mosaic'] },
      { id: 'IND-07', g: 'craft', name: 'Crafts, paper and knitting', tasks: ['Paper flowers and lanterns', 'Net weaving and repair', 'Kite making', 'Knitting, crochet and embroidery'] },
      { id: 'IND-08', g: 'home', name: 'Home laundry and cleaning', tasks: ['Sweeping and mopping', 'Hand and machine washing', 'Hanging, folding and storing clothes'] },
      { id: 'IND-09', g: 'home', name: 'Home kitchen', tasks: ['Dishwashing', 'Peeling and chopping', 'Home cooking', 'Shelling peanuts, corn and beans'] },
      { id: 'IND-10', g: 'food', name: 'Commercial kitchens and food prep', tasks: ['Bulk peeling and washing', 'Meat butchery and deboning', 'Dumplings and wontons', 'Wok cooking and plating', 'Fish gutting and scaling', 'Skewering and grilling', 'Dough kneading'] },
      { id: 'IND-11', g: 'retail', name: 'Supermarket, convenience, pharmacy and fresh retail', tasks: ['Shelf stocking and facing', 'Checkout and store cleaning', 'Price labelling and restocking', 'Poultry and seafood portioning', 'Apparel folding and display'] },
      { id: 'IND-12', g: 'retail', name: 'Florists and paint stores', tasks: ['Trimming, arranging and wrapping flowers', 'Tinting, mixing and sealing paint'] },
      { id: 'IND-13', g: 'repair', name: 'Automotive repair, body work and driving', tasks: ['Sanding, masking, filler and primer', 'Polishing and detailing', 'Engine and brake servicing', 'Tyre and wheel work', 'First-person driving and riding'] },
      { id: 'IND-14', g: 'repair', name: 'Phone, appliance and electromechanical repair', tasks: ['Teardown, screen and battery replacement', 'Board-level soldering', 'Multimeter testing', 'Motorcycle frame welding', 'Engine and clutch repair'] },
      { id: 'IND-15', g: 'repair', name: 'Shoe, leather and umbrella repair', tasks: ['Resoling, gluing and stitching', 'Umbrella frame repair', 'Zip replacement and belt punching'] },
      { id: 'IND-16', g: 'logistics', name: 'Parcel sorting and e-commerce warehousing', tasks: ['Barcode scanning in and out', 'Sorting by route', 'Bagging and labelling', 'Loading and last-mile delivery', 'Picking, folding and packing orders'] },
      { id: 'IND-17', g: 'service', name: 'Hair and beauty', tasks: ['Wash, cut and blow-dry', 'Manicure and gel polish', 'Foot care'] },
      { id: 'IND-18', g: 'craft', name: 'Print shops and custom packaging', tasks: ['Cutting board, film and card', 'Binding and labelling', 'Screen printing and heat transfer', 'Folding and bagging'] },
      { id: 'IND-19', g: 'field', name: 'Agriculture and tea picking', tasks: ['Tea-shoot picking', 'Fruit and chilli picking', 'Weeding and thinning'] },
      { id: 'IND-20', g: 'field', name: 'Construction and interior fit-out', tasks: ['Tiling and plastering', 'Block laying', 'Switch boxes, stripping and wiring'] },
      { id: 'IND-21', g: 'service', name: 'Hotel and office cleaning', tasks: ['Wiping furniture and glass', 'Floor cleaning', 'Office paper handling and tidying'] },
      { id: 'IND-22', g: 'field', name: 'Utilities maintenance', tasks: ['Cable stripping, crimping and terminals', 'Continuity testing', 'Pipe fitting and valve replacement'] }
    ],

    // capture devices behind the library. Hours are supplier figures: indicative.
    rigs: [
      { id: 'RIG-F', kind: 'In the library', name: 'Monocular with wrist sEMG', hours: '~130,000 h', spec: ['RGB 1920×1080, 30 fps', '116° × 94°', '9-axis IMU 1 kHz', 'Wrist sEMG and IMU', 'Hand joints and pose', 'Settings not yet broken down'] },
      { id: 'RIG-A', kind: 'In the library', name: 'Wide stereo, 162°', hours: 'part of ~4,000 h', spec: ['2 × RGB 1920×1200, 30 fps', 'Global shutter, hardware-synced', 'Fisheye 162° × 102°, per-unit calibration', 'Baseline 60.6 mm', '6-axis IMU 300 Hz, same clock'] },
      { id: 'RIG-B', kind: 'In the library', name: 'Standard stereo, 120°', hours: 'part of ~4,000 h', spec: ['2 × RGB 1920×1080, 30 fps', 'Global shutter, hardware-synced', 'Fisheye 120° × 85°, per-unit calibration', 'Baseline 62 mm', 'IMU 477 Hz, native MCAP'] },
      { id: 'RIG-C', kind: 'In the library', name: 'Stereo 112°', hours: '~33,200 h', spec: ['2 × RGB 1920×1080, 30 fps', 'HFOV 112° · VFOV 76°', 'Video only, no IMU', 'All non-household'] },
      { id: 'RIG-D', kind: 'In the library', name: 'Stereo 155°', hours: '~30,000 h', spec: ['2 × RGB 1920×1200, 30 fps', '155° × 90°', '6-axis IMU 200 Hz', '~28,000 h non-household'] },
      { id: 'RIG-E', kind: 'In the library', name: 'High-frame-rate stereo', hours: '~30,000 h', spec: ['2 × 1600×1200, 30 or 60 fps', '165° × 130°', 'IMU 400 Hz or 1 kHz'] },
      { id: 'RIG-G', kind: 'In the library', name: 'Four-fisheye rig', hours: '~10,000 h', spec: ['4 × fisheye 1920×1080, 30 or 60 fps', '190° × 115°', 'IMU 200 or 400 Hz', 'MP4 or MCAP, stereo export', '~7,000 h non-household'] },
      { id: 'RIG-H', kind: 'In the library', name: 'Wide stereo, long tasks', hours: '~6,900 h', spec: ['2 × RGB 1920×1080, 30 fps', '150° × 80°', 'IMU 200 Hz', 'Long, uninterrupted tasks', '~6,000 h non-household'] },
      { id: 'RIG-I', kind: 'In the library', name: 'Head-mounted dual fisheye', hours: '~5,100 h', spec: ['2 × fisheye 1600×1300, 30 fps', '164° × 137°', '6-axis IMU 1 kHz', 'Head trajectory and hand keypoints', 'MP4 + CSV + JSON'] },
      { id: 'RIG-J', kind: 'In the library', name: 'Ultra-wide stereo', hours: '~3,700 h', spec: ['2 × 1600×1300, 30 fps', '165° × 130°', 'IMU 200 Hz'] },
      { id: 'RIG-K', kind: 'In the library', name: 'Head-mounted RGB-D', hours: 'on request', spec: ['RGB 640×480, 30 fps', '16-bit depth', 'IMU 200 Hz'] },
      { id: 'RIG-L', kind: 'Capture to order', name: 'Household depth rig', hours: 'to order', spec: ['Ultra-wide RGB', 'LiDAR depth', '3D hand joints and head trajectory', 'Per-episode report'] },
      { id: 'RIG-M', kind: 'Capture to order', name: 'Workstation rigs', hours: 'to order', spec: ['Head-mounted, wrist or UMI', 'Stereo video, IMU and audio', 'Device state where available'] }
    ],

    custom: [
      { id: 'CUS-1', name: 'Custom workstation capture', line: 'Electronics assembly, garment workstations, phone repair, or your own task list. Head-mounted, wrist or UMI.' },
      { id: 'CUS-2', name: 'Household tasks with depth and hand tracking', line: 'Real homes, one-to-two-minute episodes, captured to your task list.' },
      { id: 'CUS-3', name: 'Parallel capture at scale', line: 'Up to 150–200 devices at once, ours or yours: hundreds of hours a day, thousands a month, depending on the task.' }
    ],

    deliverables: ['3D hand skeleton', 'Wrist pose', 'Head trajectory', 'Task segmentation', 'Action labels', 'De-identification', 'HDF5', 'LeRobot v3', 'MCAP', 'Cosmos-ready', 'Your schema']
  };

  /* ---------------- render ---------------- */
  var picked = {};                 // id -> label
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function addBtn(id, label) {
    return '<button type="button" class="cat-add" data-pick="' + id + '" data-label="' + esc(label) + '" aria-pressed="false"><span class="on">Added</span><span class="off">Add</span></button>';
  }

  function render() {
    var c = CATALOGUE;
    $('[data-cat-stats]').innerHTML = c.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('');
    $('[data-cat-blocks]').innerHTML = c.blocks.map(function (b) { return '<li><span>' + esc(b[0]) + '</span><b>' + esc(b[1]) + '</b></li>'; }).join('');
    $('[data-cat-groups]').innerHTML = c.groups.map(function (g, i) {
      return '<label><input type="radio" name="cat_group" value="' + g[0] + '"' + (i === 0 ? ' checked' : '') + ' /><span>' + g[1] + '</span></label>';
    }).join('');
    $('[data-cat-list]').innerHTML = c.industries.map(function (it, i) {
      return '<li class="cat-row" data-g="' + it.g + '" data-text="' + esc((it.name + ' ' + it.tasks.join(' ')).toLowerCase()) + '">' +
        '<span class="cat-n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div class="cat-main"><b>' + esc(it.name) + '</b><span>' + esc(it.tasks.join(' · ')) + '</span></div>' +
        '<span class="cat-kind">' + (it.g === 'home' ? 'In library · volume on request' : 'In library') + '</span>' +
        addBtn(it.id, it.name) + '</li>';
    }).join('');
    $('[data-cat-rigs]').innerHTML = c.rigs.map(function (r) {
      return '<li class="rig"><div class="rig-top"><span class="cat-kind">' + r.kind + '</span>' + addBtn(r.id, r.name + ' (device)') + '</div>' +
        '<b>' + esc(r.name) + '</b><span class="rig-h">' + esc(r.hours) + '</span><ul>' + r.spec.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></li>';
    }).join('');
    $('[data-cat-custom]').innerHTML = c.custom.map(function (x) {
      return '<li class="cat-row cat-row-custom"><div class="cat-main"><b>' + esc(x.name) + '</b><span>' + esc(x.line) + '</span></div><span class="cat-kind">Capture to order</span>' + addBtn(x.id, x.name) + '</li>';
    }).join('');
    $('[data-cat-capacity]').innerHTML = c.capacity.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('');
    $('[data-cat-deliv]').innerHTML = c.deliverables.map(function (d) { return '<span class="chip">' + esc(d) + '</span>'; }).join('');
  }

  /* ---------------- filter ---------------- */
  function filter() {
    var g = ($('input[name="cat_group"]:checked') || {}).value || 'all';
    var q = ($('[data-cat-search]').value || '').trim().toLowerCase();
    var shown = 0;
    document.querySelectorAll('[data-cat-list] .cat-row').forEach(function (row) {
      var ok = (g === 'all' || row.dataset.g === g) && (!q || row.dataset.text.indexOf(q) !== -1);
      row.hidden = !ok; if (ok) shown++;
    });
    $('[data-cat-empty]').hidden = shown > 0;
  }

  /* ---------------- selection ---------------- */
  function paintPicked() {
    var ids = Object.keys(picked);
    var box = $('[data-cat-picked]');
    box.innerHTML = ids.length
      ? ids.map(function (id) { return '<li><span>' + esc(picked[id]) + '</span><button type="button" data-unpick="' + id + '" aria-label="Remove ' + esc(picked[id]) + '">×</button></li>'; }).join('')
      : '<li class="none">Nothing added yet. Add industries, devices or custom capture from the catalogue above, or just describe what you need below.</li>';
    document.querySelectorAll('[data-pick]').forEach(function (b) {
      var on = !!picked[b.dataset.pick];
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
    var n = $('[data-cat-count]');
    if (n) { n.textContent = ids.length ? String(ids.length) : ''; n.hidden = !ids.length; }
  }

  /* ---------------- send ---------------- */
  var FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|me|aol|proton|protonmail|qq|163|126|foxmail|sina)\./i;

  function wireForm() {
    var form = document.getElementById('cat-form');
    var status = form.querySelector('.form-status');
    var email = document.getElementById('c-email');
    var hint = $('[data-email-hint]');
    function show(m) { status.textContent = m; status.classList.add('show'); }
    email.addEventListener('input', function () { hint.hidden = !FREE_MAIL.test(email.value); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = {};
      new FormData(form).forEach(function (v, k) { d[k] = d[k] ? d[k] + ', ' + v : String(v).trim(); });
      var ids = Object.keys(picked);
      var ref = '';
      try { ref = new URLSearchParams(location.search).get('ref') || ''; } catch (err) {}
      var fields = {
        'Name': d.name || '—',
        'Company': d.company || '—',
        'Role': d.role || '—',
        'Work email': d.email,
        'Selected from catalogue': ids.length ? ids.map(function (id) { return id + ' · ' + picked[id]; }).join('\n') : '—',
        'Task or data needed': d.task || '—',
        'Environments': d.environments || '—',
        'Capture devices': d.hardware || '—',
        'Hours needed': d.hours || '—',
        'Tasks or environments (count)': d.count || '—',
        'Parallel capture matters': d.parallel || '—',
        'Annotations': d.annotations || '—',
        'Formats': d.formats || '—',
        'Rights': d.rights || '—',
        'Sample pack': d.samples ? 'Yes, please send' : '—',
        'Timeline': d.timeline || '—',
        'Notes': d.notes || '—',
        'Link reference': ref || '—'
      };
      var subject = 'Catalogue request · ' + (d.company || d.email);
      if (CONFIG.FORM_ENDPOINT) {
        show('Sending…');
        sendForm(subject, d.email, fields, form.querySelector('[type="submit"]'))
          .then(function () {
            show('Sent. We will reply to ' + d.email + ' with availability, samples and a quote.');
            form.reset(); picked = {}; paintPicked();
          })
          .catch(function () { show('That did not send. Please email ' + CONFIG.CONTACT_EMAIL + ' instead.'); });
        return;
      }
      var body = Object.keys(fields).map(function (k) { return k + ': ' + fields[k]; }).join('\n');
      window.location.href = 'mailto:' + CONFIG.CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      show('Your email app should open with the request filled in.');
    });
  }

  function sendForm(subject, replyTo, fields, button) {
    var payload = { _subject: subject, _template: 'table', _captcha: 'false', _replyto: replyTo };
    Object.keys(fields).forEach(function (k) { payload[k] = fields[k]; });
    if (button) button.disabled = true;
    return fetch(CONFIG.FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status);
        });
      })
      .then(function () { if (button) button.disabled = false; }, function (err) { if (button) button.disabled = false; throw err; });
  }

  /* ---------------- page chrome: theme toggle, header pill, email links ---------------- */
  function chrome() {
    var root = document.documentElement;
    function paint() {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { b.setAttribute('aria-label', 'Switch to ' + next + ' mode'); });
    }
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-theme-toggle]')) return;
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('pov-theme', next); } catch (err) {}
      paint();
    });
    paint();
    var head = document.querySelector('[data-head]');
    if (head) {
      var on = false;
      var check = function () { var n = window.scrollY > 60; if (n !== on) { on = n; head.classList.toggle('scrolled', on); } };
      window.addEventListener('scroll', check, { passive: true }); check();
    }
    document.querySelectorAll('[data-email]').forEach(function (el) {
      el.textContent = CONFIG.CONTACT_EMAIL;
      if (el.tagName === 'A') el.href = 'mailto:' + CONFIG.CONTACT_EMAIL;
    });
  }

  function init() {
    chrome(); render(); paintPicked(); filter(); wireForm();
    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-pick]');
      if (add) {
        var id = add.dataset.pick;
        if (picked[id]) delete picked[id]; else picked[id] = add.dataset.label;
        paintPicked(); return;
      }
      var rm = e.target.closest('[data-unpick]');
      if (rm) { delete picked[rm.dataset.unpick]; paintPicked(); }
    });
    $('[data-cat-groups]').addEventListener('change', filter);
    $('[data-cat-search]').addEventListener('input', filter);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
