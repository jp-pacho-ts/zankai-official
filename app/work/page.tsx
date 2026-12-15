import { meta } from '@/app/content';
import '../styles/site.css';
import '../styles/work.css';
import WorkBody from '@/components/WorkBody';
import Fx from '@/components/Fx';

export const generateMetadata = meta('work');

export default function Page() {
  return (<><WorkBody /><Fx page="work" /></>);
}
