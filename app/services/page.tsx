import { meta } from '@/app/content';
import '../styles/site.css';
import '../styles/services.css';
import ServicesBody from '@/components/ServicesBody';
import Fx from '@/components/Fx';

export const generateMetadata = meta('services');

export default function Page() {
  return (<><ServicesBody /><Fx page="services" /></>);
}
