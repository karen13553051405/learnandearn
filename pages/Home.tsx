import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { MOCK_PROJECTS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const featuredProjects = MOCK_PROJECTS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-50 via-white to-blue-50 pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-100 text-brand-700 text-sm font-medium mb-8 animate-fade-in-up">
              <span className="flex h-2 w-2 bg-brand-600 rounded-full mr-2"></span>
              已有 10,000+ 学员加入实战
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
              学到<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-teal-500">真项目</span>，
              赚到<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">真钱</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              不仅是教程，更是可落地的赚钱方案。从 AI 副业到自动化电商，我们提供全套实操手册、工具资源与社群指导，带你从 0 到 1 跑通闭环。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/projects" 
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                浏览赚钱项目
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </Link>
              <Link 
                to="/membership" 
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-200 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 shadow-sm hover:shadow-md transition-all duration-300"
              >
                查看会员权益
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200/60 flex justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-brand-500" />
                <span>经过验证的实盘项目</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-brand-500" />
                <span>手把手保姆级教程</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-brand-500" />
                <span>无效退款保障</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">精选实战项目</h2>
              <p className="mt-2 text-gray-500">经过平台审核与测试的高回报副业</p>
            </div>
            <Link to="/projects" className="text-brand-600 font-medium hover:text-brand-700 flex items-center">
              查看全部 <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-slate-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">新手只需 3 步，开启副业之路</h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">我们简化了所有复杂的流程，你只需要关注执行。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 text-brand-600 z-10 relative">
                <Users size={32} />
              </div>
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-0"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. 注册加入</h3>
              <p className="text-gray-500 px-4">注册即送3天体验会员，免费浏览部分精选项目，了解底层逻辑。</p>
            </div>
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 text-brand-600 z-10 relative">
                <ShieldCheck size={32} />
              </div>
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-0"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. 领取手册</h3>
              <p className="text-gray-500 px-4">下载保姆级实操手册（SOP），获取项目所需的工具、素材与模板。</p>
            </div>
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 text-brand-600 z-10 relative">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. 实操变现</h3>
              <p className="text-gray-500 px-4">跟着教程一步步操作，遇到问题随时在社群提问，最快24小时见收益。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">学员真实收益见证</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(item => (
              <div key={item.id} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-md transition">
                <div className="flex items-center gap-4 mb-6">
                  <img src={item.avatar} alt={item.user} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div>
                    <div className="font-bold text-gray-900">{item.user}</div>
                    <div className="text-xs text-gray-500">操作项目: {item.projectTitle}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs text-gray-400">已提现</div>
                    <div className="font-bold text-emerald-600">{item.earnings}</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{item.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">别再观望了，现在就开始</h2>
          <p className="text-brand-100 mb-10 text-lg">
            加入「边学边赚」，不仅能学到技能，更能通过推广赚取 50% 高额佣金。
          </p>
          <Link 
            to="/membership" 
            className="inline-block bg-white text-brand-700 font-bold text-lg px-10 py-4 rounded-full hover:bg-brand-50 transition shadow-lg"
          >
            立即加入会员
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;