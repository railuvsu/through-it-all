// Paste the Web app URL you get after deploying Code.gs (it ends in /exec)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzrFqUnOHlrR6huvhm4D6dfXr5nd6g88Tyr5ea5LlZBx1HXr_B6bou2I6kBNqc1-FU0/exec';

(() => {
  const mem = {};
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }
  };
  const uid = store.get('rewind-uid') || (() => {
    const v = (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2)).replace(/-/g, '');
    store.set('rewind-uid', v);
    return v;
  })();

  let password = '';
  const api = async (action, body = {}) => {
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // keeps it a simple request, no CORS preflight
      body: JSON.stringify({ action, uid, password, ...body })
    });
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    return json;
  };

  let owner = false;
  const ready = (async () => {
    if (location.search.includes('admin')) {
      const p = prompt('Organizer password');
      if (p) { password = p; owner = (await api('admin')).admin; if (!owner) { password = ''; alert('Wrong password'); } }
    }
  })();

  const db = {
    doc(path) {
      const [col, id] = path.split('/');
      return {
        acquire: async () => ({ acquired: true }), // the script checks and locks on save
        async get() {
          const { row } = await api('get', { col, id });
          return { exists: !!row, data: () => row && row.data };
        },
        async set(data) { await api('set', { col, id, data }); },
        async delete() { await api('delete', { col, id }); }
      };
    },
    collection(col) {
      return {
        onSnapshot(callback, onError) {
          let last;
          const load = async () => {
            if (!document.hidden) {
              try {
                const { rows } = await api('list', { col });
                const now = JSON.stringify(rows);
                if (now !== last) {
                  last = now;
                  callback({
                    docs: rows.map(r => ({
                      id: r.id,
                      data: () => col === 'ids'
                        ? { name: r.data.name, fetchData: async () => (await api('getid', { col, id: r.id })).dataUrl }
                        : r.data
                    }))
                  });
                }
              } catch (e) { if (last === undefined) onError(e); }
            }
            setTimeout(load, col === 'ids' ? 60000 : 10000);
          };
          load();
        }
      };
    }
  };

  const user = { id: async () => uid, isOwner: async () => { await ready; return owner; } };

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
      if (SCRIPT_URL.indexOf('PASTE') === 0) return null;
      await ready;
      return { db, user, downloads }[name] || null;
    }
  };
})();
