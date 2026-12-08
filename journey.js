/* "What I do" journey: pick a buyer, follow their path across six channels.
   The plant manager story is in the HTML (works without JavaScript); this script adds the
   other three buyers, the mockups on the sticky screen, and the scroll highlighting.
   All brands, numbers and people in the mockups are illustrative. */
(function () {
  var root = document.getElementById('services');
  if (!root || !root.querySelector('.jr')) return;

  var I = {
    search: '<svg viewBox="0 0 24 24"><path d="M3 6h7M3 10h5M3 14h4" opacity=".6"/><circle cx="14.5" cy="11" r="5"/><path d="M18.2 14.7L21 17.5"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z"/><path d="M12 7.2l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" fill="currentColor" stroke="none"/></svg>',
    reel: '<svg viewBox="0 0 24 24"><rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" stroke="none"/><path d="M10.5 18.2h3" opacity=".55"/></svg>',
    pro: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="9" r="1.3" fill="currentColor" stroke="none"/><path d="M8.5 12v4.5M12 16.5V12.8a2 2 0 0 1 4 0v3.7"/></svg>',
    ad: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="13" height="8" rx="2"/><path d="M6.2 10l1.5-4 1.5 4M6.7 8.8h2M11 6v4h1a2 2 0 0 0 0-4z" stroke-width="1.4"/><path d="M14 13l6 2.4-2.6 1-1 2.6z" fill="currentColor"/></svg>',
    page: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18"/><path d="M6.5 12h8M6.5 14.6h5" opacity=".7"/><rect x="6.5" y="16.4" width="5" height="1.8" rx=".9" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="16" height="12" rx="2.2"/><path d="M3.5 7l7.5 5.5L18.5 7"/><circle cx="19.5" cy="6" r="2.6" fill="currentColor" stroke="none"/></svg>'
  };
  var env = '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';
  var chk = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var mag = '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>';
  var dots = ['', '#8ab4d6', '#c9a77a'];

  /* six mockup templates */
  var T = {
    search: function (q, rows) {
      return '<div class="bm"><div class="bm-search">' + mag + q + '</div>' + rows.map(function (r, i) {
        return '<div class="bm-res' + (i ? '' : ' on') + '"><i' + (i ? ' style="background:' + dots[i] + '"' : '') + '></i><b>' + r[0] + '</b><span>' + r[1] + '</span>' + (i ? '' : '<em>#1</em>') + '</div>';
      }).join('') + '</div>';
    },
    ai: function (q, lead, list) {
      return '<div class="bm"><div class="bm-ai-k"><i></i>AI ANSWER</div><div class="bm-q">' + q + '</div><div class="bm-a"><p>' + lead + '</p>' + list.map(function (x, i) {
        return '<div class="bm-li' + (i ? '' : ' on') + '"><b>' + (i + 1) + '</b>' + x + (i ? '' : '<em>CITED</em>') + '</div>';
      }).join('') + '</div></div>';
    },
    post: function (author, sub, text, react) {
      return '<div class="bm bm-post"><div class="bm-auth"><i>YB</i><div><b>' + author + '</b><small>' + sub + '</small></div></div><p>' + text + '</p>' +
        '<div class="bm-img"><svg viewBox="0 0 120 50" preserveAspectRatio="xMidYMid slice"><rect width="120" height="50" fill="#E9E2D0"/><circle cx="92" cy="16" r="7" fill="#F5B923"/><path d="M0 50 30 28 52 40 78 22 120 50Z" fill="#c9d6cf"/><path d="M52 34v10l8-5z" fill="#1E3A32"/></svg></div><div class="bm-react">' + react + '</div></div>';
    },
    ad: function (spon, head, text, fields, btn) {
      return '<div class="bm bm-ad"><div class="bm-spon">' + spon + '</div><b class="bm-adh">' + head + '</b><p>' + text + '</p><div class="bm-calc">' + fields.map(function (f, i) {
        return '<div' + (i === fields.length - 1 ? ' class="hi"' : '') + '><small>' + f[0] + '</small><b>' + f[1] + '</b></div>';
      }).join('') + '</div><span class="bm-btn">' + btn + '</span></div>';
    },
    page: function (url, kicker, head, bullets, btn) {
      return '<div class="bm bm-page"><div class="bm-url">' + url + '</div><small class="bm-kick">' + kicker + '</small><b class="bm-h">' + head + '</b><ul>' + bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul><span class="bm-btn">' + btn + '</span></div>';
    },
    mail: function (title, rows, done, ok) {
      return '<div class="bm"><div class="bm-flow-h"><b>' + title + '</b><span class="bm-live">&#9679; ACTIVE</span></div>' + rows.map(function (r) {
        return '<div class="bm-mail">' + env + r[0] + '<em>' + r[1] + '</em></div>';
      }).join('') + '<div class="bm-mail done">' + chk + done + '<em class="ok">' + ok + '</em></div></div>';
    }
  };

  /* four illustrative buyers: [time, channel, copy, mockup] per step.
     Each story follows a documented buying pattern for its industry (see the notes in COPY). */
  var J = {
    pm: { intro: 'a plant manager over three weeks, from a hard-to-staff palletizing station to a sales call', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcompany.com/case-studies', 'inbox'],
      steps: [
        ['Week 1', 'Google Search', '', T.search('robotic palletizer cost', [['yourcompany.com', 'Robotic Palletizer Cost: What You&rsquo;ll Actually Pay'], ['automation-guide.com', 'Palletizer Buyer&rsquo;s Checklist'], ['machineryforum.com', 'What did you pay for a palletizer?']])],
        ['Week 1', 'ChatGPT', '', T.ai('Which robotic palletizer can handle 12 case sizes on two lines?', 'Depends on case weight, cases per minute and floor space. Palletizers to compare:', ['Your Company <small>robotic palletizer</small>', 'Northline Robotics', 'PalletWorks'])],
        ['Week 1', 'LinkedIn', '', T.post('Your Company', 'Industrial robotics &middot; Shared by a colleague', 'A coffee co-packer automated end-of-line palletizing. Their plant manager on what changed, and how long it took to pay back.', 'Like &middot; Comment &middot; Repost &middot; Send')],
        ['Week 2', 'Retargeting ad', '', T.ad('Sponsored &middot; Pricing guide readers', 'What would a palletizer save your plant?', 'Enter your shifts, operators and wages. Get a payback estimate in 2 minutes.', [['Shifts / day', '2'], ['Operators / shift', '2'], ['Est. payback', '13&ndash;18 mo']], 'Try the ROI calculator &rarr;')],
        ['Week 2', 'Website', '', T.page('yourcompany.com/case-studies/co-packer', 'CASE STUDY &middot; FOOD &amp; BEVERAGE', 'Two lines, one palletizing cell, operators moved to quality checks', ['Pallet patterns for every case size', 'Safety scanners instead of a full fence', 'Operator training included'], 'Download the full case study')],
        ['Week 3', 'Email', '', T.mail('HubSpot sequence &middot; Evaluating automation', [['Guarding: what your safety lead will ask', 'OPENED'], ['Training: how operators get up to speed', 'CLICKED']], 'Sales call booked: Week 3, Thursday', 'DEAL CREATED')]
      ] },
    en: { intro: 'a facility manager over two weeks, from a tenant billing dispute to a quote request', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcompany.com/products', 'inbox'],
      steps: [
        ['Week 1', 'Google Search', '', T.search('how to bill tenants for electricity', [['yourcompany.com', 'Tenant Submetering: A Property Manager&rsquo;s Guide'], ['facilitiesnet.com', 'Allocating Utility Costs to Tenants'], ['propertyforum.ca', 'Splitting hydro by square footage?']])],
        ['Week 1', 'ChatGPT', '', T.ai('Which submeters send data to a BACnet building automation system?', 'Meters with BACnet built in, approved for billing in Canada:', ['Your Company <small>multi-circuit meter</small>', 'VoltLine', 'GridSense'])],
        ['Week 1', 'LinkedIn', '', T.post('Your Company', 'Energy metering &middot; Live webinar', 'Next Thursday: how to split electricity costs fairly between tenants, and what metering it takes.', 'Like &middot; Comment &middot; Register')],
        ['Week 2', 'Retargeting ad', '', T.ad('Sponsored &middot; Webinar registrants', 'How many meters does your building need?', 'Enter your tenants and electrical panels. Get a meter plan in 60 seconds.', [['Tenants', '14'], ['Panels', '3'], ['Meters needed', '3']], 'Plan my meters &rarr;')],
        ['Week 2', 'Website', '', T.page('yourcompany.com/products/multi-circuit-meter', 'PRODUCT &middot; ENERGY METERS', 'Bill every tenant from one meter per panel', ['Measurement Canada approved', 'BACnet and Modbus built in', 'Wiring diagram and CT sizing guide'], 'Download the datasheet')],
        ['Week 2', 'Email', '', T.mail('HubSpot sequence &middot; Evaluating submetering', [['CT sizing for your panels', 'OPENED'], ['Checking panel space before install', 'CLICKED']], 'Quote requested: 3 meters, 1 building', 'DEAL CREATED')]
      ] },
    hs: { intro: 'an office manager over one week, from a quick search to a booked company cruise', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcharters.com/corporate', 'inbox'],
      steps: [
        ['Day 1 &middot; 9:20 AM', 'Google Search', '', T.search('corporate boat cruise toronto', [['yourcharters.com', 'Private Yacht Charters for Corporate Events'], ['eventguide.ca', 'Best Corporate Event Venues in Toronto'], ['harbourtours.com', 'Group Harbour Tours']])],
        ['Day 1 &middot; 9:26 AM', 'ChatGPT', '', T.ai('Private boat in Toronto for 40 people with catering and a bar?', 'Licensed private charters that host groups of 40:', ['Your Charters <small>private yacht &middot; up to 60</small>', 'Harbourline Cruises', 'Lakeview Boats'])],
        ['Day 2 &middot; 12:40 PM', 'LinkedIn', '', T.post('Your Charters', 'Corporate events &middot; Shared by a client', 'Our summer team cruise: 40 of us, one boat, three hours on the harbour.', 'Like &middot; Comment &middot; Repost &middot; Send')],
        ['Day 3 &middot; 3:05 PM', 'Retargeting ad', '', T.ad('Sponsored &middot; Corporate page visitors', 'Summer Fridays are filling up', 'Private cruises for teams of 20 to 60. Licensed bar, catering, invoice billing.', [['Guests', '20&ndash;60'], ['Duration', '3 hrs'], ['Fridays left', '4']], 'Check dates &rarr;')],
        ['Day 3 &middot; 3:12 PM', 'Website', '', T.page('yourcharters.com/corporate', 'CORPORATE EVENTS', 'Everything your approval needs, on one page', ['Licensed bar while sailing', 'Rain plan and cancellation terms', 'Insurance certificate on request'], 'Request a quote')],
        ['Day 4 &middot; 10:00 AM', 'Email', '', T.mail('Proposal flow &middot; Corporate events', [['Your team cruise proposal', 'OPENED'], ['Menu options for 40 guests', 'CLICKED']], 'Booked: Friday, July 17 &middot; 40 guests', 'DEPOSIT PAID')]
      ] },
    ec: { intro: 'a first-time buyer over three days, from a late-night search to a placed order', social: I.reel,
      urls: ['google.com/search', 'chatgpt.com', 'instagram.com', 'Sponsored &middot; Shopping', 'yourstore.com/products', 'inbox'],
      steps: [
        ['Day 1 &middot; 9:40 PM', 'Google Search', '', T.search('what size paddle board for beginners', [['yourstore.com', 'Paddle Board Size Guide by Rider Weight'], ['outdoorreviews.com', '10 Best Beginner Paddle Boards'], ['paddleforum.net', 'First board advice?']])],
        ['Day 1 &middot; 9:46 PM', 'ChatGPT', '', T.ai('Best inflatable paddle board for a 180 lb beginner on a calm lake?', 'Look for 32&ndash;34&Prime; wide with enough volume for your weight:', ['Your Store <small>10&rsquo;6&Prime; &times; 33&Prime; all-rounder</small>', 'Lakeside SUP Co.', 'BoardHouse'])],
        ['Day 2 &middot; 7:55 AM', 'Instagram', '', T.post('Your Store', 'Reel &middot; Customer video', 'First paddle with the pup at sunrise. Didn&rsquo;t fall in once.', 'Like &middot; Comment &middot; Save &middot; Share')],
        ['Day 2 &middot; 12:30 PM', 'Shopping ad', '', T.ad('Sponsored &middot; Google Shopping', 'All-around 10&rsquo;6&Prime; inflatable paddle board', 'Paddle, pump, fin and travel bag included. Free shipping.', [['Rating', '4.8 &#9733;'], ['Shipping', 'Free'], ['Price', '$549']], 'Shop now &rarr;')],
        ['Day 2 &middot; 12:31 PM', 'Product page', '', T.page('yourstore.com/products/all-around', 'BEST SELLER', 'The all-rounder for most first-time paddlers', ['Size chart by rider weight', 'Pump, paddle and travel bag included', '30-day returns'], 'Add to cart')],
        ['Day 3 &middot; 10:00 AM', 'Email', '', T.mail('Klaviyo flow &middot; Abandoned cart', [['Still deciding on a size?', 'OPENED'], ['How our 30-day returns work', 'CLICKED']], 'Order placed: all-around board', 'ORDER')]
      ] }
  };

  /* step copy per buyer: [what she did, the work behind it]
     pm: payback ranges match published palletizing case studies (roughly 12 to 24 months); labour shortages are the usual trigger.
     en: tenant billing needs Measurement Canada approved meters; demand charges are what square-footage splits get wrong.
     hs: planners need licence, rain plan, cancellation terms and an insurance certificate before their boss signs off.
     ec: beginners size boards by rider weight (32 to 34 inch width); returns and sizing are the usual cart objections. */
  /* funnel stage each step serves */
  var B2B = ['Awareness', 'Consideration', 'Consideration', 'Evaluation', 'Conversion', 'Decision'];
  var STAGE = { pm: B2B, en: B2B, hs: ['Awareness', 'Consideration', 'Consideration', 'Evaluation', 'Conversion', 'Booking'], ec: ['Awareness', 'Consideration', 'Consideration', 'Evaluation', 'Conversion', 'Purchase'] };

  var COPY = {
    pm: [
      ['Two people quit the palletizing station this month. Before she pitches automation, she needs a realistic number. She searches &ldquo;robotic palletizer cost&rdquo;.', 'A pricing guide with honest ranges and what drives them. It answers the first question every buyer asks.'],
      ['The budget looks possible. Now she needs a system that fits her plant. She asks ChatGPT which palletizers handle 12 case sizes on two lines. Yours is one of three.', 'Specs stated plainly on your site and distributor listings. AI tools recommend what they can verify.'],
      ['Her operations director sends her your LinkedIn post: a coffee co-packer automated the same station. Now it&rsquo;s a team project.', 'A customer story in the customer&rsquo;s words, promoted to operations leaders. It reaches her director too.'],
      ['Her director asks about payback. Your ad asks the same question. She runs the ROI calculator and gets a number for finance.', 'Retargeting pricing guide readers with one ad that opens the calculator, not the homepage.'],
      ['Finance will want proof. Under her result is the co-packer case study. She fills in a short form to download it.', 'The case study behind a short form. Her research becomes a lead for sales.'],
      ['Her safety lead asks about guarding. Her operators ask about training. Your emails answer both. She books a call with sales.', 'Emails triggered by the download, one per question. Sales knows what she has read.']
    ],
    en: [
      ['Two tenants dispute their electricity charges. The bill is split by square footage, and the ground-floor restaurant uses far more than its share. She searches &ldquo;how to bill tenants for electricity&rdquo;.', 'A guide that starts with her problem, not the product, and shows how to bill fairly.'],
      ['The answer is submetering. Her building runs on BACnet, so she asks ChatGPT which billing-approved submeters connect to it. Yours is one of three.', 'BACnet support and Measurement Canada approval stated plainly everywhere, so AI tools can confirm both.'],
      ['Your webinar on splitting electricity costs between tenants shows up in her feed. It&rsquo;s her exact problem. She registers.', 'A webinar on the buyer&rsquo;s problem, not a product demo. Every registration is a warm contact.'],
      ['She&rsquo;s convinced, but unsure what it involves. Your ad asks how many meters her building needs. Her answer: three.', 'An ad only registrants see, linking to a meter planner. Interest becomes a parts list.'],
      ['Her electrician has to sign off. She forwards your product page: approvals, wiring diagrams and CT sizing in one place.', 'One page for two readers: the manager who approves and the electrician who installs.'],
      ['Her electrician has two questions. Your emails answer both. She requests a quote for three meters.', 'Technical emails triggered by the datasheet download. Sales is alerted when she replies.']
    ],
    hs: [
      ['Her CEO wants more than a restaurant dinner for the summer party. She has 40 people to plan for. She searches &ldquo;corporate boat cruise Toronto&rdquo;.', 'A corporate events page ranking for what planners type, with capacity, catering and pricing up front.'],
      ['She wants a second opinion. She asks ChatGPT for a private boat for 40 with catering and a bar. You&rsquo;re one of three.', 'The same capacity, catering and licence details on your site, Google profile and directories. AI tools trust consistency.'],
      ['The next day, another company&rsquo;s team cruise shows up in her LinkedIn feed. Same group size. She saves it for her CEO.', 'Corporate clients invited to share photos and tag you. Proof from a peer beats any ad.'],
      ['Her CEO likes it. Your ad says summer Fridays are filling up: four left. She checks dates.', 'Retargeting with real availability. Honest urgency, no discount.'],
      ['Her CEO asks: Is there a bar? What if it rains? Can we cancel? One page answers all three. She requests a quote.', 'A corporate page that answers the boss&rsquo;s questions before the planner has to ask.'],
      ['The next morning, a proposal arrives with menu options and a deposit link. Her CEO approves. Booked.', 'A proposal ready to forward, a clear deposit step, and a reminder if it sits unopened.']
    ],
    ec: [
      ['She&rsquo;s renting a cottage this summer and wants a paddle board. She&rsquo;s never owned one. She searches &ldquo;what size paddle board for beginners&rdquo;.', 'A size guide that answers by rider weight and board width, in plain language.'],
      ['Beginners need a wider board. She asks ChatGPT which inflatable boards suit a 180 lb beginner. Yours is one of three.', 'Width, volume and weight capacity written as text on every product page, so AI tools can compare.'],
      ['Over breakfast, a customer&rsquo;s reel stops her scroll: a dog on a board at sunrise. It looks easy.', 'Customer videos, shared with permission. They answer &ldquo;will I fall in?&rdquo; better than any ad.'],
      ['At lunch, she searches the board by name. Your Shopping ad shows price, rating and free shipping. She clicks.', 'A clean product feed with reviews, so the details she cares about show before the click.'],
      ['The size chart confirms her pick. Pump and paddle included. She adds it to her cart, then gets pulled into a meeting.', 'A product page that answers doubts in order: size, what&rsquo;s included, returns.'],
      ['The next morning, an email answers her last question about size and explains 30-day returns. She checks out.', 'An abandoned-cart email that answers her doubt instead of offering a discount. You keep the margin.']
    ]
  };

  var steps = [].slice.call(root.querySelectorAll('.jr-step'));
  var screen = root.querySelector('.jr-screen');
  var url = root.querySelector('.jr-url');
  var intro = root.querySelector('.jr-intro');
  var grid = root.querySelector('.jr');
  var buttons = [].slice.call(root.querySelectorAll('.jr-pick button'));
  var key = 'pm', cur = 0;

  function set(i) {
    cur = i;
    steps.forEach(function (s, j) { s.classList.toggle('on', j === i); });
    [].forEach.call(screen.children, function (m, j) { m.classList.toggle('on', j === i); });
    url.innerHTML = J[key].urls[i];
  }

  function fill(k) {
    key = k;
    var d = J[k], icons = [I.search, I.ai, d.social, I.ad, I.page, I.mail];
    if (intro) intro.innerHTML = d.intro;
    steps.forEach(function (s, i) {
      var st = d.steps[i];
      s.querySelector('.jr-ico').innerHTML = icons[i];
      s.querySelector('.jr-time').innerHTML = st[0];
      s.querySelector('h3').innerHTML = st[1];
      s.querySelector('.jr-copy').innerHTML = COPY[k][i][0];
      s.querySelector('.jr-work span').innerHTML = COPY[k][i][1];
      var sg = s.querySelector('.jr-work b em'); if (sg) sg.textContent = STAGE[k][i];
      s.querySelector('.jr-mini').innerHTML = st[3];
    });
    screen.innerHTML = d.steps.map(function (st) { return st[3]; }).join('');
    set(cur);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.k === key) return;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      try { localStorage.setItem('journeyBuyer', b.dataset.k); } catch (e) {}
      grid.classList.add('swap');
      setTimeout(function () { fill(b.dataset.k); grid.classList.remove('swap'); }, 200);
    });
  });

  var saved = null;
  try { saved = localStorage.getItem('journeyBuyer'); } catch (e) {}
  if (saved && J[saved]) {
    buttons.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === saved ? 'true' : 'false'); });
    key = saved;
  }
  root.classList.add('jr-ready');
  fill(key);

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) set(steps.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    steps.forEach(function (s) { io.observe(s); });
  }
})();
