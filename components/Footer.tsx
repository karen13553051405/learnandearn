import React from 'react';
import { Sparkles, Github, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-brand-600 rounded-md flex items-center justify-center text-white">
                <Sparkles size={14} />
              </div>
              <span className="font-bold text-lg text-gray-900">边学边赚</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              致力于连接知识与财富，让每一个努力的人都能通过实战项目获得体面的收入。
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">平台</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">关于我们</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">项目大厅</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">会员价格</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">创作者招募</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">支持</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">帮助中心</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">用户协议</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">隐私政策</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-600 text-sm">联系客服</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">关注我们</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-600">
                <span className="sr-only">Twitter</span>
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-600">
                <span className="sr-only">GitHub</span>
                <Github size={20} />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              © 2024 Learn & Earn. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;