import type { Metadata } from 'next';
import '../styles/site.css';
import '../styles/contact.css';
import ContactBody from '@/components/ContactBody';
import Fx from '@/components/Fx';

export const metadata: Metadata = { title: "Contact | ZANKAI", description: "Contact page for ZANKAI with a project brief builder: pick needs, budget and timing, add your details and copy the brief." };

export default function Page() {
  return (<><ContactBody /><Fx page="contact" /></>);
}
