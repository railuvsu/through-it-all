// Paste your two values from Supabase (Project Settings > API)
const SUPABASE_URL = 'https://jncpqhrvsybyqnbqduyk.supabase.co/rest/v1/';
const SUPABASE_KEY = 'jncpqhrvsybyqnbqduyk'; // never the secret/service_role key
const ADMIN_EMAIL = 'riana.monserrat07@gmail.com';

(() => {
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const table = () => sb.from('docs');
  const check = res => { if (res.error) throw res.error; return res.data; };

  const login = (async () => {
    let { data: { session } } = await sb.auth.getSession();
    // Owner login: open your site with ?admin at the end of the address
    if (location.search.includes('admin') && session?.user.email !== ADMIN_EMAIL) {
      const password = prompt('Organizer password');
      if (password) {
        const res = await sb.auth.signInWithPassword({ email: ADMIN_EMAIL, password });
        if (res.error) alert('Wrong password'); else session = res.data.session;
      }
    }
    if (!session) session = check(await sb.auth.signInAnonymously()).session;
    return session.user;
  })();

  const db = {
    doc(path) {
      const [col, id] = path.split('/');
      return {
        acquire: async () => ({ acquired: true }), // the database itself blocks double picks
        async get() {
          const row = check(await table().select('data').match({ col, id }).maybeSingle());
          return { exists: !!row, data: () => row.data };
        },
        async set(data) {
          const user = await login;
          check(await table().upsert({ col, id, data, uid: user.id }));
        },
        async delete() { check(await table().delete().match({ col, id })); }
      };
    },
    collection(col) {
      return {
        onSnapshot(callback, onError) {
          let last;
          const load = async () => {
            try {
              const rows = check(await table().select('id,data').eq('col', col).order('id'));
              const now = JSON.stringify(rows);
              if (now !== last) {
                last = now;
                callback({ docs: rows.map(r => ({ id: r.id, data: () => r.data })) });
              }
            } catch (e) { onError(e); }
            setTimeout(load, col === 'ids' ? 60000 : 5000);
          };
          load();
        }
      };
    }
  };

  const user = {
    id: async () => (await login).id,
    isOwner: async () => (await login).email === ADMIN_EMAIL
  };

  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }
  };

  window.claude = {
    use: async name => {
      try { await login; } catch (e) { console.error(e); return null; }
      return { db, user, downloads }[name] || null;
    }
  };
})();
