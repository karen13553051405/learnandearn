import { Project, ProjectCategory, Testimonial } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AI 头像定制服务实操',
    description: '利用 Midjourney 和 Stable Diffusion 快速生成高质量商业头像，单单利润 90% 以上。',
    category: ProjectCategory.AI,
    difficulty: '新手',
    estimatedEarnings: '¥5000-12000/月',
    timeCommitment: '1-2小时/天',
    tags: ['零成本', '高复购', 'AI绘图'],
    imageUrl: 'https://picsum.photos/800/450?random=1',
    price: 199,
    studentCount: 1240,
    rating: 4.8,
    roiDays: 3
  },
  {
    id: '2',
    title: 'Notion 模板制作与变现',
    description: '设计高效生产力 Notion 模板，在国内外平台（Gumroad/小红书）销售数字资产。',
    category: ProjectCategory.TOOLS,
    difficulty: '进阶',
    estimatedEarnings: '¥3000-20000/月',
    timeCommitment: '3小时/天(前期)',
    tags: ['被动收入', '数字资产', '无需发货'],
    imageUrl: 'https://picsum.photos/800/450?random=2',
    price: 299,
    studentCount: 850,
    rating: 4.9,
    roiDays: 14
  },
  {
    id: '3',
    title: '无人直播带货自动化搭建',
    description: '全流程搭建 OBS + AI 语音无人直播间，24小时自动带货，睡后收入实战。',
    category: ProjectCategory.ECOMMERCE,
    difficulty: '进阶',
    estimatedEarnings: '¥8000-50000/月',
    timeCommitment: '1小时/天',
    tags: ['自动化', '高门槛', '流量变现'],
    imageUrl: 'https://picsum.photos/800/450?random=3',
    price: 599,
    studentCount: 430,
    rating: 4.6,
    roiDays: 7
  },
  {
    id: '4',
    title: '小红书图文种草矩阵',
    description: '批量生产高质量种草图文，接商单变现，适合新手的低门槛副业。',
    category: ProjectCategory.MEDIA,
    difficulty: '新手',
    estimatedEarnings: '¥2000-6000/月',
    timeCommitment: '2小时/天',
    tags: ['手机可做', '流量大', '易上手'],
    imageUrl: 'https://picsum.photos/800/450?random=4',
    price: 99,
    studentCount: 3100,
    rating: 4.7,
    roiDays: 5
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    user: '张伟',
    avatar: 'https://picsum.photos/100/100?random=10',
    projectTitle: 'AI 头像定制',
    earnings: '¥12,400',
    comment: '跟着教程做了两周，第一单就赚了300块，现在每个月稳定副业收入过万，真没想到这么简单。'
  },
  {
    id: 't2',
    user: 'Linda',
    avatar: 'https://picsum.photos/100/100?random=11',
    projectTitle: 'Notion 模板',
    earnings: '¥8,500',
    comment: '本来只是自己做着玩，上架平台后居然真的有人买！现在即使睡觉也有收入进账，太香了。'
  },
  {
    id: 't3',
    user: '王强',
    avatar: 'https://picsum.photos/100/100?random=12',
    projectTitle: '无人直播',
    earnings: '¥45,000',
    comment: '技术门槛有点高，但是平台的教程非常细致。只要跑通了一个号，后面就是复制粘贴，爽！'
  }
];