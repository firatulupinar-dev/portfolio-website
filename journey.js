/* "What I do" journey: pick a buyer, follow their path across the channels that fit them.
   The plant manager story is in the HTML (works without JavaScript); this script rebuilds the
   steps per buyer (step counts vary), the mockups on the sticky screen, and the scroll highlighting.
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
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="16" height="12" rx="2.2"/><path d="M3.5 7l7.5 5.5L18.5 7"/><circle cx="19.5" cy="6" r="2.6" fill="currentColor" stroke="none"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9v6l5-3z" fill="currentColor" stroke="none"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>'
  };
  var env = '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';
  var chk = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var mag = '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>';
  var dots = ['', '#8ab4d6', '#c9a77a'];

  /* mockup templates */
  var T = {
    video: function (q, title, sub, len) {
      return '<div class="bm"><div class="bm-search">' + mag + q + '</div><div class="bm-vid"><svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice"><rect width="160" height="70" fill="#dfe6e2"/><rect x="18" y="38" width="44" height="22" fill="#c9a77a"/><rect x="66" y="44" width="30" height="16" fill="#b8925f"/><path d="M118 60V30l10-12h6v6l-8 10v26" fill="none" stroke="#1E3A32" stroke-width="4"/><circle cx="80" cy="30" r="11" fill="rgba(30,58,50,.85)"/><path d="M77 25v10l8-5z" fill="#F5B923"/></svg><span>' + len + '</span></div><b class="bm-vt">' + title + '</b><small class="bm-vs">' + sub + '</small></div>';
    },
    reviews: function (name, score, label, list) {
      return '<div class="bm"><div class="bm-rh"><b>' + name + '</b><span><em>' + score + '</em> &#9733;&#9733;&#9733;&#9733;&#9733; <small>' + label + '</small></span></div>' + list.map(function (r) {
        return '<div class="bm-rv"><small>&#9733;&#9733;&#9733;&#9733;&#9733; &middot; ' + r[0] + '</small><p>' + r[1] + '</p></div>';
      }).join('') + '</div>';
    },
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
  /* four illustrative buyers. Each one takes a different path, with only the channels that make
     sense for how that buyer actually decides.
     pm: long B2B cycle, a buying committee, proof before price (palletizing case studies report ~12-24 month paybacks).
     en: a billing problem first, technical sign-off second (tenant billing needs Measurement Canada approved meters).
     hs: a fast, local decision; reviews and photos matter more than ads.
     ec: discovery starts on social; sizing and returns are the usual cart objections.
     Each step: ch (channel), tag (service), ico, url (browser bar), mock, copy (what she did), work (the work behind it). */
  var J = {
    pm: [
      { ch: 'Google Search', tag: 'SEO', ico: 'search', url: 'google.com/search',
        mock: T.search('robotic palletizer cost', [['yourcompany.com', 'Robotic Palletizer Cost: What You&rsquo;ll Actually Pay'], ['automation-guide.com', 'Palletizer Buyer&rsquo;s Checklist'], ['machineryforum.com', 'What did you pay for a palletizer?']]),
        copy: 'Two operators quit the palletizing line this month, and overtime is covering the gap. Before she raises automation, she needs a realistic budget. She searches &ldquo;robotic palletizer cost&rdquo;.',
        work: 'A pricing page with real ranges and what moves them: guarding, conveyors, integration. It ranks for her search, and she leaves with a budget in mind.' },
      { ch: 'YouTube', tag: 'Video', ico: 'video', url: 'youtube.com',
        mock: T.video('palletizer mixed case sizes', 'One cell, 12 case sizes, full line speed', 'Your Company &middot; Customer plant demo', '1:32'),
        copy: 'Price is only half of it. She wants to see one handle cases like hers, so she searches YouTube and watches your cell stack mixed cases at full speed.',
        work: 'Unedited demo videos filmed at customer plants, titled the way engineers search. Proof a brochure can&rsquo;t give.' },
      { ch: 'ChatGPT', tag: 'AI search (GEO)', ico: 'ai', url: 'chatgpt.com',
        mock: T.ai('Which robotic palletizers handle 12 case sizes on two lines?', 'Depends on case weight, speed and floor space. Worth comparing:', ['Your Company <small>robotic palletizer</small>', 'Northline Robotics', 'PalletWorks']),
        copy: 'To build a shortlist, she asks ChatGPT which palletizers handle 12 case sizes across two lines. Yours is one of three it names.',
        work: 'Case weights, speeds and footprint stated the same way on your site, distributor listings and directories. AI tools recommend what they can verify.' },
      { ch: 'LinkedIn', tag: 'Social media', ico: 'pro', url: 'linkedin.com/feed',
        mock: T.post('Your Company', 'Industrial robotics &middot; Shared by her director', 'A coffee co-packer automated end-of-line palletizing. Their plant manager on what changed, and how long it took to pay back.', 'Like &middot; Comment &middot; Repost &middot; Send'),
        copy: 'Her operations director sends her your post about a coffee co-packer that automated the same station. It&rsquo;s no longer just her idea.',
        work: 'A customer story told by their plant manager, promoted to operations leaders in food and beverage. Buy-in starts before sales is involved.' },
      { ch: 'Retargeting ad', tag: 'Paid media', ico: 'ad', url: 'Sponsored &middot; industry news site',
        mock: T.ad('Sponsored &middot; Pricing page visitors', 'What would a palletizer save your plant?', 'Enter your shifts, operators and wages. Get a payback range in 2 minutes.', [['Shifts / day', '2'], ['Operators / shift', '2'], ['Est. payback', '13&ndash;18 mo']], 'Try the ROI calculator &rarr;'),
        copy: 'Her director&rsquo;s first question is payback. Your ad on an industry news site opens an ROI calculator, and her shifts and wages give her a range for finance.',
        work: 'Ads shown only to pricing page visitors, linked straight to the calculator. A tool she can use beats another brochure.' },
      { ch: 'Email', tag: 'Email &amp; CRM', ico: 'mail', url: 'inbox',
        mock: T.mail('HubSpot sequence &middot; Evaluating automation', [['Guarding: what your safety lead will ask', 'OPENED'], ['Training: how operators get up to speed', 'CLICKED']], 'Sales call booked', 'DEAL CREATED'),
        copy: 'She downloads the co-packer case study for her team. Her safety lead asks about guarding, her operators about training. Two emails answer both, and she books a call.',
        work: 'Follow-up emails written for each person on the buying committee. Sales starts the call knowing what she has read and who else is involved.' }
    ],
    en: [
      { ch: 'Google Search', tag: 'SEO', ico: 'search', url: 'google.com/search',
        mock: T.search('how to bill tenants for electricity', [['yourcompany.com', 'Tenant Submetering: A Property Manager&rsquo;s Guide'], ['facilitiesnet.com', 'Allocating Utility Costs to Tenants'], ['propertyforum.ca', 'Splitting hydro by square footage?']]),
        copy: 'Two tenants are disputing their hydro charges. The bill is split by square footage, and the ground-floor restaurant uses far more than its share. She searches &ldquo;how to bill tenants for electricity&rdquo;.',
        work: 'A guide that starts with her problem, not the product: why square-footage splits fail and what fair billing takes. The answer it leads to is submetering.' },
      { ch: 'ChatGPT', tag: 'AI search (GEO)', ico: 'ai', url: 'chatgpt.com',
        mock: T.ai('Which submeters work with BACnet and are approved for billing in Canada?', 'Meters with BACnet built in and Measurement Canada approval:', ['Your Company <small>multi-circuit meter</small>', 'VoltLine', 'GridSense']),
        copy: 'Her building runs on BACnet, and meters used for billing need Measurement Canada approval. She asks ChatGPT which submeters meet both. Yours is one of three.',
        work: 'Protocols and approvals stated plainly on every product page and distributor listing, so AI tools can confirm both requirements.' },
      { ch: 'LinkedIn', tag: 'Social media', ico: 'pro', url: 'linkedin.com/feed',
        mock: T.post('Your Company', 'Energy metering &middot; Live webinar', 'Thursday: how to split electricity costs fairly between tenants, with a walkthrough from a building that did it.', 'Like &middot; Comment &middot; Register'),
        copy: 'A webinar invite shows up in her feed: how to split electricity costs fairly between tenants. She registers and sees how a building like hers did it.',
        work: 'A problem-first webinar, not a product demo, promoted to property and facility managers. Every registrant is a qualified contact.' },
      { ch: 'Website', tag: 'Website', ico: 'page', url: 'yourcompany.com/products',
        mock: T.page('yourcompany.com/products/multi-circuit-meter', 'PRODUCT &middot; ENERGY METERS', 'Bill every tenant from one meter per panel', ['Measurement Canada approved', 'BACnet and Modbus built in', 'Wiring diagram and CT sizing guide'], 'Download the datasheet'),
        copy: 'Nothing moves until her electrician signs off. She forwards your product page: approvals, wiring diagrams and a CT sizing guide in one place.',
        work: 'One page for two readers: specs for the manager who approves, install details for the electrician. No back-and-forth over the basics.' },
      { ch: 'Email', tag: 'Email &amp; CRM', ico: 'mail', url: 'inbox',
        mock: T.mail('HubSpot sequence &middot; Evaluating submetering', [['CT sizing for your panels', 'OPENED'], ['Checking panel space before install', 'CLICKED']], 'Quote requested: 3 meters, 1 building', 'DEAL CREATED'),
        copy: 'Her electrician has two questions, about CT sizing and panel space. Your follow-up emails answer both, and she requests a quote for three meters.',
        work: 'Technical emails triggered by the datasheet download. Sales is alerted the moment she replies, so the quote goes out while she&rsquo;s still engaged.' }
    ],
    hs: [
      { ch: 'Google Search', tag: 'SEO', ico: 'search', url: 'google.com/search',
        mock: T.search('corporate boat cruise toronto', [['yourcharters.com', 'Private Yacht Charters for Corporate Events'], ['eventguide.ca', 'Best Corporate Event Venues in Toronto'], ['harbourtours.com', 'Group Harbour Tours']]),
        copy: 'Her CEO wants something better than a restaurant dinner for the summer party, and she has 40 people to plan for. She searches &ldquo;corporate boat cruise Toronto&rdquo;.',
        work: 'A corporate events page that ranks for what planners type, with capacity, catering and price ranges up front.' },
      { ch: 'Google reviews', tag: 'Local SEO', ico: 'star', url: 'google.com/maps',
        mock: T.reviews('Your Charters', '4.8', 'Google reviews', [['Office manager &middot; 2 weeks ago', 'Booked for 45 staff. The crew handled everything and the food was excellent.'], ['HR lead &middot; 1 month ago', 'Clear pricing, easy planning, and a great sunset cruise for our team.']]),
        copy: 'Before she calls anyone, she checks your Google reviews. The recent ones are from other company events and mention the crew, the food and an easy booking.',
        work: 'A review request after every corporate charter, and a reply to every review. Recent, specific reviews are what planners trust.' },
      { ch: 'Instagram', tag: 'Social media', ico: 'reel', url: 'instagram.com',
        mock: T.post('Your Charters', 'Instagram &middot; Corporate events highlight', '40 guests, sunset on the harbour, and one very relaxed HR team.', 'Like &middot; Comment &middot; Save &middot; Share'),
        copy: 'She wants to see the boat with a real group on it. Your Instagram shows corporate events on deck, so she sends a few to her CEO.',
        work: 'Photos and short videos from real events, saved in a Corporate highlight. Planners can show their boss exactly what they&rsquo;re booking.' },
      { ch: 'Website', tag: 'Website', ico: 'page', url: 'yourcharters.com/corporate',
        mock: T.page('yourcharters.com/corporate', 'CORPORATE EVENTS', 'Everything your approval needs, on one page', ['Licensed bar while sailing', 'Rain plan and cancellation terms', 'Invoice billing for companies'], 'Request a quote'),
        copy: 'Her CEO&rsquo;s questions come fast: Is there a bar? What if it rains? Can we cancel? One page answers all three, and she requests a quote.',
        work: 'A corporate page that answers what bosses and finance ask: bar licence, rain plan, cancellation terms, invoice billing.' },
      { ch: 'Email', tag: 'Email &amp; CRM', ico: 'mail', url: 'inbox',
        mock: T.mail('Proposal flow &middot; Corporate events', [['Your team cruise proposal', 'OPENED'], ['Menu options for 40 guests', 'CLICKED']], 'Booked: Friday, July 17 &middot; 40 guests', 'DEPOSIT PAID'),
        copy: 'The next morning, a proposal arrives with menu options and a deposit link. She forwards it, her CEO approves, and the date is booked.',
        work: 'A proposal she can forward as is, with a clear deposit step and a reminder if it goes unopened. Fewer days between quote and booking.' }
    ],
    ec: [
      { ch: 'Instagram', tag: 'Social media', ico: 'reel', url: 'instagram.com',
        mock: T.post('Your Store', 'Reel &middot; Paid partnership', 'Sunrise paddle on a glassy lake. First time on a board, and still dry.', 'Like &middot; Comment &middot; Save &middot; Share'),
        copy: 'Scrolling on a Sunday, she sees a creator paddling a calm lake at sunrise. She&rsquo;s renting a cottage this summer, so she saves the reel.',
        work: 'Paid partnerships with outdoor creators whose followers match the buyer. The board shows up in real use, not in an ad.' },
      { ch: 'Google Search', tag: 'SEO', ico: 'search', url: 'google.com/search',
        mock: T.search('what size paddle board for beginners', [['yourstore.com', 'Paddle Board Size Guide by Rider Weight'], ['outdoorreviews.com', '10 Best Beginner Paddle Boards'], ['paddleforum.net', 'First board advice?']]),
        copy: 'She&rsquo;s never owned a paddle board and doesn&rsquo;t know what size to get. She searches &ldquo;what size paddle board for beginners&rdquo;.',
        work: 'A size guide that answers by rider weight and board width in plain language. It earns trust before any sales pitch.' },
      { ch: 'ChatGPT', tag: 'AI search (GEO)', ico: 'ai', url: 'chatgpt.com',
        mock: T.ai('Best inflatable paddle board for a 180 lb beginner on a calm lake?', 'Look for 32&ndash;34&Prime; wide with enough volume for your weight:', ['Your Store <small>10&rsquo;6&Prime; &times; 33&Prime; all-rounder</small>', 'Lakeside SUP Co.', 'BoardHouse']),
        copy: 'She asks ChatGPT which inflatable boards suit a 180 lb beginner on a calm lake. Yours is one of three, and it&rsquo;s the one from the reel.',
        work: 'Width, volume and weight capacity written as text on every product page, so AI tools can compare boards and cite yours.' },
      { ch: 'Shopping ad', tag: 'Paid media', ico: 'ad', url: 'Sponsored &middot; Shopping',
        mock: T.ad('Sponsored &middot; Google Shopping', 'All-around 10&rsquo;6&Prime; inflatable paddle board', 'Paddle, pump, fin and travel bag included. Free shipping.', [['Rating', '4.8 &#9733;'], ['Shipping', 'Free'], ['Price', '$549']], 'Shop now &rarr;'),
        copy: 'She searches the board by name. Your Shopping ad shows the price, the rating and free shipping before she clicks.',
        work: 'A clean product feed with reviews connected. The details that decide the click show up on Google itself.' },
      { ch: 'Product page', tag: 'Website', ico: 'page', url: 'yourstore.com/products',
        mock: T.page('yourstore.com/products/all-around', 'BEST SELLER', 'The all-rounder for most first-time paddlers', ['Size chart by rider weight', 'Pump, paddle and travel bag included', '30-day returns'], 'Add to cart'),
        copy: 'The size chart confirms her pick, and the box list shows the pump and paddle are included. She adds it to her cart, then gets interrupted.',
        work: 'A product page that answers doubts in the order buyers have them: size, what&rsquo;s included, returns.' },
      { ch: 'Email', tag: 'Email &amp; CRM', ico: 'mail', url: 'inbox',
        mock: T.mail('Klaviyo flow &middot; Abandoned cart', [['Still deciding on a size?', 'OPENED'], ['How our 30-day returns work', 'CLICKED']], 'Order placed: all-around board', 'ORDER'),
        copy: 'The next morning, an email helps her confirm her size and explains the 30-day returns. That settles it, and she checks out.',
        work: 'An abandoned-cart email that answers her last doubt instead of offering a discount. The sale closes at full margin.' }
    ]
  };

  var ICON = { search: I.search, ai: I.ai, pro: I.pro, reel: I.reel, ad: I.ad, page: I.page, mail: I.mail, video: I.video, star: I.star };
  var list = root.querySelector('.jr-steps');
  var screen = root.querySelector('.jr-screen');
  var url = root.querySelector('.jr-url');
  var grid = root.querySelector('.jr');
  var buttons = [].slice.call(root.querySelectorAll('.jr-pick button'));
  var steps = [], key = 'pm', cur = 0, io = null;

  function stepHTML(st, i) {
    return '<li class="jr-step' + (i ? '' : ' on') + '"><span class="jr-ico" aria-hidden="true">' + ICON[st.ico] + '</span>' +
      '<div class="jr-hrow"><h3>' + st.ch + '</h3><span class="jr-tag">' + st.tag + '</span></div>' +
      '<p class="jr-copy">' + st.copy + '</p><p class="jr-work"><b>The work behind it</b><span>' + st.work + '</span></p>' +
      '<div class="jr-mini" aria-hidden="true">' + st.mock + '</div></li>';
  }

  function set(i) {
    cur = i;
    steps.forEach(function (s, j) { s.classList.toggle('on', j === i); });
    [].forEach.call(screen.children, function (m, j) { m.classList.toggle('on', j === i); });
    url.innerHTML = J[key][i].url;
  }

  function fill(k) {
    key = k;
    var d = J[k];
    list.innerHTML = d.map(stepHTML).join('');
    steps = [].slice.call(list.children);
    screen.innerHTML = d.map(function (st) { return st.mock; }).join('');
    if (io) { io.disconnect(); steps.forEach(function (s) { io.observe(s); }); }
    set(Math.min(cur, steps.length - 1));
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

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) set(steps.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
  }

  var saved = null;
  try { saved = localStorage.getItem('journeyBuyer'); } catch (e) {}
  if (saved && J[saved]) {
    buttons.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === saved ? 'true' : 'false'); });
    key = saved;
  }
  root.classList.add('jr-ready');
  fill(key);
})();
