import React from 'react';
import { Layers, Plus, MoreHorizontal, Code, Smartphone, Layout, Server } from 'lucide-react';
import { ProjectItem, ProjectStatus } from '../types';

interface ProjectsTableProps {
  projects: ProjectItem[];
  onCreateProject: () => void;
  onProjectClick?: (project: ProjectItem) => void;
}

export const ProjectsTable: React.FC<ProjectsTableProps> = ({
  projects,
  onCreateProject,
  onProjectClick
}) => {
  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case 'In Progress':
        return {
          pill: 'bg-[#e7f8ee] text-[#15803d]',
          dot: 'bg-[#16a34a]'
        };
      case 'On Hold':
        return {
          pill: 'bg-[#fef3c7] text-[#b45309]',
          dot: 'bg-[#f59e0b]'
        };
      case 'Completed':
        return {
          pill: 'bg-[#e7f8ee] text-[#15803d]',
          dot: 'bg-[#16a34a]'
        };
      case 'In Review':
        return {
          pill: 'bg-[#e0f2fe] text-[#0369a1]',
          dot: 'bg-[#0284c7]'
        };
      default:
        return {
          pill: 'bg-gray-100 text-gray-700',
          dot: 'bg-gray-500'
        };
    }
  };

  const getCategoryIcon = (category: ProjectItem['categoryIcon']) => {
    switch (category) {
      case 'code':
        return <Code className="w-3.5 h-3.5 text-[#0c342b]" />;
      case 'mobile':
        return <Smartphone className="w-3.5 h-3.5 text-[#0369a1]" />;
      case 'design':
        return <Layout className="w-3.5 h-3.5 text-[#0c342b]" />;
      case 'server':
        return <Server className="w-3.5 h-3.5 text-[#b45309]" />;
      default:
        return <Code className="w-3.5 h-3.5 text-[#0c342b]" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#ebdcd0] shadow-[0_1px_3px_rgba(12,52,43,0.04)]">
      {/* Table Header: Projects title + "+ Create Project" button */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#f3e8dc]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#0c342b]" />
          <h2 className="text-sm sm:text-base font-bold text-[#11241c] font-display">Projects</h2>
        </div>

        <button
          onClick={onCreateProject}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0c342b] hover:bg-[#124d3b] text-white rounded-xl text-xs font-semibold transition-all shadow-2xs hover:scale-[1.01]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Create Project</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[11px] font-semibold text-[#7d9287] border-b border-[#f3e8dc]">
              <th className="py-2.5 px-3 font-semibold">Project Name</th>
              <th className="py-2.5 px-3 font-semibold">Client</th>
              <th className="py-2.5 px-3 font-semibold min-w-[130px]">Progress</th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
              <th className="py-2.5 px-3 font-semibold">Deadline</th>
              <th className="py-2.5 px-3 font-semibold">Team</th>
              <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f7f0e6] text-xs">
            {projects.map((project) => {
              const statusStyle = getStatusBadge(project.status);

              return (
                <tr
                  key={project.id}
                  onClick={() => onProjectClick?.(project)}
                  className="hover:bg-[#fdf9f4] transition-colors cursor-pointer group"
                >
                  {/* Project Name + Icon */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#eef7f2] flex items-center justify-center shrink-0">
                        {getCategoryIcon(project.categoryIcon)}
                      </div>
                      <span className="font-semibold text-[#11241c] group-hover:text-[#0c342b] transition-colors">
                        {project.name}
                      </span>
                    </div>
                  </td>

                  {/* Client */}
                  <td className="py-3 px-3 text-[#52685d] font-normal">
                    {project.client}
                  </td>

                  {/* Progress Bar */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-[#11241c] text-[11px] w-8">
                        {project.progress}%
                      </span>
                      <div className="flex-1 h-1.5 bg-[#ebdcd0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0c342b] rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Status Pill */}
                  <td className="py-3 px-3">
                    <div
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusStyle.pill}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                      <span>{project.status}</span>
                    </div>
                  </td>

                  {/* Deadline */}
                  <td className="py-3 px-3 text-[#52685d] font-medium text-[11px]">
                    {project.deadline}
                  </td>

                  {/* Team Avatars with Overlap & +1 */}
                  <td className="py-3 px-3">
                    <div className="flex items-center -space-x-1.5">
                      {project.team.slice(0, 3).map((member) => (
                        <img
                          key={member.id}
                          src={member.avatar}
                          alt={member.name}
                          title={member.name}
                          className="w-5.5 h-5.5 rounded-full border-2 border-white object-cover shadow-2xs"
                        />
                      ))}
                      {project.team.length > 3 && (
                        <div className="w-5.5 h-5.5 rounded-full bg-[#ebdcd0] border-2 border-white flex items-center justify-center text-[9px] font-bold text-[#0c342b]">
                          +{project.team.length - 3}
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Actions (Three-dot menu) */}
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="p-1 rounded-md text-[#8c9e93] hover:text-[#11241c] hover:bg-white transition-colors"
                      title="Actions"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
