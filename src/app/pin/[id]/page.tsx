import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { getLocationById, getLocationIndex } from '@/lib/data/server/locationIndex';
import { pinPath, describePin } from '@/lib/pin';
import { OG_IMAGE } from '@/lib/seo';

//* shareable pin link: renders same map app as / w this pin preselected, + per-pin metadata so chat apps (whatsapp/telegram) preview venue name instead of generic site card

type PinPageProps = { params: Promise<{ id: string }> };

//~ every known pin is prerendered at build so 1st fetch (usually chat app's preview crawler) is instant static html
//~ unknown ids (stale links) still render on demand - client shows 'no longer on the map' notice over full map
export async function generateStaticParams() {
  return Array.from((await getLocationIndex()).keys(), id => ({ id }));
}

export async function generateMetadata({ params }: PinPageProps): Promise<Metadata> {
  const { id } = await params;
  const location = await getLocationById(id);

  if (!location) {
    return { title: 'Toilet not found', robots: { index: false, follow: true } };
  }

  const title = `${location.name} | TWB`;
  const description = describePin(location);
  return {
    //~ root layout template appends ' | TWB'
    title: location.name,
    description,
    //~ pin pages are views of home map, nt separate content - keep search engines pointed at /
    alternates: { canonical: '/' },
    openGraph: { title, description, type: 'website', url: pinPath(id), siteName: 'TWB', locale: 'en_SG', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
}

export default async function PinPage({ params }: PinPageProps) {
  const { id } = await params;
  return <HomeClient initialPinId={id} />;
}
