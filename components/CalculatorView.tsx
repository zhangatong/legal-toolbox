import React from 'react';
import { LegalResource } from '../types';
import { SmartIcon } from './SmartIcon';

interface CalculatorViewProps {
  resources: LegalResource[];
}

const CalculatorView: React.FC<CalculatorViewProps> = ({ resources }) => {
  const categories = ['审判实体', '诉讼程序', '通用工具'];
  
  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-br from-[#3b82f6] to-[#1e40af] p-8">
      <div className="flex flex-col md:flex-row gap-6 max-w-[1400px] mx-auto h-full">
        {categories.map(cat => {
          const isWideColumn = cat !== '诉讼程序';
          const catResources = resources.filter(r => r.category === cat);
          return (
            <div key={cat} className={`flex flex-col gap-4 ${isWideColumn ? 'md:flex-[2]' : 'md:flex-1'}`}>
              <h3 className="text-xl font-bold text-white tracking-widest text-center drop-shadow-md pb-2 border-b border-white/20">{cat}</h3>
              <div className={`grid ${isWideColumn ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'} gap-4 content-start`}>
                {catResources.map(res => (
                  <a key={res.id} href={res.url} target="_blank" rel="noopener noreferrer" className="group relative bg-white rounded-lg p-3 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 overflow-hidden cursor-pointer min-h-[80px]">
                    <div className="w-10 h-10 flex-shrink-0 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <SmartIcon name={res.name} className="w-5 h-5" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center min-w-0">
                      <span className="text-sm font-bold text-slate-700 leading-tight group-hover:text-blue-700 transition-colors">{res.name}</span>
                      <div className="h-4 mt-1 overflow-hidden relative">
                         <span className="text-[10px] text-gray-400 absolute top-0 left-0 transition-transform duration-300 group-hover:-translate-y-full">{res.description ? res.description.substring(0, 10) + '...' : '实用法律计算工具'}</span>
                         <span className="text-[10px] font-bold text-blue-500 flex items-center gap-1 absolute top-full left-0 transition-transform duration-300 group-hover:-translate-y-full">点击使用 <svg className="w-3 h-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg></span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalculatorView;