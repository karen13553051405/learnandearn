import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PROJECTS } from '../constants';
import { Clock, DollarSign, BarChart, Download, Lock, BookOpen, MessageCircle, Check } from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = MOCK_PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">项目未找到</h2>
          <Link to="/projects" className="text-brand-600 mt-4 inline-block hover:underline">返回列表</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover aspect-video" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2.5 py-0.5 rounded uppercase">
                  {project.category}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded font-medium border ${project.difficulty === '新手' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                  难度: {project.difficulty}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h1>
              <p className="text-gray-600 text-lg mb-6">{project.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="flex items-center text-gray-500 text-xs mb-1"><DollarSign size={14} className="mr-1"/> 预估收益</div>
                  <div className="font-bold text-brand-600 text-lg md:text-xl">{project.estimatedEarnings}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="flex items-center text-gray-500 text-xs mb-1"><Clock size={14} className="mr-1"/> 每日投入</div>
                  <div className="font-bold text-gray-900 text-lg md:text-xl">{project.timeCommitment}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="flex items-center text-gray-500 text-xs mb-1"><BarChart size={14} className="mr-1"/> 见效周期</div>
                  <div className="font-bold text-gray-900 text-lg md:text-xl">{project.roiDays} 天</div>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 bg-brand-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-700 transition shadow-md hover:shadow-lg flex items-center justify-center">
                   开始学习项目
                </button>
                <button className="px-4 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition">
                  <MessageCircle size={20} className="text-gray-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Manuals */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* ROI Model */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <BarChart className="mr-2 text-brand-500" /> 收益模型
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
                 <span className="font-medium text-gray-700">单单利润</span>
                 <span className="font-bold text-green-700 text-lg">¥50 - ¥200</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <span className="font-medium text-gray-700">日均单量（新手期）</span>
                 <span className="font-bold text-blue-700 text-lg">3 - 5 单</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600 leading-relaxed border border-gray-100">
                <strong>变现逻辑：</strong> {project.description} 这个项目核心在于利用信息差，通过平台算法推荐获取公域流量，引导至私域或直接在平台成交。成本几乎为0，主要是时间投入。
              </div>
            </div>
          </div>

          {/* Curriculum/Steps */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
             <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <BookOpen className="mr-2 text-brand-500" /> 实操步骤
            </h3>
            
            <div className="relative border-l-2 border-gray-200 ml-3 space-y-8">
              {/* Step 1 */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 bg-brand-500 w-4 h-4 rounded-full border-4 border-white shadow-sm"></div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">第一阶段：账号准备与工具配置</h4>
                <p className="text-gray-500 text-sm mb-3">耗时：1天</p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700 text-sm"><Check size={14} className="mr-2 text-green-500" /> 注册对应平台账号（需实名）</li>
                  <li className="flex items-center text-gray-700 text-sm"><Check size={14} className="mr-2 text-green-500" /> 下载所需AI工具软件</li>
                </ul>
              </div>

              {/* Step 2 */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 bg-brand-500 w-4 h-4 rounded-full border-4 border-white shadow-sm"></div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">第二阶段：制作素材与发布</h4>
                <p className="text-gray-500 text-sm mb-3">耗时：每日1小时</p>
                <div className="bg-gray-50 p-4 rounded text-center text-gray-500 text-sm border border-gray-200">
                  <Lock size={24} className="mx-auto mb-2 text-gray-400" />
                  <p>视频教程与SOP手册仅限会员查看</p>
                </div>
              </div>
              
               {/* Step 3 */}
               <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 bg-gray-300 w-4 h-4 rounded-full border-4 border-white"></div>
                <h4 className="font-bold text-lg text-gray-400 mb-2">第三阶段：引流与成交</h4>
                 <div className="bg-gray-50 p-4 rounded text-center text-gray-500 text-sm border border-gray-200">
                  <Lock size={24} className="mx-auto mb-2 text-gray-400" />
                  <p>话术模板与成交脚本仅限会员查看</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Resources */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <Download className="mr-2 text-brand-500" size={20} /> 资源下载
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 opacity-60 cursor-not-allowed">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded flex items-center justify-center text-xs font-bold">PDF</div>
                  <div className="text-sm font-medium text-gray-700">项目SOP手册.pdf</div>
                </div>
                <Lock size={14} className="text-gray-400" />
              </div>
               <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 opacity-60 cursor-not-allowed">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-xs font-bold">ZIP</div>
                  <div className="text-sm font-medium text-gray-700">必备工具包.zip</div>
                </div>
                <Lock size={14} className="text-gray-400" />
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center mb-3">升级会员即可解锁所有资源与教程</p>
              <Link to="/membership" className="block w-full bg-gradient-to-r from-brand-600 to-teal-600 text-white text-center py-3 rounded-xl font-bold hover:opacity-90 transition shadow-md">
                升级年度会员 ¥1999
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;