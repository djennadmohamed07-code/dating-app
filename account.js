const SUPABASE_URL = 'https://cpyzfxdbwgqjeklqqyrh.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_KXNujpwGqGLld1DIachvVw_pCH-7o5d';
const sessionKey = 'kindred-demo-session-v1';
const form = document.getElementById('account-form');
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

function showResult(message, isError = false) {
  const result = document.querySelector('.preview-result');
  result.textContent = message;
  result.style.color = isError ? '#8a3434' : '';
  result.style.background = isError ? '#f7dddd' : '';
}

async function loadAccountSession(user) {
  const [profileResult, subscriptionResult] = await Promise.all([
    supabase.from('kindred_profiles').select('display_name,age,city,bio').eq('id', user.id).maybeSingle(),
    supabase.from('kindred_subscriptions').select('plan,status,updated_at').eq('id', user.id).maybeSingle()
  ]);

  const profileRow = profileResult.data;
  const profile = {
    name: profileRow?.display_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Kindred member',
    age: profileRow?.age || 29,
    city: profileRow?.city || 'Brooklyn, NY',
    bio: profileRow?.bio || 'Coffee lover, weekend explorer, and always up for a good conversation.',
    edited: Boolean(profileRow?.display_name)
  };
  const subscription = subscriptionResult.data || {plan:'free', status:'active', updated_at:null};
  localStorage.setItem(sessionKey, JSON.stringify({
    name: profile.name,
    email: user.email,
    profile,
    subscription
  }));
  return profile;
}

form?.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = form.querySelector('[type="submit"]');
  const data = Object.fromEntries(new FormData(form));
  const email = data.email.trim().toLowerCase();
  const password = data.password;
  const mode = submit.dataset.preview;

  if (!form.reportValidity()) return;
  if (mode === 'register' && password.length < 8) {
    showResult('Password must be at least 8 characters.', true);
    return;
  }

  submit.disabled = true;
  try {
    if (mode === 'register') {
      const {data: authData, error} = await supabase.auth.signUp({
        email,
        password,
        options:{data:{name:data.name.trim()}}
      });
      if (error) throw error;
      if (!authData.session) {
        showResult('Account created. Confirm your email, then log in.');
        return;
      }
      await loadAccountSession(authData.session.user);
      showResult('Account created. Opening Kindred...');
      setTimeout(() => { window.location.href = 'index.html'; }, 500);
    } else {
      const {data: authData, error} = await supabase.auth.signInWithPassword({email,password});
      if (error) throw error;
      await loadAccountSession(authData.user);
      document.getElementById('password').value = '';
      showResult('Logged in. Opening Kindred...');
      setTimeout(() => { window.location.href = 'index.html'; }, 500);
    }
  } catch (error) {
    showResult(error.message || 'Unable to process this account.', true);
  } finally {
    submit.disabled = false;
  }
});
