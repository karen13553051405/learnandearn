import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { Clock, TrendingUp, Users } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link 
      to={`/projects/${project.id}`}
      className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-brand-700 shadow-sm">
          {project.category}
        </div>
        <div className="absolute bottom-3 left-3 flex gap-2">
          {project.tags.slice(0, 2).map(tag => (
            <span key={tag} className="bg-black/50 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors line-clamp-1">
          {project.title}
        </h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
          {project.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <TrendingUp size={16} className="text-brand-500 mr-2" />
            <span className="font-medium text-brand-700">{project.estimatedEarnings}</span>
          </div>
          <div className="flex items-center text-xs text-gray-500">
            <Clock size={14} className="mr-2" />
            <span>投入: {project.timeCommitment}</span>
            <span className="mx-2">•</span>
            <span>见效: {project.roiDays}天</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center text-xs text-gray-400">
            <Users size={14} className="mr-1" />
            {project.studentCount} 人在学
          </div>
          <span className="text-brand-600 font-bold text-sm bg-brand-50 px-3 py-1 rounded-full">
             开始实操 →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;