import { ToiletLocation } from './data/shared/types';

//* shareable pin links - one place fr url shape & text shown in link previews / share sheets
//^ imported by client (share button) & server (/pin/[id] metadata), so it must stay free of browser-only / server-only imports

type PinInfo = Pick<ToiletLocation, 'name' | 'address' | 'type' | 'types'>;

//& path only - callers prefix origin (client) / let metadataBase resolve it (server)
export function pinPath(id: string): string {
  return `/pin/${encodeURIComponent(id)}`;
}

//& short line fr os share sheet - url is passed separately
export function pinShareText(location: PinInfo): string {
  return `Toilet with bidet at ${location.name}`;
}

//& link preview / meta description: venue, who it's fr, address (skipped whn empty / just name again)
export function describePin(location: PinInfo): string {
  const tags = (location.types?.length ? location.types : location.type ? [location.type] : []).filter(tag => tag !== 'Other');
  const address = location.address?.trim() ?? '';
  const showAddress = address !== '' && address.toLowerCase() !== location.name.trim().toLowerCase();
  return [
    `Toilet with bidet at ${location.name}`,
    tags.length > 0 ? ` (${tags.join(', ')})` : '',
    showAddress ? ` - ${address}` : '',
    '. See remarks & get directions on TWB.',
  ].join('');
}
