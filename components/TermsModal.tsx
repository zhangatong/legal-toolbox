import React from 'react';

interface TermsModalProps {
  isOpen: boolean;
  onAgree: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onAgree }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      {/* 弹窗主体 */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-300">
        
        {/* 标题 */}
        <div className="p-6 border-b border-slate-100 flex-shrink-0">
          <h2 className="text-xl font-bold text-slate-900 text-center">法律工具箱（本网站）使用协议</h2>
          <p className="text-xs text-slate-400 text-center mt-2">版本日期：2026年01月07日</p>
        </div>

        {/* 滚动内容区 */}
        <div className="p-6 overflow-y-auto flex-1 text-sm text-slate-600 leading-relaxed space-y-4">
          <section>
            <h3 className="font-bold text-slate-800 mb-1">1. 总则</h3>
            <p>欢迎您使用 [法律工具箱]（以下简称“本站”）。本站旨在为律师及法律从业者提供便捷的常用法律网站导航及相关工具服务。请您在开始使用本站之前，仔细阅读本协议。一旦您使用本站，即视为您已同意并接受本协议的所有条款。</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">2. 服务内容</h3>
            <p>本站主要提供法律类网站的链接导航、分类整理及相关工具入口。本站致力于收录官方、权威的法律服务平台（如中国裁判文书网、中国执行信息公开网等），方便用户快速访问。</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">3. 免责声明（重要）</h3>
            <p className="mb-2">由于本站主要功能为“链接导航”，请您特别注意以下免责条款：</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>3.1 第三方链接：</strong> 本站提供的所有外部链接均指向第三方网站。本站无法控制这些第三方网站的内容、隐私政策或安全性。您通过本站跳转至第三方网站后的任何行为，均由您自行承担风险。</li>
              <li><strong>3.2 内容准确性：</strong> 本站不对第三方网站上展示的信息（包括但不限于裁判文书、法律法规、案件信息等）的真实性、准确性、及时性负责。相关数据以官方源网站发布为准。</li>
              <li><strong>3.3 服务稳定性：</strong> 如因源网站（如法院官网）服务器维护、故障或政策调整导致链接失效或无法访问，本站不承担任何责任，但我们会尽力及时更新链接。</li>
              <li><strong>3.4 非法律建议：</strong> 本站提供的仅为技术与信息检索辅助工具，不构成任何形式的法律意见或建议。</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">4. 用户行为规范</h3>
            <p>您在使用本站时，应遵守法律法规，不得进行以下行为：</p>
            <ul className="list-disc pl-5 mt-1">
              <li>利用本站进行任何违法犯罪活动；</li>
              <li>对本站进行各种形式的攻击（如DDoS攻击、注入病毒等）；</li>
              <li>未经授权利用爬虫技术抓取本站数据用于商业目的。</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">5. 知识产权</h3>
            <p>本站的网页设计、Logo、程序代码、版面编排的知识产权归本站所有。本站链接指向的第三方网站内容的知识产权归原权利人所有。</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">6. 协议修改与服务变更</h3>
            <p>本站保留随时修改本协议条款的权利，修改后的协议一旦公布即代替原来的协议。同时，本站有权根据业务发展需要，随时调整或终止部分服务功能，恕不另行通知。</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-1">7. 法律适用</h3>
            <p>本协议的解释、效力及纠纷的解决，适用中华人民共和国法律。</p>
          </section>
        </div>

        {/* 底部按钮区 */}
        <div className="p-6 border-t border-slate-100 flex-shrink-0 bg-slate-50 rounded-b-2xl">
          <button 
            onClick={onAgree}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2"
          >
            <span>我已阅读并同意上述协议</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;