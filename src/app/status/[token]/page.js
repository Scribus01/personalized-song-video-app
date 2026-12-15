'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

const STAGES = [
  { key: 'new', label: 'Order received' },
  { key: 'lyrics_review', label: 'Writing your lyrics' },
  { key: 'song_review', label: 'Preparing your song' },
  { key: 'delivered', label: 'Delivered' },
];

function StatusContent() {
  const { token } = useParams();
  const [order, setOrder] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let stop = false;

    async function load() {
      const { data, error } = await supabase.rpc('get_order_status', { p_token: token });
      if (stop) return;
      if (error || !data || data.length === 0) {
        setNotFound(true);
        return;
      }
      const o = data[0];
      setOrder(o);

      if (o.status === 'delivered' && !delivery) {
        const { data: d } = await supabase.rpc('get_delivery', { p_token: token });
        if (d && d[0]) {
          setDelivery(d[0]);
          if (d[0].audio_path) {
            const { data: signed } = await supabase.storage
              .from('audio')
              .createSignedUrl(d[0].audio_path, 3600);
            if (signed) setAudioUrl(signed.signedUrl);
          }
        }
      }
    }

    load();
    const timer = setInterval(load, 10000);
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <p className="text-gray-600 dark:text-gray-300">
          We couldn’t find this order. Please check your link.
        </p>
      </div>
    );
  }

  if (!order) {
    return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
  }

  const current = order.status === 'failed' ? -1 : STAGES.findIndex(s => s.key === order.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border-2 border-emerald-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
          Song for {order.recipient_name}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          {order.occasion} · {order.genre}
        </p>

        {order.status === 'failed' ? (
          <p className="text-red-600 dark:text-red-400">
            Something went wrong with this order. Our team will contact you.
          </p>
        ) : (
          <ol className="space-y-3 mb-6">
            {STAGES.map((s, i) => (
              <li key={s.key} className="flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full ${
                    i < current || order.status === 'delivered'
                      ? 'bg-emerald-600'
                      : i === current
                      ? 'bg-amber-500 animate-pulse'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
                <span className="text-gray-800 dark:text-gray-200">{s.label}</span>
              </li>
            ))}
          </ol>
        )}

        {order.status === 'delivered' && delivery && (
          <div className="space-y-4">
            {audioUrl && <audio controls src={audioUrl} className="w-full" />}
            {delivery.lyrics && (
              <pre className="whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-200 bg-emerald-50 dark:bg-gray-700 rounded-lg p-4">
                {delivery.lyrics}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export default function StatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">Loading…</div>
      }
    >
      <StatusContent />
    </Suspense>
  );
}
