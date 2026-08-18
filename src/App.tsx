import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardHeader } from './components/DashboardHeader';
import { StatsCards } from './components/StatsCards';
import { ScholarshipChart } from './components/Charts/ScholarshipChart';
import { StudentStatusChart } from './components/Charts/StudentStatusChart';
import { AgentPerformanceChart } from './components/Charts/AgentPerformanceChart';
import { AgentTable } from './components/AgentTable';
import { RecentActivity } from './components/RecentActivity';
import { QuickActions } from './components/QuickActions';
import { StudentsView } from './components/Views/StudentsView';
import { ScholarshipsView } from './components/Views/ScholarshipsView';
import { UniversitiesView } from './components/Views/UniversitiesView';
import { DocumentsView } from './components/Views/DocumentsView';
import { ReportsView } from './components/Views/ReportsView';
import { SettingsView } from './components/Views/SettingsView';

import { AgentDetailsModal } from './components/Modals/AgentDetailsModal';
import { AddAgentModal } from './components/Modals/AddAgentModal';
import { AddStudentModal } from './components/Modals/AddStudentModal';
import { AddScholarshipModal } from './components/Modals/AddScholarshipModal';
import { GlobalSearchModal } from './components/Modals/GlobalSearchModal';

import { Agent, Student, Scholarship, ViewTab } from './types';
import { AGENTS_DATA, STUDENTS_DATA, SCHOLARSHIPS_DATA } from './mockData';

export default function App() {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return (
        localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) &&
          window.matchMedia('(prefers-color-scheme: dark)').matches)
      );
    }
    return false;
  });

  // Apply dark mode class to HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // Navigation and Layout State
  const [currentTab, setCurrentTab] = useState<ViewTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Data States
  const [agents, setAgents] = useState<Agent[]>(AGENTS_DATA);
  const [students, setStudents] = useState<Student[]>(STUDENTS_DATA);
  const [scholarships, setScholarships] = useState<Scholarship[]>(SCHOLARSHIPS_DATA);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Modal States
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isAddAgentOpen, setIsAddAgentOpen] = useState<boolean>(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState<boolean>(false);
  const [isAddScholarshipOpen, setIsAddScholarshipOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Refresh handler simulation
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  // Export summary notification
  const handleExport = () => {
    alert(
      'Exporting complete executive dashboard summary report in PDF & Excel formats...'
    );
  };

  // Agent handlers
  const handleAddAgent = (newAgent: Agent) => {
    setAgents((prev) => [newAgent, ...prev]);
  };

  const handleUpdateAgentStatus = (
    agentId: string,
    status: 'Approved' | 'Pending' | 'Rejected'
  ) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, status } : a))
    );
  };

  // Student handlers
  const handleAddStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  // Scholarship handlers
  const handleAddScholarship = (newSch: Scholarship) => {
    setScholarships((prev) => [newSch, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Left Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Navbar */}
        <Navbar
          onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setIsSearchOpen(true)}
          currentTab={currentTab}
        />

        {/* Dynamic View Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Main Dashboard Overview */}
          {currentTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Header */}
              <DashboardHeader
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
                onExport={handleExport}
              />

              {/* Statistics Cards */}
              <StatsCards />

              {/* Quick Actions Bar */}
              <QuickActions
                onAddAgent={() => setIsAddAgentOpen(true)}
                onAddStudent={() => setIsAddStudentOpen(true)}
                onNewScholarship={() => setIsAddScholarshipOpen(true)}
                onViewApplications={() => setCurrentTab('students-all')}
              />

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Scholarship Applications Chart (Span 2) */}
                <div className="lg:col-span-2">
                  <ScholarshipChart />
                </div>

                {/* Donut Status Chart (Span 1) */}
                <div className="lg:col-span-1">
                  <StudentStatusChart />
                </div>
              </div>

              {/* Second Row: Agent Performance Bar Chart & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Horizontal Bar Chart of Top Agents (Span 2) */}
                <div className="lg:col-span-2">
                  <AgentPerformanceChart />
                </div>

                {/* Recent Activity Timeline (Span 1) */}
                <div className="lg:col-span-1">
                  <RecentActivity />
                </div>
              </div>

              {/* Bottom Full-width: Interactive Agent Performance Table */}
              <div>
                <AgentTable
                  onViewAgent={(agent) => setSelectedAgent(agent)}
                  onAddAgent={() => setIsAddAgentOpen(true)}
                />
              </div>
            </motion.div>
          )}

          {/* Sub-Views for Sidebar Menu Items */}
          {(currentTab === 'agents-all' ||
            currentTab === 'agents-approved' ||
            currentTab === 'agents-pending') && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AgentTable
                onViewAgent={(agent) => setSelectedAgent(agent)}
                onAddAgent={() => setIsAddAgentOpen(true)}
              />
            </motion.div>
          )}

          {(currentTab === 'students-all' ||
            currentTab === 'students-scholarship' ||
            currentTab === 'students-visa' ||
            currentTab === 'students-selected') && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <StudentsView
                initialFilter={
                  currentTab === 'students-visa'
                    ? 'Visa Processing'
                    : currentTab === 'students-scholarship'
                    ? 'Approved'
                    : 'All'
                }
                onAddStudent={() => setIsAddStudentOpen(true)}
              />
            </motion.div>
          )}

          {(currentTab === 'scholarships-available' ||
            currentTab === 'scholarships-applications' ||
            currentTab === 'scholarships-approved' ||
            currentTab === 'scholarships-rejected') && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ScholarshipsView
                onAddScholarship={() => setIsAddScholarshipOpen(true)}
              />
            </motion.div>
          )}

          {currentTab === 'universities' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <UniversitiesView />
            </motion.div>
          )}

          {currentTab === 'documents' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <DocumentsView />
            </motion.div>
          )}

          {currentTab === 'reports' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ReportsView />
            </motion.div>
          )}

          {currentTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <SettingsView />
            </motion.div>
          )}
        </main>
      </div>

      {/* Global Modals */}
      <AgentDetailsModal
        agent={selectedAgent}
        onClose={() => setSelectedAgent(null)}
        onUpdateStatus={handleUpdateAgentStatus}
      />

      <AddAgentModal
        isOpen={isAddAgentOpen}
        onClose={() => setIsAddAgentOpen(false)}
        onAddAgent={handleAddAgent}
      />

      <AddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        onAddStudent={handleAddStudent}
      />

      <AddScholarshipModal
        isOpen={isAddScholarshipOpen}
        onClose={() => setIsAddScholarshipOpen(false)}
        onAddScholarship={handleAddScholarship}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={(tab) => setCurrentTab(tab)}
      />
    </div>
  );
}
