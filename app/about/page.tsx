import { meta } from '@/app/content';
import '../styles/site.css';
import '../styles/about.css';
import AboutBody from '@/components/AboutBody';
import Fx from '@/components/Fx';

export const generateMetadata = meta('about');

export default function Page() {
  return (<><AboutBody /><Fx page="about" /></>);
}
