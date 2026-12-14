import type { Metadata } from 'next';
import '../styles/site.css';
import '../styles/work.css';
import WorkBody from '@/components/WorkBody';
import Fx from '@/components/Fx';

export const metadata: Metadata = { title: "Work | ZANKAI", description: "Work page for ZANKAI, a solo web design and development studio." };

export default function Page() {
  return (<><WorkBody /><Fx page="work" /></>);
}
