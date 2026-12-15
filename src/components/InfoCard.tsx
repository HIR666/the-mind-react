import type { ReactNode } from 'react';
import { NightCard } from './Night';
interface InfoCardProps { icon: ReactNode; title: string; body: string; tone?: 'mint' | 'purple' | 'yellow' | 'peach' | 'sky' | 'pink' }
export function InfoCard({ icon, title, body }: InfoCardProps) { return <NightCard icon={icon} title={title} body={body} />; }
