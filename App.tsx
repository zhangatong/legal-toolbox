import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { LegalResource } from './types';
import { INITIAL_RESOURCES } from './constants';
import { ScaleIcon, GavelIcon } from './components/Icons';
import Modal from './components/Modal';
import Sidebar from './components/Sidebar';
import { SmartIcon } from './components/SmartIcon';
import TermsModal from './components/TermsModal'; // 👈 引入新写的协议组件

// 懒加载计算器组件
const CalculatorView = lazy(() => import('./components/CalculatorView'));

const App: React.FC = () => {
  // === 状态管理 ===
  const [resources, setResources] = useState<LegalResource[]>(() => {
    const saved = localStorage.getItem('legal_resources_v8');
    return saved ? JSON.parse(saved) : INITIAL_RESOURCES;
  });

  const [activeModule, setActiveModule] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] = useState<LegalResource | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // 👇 新增：控制协议弹窗的状态
  const [showTerms, setShowTerms] = useState(false);

  // === 副作用 ===
  useEffect(() => {
    localStorage.setItem('legal_resources_v8', JSON.stringify(resources));
  }, [resources]);

  // 👇 新增：检查用户是否同意过协议
  useEffect(() => {
    const hasAgreed = localStorage.getItem('has_agreed_terms_2026');
    if (!hasAgreed) {
      setShowTerms(true); // 如果没找到同意记录，就显示弹窗
    }
  }, []);

  // 👇 新增：处理同意事件
  const handleAgreeTerms = () => {
    localStorage.setItem('has_agreed_terms_2026', 'true'); // 写入记录
    setShowTerms(false); // 关闭弹窗
  };

  // 定义模块
  const modules = [
    { id: 1, name: '常用法律网站', icon: <ScaleIcon className="w-5 h-5" /> },
    { id: 2, name: '法律检索/案件公开', icon: <GavelIcon className="w-5 h-5" /> },
    { id: 3, name: '规章与规范性文件', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
    { id: 4, name: '法律计算器', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg> },
  ];

  // 过滤逻辑
  const currentModuleResources = useMemo(() => resources.filter(r => r.module === activeModule), [resources, activeModule]);
  const currentCategories = useMemo(() => Array.from(new Set(currentModuleResources.map(r => r.category))), [currentModuleResources]);

  useEffect(() => {
    if (activeModule !== 4 && currentCategories.length > 0 && !currentCategories.includes(selectedCategory || '')) {
      setSelectedCategory(currentCategories[0]);
    } else if (activeModule === 4) {
      setSelectedCategory(null);
    }
  }, [activeModule, currentCategories]);

  const filteredItems = useMemo(() => {
    let items = currentModuleResources;
    if (selectedCategory) items = items.filter(i => i.category === selectedCategory);
    if (searchQuery) items = items.filter(i => i.name.includes(searchQuery));
    return items;
  }, [currentModuleResources, selectedCategory, searchQuery]);

  // === 视图渲染 ===
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        modules={modules}
        currentCategories={currentCategories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <main className="flex-1 flex flex-col h-full bg-white relative">
        {activeModule !== 4 && (
          <header className="h-20 border-b flex items-center justify-between px-8 bg-white z-10">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {modules.find(m => m.id === activeModule)?.name}
                {selectedCategory && <span className="text-slate-400 font-normal"> / {selectedCategory}</span>}
              </h2>
            </div>
            <div className="flex items-center gap-4">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder="搜索本模块资源..." 
                    className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <svg className="w-4 h-4 absolute left-4 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
               </div>
            </div>
          </header>
        )}

        {activeModule === 4 ? (
          <Suspense fallback={<div className="flex h-full items-center justify-center text-slate-400">正在加载法律计算器...</div>}>
            <CalculatorView resources={currentModuleResources} />
          </Suspense>
        ) : (
          <div className="flex-1 overflow-y-auto p-8">
            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full opacity-30">
                 <ScaleIcon className="w-16 h-16 mb-4" />
                 <p>暂无相关资源或内容为空</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(res => (
                  <div 
                    key={res.id}
                    onClick={() => { setSelectedResource(res); setIsModalOpen(true); }}
                    className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="bg-blue-50 p-2 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <SmartIcon name={res.name} />
                      </div>
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-blue-600">{res.name}</h3>
                    <p className="text-xs text-slate-400 truncate mb-3">{res.url}</p>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
                      {res.description || '点击查看详情及访问该网站。'}
                    </p>
                    <div className="mt-4 pt-4 border-t flex justify-end">
                      <span className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        详细内容 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-8 pt-3 border-t text-[10px] text-slate-400 flex justify-between">
              <span>法律工具箱集成平台 - 权威法律资源导航</span>
            </div>
          </div>
        )}
      </main>

      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resource={selectedResource}
      />

      {/* 👇 这里渲染协议弹窗组件 👇 */}
      <TermsModal 
        isOpen={showTerms} 
        onAgree={handleAgreeTerms} 
      />
    </div>
  );
};

export default App;