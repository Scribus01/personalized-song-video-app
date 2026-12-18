'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../lib/supabase';

const inputCls =
  'w-full px-3 py-2 border-2 rounded-lg dark:bg-gray-700 dark:text-white';
const btnCls =
  'px-4 py-2 rounded-lg font-semibold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-50';

export default function Admin() {
  const [ready, setReady] = useState(false);
  const [isStaff, setIsStaff] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [orders, setOrders] = useState([]);
  const [sel, setSel] = useState(null);
  const [lyrics, setLyrics] = useState('');
  const [audios, setAudios] = useState([]);
  const [busy, setBusy] = useState(false);

  const checkStaff = useCallback(async () => {
    const { data: s } = await supabase.auth.getSession();
    if (!s.session) {
      setIsStaff(false);
      setReady(true);
      return;
    }
    const { data } = await supabase.rpc('is_staff');
    setIsStaff(data === true);
    setReady(true);
  }, []);

  const loadOrders = useCallback(async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setMsg(error.message);
    else setOrders(data);
  }, []);

  useEffect(() => {
    checkStaff();
  }, [checkStaff]);

  useEffect(() => {
    if (isStaff) loadOrders();
  }, [isStaff, loadOrders]);

  async function login(e) {
    e.preventDefault();
    setMsg('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setMsg(error.message);
    checkStaff();
  }

  async function logout() {
    await supabase.auth.signOut();
    setIsStaff(false);
    setSel(null);
  }

  async function openOrder(o) {
    setMsg('');
    setSel(o);
    const { data: l } = await supabase
      .from('lyrics_versions')
      .select('*')
      .eq('order_id', o.id)
      .order('created_at', { ascending: false })
      .limit(1);
    setLyrics(l && l[0] ? l[0].body : '');
    await loadAudios(o.id);
  }

  async function loadAudios(orderId) {
    const { data } = await supabase
      .from('audio_files')
      .select('*')
      .eq('order_id', orderId)
      .order('created_at', { ascending: false });
    const withUrls = await Promise.all(
      (data || []).map(async a => {
        const { data: s } = await supabase.storage
          .from('audio')
          .createSignedUrl(a.storage_path, 3600);
        return { ...a, url: s ? s.signedUrl : '' };
      })
    );
    setAudios(withUrls);
  }

  async function run(fn) {
    setBusy(true);
    setMsg('');
    try {
      await fn();
    } catch (e) {
      setMsg(e.message || 'Something went wrong');
    }
    setBusy(false);
  }

  async function setStatus(status) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', sel.id)
      .select()
      .single();
    if (error) throw error;
    setSel(data);
    await loadOrders();
  }

  const startLyrics = () => run(() => setStatus('lyrics_review'));

  const approveLyrics = () =>
    run(async () => {
      if (!lyrics.trim()) throw new Error('Write the lyrics first');
      await supabase
        .from('lyrics_versions')
        .update({ approved: false })
        .eq('order_id', sel.id)
        .eq('approved', true);
      const { error } = await supabase.from('lyrics_versions').insert({
        order_id: sel.id,
        body: lyrics.trim(),
        source: 'staff',
        approved: true,
      });
      if (error) throw error;
      await setStatus('song_review');
    });

  const uploadAudio = file =>
    run(async () => {
      if (!file) return;
      const ext = file.name.split('.').pop();
      const path = `${sel.id}/${crypto.randomUUID()}.${ext}`;
      const up = await supabase.storage.from('audio').upload(path, file);
      if (up.error) throw up.error;
      const { error } = await supabase
        .from('audio_files')
        .insert({ order_id: sel.id, storage_path: path });
      if (error) throw error;
      await loadAudios(sel.id);
    });

  const approveAudio = id =>
    run(async () => {
      await supabase
        .from('audio_files')
        .update({ approved: false })
        .eq('order_id', sel.id)
        .eq('approved', true);
      const { error } = await supabase
        .from('audio_files')
        .update({ approved: true })
        .eq('id', id);
      if (error) throw error;
      await loadAudios(sel.id);
    });

  const deliver = () => run(() => setStatus('delivered'));
  const backToLyrics = () => run(() => setStatus('lyrics_review'));

  if (!ready) return <div className="p-8">Loading…</div>;

  if (!isStaff) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <form onSubmit={login} className="w-full max-w-sm space-y-3">
          <h1 className="text-xl font-bold">Staff login</h1>
          <input className={inputCls} type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required />
          <input className={inputCls} type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} required />
          <button className={btnCls + ' w-full'} type="submit">Sign in</button>
          {msg && <p className="text-sm text-red-600">{msg}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 grid md:grid-cols-3 gap-4">
      <div className="md:col-span-1">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-xl font-bold">Orders</h1>
          <button onClick={logout} className="text-sm underline">Log out</button>
        </div>
        <div className="space-y-2">
          {orders.map(o => (
            <button key={o.id} onClick={() => openOrder(o)}
              className={`w-full text-left p-3 rounded-lg border-2 ${sel && sel.id === o.id ? 'border-emerald-700' : 'border-gray-200 dark:border-gray-700'}`}>
              <div className="font-semibold">{o.recipient_name}</div>
              <div className="text-xs text-gray-500">{o.genre} · {o.status}</div>
            </button>
          ))}
          {orders.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
        </div>
      </div>

      <div className="md:col-span-2">
        {msg && <p className="text-sm text-red-600 mb-3">{msg}</p>}
        {!sel ? (
          <p className="text-gray-500">Select an order.</p>
        ) : (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold">{sel.recipient_name} · {sel.occasion} · {sel.genre}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap mt-2">{sel.story}</p>
              <p className="text-xs text-gray-500 mt-2">Contact: {sel.customer_contact || 'none'}</p>
              <p className="text-xs mt-1">Customer link: /status/{sel.token}</p>
              <p className="text-sm mt-2">Status: <b>{sel.status}</b></p>
            </div>

            {sel.status === 'new' && (
              <button className={btnCls} disabled={busy} onClick={startLyrics}>Start lyrics</button>
            )}

            {sel.status === 'lyrics_review' && (
              <div className="space-y-2">
                <textarea className={inputCls} rows={12} value={lyrics}
                  onChange={e => setLyrics(e.target.value)} placeholder="Write or paste the lyrics" />
                <button className={btnCls} disabled={busy} onClick={approveLyrics}>
                  Approve lyrics
                </button>
              </div>
            )}

            {(sel.status === 'song_review' || sel.status === 'delivered') && (
              <div className="space-y-3">
                <pre className="whitespace-pre-wrap font-sans text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">{lyrics}</pre>
                {sel.status === 'song_review' && (
                  <input type="file" accept="audio/*" disabled={busy}
                    onChange={e => uploadAudio(e.target.files[0])} />
                )}
                {audios.map(a => (
                  <div key={a.id} className="p-3 border rounded-lg space-y-2">
                    <div className="text-sm">Attempt {a.attempt} {a.approved && <b>(approved)</b>}</div>
                    {a.url && <audio controls src={a.url} className="w-full" />}
                    {sel.status === 'song_review' && !a.approved && (
                      <button className={btnCls} disabled={busy} onClick={() => approveAudio(a.id)}>
                        Approve this audio
                      </button>
                    )}
                  </div>
                ))}
                {sel.status === 'song_review' && (
                  <div className="flex gap-2">
                    <button className={btnCls} disabled={busy} onClick={deliver}>Deliver to customer</button>
                    <button className="px-4 py-2 rounded-lg border" disabled={busy} onClick={backToLyrics}>
                      Back to lyrics
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
