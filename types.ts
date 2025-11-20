export enum ProjectCategory {
  AI = 'AI副业',
  MEDIA = '自媒体',
  ECOMMERCE = '电商',
  AUTOMATION = '自动化',
  TOOLS = '工具变现',
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  difficulty: '新手' | '进阶' | '专家';
  estimatedEarnings: string; // e.g. "¥3000-8000/月"
  timeCommitment: string; // e.g. "2小时/天"
  tags: string[];
  imageUrl: string;
  price: number; // 0 if free for members
  studentCount: number;
  rating: number;
  roiDays: number; // Days to see return on investment
}

export interface Testimonial {
  id: string;
  user: string;
  avatar: string;
  projectTitle: string;
  earnings: string;
  comment: string;
}

export enum MembershipType {
  TRIAL = '体验会员',
  YEARLY = '年度会员',
  CREATOR = '创作者会员'
}

export interface User {
  name: string;
  membership: MembershipType;
  earnings: number;
  inviteCode: string;
}