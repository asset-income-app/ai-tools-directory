'use client';

import { useEffect } from 'react';
import { ADSENSE_CLIENT } from '@/lib/site';

interface AdSlotProps {
  slot?: string;
  format?: 'auto' | 'horizontal' | 'vertical' | 'rectangle';
  wrapperClassName?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({
  slot = '',
  format = 'auto',
  wrapperClassName = 'bg-gray-50 py-4',
}: AdSlotProps) {
  const client = ADSENSE_CLIENT;
  const slotId = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT || '';

  useEffect(() => {
    if (!client || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ad blocker or script not loaded yet
    }
  }, [client, slotId]);

  if (!client || !slotId) return null;

  return (
    <div className={wrapperClassName}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={client}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
