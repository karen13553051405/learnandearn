import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Wallet, Users, BookOpen, Copy, DollarSign, TrendingUp, Video, Award, Crown } from 'lucide-react';

const Dashboard: React.FC = () => {
  // Mock Data for Chart
  const earningsData = [
    { name: '1月', income: 0 },
    { name: '2月', income: 999 },
    { name: '3月', income: 1999 },
    { name: '4月', income: 3500 },
    { name: '5月', income: 2500 },
    { name: '6月', income: 6000 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sub-nav for Dashboard */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center h-16 space-x-8">
             <span className="font-bold text-gray-900">工作台</span>
             <button className="text-brand-600 font-medium border-b-2 border-brand-600 px-1 py-4">收益概览</button>
             <button className="text-gray-500 hover:text-gray-900 px-1 py-4">我的课程</button>
             <button className="text-gray-500 hover:text-gray-900 px-1 py-4">创作者中心</button>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">总收益 (¥)</p>
                 <p className="text-2xl font-bold text-gray-900 mt-1">14,998.00</p>
               </div>
               <div className="p-2 bg-green-100 rounded-lg text-green-600">
                 <Wallet size={20} />
               </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-green-600">
              <TrendingUp size={12} className="mr-1" /> +12% 较上月
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">推广人数</p>
                 <p className="text-2xl font-bold text-gray-900 mt-1">24</p>
               </div>
               <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                 <Users size={20} />
               </div>
            </div>
            <div className="mt-4 text-xs text-gray-400">
              成功转化率 15%
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">在学项目</p>
                 <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
               </div>
               <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                 <BookOpen size={20} />
               </div>
            </div>
             <div className="mt-4 text-xs text-gray-400">
              累计学习 42 小时
            </div>
          </div>

           <div className="bg-gradient-to-br from-brand-500 to-teal-600 p-6 rounded-xl shadow-md text-white">
            <div className="flex flex-col justify-between h-full">
               <div>
                 <p className="text-xs text-brand-100 uppercase font-bold tracking-wider">当前会员等级</p>
                 <div className="flex items-center gap-2 mt-1">
                   <Crown size={20} className="text-amber-300 fill-current" />
                   <p className="text-xl font-bold">年度会员</p>
                 </div>
               </div>
               <button className="mt-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white text-xs py-2 px-4 rounded text-center transition">
                 有效期至 2025-05-20
               </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Area */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-6">收益趋势</h3>
             <div className="h-80 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={earningsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <Tooltip 
                      cursor={{ fill: '#f9fafb' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
             {/* Affiliate Link Box */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h3 className="font-bold text-gray-900 mb-2">专属推广链接</h3>
               <p className="text-xs text-gray-500 mb-4">分享链接给好友，他注册付费后你将获得 50% 佣金。</p>
               <div className="flex items-center space-x-2">
                 <input 
                   readOnly 
                   value="https://learnearn.com/invite/u/8888" 
                   className="flex-1 bg-gray-50 border border-gray-200 text-gray-600 text-sm rounded px-3 py-2 focus:outline-none"
                 />
                 <button className="bg-gray-900 text-white p-2 rounded hover:bg-gray-800 transition">
                   <Copy size={16} />
                 </button>
               </div>
             </div>

             {/* Creator Actions Mock */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-900">创作者工具</h3>
                 <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-1 rounded font-bold uppercase">Beta</span>
               </div>
               <div className="space-y-3">
                 <button className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-left group">
                    <div className="flex items-center text-sm text-gray-700">
                      <Video size={16} className="mr-3 text-gray-400 group-hover:text-brand-600" /> 发布新项目
                    </div>
                    <span className="text-gray-300 text-xs group-hover:text-brand-600">→</span>
                 </button>
                 <button className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-left group">
                    <div className="flex items-center text-sm text-gray-700">
                      <DollarSign size={16} className="mr-3 text-gray-400 group-hover:text-brand-600" /> 提现申请
                    </div>
                    <span className="text-gray-300 text-xs group-hover:text-brand-600">→</span>
                 </button>
               </div>
             </div>
          </div>
        </div>

        {/* Active Projects List */}
        <div className="mt-10">
          <h3 className="font-bold text-gray-900 mb-6">我的实操进度</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">项目名称</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">进度</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">累计收益</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded object-cover" src="https://picsum.photos/100/100?random=1" alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">AI 头像定制</div>
                          <div className="text-xs text-gray-500">AI / 绘画</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">实操中</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 w-24">
                        <div className="bg-brand-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">45%</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">¥3,200.00</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <a href="#" className="text-brand-600 hover:text-brand-900">继续学习</a>
                    </td>
                  </tr>
                   <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded object-cover" src="https://picsum.photos/100/100?random=4" alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">小红书图文种草</div>
                          <div className="text-xs text-gray-500">自媒体</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">未开始</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 w-24">
                        <div className="bg-gray-400 h-2.5 rounded-full" style={{ width: '0%' }}></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">0%</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">¥0.00</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <a href="#" className="text-brand-600 hover:text-brand-900">开始</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;