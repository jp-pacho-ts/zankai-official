import type { Metadata } from 'next';
import '../styles/site.css';
import '../styles/services.css';
import ServicesBody from '@/components/ServicesBody';
import Fx from '@/components/Fx';

export const metadata: Metadata = { title: "Services | ZANKAI", description: "Services page for ZANKAI: web design, websites, software and support, each with what is included, who it suits and what you get." };

export default function Page() {
  return (<><ServicesBody /><Fx page="services" /></>);
}
