import React from 'react';
import { ScaleIcon, GavelIcon } from './Icons'; 

export const SmartIcon: React.FC<{ name: string; className?: string }> = ({ name, className = "w-5 h-5" }) => {
  if (name.includes('赔偿') || name.includes('钱') || name.includes('金') || name.includes('贷') || name.includes('税') || name.includes('利息') || name.includes('费')) {
    return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
  }
  if (name.includes('刑') || name.includes('法') || name.includes('诉讼') || name.includes('立案') || name.includes('庭')) {
    return <ScaleIcon className={className} />;
  }
  if (name.includes('日期') || name.includes('期') || name.includes('年') || name.includes('阴阳')) {
    return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
  }
  if (name.includes('转换') || name.includes('算') || name.includes('号')) {
     return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
  }
  return <GavelIcon className={className} />;
};