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

  /* four illustrative buyers: [time, channel, copy, mockup] per step */
  var J = {
    pm: { intro: 'a plant manager over three weeks, from a bottleneck on the line to a sales call', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcompany.com/case-studies', 'inbox'],
      steps: [
        ['Week 1', 'Google', 'Her line can&rsquo;t keep up. She searches &ldquo;robotic palletizer cost&rdquo; and your pricing guide ranks first.', T.search('robotic palletizer cost', [['yourcompany.com', 'Robotic Palletizer Pricing Guide'], ['automation-guide.com', 'Palletizer Buyer&rsquo;s Checklist'], ['machineryforum.com', 'What did you pay for a palletizer?']])],
        ['Week 1', 'ChatGPT', 'She asks which system handles mixed SKUs. The answer names you.', T.ai('Which palletizer handles mixed SKUs on two lines?', 'Strong options for mixed-SKU, two-line setups:', ['Your Company <small>dual-line cell</small>', 'Northline Robotics', 'PalletWorks'])],
        ['Week 1', 'LinkedIn', 'Her director shares your four-day retrofit post. She follows your page.', T.post('Your Company', 'Industrial robotics &middot; Shared by a colleague', 'We retrofitted a two-line bottling plant in four days. Here&rsquo;s what changed on the floor.', '312 reactions &middot; 48 comments &middot; 21 reposts')],
        ['Week 2', 'Retargeting ad', 'Your ROI calculator gives her a payback number to take to finance.', T.ad('Sponsored &middot; Site visitors, last 30 days', 'What would a palletizer save your plant?', 'Enter your line speed and shifts. Get a payback estimate in 2 minutes.', [['Cases / hour', '1,200'], ['Shifts', '2'], ['Est. payback', '18 mo']], 'Try the ROI calculator &rarr;')],
        ['Week 2', 'Website', 'A case study from a plant like hers. She downloads the spec sheet.', T.page('yourcompany.com/case-studies/bottling', 'CASE STUDY &middot; FOOD &amp; BEVERAGE', 'Two lines, one robotic cell, four days of downtime', ['Mixed-SKU pallet patterns', 'Fits a 12 &times; 14 ft footprint', 'Operator training included'], 'Download the full case study')],
        ['Week 3', 'Email', 'Three emails answer her team&rsquo;s objections. She books a call with sales.', T.mail('HubSpot sequence &middot; Evaluating automation', [['Your bottling plant case study', '58% OPEN'], ['Answers for your maintenance team', '24% CLICK']], 'Sales call booked: Week 3, Thursday', 'DEAL CREATED')]
      ] },
    en: { intro: 'a facility manager over two weeks, from a rising energy bill to a quote request', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcompany.com/products', 'inbox'],
      steps: [
        ['Week 1', 'Google', 'Energy costs keep climbing. She searches &ldquo;commercial energy submetering&rdquo; and your guide ranks first.', T.search('commercial energy submetering', [['yourcompany.com', 'Energy Submetering: A Practical Guide'], ['facilitiesnet.com', 'Submetering for Commercial Buildings'], ['energyforum.org', 'Is submetering worth it?']])],
        ['Week 1', 'ChatGPT', 'She asks which meters work with her building system. The answer lists yours first.', T.ai('Which energy meters integrate with a BACnet building system?', 'Meters with native BACnet support:', ['Your Company <small>multi-circuit meter</small>', 'VoltLine', 'GridSense'])],
        ['Week 1', 'LinkedIn', 'Your webinar on cutting peak-demand charges shows up in her feed. She registers.', T.post('Your Company', 'Energy monitoring &middot; Live webinar', 'Next Thursday: three ways to cut peak-demand charges without new equipment.', '186 reactions &middot; 32 comments &middot; 64 sign-ups')],
        ['Week 2', 'Retargeting ad', 'Your savings estimator turns her monthly bill into a payback number.', T.ad('Sponsored &middot; Webinar registrants', 'What could submetering save your building?', 'Enter your monthly bill and floor area. Get an estimate in 60 seconds.', [['Monthly bill', '$18K'], ['Floor area', '120K ft&sup2;'], ['Est. savings', '9&ndash;14%']], 'Estimate my savings &rarr;')],
        ['Week 2', 'Website', 'Specs, wiring diagrams and a datasheet. She forwards the page to her electrician.', T.page('yourcompany.com/products/multi-circuit-meter', 'PRODUCT &middot; ENERGY METERS', 'Monitor up to 24 circuits from one meter', ['Native BACnet and Modbus', 'Revenue-grade accuracy', 'Datasheet and wiring guide'], 'Download the datasheet')],
        ['Week 2', 'Email', 'A short technical series answers her electrician&rsquo;s questions. She requests a quote.', T.mail('HubSpot sequence &middot; Evaluating metering', [['Your datasheet and wiring guide', '62% OPEN'], ['Webinar recording: peak demand', '27% CLICK']], 'Quote requested: 3 meters, 2 sites', 'DEAL CREATED')]
      ] },
    hs: { intro: 'an office manager over one week, from a quick search to a booked company cruise', social: I.pro,
      urls: ['google.com/search', 'chatgpt.com', 'linkedin.com/feed', 'Sponsored &middot; retargeting', 'yourcharters.com/corporate', 'inbox'],
      steps: [
        ['Day 1 &middot; 9:20 AM', 'Google', 'The summer team event is on her list. She searches &ldquo;corporate boat cruise Toronto&rdquo; and your page ranks first.', T.search('corporate boat cruise toronto', [['yourcharters.com', 'Corporate Yacht Charters &amp; Team Events'], ['eventguide.ca', 'Best Corporate Event Venues in Toronto'], ['harbourtours.com', 'Group Harbour Tours']])],
        ['Day 1 &middot; 9:26 AM', 'ChatGPT', 'She asks where to host 40 people on the water. You&rsquo;re top of the list.', T.ai('Where can I host a summer team event for 40 people in Toronto?', 'Private options with catering:', ['Your Charters <small>private yacht &middot; up to 60</small>', 'Harbourline Cruises', 'Lakeview Boats'])],
        ['Day 2 &middot; 12:40 PM', 'LinkedIn', 'A client&rsquo;s post from their team cruise lands in her feed. She saves it.', T.post('Your Charters', 'Corporate events &middot; Shared by a client', 'Our team&rsquo;s summer cruise: 38 people, one boat, zero emails for three hours.', '264 reactions &middot; 41 comments &middot; 18 reposts')],
        ['Day 3 &middot; 3:05 PM', 'Retargeting ad', '&ldquo;Summer Fridays are filling up.&rdquo; She checks dates with her director.', T.ad('Sponsored &middot; Site visitors, last 30 days', 'Summer Fridays are filling up', 'Private cruises for teams of 20 to 60. Invoice billing for companies.', [['Guests', '20&ndash;60'], ['Duration', '3 hrs'], ['Fridays left', '4']], 'Check dates &rarr;')],
        ['Day 3 &middot; 3:12 PM', 'Website', 'Clear corporate packages and pricing. She requests a quote.', T.page('yourcharters.com/corporate', 'CORPORATE PACKAGE', 'Your team, our deck, the whole lake', ['Three-hour private cruise', 'Catering and bar options', 'Invoice billing for companies'], 'Request a quote')],
        ['Day 4 &middot; 10:00 AM', 'Email', 'A tailored proposal and menu options. Her director signs off, and they book.', T.mail('Proposal flow &middot; Corporate events', [['Your team cruise proposal', '74% OPEN'], ['Menu options for 40 guests', '33% CLICK']], 'Booked: Friday, July 18 &middot; 40 guests', 'DEAL CREATED')]
      ] },
    ec: { intro: 'a first-time buyer over three days, from a late-night search to a placed order', social: I.reel,
      urls: ['google.com/search', 'chatgpt.com', 'instagram.com', 'Sponsored &middot; Shopping', 'yourstore.com/products', 'inbox'],
      steps: [
        ['Day 1 &middot; 9:40 PM', 'Google', '&ldquo;Best paddle board for beginners.&rdquo; Your buying guide ranks first.', T.search('best paddle board for beginners', [['yourstore.com', 'How to Choose a Paddle Board'], ['outdoorreviews.com', '10 Best Beginner Paddle Boards'], ['paddleforum.net', 'First board advice?']])],
        ['Day 1 &middot; 9:46 PM', 'ChatGPT', 'She asks which board suits lakes. The answer recommends yours.', T.ai('Which inflatable paddle board is best for lakes?', 'Good all-round picks for calm lakes:', ['Your Store <small>10&rsquo;6&rdquo; all-rounder</small>', 'Lakeside SUP Co.', 'BoardHouse'])],
        ['Day 2 &middot; 7:55 AM', 'Instagram', 'A customer&rsquo;s sunrise reel stops her scroll.', T.post('Your Store', 'Reel &middot; Customer photo', 'First paddle with the pup at sunrise. Worth the early alarm.', '2.4K likes &middot; 96 comments &middot; 310 saves')],
        ['Day 2 &middot; 12:30 PM', 'Shopping ad', 'Your board, free shipping, the right price. She clicks.', T.ad('Sponsored &middot; Google Shopping', 'All-around 10&rsquo;6&rdquo; inflatable paddle board', 'Paddle, pump, fins and travel bag included. Ships free.', [['Rating', '4.8 &#9733;'], ['Shipping', 'Free'], ['Price', '$549']], 'Shop now &rarr;')],
        ['Day 2 &middot; 12:31 PM', 'Product page', 'Size chart, real reviews, what&rsquo;s in the box. Added to cart.', T.page('yourstore.com/products/all-around', 'BEST SELLER', 'The all-rounder that fits most paddlers', ['Size chart by rider weight', 'Everything in the box, listed', '1,200+ verified reviews'], 'Add to cart')],
        ['Day 3 &middot; 10:00 AM', 'Email', '&ldquo;Still thinking it over?&rdquo; She checks out.', T.mail('Klaviyo flow &middot; Abandoned cart', [['Still thinking it over?', '61% OPEN'], ['Questions about sizing?', '19% CLICK']], 'Order placed: all-around board', 'ORDER')]
      ] }
  };

  /* step copy per buyer: [what she did, the work behind it] */
  var COPY = {
    pm: [
      ['Orders are backing up on line 2. Before she pitches automation, she needs a ballpark, so she searches &ldquo;robotic palletizer cost&rdquo;.', 'A pricing guide built around that exact question. It ranks first and answers the budget question before anything else.'],
      ['She asks ChatGPT which palletizers handle mixed SKUs on two lines. Your company is the first one named.', 'Product pages and FAQs written as plain answers that AI tools can quote, with the same product facts everywhere they appear.'],
      ['Her operations director shares your post about a four-day retrofit at a bottling plant. Now it&rsquo;s a team conversation.', 'A customer case study turned into a LinkedIn post: before-and-after photos from the bottling plant, the four-day install, and a quote from their plant manager. Shared where plant and operations leaders read.'],
      ['A week after reading your pricing guide, your ad catches her on another site: &ldquo;What would a palletizer save your plant?&rdquo; She clicks, runs the ROI calculator, and has a payback number to take to finance.', 'Everyone who read the pricing guide was added to a retargeting audience. A week later they see one ad, and it links straight to the calculator, not the homepage.'],
      ['Under her payback number, a link leads to a case study from a similar plant. She fills out a short form to download it for her team.', 'An internal link from the calculator to the case study, with a short form to download it, so sales knows who is evaluating.'],
      ['Her team has questions about maintenance and training. A personalized email series answers them one by one, and she books a call with sales.', 'Emails triggered by her case study download, each answering one question her team is likely to ask. When she books the call, sales already knows what she has read.']
    ],
    en: [
      ['The utility bill is up again and she can&rsquo;t tell which system is driving it. She searches &ldquo;commercial energy submetering&rdquo;.', 'A practical submetering guide that ranks for the search and explains costs before it lists features.'],
      ['She asks which meters work with her building&rsquo;s BACnet system. The answer lists yours first.', 'Integration pages and datasheets written so AI tools can find and quote the compatibility details.'],
      ['Your webinar on cutting peak-demand charges shows up in her feed. She signs up.', 'A webinar about her actual problem, not a product demo, promoted to facility and energy managers.'],
      ['After the webinar, an ad offers a savings estimator. She enters her bill and floor area and gets a payback range.', 'Ads shown only to webinar sign-ups, leading to a tool that turns her own numbers into a business case.'],
      ['She forwards the product page to her electrician: specs, wiring diagram and datasheet in one place.', 'A product page written for two readers: the manager who approves and the electrician who installs.'],
      ['Her electrician has two technical questions. Short emails answer both, and she requests a quote for two sites.', 'A technical email series triggered by the datasheet download, with sales notified the moment she replies.']
    ],
    hs: [
      ['Her CEO wants something better than a restaurant for the summer team event. She searches &ldquo;corporate boat cruise Toronto&rdquo;.', 'A corporate events page written for planners, ranking for the searches they actually type.'],
      ['She asks where to host 40 people on the water. You&rsquo;re the first option.', 'Capacity, catering and pricing published clearly, so AI tools can recommend you with confidence.'],
      ['A client&rsquo;s post from their own team cruise shows up in her feed. She saves it to show her CEO.', 'Client stories and photos shared on LinkedIn, where office managers and HR leads plan events.'],
      ['Two days later, an ad reminds her that summer Fridays are filling up. She checks dates with her CEO.', 'Retargeting to people who viewed the corporate page, showing real availability instead of a generic offer.'],
      ['Packages, pricing and invoice billing are all clear. She requests a quote in two minutes.', 'A package page that answers the practical questions up front: headcount, menu, billing, cancellation.'],
      ['A proposal with menu options lands the next morning. Her CEO signs off, and they book.', 'A quote-to-booking email flow: a tailored proposal, a clear deposit step, and an easy yes.']
    ],
    ec: [
      ['She&rsquo;s never owned a paddle board and has no idea what size to get. She searches &ldquo;best paddle board for beginners&rdquo;.', 'A buying guide that answers a beginner&rsquo;s real questions: size, weight limits, what comes in the box.'],
      ['She asks which inflatable board suits a calm lake. Yours is the first one named.', 'Product pages and FAQs with clear specs that AI tools can compare and cite.'],
      ['Over breakfast, a customer&rsquo;s reel of a dog on a board at sunrise stops her scroll.', 'Real customer photos and videos, used with permission, posted as everyday proof.'],
      ['At lunch, a Shopping ad shows the board with free shipping, at the price she expected. She clicks.', 'Shopping ads with clean product data, so price, rating and shipping show before the click.'],
      ['Size chart, real reviews and a full list of what&rsquo;s in the box. She adds it to her cart, then gets pulled away.', 'A product page that removes doubts in the order buyers have them.'],
      ['The next morning, &ldquo;Still thinking it over?&rdquo; answers her sizing question. She checks out.', 'An abandoned-cart email that answers the last objection instead of just offering a discount.']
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
