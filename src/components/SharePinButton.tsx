import { useCallback, useEffect, useRef, useState } from 'react';
import { ToiletLocation } from '@/lib/data/shared/types';
import { pinPath, pinShareText } from '@/lib/pin';
import { trackEvent } from '@/lib/analytics';
import { ShareIcon, CheckIcon } from './icons';

//* share button shown in every pin popup - builds /pin/<id> link fr this.toilet
//^ touch devices get os share sheet (whatsapp, telegram, airdrop...), everything else copies link & confirms inline
const SharePinButton = ({ location }: { location: ToiletLocation }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const handleShare = useCallback(async () => {
    const url = `${window.location.origin}${pinPath(location.id)}`;
    const eventProps = { name: location.name, region: location.region ?? 'Unknown' };

    //& desktop browsers that expose navigator.share open clunky system dialog - copying is better desktop UX
    const preferNative = typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches;
    if (preferNative) {
      try {
        await navigator.share({ title: `${location.name} | TWB`, text: pinShareText(location), url });
        trackEvent('pin_shared', { ...eventProps, method: 'native' });
        return;
      } catch (err) {
        //~ user dismissed sheet - nt failure, don't copy behind their back
        if (err instanceof DOMException && err.name === 'AbortError') return;
        //~ any other failure falls through to copying
      }
    }

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      //~ clipboard blocked (permission / insecure context) - last resort: show link so it can be copied by hand
      window.prompt('Copy this link', url);
      return;
    }
    trackEvent('pin_shared', { ...eventProps, method: 'copy' });
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [location]);

  return (
    <button
      type="button"
      onClick={handleShare}
      title="Share a link to this toilet"
      //~ cursor-pointer = the hand: tailwind v4 resets buttons to arrow cursor, so w/o it only directions link (an <a>) got hand
      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
    >
      {copied ? <CheckIcon /> : <ShareIcon />}
      {/* polite live region so screen readers announce copy confirmation */}
      <span aria-live="polite">{copied ? 'Link copied' : 'Share'}</span>
    </button>
  );
};

export default SharePinButton;
