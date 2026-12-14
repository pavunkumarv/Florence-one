import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  Users2,
  MessageSquare,
  Sparkles,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { FlorenceOneLogo } from './FlorenceOneLogo';

interface NavSubItem {
  id: string;
  label: string;
  badge?: string | number;
}

interface NavSection {
  id: string;
  label: string;
  icon: React.ElementType;
  items: NavSubItem[];
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  className = ''
}) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    workspace: true,
    projects: true,
    clients: true,
    communication: true,
    ai: true,
    finance: true,
    settings: true
  });

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const navSections: NavSection[] = [
    {
      id: 'workspace',
      label: 'Workspace',
      icon: Building2,
      items: [
        { id: 'teams', label: 'Teams' },
        { id: 'employees', label: 'Employees' }
      ]
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: FolderKanban,
      items: [
        { id: 'all-projects', label: 'All Projects' },
        { id: 'milestones', label: 'Milestones' },
        { id: 'tasks', label: 'Tasks' },
        { id: 'calendar', label: 'Calendar' }
      ]
    },
    {
      id: 'clients',
      label: 'Clients',
      icon: Users2,
      items: [
        { id: 'client-directory', label: 'Client Directory' },
        { id: 'requirements', label: 'Requirements' },
        { id: 'approvals', label: 'Approvals' }
      ]
    },
    {
      id: 'communication',
      label: 'Communication',
      icon: MessageSquare,
      items: [
        { id: 'messages', label: 'Messages' },
        { id: 'discussions', label: 'Discussions' },
        { id: 'notifications', label: 'Notifications', badge: 3 }
      ]
    },
    {
      id: 'ai',
      label: 'AI Assistant',
      icon: Sparkles,
      items: [
        { id: 'ai-workspace', label: 'AI Workspace' },
        { id: 'meeting-notes', label: 'Meeting Notes' },
        { id: 'reports', label: 'Reports' }
      ]
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: CreditCard,
      items: [
        { id: 'subscriptions', label: 'Subscriptions' },
        { id: 'invoices', label: 'Invoices' },
        { id: 'payments', label: 'Payments' }
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      items: [
        { id: 'profile', label: 'Profile' },
        { id: 'permissions', label: 'Permissions' },
        { id: 'org-settings', label: 'Organization Settings' }
      ]
    }
  ];

  return (
    <aside
      className={`w-[218px] bg-[#0c342b] text-[#cad5cf] flex flex-col h-screen select-none shrink-0 border-r border-[#124d3b]/50 ${className}`}
    >
      {/* Top Header: Exact Uploaded Logo from Image 2 */}
      <div className="h-14 flex items-center px-4 border-b border-[#124d3b]/40">
        <div
          className="cursor-pointer hover:opacity-95 transition-opacity py-1"
          onClick={() => setActiveTab('dashboard')}
          title="Florence One"
        >
          <FlorenceOneLogo variant="dark" size="md" useExactImage={true} />
        </div>
      </div>

      {/* Navigation Scroll Container */}
      <div className="flex-1 overflow-y-auto py-2.5 px-2.5 space-y-1 sidebar-scroll">
        {/* Dashboard Active Pill Button */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'dashboard'
              ? 'bg-[#185343] text-white shadow-xs'
              : 'text-[#a6b8ae] hover:text-white hover:bg-white/5'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 text-[#34d399]" />
          <span>Dashboard</span>
        </button>

        {/* Collapsible Sections */}
        {navSections.map(section => {
          const isOpen = !!openSections[section.id];
          const IconComponent = section.icon;

          return (
            <div key={section.id} className="pt-0.5">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[#cad5cf] hover:text-white hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <IconComponent className="w-3.5 h-3.5 text-[#869c91] group-hover:text-white transition-colors" />
                  <span>{section.label}</span>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-3 h-3 text-[#647c70]" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-[#647c70]" />
                )}
              </button>

              {/* Subitems */}
              {isOpen && (
                <div className="mt-0.5 ml-5 pl-2.5 border-l border-white/10 space-y-0.5">
                  {section.items.map(subItem => {
                    const isSubActive = activeTab === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => setActiveTab(subItem.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1 rounded-md text-[11px] font-normal text-left transition-colors ${
                          isSubActive
                            ? 'text-white font-semibold bg-white/10'
                            : 'text-[#8fa398] hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="truncate">{subItem.label}</span>
                        {subItem.badge !== undefined && (
                          <span className="w-4 h-4 flex items-center justify-center rounded-full bg-[#eb5757] text-[10px] font-bold text-white shadow-xs">
                            {subItem.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Connection Pill */}
      <div className="p-2.5 border-t border-[#124d3b]/40 bg-[#08261f]">
        <div className="flex items-center gap-2 px-2 py-1 text-[11px] text-[#71887c]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
          <span className="truncate font-mono">Florence One Core</span>
        </div>
      </div>
    </aside>
  );
};
