import { meta } from '@/app/content';
import '../styles/site.css';
import '../styles/contact.css';
import ContactBody from '@/components/ContactBody';
import Fx from '@/components/Fx';

export const generateMetadata = meta('contact');

export default function Page() {
  return (<><ContactBody /><Fx page="contact" /></>);
}
