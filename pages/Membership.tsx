import React from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';

const Membership: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm">投资自己</h2>
          <h1 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight">
            选择适合你的成长方案
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            一次付费，永久掌握赚钱技能。加入「边学边赚」，开启副业变现之旅。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Trial Plan */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">体验会员</h3>
              <p className="mt-2 text-gray-500 text-sm">适合想先了解项目逻辑的新手</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-extrabold text-gray-900">¥9.9</span>
                <span className="ml-1 text-xl font-medium text-gray-500">/ 3天</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start"><Check size={20} className="text-green-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">全站项目浏览权限</span></li>
              <li className="flex items-start"><Check size={20} className="text-green-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">查看项目收益模型</span></li>
              <li className="flex items-start"><Check size={20} className="text-green-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">3天有效期</span></li>
            </ul>
            <button className="w-full bg-brand-50 text-brand-700 font-bold py-3 rounded-xl hover:bg-brand-100 transition">
              立即体验
            </button>
          </div>

          {/* Pro Plan - Featured */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-500 p-8 flex flex-col relative transform md:-translate-y-4">
            <div className="absolute top-0 right-0 -mt-4 mr-4">
               <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                 最推荐
               </span>
            </div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                 年度会员 <Crown size={18} className="ml-2 text-amber-500 fill-current" />
              </h3>
              <p className="mt-2 text-gray-500 text-sm">全方位实操资源，支持边学边赚</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-extrabold text-gray-900">¥1999</span>
                <span className="ml-1 text-xl font-medium text-gray-500">/ 年</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start"><Check size={20} className="text-brand-500 mr-3 flex-shrink-0" /> <span className="text-gray-800 font-medium text-sm">全站项目无限学习</span></li>
              <li className="flex items-start"><Check size={20} className="text-brand-500 mr-3 flex-shrink-0" /> <span className="text-gray-800 font-medium text-sm">下载所有SOP手册/工具包</span></li>
              <li className="flex items-start"><Check size={20} className="text-brand-500 mr-3 flex-shrink-0" /> <span className="text-gray-800 font-medium text-sm">专属会员交流群</span></li>
              <li className="flex items-start bg-orange-50 p-2 rounded -mx-2">
                 <Zap size={20} className="text-orange-500 mr-3 flex-shrink-0" /> 
                 <span className="text-orange-800 font-bold text-sm">开启 50% 推广高佣权限</span>
              </li>
            </ul>
            <button className="w-full bg-brand-600 text-white font-bold py-4 rounded-xl hover:bg-brand-700 transition shadow-lg">
              开通年度会员
            </button>
          </div>

          {/* Creator Plan */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">创作者会员</h3>
              <p className="mt-2 text-gray-500 text-sm">有项目想分享？来这知识变现</p>
              <div className="mt-4 flex items-baseline">
                <span className="text-xl font-bold text-gray-900">审核制</span>
              </div>
            </div>
             <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start"><Check size={20} className="text-blue-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">发布付费/免费项目</span></li>
              <li className="flex items-start"><Check size={20} className="text-blue-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">获得课程销售收益</span></li>
              <li className="flex items-start"><Check size={20} className="text-blue-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">个人品牌曝光</span></li>
              <li className="flex items-start"><Check size={20} className="text-blue-500 mr-3 flex-shrink-0" /> <span className="text-gray-600 text-sm">享受推广佣金</span></li>
            </ul>
            <button className="w-full bg-white border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:border-brand-500 hover:text-brand-600 transition">
              申请成为创作者
            </button>
          </div>
        </div>

        <div className="mt-20 max-w-4xl mx-auto bg-white rounded-2xl p-8 shadow-lg border border-brand-100">
           <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">什么是「推广赚钱」？</h3>
                <p className="text-gray-600 mb-4">
                  成为年度会员后，你将获得专属邀请链接。推荐好友注册并付费，你将直接获得 <span className="text-orange-500 font-bold">50% 现金佣金</span>（¥999.5/单）。
                </p>
                <p className="text-gray-600">
                  系统自动结算，T+1 提现。很多会员仅靠推广，首月就赚回了学费。
                </p>
             </div>
             <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 text-center">
                <div className="text-sm text-gray-500 mb-1">推广一单即可回本</div>
                <div className="text-4xl font-bold text-orange-500 mb-2">50%</div>
                <div className="text-sm font-bold text-orange-700">高额佣金</div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;