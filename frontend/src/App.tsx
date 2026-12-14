import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { GreetingBanner } from './components/GreetingBanner';
import { StatCards } from './components/StatCards';
import { ProjectOverviewCard } from './components/ProjectOverviewCard';
import { UpcomingDeadlinesCard } from './components/UpcomingDeadlinesCard';
import { AIAssistantCard } from './components/AIAssistantCard';
import { ProjectsTable } from './components/ProjectsTable';
import { CreateProjectModal } from './components/CreateProjectModal';
import { TeamsView } from './components/teams/TeamsView';
import { EmployeesView } from './components/employees/EmployeesView';
import { initialStats, initialProjects, upcomingDeadlines } from './data/mockData';
import { ProjectItem } from './types';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('employees');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Filter projects by search query
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = (newProjectData: Omit<ProjectItem, 'id' | 'code'>) => {
    const newId = String(projects.length + 1);
    const newProject: ProjectItem = {
      ...newProjectData,
      id: newId,
      code: `PRJ-00${newId}`
    };

    setProjects([newProject, ...projects]);
    setNotificationMsg(`Project "${newProject.name}" successfully created!`);
    setTimeout(() => setNotificationMsg(null), 3500);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#fdf4eb] text-[#11241c] font-sans antialiased">
      {/* 1. Left Sidebar Navigation with Exact Uploaded Logo from Image 2 */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'dashboard') {
            setNotificationMsg(`Navigating to ${tab.replace(/-/g, ' ')}...`);
            setTimeout(() => setNotificationMsg(null), 2500);
          }
        }}
      />

      {/* 2. Main Workspace Body */}
      <div className="flex-1 flex flex-col h-screen min-w-0 overflow-y-auto">
        {/* Top Header */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          unreadCount={activeTab === 'employees' ? 3 : 1}
          placeholder={
            activeTab === 'employees'
              ? 'Search employees by name, role or skill...'
              : 'Search anything...'
          }
        />

        {/* Notification Toast Alert */}
        {notificationMsg && (
          <div className="fixed top-16 right-8 z-50 bg-[#0c342b] text-white px-4 py-2 rounded-xl shadow-xl flex items-center gap-2.5 border border-[#34d399]/30 animate-in fade-in slide-in-from-top-4">
            <span className="w-2 h-2 rounded-full bg-[#34d399] animate-ping" />
            <span className="text-xs font-semibold">{notificationMsg}</span>
          </div>
        )}

        {/* Main Body: Conditionally render Employees page, Teams page, or Dashboard canvas */}
        {activeTab === 'employees' ? (
          <EmployeesView
            onNavigateHome={() => setActiveTab('dashboard')}
            onNotify={(msg) => {
              setNotificationMsg(msg);
              setTimeout(() => setNotificationMsg(null), 3500);
            }}
          />
        ) : activeTab === 'teams' ? (
          <TeamsView
            onNavigateHome={() => setActiveTab('dashboard')}
            onNotify={(msg) => {
              setNotificationMsg(msg);
              setTimeout(() => setNotificationMsg(null), 3500);
            }}
          />
        ) : activeTab === 'dashboard' ? (
          <main className="p-5 sm:p-7 space-y-5 max-w-[1240px] w-full mx-auto pb-12">
            {/* Greeting Banner */}
            <GreetingBanner />

            {/* 4 Stat Metric Cards */}
            <StatCards stats={initialStats} />

            {/* Middle Row: Overview Donut Chart + Deadlines + AI Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Project Overview Donut Chart */}
              <div className="lg:col-span-4">
                <ProjectOverviewCard
                  onViewDetails={() => {
                    setNotificationMsg('Viewing detailed project status breakdown');
                    setTimeout(() => setNotificationMsg(null), 2500);
                  }}
                />
              </div>

              {/* Upcoming Deadlines */}
              <div className="lg:col-span-4">
                <UpcomingDeadlinesCard
                  deadlines={upcomingDeadlines}
                  onViewAll={() => {
                    setActiveTab('calendar');
                  }}
                />
              </div>

              {/* AI Assistant Promotional Card */}
              <div className="lg:col-span-4">
                <AIAssistantCard
                  onExplore={() => {
                    setActiveTab('ai-workspace');
                  }}
                />
              </div>
            </div>

            {/* Bottom Row: Projects Table */}
            <ProjectsTable
              projects={filteredProjects}
              onCreateProject={() => setIsModalOpen(true)}
              onProjectClick={(p) => {
                setNotificationMsg(`Opening details for ${p.name}`);
                setTimeout(() => setNotificationMsg(null), 2500);
              }}
            />
          </main>
        ) : (
          <div className="p-10 max-w-[800px] mx-auto text-center space-y-4">
            <h2 className="text-xl font-bold text-[#11241c] capitalize">
              {activeTab.replace(/-/g, ' ')}
            </h2>
            <p className="text-sm text-[#71887c]">
              This section is configured in the Florence One ecosystem.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setActiveTab('employees')}
                className="px-4 py-2 bg-[#0c342b] text-white text-xs font-semibold rounded-xl hover:bg-[#144f41]"
              >
                Go to Employees Page
              </button>
              <button
                onClick={() => setActiveTab('teams')}
                className="px-4 py-2 bg-[#0c342b]/80 text-white text-xs font-semibold rounded-xl hover:bg-[#144f41]"
              >
                Go to Teams Page
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className="px-4 py-2 bg-white border border-[#e2d8cb] text-[#11241c] text-xs font-semibold rounded-xl hover:bg-[#faf4ee]"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Modal: Create Project */}
      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateProject}
      />
    </div>
  );
};

export default App;
