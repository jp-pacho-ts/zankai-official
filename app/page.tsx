import './styles/home.css';
import HomeBody from '@/components/HomeBody';
import Fx from '@/components/Fx';
import { meta } from './content';

export const generateMetadata = meta('home');

export default function Page() {
  return (<><HomeBody /><Fx page="home" /></>);
}
