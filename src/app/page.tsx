import HomeClient from '@/components/HomeClient';

//* home route - map ui lives in HomeClient so /pin/[id] can render same app w shared pin preselected
export default function Home() {
  return <HomeClient />;
}
