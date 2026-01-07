import React from 'react';
import { ScaleIcon } from './Icons';

interface SidebarProps {
  activeModule: number;
  setActiveModule: (id: number) => void;
  modules: any[];
  currentCategories: string[];
  selectedCategory: string | null;
  setSelectedCategory: (cat: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeModule, setActiveModule, modules, currentCategories, 
  selectedCategory, setSelectedCategory 
}) => {
  return (
    <aside className="w-72 bg-slate-900 flex flex-col shadow-2xl z-50 h-screen">
      {/* 顶部 Logo 区域 */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-800 flex-shrink-0">
        <ScaleIcon className="w-8 h-8 text-amber-500" />
        <h1 className="text-xl font-bold text-white tracking-wider">法律工具箱</h1>
      </div>

      {/* 中间主要导航区域 */}
      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {modules.map(mod => (
          <div key={mod.id}>
            <button
              onClick={() => setActiveModule(mod.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeModule === mod.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              {mod.icon}
              <span className="font-medium">{mod.name}</span>
              {activeModule === mod.id && mod.id !== 4 && (
                <svg className="w-4 h-4 ml-auto rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              )}
            </button>
            {activeModule === mod.id && mod.id !== 4 && (
              <div className="mt-2 ml-10 space-y-1">
                {currentCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${selectedCategory === cat ? 'text-blue-400 font-semibold' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    • {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* 👇👇👇 新增底部功能区 👇👇👇 */}
      <div className="p-4 border-t border-slate-800 flex-shrink-0 space-y-1">
        {/* 功能 1: 问题反馈与建议 */}
        <a 
          href="https://jsj.top/f/UQ5S17"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all group"
        >
          {/* 这里配了一个“反馈/聊天”样式的图标 */}
          <svg className="w-5 h-5 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
          <span className="font-medium">问题反馈与建议</span>
        </a>

        {/* 功能 2: 与我们联系 */}
        <a 
          href="https://ai.feishu.cn/docx/GyRDdligooQFp3xP8AucDFAbni2?from=from_copylink"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all group"
        >
          {/* 这里配了一个“用户/联系”样式的图标 */}
          <svg className="w-5 h-5 group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          <span className="font-medium">与我们联系</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;