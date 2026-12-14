import type { Metadata } from 'next';
import '../styles/site.css';
import '../styles/about.css';
import AboutBody from '@/components/AboutBody';
import Fx from '@/components/Fx';

export const metadata: Metadata = { title: "About | ZANKAI", description: "About page for ZANKAI, a one-person web design and development studio in Tacloban, Philippines." };

export default function Page() {
  return (<><AboutBody /><Fx page="about" /></>);
}
