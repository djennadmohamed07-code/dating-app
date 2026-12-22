const paths = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z"/>',
  heart: '<path d="M20.8 8.8c0 4.3-8.8 10-8.8 10s-8.8-5.7-8.8-10a4.7 4.7 0 0 1 8-3.3L12 6.4l.8-.9a4.7 4.7 0 0 1 8 3.3Z"/>',
  match: '<path d="M12 20 4.1 12.4a4.7 4.7 0 0 1 6.6-6.6L12 7.1l1.3-1.3a4.7 4.7 0 0 1 6.6 6.6Z"/><path d="m8.7 12 2.2 2.2 4.5-4.5"/>',
  message: '<path d="M20.5 11.1a8.5 8.5 0 0 1-8.7 8.2 9.4 9.4 0 0 1-3.6-.7L4 20l1.2-3.8a8 8 0 0 1-2-5.1 8.5 8.5 0 0 1 8.7-8.2 8.5 8.5 0 0 1 8.6 8.2Z"/><path d="M8 11h8"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m9.5 3-.7 2.1-2 .9-2-.9-2 3.4 1.7 1.5-.1 2.3-1.6 1.5 2 3.4 2.1-.8 1.9 1 .7 2.1h4l.7-2.1 1.9-1 2.1.8 2-3.4-1.6-1.5-.1-2.3 1.7-1.5-2-3.4-2 .9-2-.9L13.5 3z"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
  filter: '<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sparkle: '<path d="m12 2 2.1 6.2L20 10.5l-5.9 2.3L12 19l-2.1-6.2L4 10.5l5.9-2.3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  undo: '<path d="M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12" transform="translate(0 -2)"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.5-5 3.2-7 8-7s7.5 2 8 7"/>',
  send: '<path d="m3 4 18 8-18 8 4-8-4-8Zm4 8h14"/>'
};
const SUPABASE_URL = 'https://cpyzfxdbwgqjeklqqyrh.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_KXNujpwGqGLld1DIachvVw_pCH-7o5d';
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || '') + '</svg>';
const people = [
  { id:'maya', name:'Maya', age:28, city:'Brooklyn, NY', distance:3, tags:['Film photography','Live music','Coffee'], bio:'A film photographer who loves small venues, long walks, and finding the best espresso in the neighborhood.', mutual:true },
  { id:'aria', name:'Aria', age:30, city:'Manhattan, NY', distance:7, tags:['Art museums','Cooking','Travel'], bio:'Museum afternoons, homemade pasta, and spontaneous weekend trips are my favorite things.' },
  { id:'zoe', name:'Zoe', age:27, city:'Queens, NY', distance:9, tags:['Cycling','Ceramics','Jazz'], bio:'Ceramics on Sundays, jazz on Fridays, and a bike ride whenever the weather cooperates.' },
  { id:'nina', name:'Nina', age:29, city:'Brooklyn, NY', distance:5, tags:['Bookshops','Hiking','Design'], bio:'Designer and avid reader. Looking for a companion for independent bookshops and day hikes.' },
  { id:'leo', name:'Leo', age:32, city:'Brooklyn, NY', distance:4, tags:['Vinyl','Food markets','Film'], bio:'I collect records, cook for friends, and always have a movie recommendation ready.' },
  { id:'jules', name:'Jules', age:30, city:'Brooklyn, NY', distance:4, tags:['Architecture','Coffee','Running'], bio:'Architect, morning runner, and dedicated explorer of neighborhood cafés.', status:'Online now' },
  { id:'elena', name:'Elena', age:29, city:'Manhattan, NY', distance:8, tags:['Poetry','Gallery nights','Travel'], bio:'I love poetry readings, gallery openings, and planning my next train trip.', status:'Active today' },
  { id:'noah', name:'Noah', age:31, city:'Queens, NY', distance:11, tags:['Cooking','Indie films','Hiking'], bio:'A home cook and weekend hiker who never says no to an indie movie.', status:'Active yesterday' }
];
const byId = id => people.find(p => p.id === id);
const initial = () => ({
  profile:{name:'Alex Morgan', age:29, city:'Brooklyn, NY', bio:'Coffee lover, weekend explorer, and always up for a good conversation.'},
  filters:{min:24, max:38, distance:25, city:'Brooklyn, NY'},
  seen:[], liked:[], saved:['aria','nina'], matches:['jules','elena','noah'],
  chats:{
    jules:[{mine:false, text:'Hey Alex! Found any good coffee spots lately?'}],
    elena:[{mine:false, text:'I loved your gallery recommendation. Thank you!'}],
    noah:[{mine:true, text:'That sounds like a great weekend plan.'}]
  }
});
const storageKey = 'kindred-demo-v1';
let state = initial();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && stored.profile && stored.filters && Array.isArray(stored.seen) && stored.chats) state = stored;
} catch (_) {}
let view = 'discover';
let tab = 'saved';
let activeChat = 'jules';
let history = [];
let modalKind = '';
let toastTimer;
let lastFocus;
const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {} };
const accountSession = () => {
  try { return JSON.parse(localStorage.getItem('kindred-demo-session-v1')); } catch (_) { return null; }
};
const updateAccountSession = async updates => {
  const session = accountSession();
  if (!session) return null;
  const next = {...session, ...updates};
  try { localStorage.setItem('kindred-demo-session-v1', JSON.stringify(next)); } catch (_) {}
  const {data:{session:authSession}} = await supabase.auth.getSession();
  if (authSession?.user) {
    if (updates.profile) {
      await supabase.from('kindred_profiles').upsert({
        id:authSession.user.id,
        display_name:updates.profile.name,
        age:updates.profile.age,
        city:updates.profile.city,
        bio:updates.profile.bio
      });
    }
    if (updates.subscription) {
      await supabase.from('kindred_subscriptions').upsert({
        id:authSession.user.id,
        plan:updates.subscription.plan,
        status:updates.subscription.status,
        updated_at:updates.subscription.updatedAt || new Date().toISOString()
      });
    }
  }
  return next;
};
async function syncAccountSession() {
  const {data:{session:authSession}} = await supabase.auth.getSession();
  if (!authSession?.user) return;
  const [profileResult, subscriptionResult] = await Promise.all([
    supabase.from('kindred_profiles').select('display_name,age,city,bio').eq('id',authSession.user.id).maybeSingle(),
    supabase.from('kindred_subscriptions').select('plan,status,updated_at').eq('id',authSession.user.id).maybeSingle()
  ]);
  const profileRow = profileResult.data;
  const profile = {
    name:profileRow?.display_name || authSession.user.user_metadata?.name || authSession.user.email?.split('@')[0] || 'Kindred member',
    age:profileRow?.age || 29,
    city:profileRow?.city || 'Brooklyn, NY',
    bio:profileRow?.bio || 'Coffee lover, weekend explorer, and always up for a good conversation.',
    edited:Boolean(profileRow?.display_name)
  };
  const subscription = subscriptionResult.data || {plan:'free',status:'active',updated_at:null};
  const session = {name:profile.name,email:authSession.user.email,profile,subscription};
  localStorage.setItem('kindred-demo-session-v1', JSON.stringify(session));
  state.profile = profile;
  render();
}
(() => {
  const session = accountSession();
  if (session?.profile) state.profile = session.profile;
})();
function accountLinks() {
  const session = accountSession();
  return session
    ? '<span class="session-name">' + esc(session.name) + '</span><button class="account-logout" data-logout>Log out</button>'
    : '<a href="login.html">Log in</a><a href="register.html">Register</a>';
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art = id => 'background-image:url("assets/' + id + '.svg")';
const avatar = (id, large = false) => '<span class="avatar' + (large ? ' large' : '') + '" style=\'' + art(id) + '\' aria-hidden="true"></span>';
const notify = text => {
  const el = document.getElementById('toast');
  el.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.textContent = ''; }, 2600);
};
const nav = [
  ['discover','Discover','compass'], ['likes','Likes','heart'], ['matches','Matches','match'],
  ['messages','Messages','message'], ['settings','Settings','settings']
];
function navItem([id, label, symbol]) {
  const count = id === 'matches' ? state.matches.length : 0;
  return '<button class="nav-item ' + (view === id ? 'active' : '') + '" data-nav="' + id + '" aria-label="' + label + '"' +
    (view === id ? ' aria-current="page"' : '') + '>' + icon(symbol) + '<span class="nav-text">' + label + '</span>' +
    (count ? '<span class="nav-badge">' + count + '</span>' : '') + '</button>';
}
function sidebar() {
  return '<aside class="sidebar"><button class="brand" data-nav="discover" aria-label="Kindred home">' +
    '<img class="brand-mark" src="assets/mark.svg" alt=""><span class="brand-text"><span class="brand-name">kindred.</span><span class="brand-caption" style="display:block">Dating club</span></span></button>' +
    '<div class="nav-label">Explore</div><nav class="navigation" aria-label="Main navigation">' +
    nav.slice(0,4).map(navItem).join('') + '<hr class="nav-rule">' + navItem(nav[4]) + '</nav>' +
    '<div class="sidebar-bottom"><div class="sidebar-account-links">' + accountLinks() + '</div>' +
    '<button class="account" data-modal="profile">' + avatar('alex') +
    '<span class="account-copy"><strong>' + esc(state.profile.name) + '</strong><span class="small-muted">Your profile</span></span>' + icon('chevron') + '</button></div></aside>';
}
function pageHead(title, subtitle, controls = '') {
  const session = accountSession();
  const mobileAccount = session
    ? '<span class="mobile-login">' + esc(session.name) + ' · <button class="mobile-logout" data-logout>Log out</button></span>'
    : '<a class="mobile-login" href="login.html">Log in / Register</a>';
  return '<div class="mobile-brand"><img src="assets/mark.svg" alt="">kindred.' + mobileAccount + '</div>' +
    '<header class="page-head"><div><p class="eyebrow">' + (view === 'discover' ? 'Your daily edit' : 'Kindred dating club') +
    '</p><h1>' + title + '</h1><p class="subtitle">' + subtitle + '</p></div><div class="head-tools">' + controls + '</div></header>';
}
function deck() {
  const f = state.filters;
  return people.slice(0,5).filter(p => p.age >= f.min && p.age <= f.max &&
    distanceFrom(p) <= f.distance && !state.seen.includes(p.id) && !state.matches.includes(p.id));
}
function distanceFrom(p) {
  if (state.filters.city === 'Brooklyn, NY') return p.distance;
  const distances = {
    'Manhattan, NY':{'Brooklyn, NY':6, 'Manhattan, NY':2, 'Queens, NY':8},
    'Queens, NY':{'Brooklyn, NY':9, 'Manhattan, NY':8, 'Queens, NY':3}
  };
  return (distances[state.filters.city]?.[p.city] || p.distance) + Math.max(0, p.distance - 5);
}
function profileCard(p, remaining) {
  const number = String(people.indexOf(p) + 1).padStart(2,'0');
  return '<article class="profile-card" aria-label="Profile of ' + p.name + '">' +
    '<div class="portrait-art" style=\'' + art(p.id) + '\'></div>' +
    '<div class="card-top"><span class="pick-label">' + icon('sparkle') + ' Daily pick</span>' +
    '<span class="card-count">' + number + ' / 05</span></div>' +
    '<div class="card-info"><div class="card-title"><h2>' + p.name + ', ' + p.age + '</h2>' +
    '<span class="verified" title="Sample profile">' + icon('check') + '</span></div>' +
    '<p class="card-location">' + icon('pin') + esc(p.city) + ' · ' + distanceFrom(p) + ' miles away</p>' +
    '<div class="tags">' + p.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div></div>' +
    '<button class="details-link" data-details="' + p.id + '">About ' + p.name + ' ' + icon('chevron') + '</button></article>';
}
function action(name, symbol, label) {
  return '<button class="action ' + name + '" data-action="' + name + '" aria-label="' + label + ' ' +
    esc(deck()[0]?.name || 'profile') + '"><span class="action-circle">' + icon(symbol) + '</span>' + label + '</button>';
}
function matchRow(p) {
  return '<button class="match-row" data-chat="' + p.id + '"><span class="avatar-wrap">' + avatar(p.id) +
    (p.status === 'Online now' ? '<span class="online-dot"></span>' : '') +
    '</span><span class="match-copy"><span class="match-name">' + p.name + '</span><span class="small-muted">' +
    (p.status || 'New match') + '</span></span>' + icon('chevron') + '</button>';
}
function rail() {
  const illustration = '<svg class="profile-illustration" viewBox="0 0 100 100" fill="none" stroke="#738662" stroke-width="1.2" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="29"/><circle cx="50" cy="50" r="22"/>' +
    '<path d="M50 5v90M5 50h90M18 18l64 64M82 18 18 82"/></svg>';
  return '<aside class="rail"><section class="panel"><div class="panel-header"><div class="panel-title"><h2>Your matches</h2>' +
    '<span class="count">' + state.matches.length + '</span></div><p class="panel-description">Your recent connections</p></div>' +
    '<div class="match-list">' + (state.matches.slice(0,3).map(id => byId(id) ? matchRow(byId(id)) : '').join('') ||
    '<p class="panel-description">Your matches will appear here.</p>') + '</div>' +
    '<div class="panel-footer"><button class="text-button" data-nav="matches">View all matches ' + icon('arrow') + '</button></div></section>' +
    '<section class="panel profile-panel">' + illustration + '<p class="eyebrow">Your space</p><h2>Profile progress</h2>' +
    '<div class="progress-label"><span>Profile complete</span><span>' + (state.profile.edited ? '100%' : '75%') + '</span></div>' +
    '<div class="progress"><span style="width:' + (state.profile.edited ? '100' : '75') + '%"></span></div>' +
    '<button class="text-button" data-modal="profile">Edit your profile ' + icon('arrow') + '</button></section></aside>';
}
function discover() {
  const controls = '<button class="outline-button location-button" data-modal="location">' + icon('pin') + esc(state.filters.city) +
    ' ' + icon('down') + '</button><button class="outline-button" data-modal="filters" aria-label="Discovery filters">' +
    icon('filter') + '<span class="button-label">Filters</span></button>';
  const cards = deck();
  return pageHead('Discover', 'Meet people who share your kind of energy.', controls) +
    '<div class="discover-grid"><section aria-label="Discover profiles">' +
    (cards.length ? profileCard(cards[0], cards.length) +
      '<div class="actions">' + action('pass','x','Pass') + action('save','bookmark','Save') + action('like','heart','Like') + '</div>'
      : '<div class="empty"><h2>You’re all caught up</h2><p>Try changing your filters or revisit the sample profiles.</p>' +
        '<button class="solid-button" data-action="refresh">Revisit profiles</button></div>') +
    '<div class="under-card"><button class="text-button" data-action="undo"' + (history.length ? '' : ' disabled') + '>' +
    icon('undo') + ' Undo</button><span><span class="key">←</span> Pass &nbsp; <span class="key">→</span> Like</span></div>' +
    '</section>' + rail() + '</div><p class="demo-note">Illustrated demo profiles · Activity stays on this device</p>';
}
function miniCard(p, chat = false) {
  return '<button class="mini-card" ' + (chat ? 'data-chat="' : 'data-details="') + p.id + '">' +
    '<div class="mini-art" style=\'' + art(p.id) + '\'></div><div class="mini-copy"><h3>' + p.name + ', ' + p.age +
    '</h3><span class="small-muted">' + esc(p.city) + '</span></div></button>';
}
function listView(kind) {
  let ids, title, subtitle, extra = '';
  if (kind === 'likes') {
    title = 'Likes'; subtitle = 'Keep track of the people you want to revisit.';
    ids = tab === 'saved' ? state.saved : state.liked;
    extra = '<div class="tabs"><button class="' + (tab === 'saved' ? 'selected' : '') + '" data-tab="saved">Saved (' + state.saved.length +
      ')</button><button class="' + (tab === 'liked' ? 'selected' : '') + '" data-tab="liked">Liked (' + state.liked.length + ')</button></div>';
  } else {
    title = 'Matches'; subtitle = 'The people you’ve connected with.'; ids = state.matches;
  }
  const cards = ids.map(byId).filter(Boolean);
  return pageHead(title, subtitle) + extra + (cards.length ? '<div class="view-grid">' + cards.map(p => miniCard(p, kind === 'matches')).join('') + '</div>' :
    '<div class="empty"><h2>Nothing here yet</h2><p>Explore profiles to build your collection.</p><button class="solid-button" data-nav="discover">Discover people</button></div>');
}
function inbox() {
  const matches = state.matches.map(byId).filter(Boolean);
  if (!matches.some(p => p.id === activeChat)) activeChat = matches[0]?.id;
  const current = byId(activeChat);
  const threads = matches.map(p => {
    const messages = state.chats[p.id] || [];
    const last = messages[messages.length - 1]?.text || 'Say hello';
    return '<button class="thread-button ' + (p.id === activeChat ? 'selected' : '') + '" data-thread="' + p.id + '">' +
      avatar(p.id) + '<span class="match-copy"><span class="match-name">' + p.name + '</span><span class="small-muted">' +
      esc(last) + '</span></span></button>';
  }).join('');
  return pageHead('Messages', 'A place for conversations to begin.') +
    (current ? '<div class="inbox"><div class="thread-list" aria-label="Conversations">' + threads + '</div>' +
      '<section class="chat"><div class="chat-head">' + avatar(current.id) + '<span><strong>' + current.name +
      '</strong><span class="small-muted">' + (current.status || 'New match') + '</span></span></div>' +
      '<div class="chat-log" aria-live="polite">' + ((state.chats[current.id] || []).map(m =>
        '<div class="bubble ' + (m.mine ? 'mine' : '') + '">' + esc(m.text) + '</div>').join('') ||
        '<p class="small-muted">Start the conversation with a hello.</p>') + '</div>' +
      '<form class="chat-form" id="chat-form"><input name="message" aria-label="Your message" maxlength="1000" placeholder="Write a message…" required>' +
      '<button class="solid-button" type="submit" aria-label="Send message">' + icon('send') + '</button></form></section></div>'
      : '<div class="empty"><h2>No conversations yet</h2><button class="solid-button" data-nav="discover">Discover people</button></div>') +
    '<p class="demo-note">Messages are saved on this device for the demo.</p>';
}
function settings() {
  const session = accountSession();
  const subscription = session?.subscription || {plan:'free', status:'active'};
  const planName = subscription.plan === 'club' ? 'Kindred Club' : subscription.plan === 'plus' ? 'Kindred Plus' : 'Free';
  return pageHead('Settings', 'Manage your Kindred demo experience.') +
    '<div class="panel settings-panel"><h2>Your preferences</h2><p class="panel-description">Update your profile or discovery preferences.</p>' +
    '<div class="settings-actions"><button class="outline-button" data-modal="profile">' + icon('user') + ' Edit profile</button>' +
    '<button class="outline-button" data-modal="filters">' + icon('filter') + ' Discovery filters</button></div>' +
    '<hr class="nav-rule"><h2>Subscription</h2><p class="panel-description">' +
    (session ? 'Signed in as ' + esc(session.email) + '. Current plan: <strong>' + planName + '</strong>.' :
      'Log in to manage a subscription tied to your account.') + '</p>' +
    '<button class="outline-button" data-modal="subscription">' + icon('sparkle') + (session ? ' Manage subscription' : ' View plans') + '</button>' +
    '<hr class="nav-rule"><p class="modal-copy">This demo stores your activity on this device.</p>' +
    '<button class="text-button" data-modal="reset">Reset demo data ' + icon('arrow') + '</button>' +
    '<div class="settings-account-links">' + accountLinks() + '</div></div>';
}
function render() {
  const body = view === 'discover' ? discover() : view === 'likes' || view === 'matches' ? listView(view) :
    view === 'messages' ? inbox() : settings();
  document.getElementById('app').innerHTML = '<div class="shell">' + sidebar() +
    '<main class="main"><div class="content">' + body + '</div></main></div>';
  if (view === 'messages') {
    const log = document.querySelector('.chat-log');
    if (log) log.scrollTop = log.scrollHeight;
  }
}
function navigate(next) {
  if (!nav.some(n => n[0] === next)) return;
  closeModal();
  view = next;
  render();
  window.scrollTo(0,0);
}
function snapshot() {
  history.push(JSON.stringify(state));
  if (history.length > 20) history.shift();
}
function decide(kind) {
  if (kind === 'undo') {
    if (!history.length) return;
    state = JSON.parse(history.pop()); save(); render(); notify('Last action undone'); return;
  }
  if (kind === 'refresh') {
    snapshot(); state.seen = []; save(); render(); notify('Profiles are ready to revisit'); return;
  }
  const p = deck()[0];
  if (!p || !['pass','save','like'].includes(kind)) return;
  snapshot();
  state.seen.push(p.id);
  if (kind === 'save' && !state.saved.includes(p.id)) state.saved.push(p.id);
  if (kind === 'like' && !state.liked.includes(p.id)) state.liked.push(p.id);
  if (kind === 'like' && p.mutual) {
    state.matches.unshift(p.id);
    state.chats[p.id] = [];
  }
  save(); render();
  notify(kind === 'pass' ? 'Passed on ' + p.name : kind === 'save' ? 'Saved ' + p.name :
    p.mutual ? 'It’s a match with ' + p.name + '!' : 'Liked ' + p.name);
}
function modal(title, content) {
  if (!modalKind) lastFocus = document.activeElement;
  document.getElementById('overlay').innerHTML = '<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
    '<div class="modal-head"><h2 id="modal-title">' + title + '</h2><button class="close" data-close aria-label="Close">' +
    icon('x') + '</button></div>' + content + '</section>';
  document.querySelector('.modal .close')?.focus();
}
function closeModal() {
  if (!modalKind) return;
  document.getElementById('overlay').innerHTML = '';
  modalKind = '';
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
const cities = ['Brooklyn, NY','Manhattan, NY','Queens, NY'];
const cityOptions = selected => cities.map(c => '<option' + (c === selected ? ' selected' : '') + '>' + c + '</option>').join('');
function openModal(kind) {
  if (modalKind) closeModal();
  if (kind === 'filters') {
    const f = state.filters;
    modal('Discovery filters', '<form id="filters-form"><p class="modal-copy">Choose the profiles you’d like to see.</p>' +
      '<label class="field">Minimum age<input name="min" type="number" min="18" max="99" value="' + f.min + '" required></label>' +
      '<label class="field">Maximum age<input name="max" type="number" min="18" max="99" value="' + f.max + '" required></label>' +
      '<label class="field">Maximum distance in miles<input name="distance" type="number" min="1" max="100" value="' + f.distance + '" required></label>' +
      '<label class="field">Location<select name="city">' + cityOptions(f.city) + '</select></label>' +
      '<p id="form-error" role="alert" style="color:#a84634;font-size:13px"></p>' +
      '<div class="modal-actions"><button class="solid-button" type="submit">Apply filters</button></div></form>');
  } else if (kind === 'location') {
    modal('Your location', '<form id="location-form"><p class="modal-copy">Choose your discovery area.</p>' +
      '<label class="field">Location<select name="city">' + cityOptions(state.filters.city) + '</select></label>' +
      '<div class="modal-actions"><button class="solid-button" type="submit">Update location</button></div></form>');
  } else if (kind === 'profile') {
    const p = state.profile;
    modal('Your profile', '<form id="profile-form"><p class="modal-copy">Edit the profile connected to your account.</p>' +
      '<label class="field">Display name<input name="name" maxlength="40" value="' + esc(p.name) + '" required></label>' +
      '<label class="field">Age<input name="age" type="number" min="18" max="99" value="' + p.age + '" required></label>' +
      '<label class="field">City<select name="city">' + cityOptions(p.city) + '</select></label>' +
      '<label class="field">About you<textarea name="bio" maxlength="300" rows="4">' + esc(p.bio) + '</textarea></label>' +
      '<div class="modal-actions"><button class="solid-button" type="submit">Save profile</button></div></form>');
  } else if (kind === 'subscription') {
    const session = accountSession();
    if (!session) {
      modal('Choose a plan', '<p class="modal-copy">Subscriptions are tied to a Kindred account. Log in or register before choosing a plan.</p>' +
        '<div class="modal-actions"><a class="solid-button" href="login.html">Log in</a><a class="outline-button" href="register.html">Register</a></div>');
    } else {
      const current = session.subscription?.plan || 'free';
      const plan = (id, name, price, description) => '<div class="subscription-plan"><div><strong>' + name + '</strong><span>' +
        price + '</span></div><p>' + description + '</p>' +
        (current === id ? '<button class="outline-button" type="button" disabled>Current plan</button>' :
          '<button class="solid-button" type="button" data-subscribe="' + id + '">Choose ' + name + '</button>') + '</div>';
      modal('Subscription', '<p class="modal-copy">Demo plans are stored with ' + esc(session.email) + '. No payment is collected.</p>' +
        '<div class="subscription-plans">' +
        plan('free','Free','$0','Basic discovery and profile access.') +
        plan('plus','Kindred Plus','$12/mo','Expanded discovery and saved activity.') +
        plan('club','Kindred Club','$24/mo','Full demo member features.') +
        '</div>' + (current !== 'free' ? '<button class="text-button" data-subscribe="free">Cancel paid plan</button>' : ''));
    }
  } else if (kind === 'reset') {
    modal('Reset demo data?', '<p class="modal-copy">This removes your local changes and restores the original sample profiles and messages.</p>' +
      '<div class="modal-actions"><button class="outline-button" data-close>Cancel</button>' +
      '<button class="solid-button" data-action="reset">Reset demo</button></div>');
  } else if (kind.startsWith('detail:')) {
    const p = byId(kind.split(':')[1]);
    if (!p) return;
    modal(p.name + ', ' + p.age, '<div class="detail-art" style=\'' + art(p.id) + '\'></div>' +
      '<p class="card-location" style="color:#626457">' + icon('pin') + esc(p.city) + ' · ' + distanceFrom(p) + ' miles away</p>' +
      '<p class="modal-copy" style="margin-top:12px">' + esc(p.bio) + '</p><div class="tags detail-tags">' +
      p.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' +
      '<div class="modal-actions">' + (state.saved.includes(p.id) ?
        '<button class="outline-button" data-unsave="' + p.id + '">Remove saved</button>' :
        '<button class="outline-button" data-save="' + p.id + '">' + icon('bookmark') + ' Save</button>') +
      (state.matches.includes(p.id) ? '<button class="solid-button" data-chat="' + p.id + '">Message</button>' : '') + '</div>');
  } else return;
  modalKind = kind;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) { if (e.target.id === 'overlay') closeModal(); return; }
  const d = b.dataset;
  if ('logout' in d) {
    supabase.auth.signOut().finally(() => {
      localStorage.removeItem('kindred-demo-session-v1');
      render();
      notify('Logged out');
    });
    return;
  }
  if ('close' in d) return closeModal();
  if (d.nav) return navigate(d.nav);
  if (d.modal) return openModal(d.modal);
  if (d.subscribe) {
    const session = accountSession();
    if (!session) return;
    updateAccountSession({subscription:{plan:d.subscribe,status:'active',updatedAt:new Date().toISOString()}});
    closeModal();
    render();
    notify(d.subscribe === 'free' ? 'Paid plan cancelled' : 'Subscription updated');
    return;
  }
  if (d.details) return openModal('detail:' + d.details);
  if (d.tab) { tab = d.tab; render(); return; }
  if (d.chat && state.matches.includes(d.chat)) { activeChat = d.chat; return navigate('messages'); }
  if (d.thread && state.matches.includes(d.thread)) { activeChat = d.thread; render(); return; }
  if (d.save || d.unsave) {
    const id = d.save || d.unsave;
    snapshot();
    if (d.save && !state.saved.includes(id)) state.saved.push(id);
    if (d.unsave) state.saved = state.saved.filter(x => x !== id);
    save(); closeModal(); render(); notify(d.save ? 'Profile saved' : 'Removed from saved'); return;
  }
  if (d.action === 'reset') {
    state = initial(); history = []; activeChat = 'jules'; save(); closeModal(); navigate('discover'); notify('Demo reset'); return;
  }
  if (d.action) decide(d.action);
});
document.addEventListener('submit', e => {
  const form = e.target;
  if (!['filters-form','location-form','profile-form','chat-form'].includes(form.id)) return;
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (form.id === 'filters-form') {
    if (+data.min > +data.max) { document.getElementById('form-error').textContent = 'Maximum age must be at least the minimum age.'; return; }
    state.filters = {min:+data.min, max:+data.max, distance:+data.distance, city:data.city};
    save(); closeModal(); render(); notify('Filters updated');
  } else if (form.id === 'location-form') {
    state.filters.city = data.city; save(); closeModal(); render(); notify('Location updated');
  } else if (form.id === 'profile-form') {
    if (!data.name.trim()) return;
    state.profile = {name:data.name.trim(), age:+data.age, city:data.city, bio:data.bio.trim(), edited:true};
    const session = accountSession();
    if (session) updateAccountSession({name:state.profile.name, profile:state.profile});
    save(); closeModal(); render(); notify('Profile saved');
  } else if (form.id === 'chat-form') {
    const text = data.message.trim();
    if (!text || !activeChat) return;
    if (!state.chats[activeChat]) state.chats[activeChat] = [];
    state.chats[activeChat].push({mine:true,text}); save(); render();
    document.querySelector('#chat-form input')?.focus();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalKind) { closeModal(); return; }
  if (modalKind && e.key === 'Tab') {
    const items = [...document.querySelectorAll('.modal button, .modal input, .modal textarea, .modal select')].filter(x => !x.disabled);
    if (!items.length) return;
    if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items[items.length-1].focus(); }
    else if (!e.shiftKey && document.activeElement === items[items.length-1]) { e.preventDefault(); items[0].focus(); }
    return;
  }
  if (view !== 'discover' || modalKind || /INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement?.tagName || '') || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); decide(e.key === 'ArrowLeft' ? 'pass' : 'like'); }
});
syncAccountSession();
render();
