import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  Award,
  FileCheck,
  CheckCircle2,
  Building2,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  Sparkles,
  ShieldAlert,
  FolderLock,
  Compass,
} from 'lucide-react';
import { ViewTab } from '../types';

interface SidebarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface MenuItem {
  id: ViewTab;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

interface MenuSection {
  title: string;
  key: string;
  icon: React.ElementType;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  // Submenu expansion states
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    agents: true,
    students: true,
    scholarships: true,
  });

  const toggleSection = (sectionKey: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const menuSections: MenuSection[] = [
    {
      title: 'Agents',
      key: 'agents',
      icon: Users,
      items: [
        { id: 'agents-all', label: 'All Agents', icon: Users, badge: 250 },
        { id: 'agents-approved', label: 'Approved Agents', icon: UserCheck, badge: 185, badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
        { id: 'agents-pending', label: 'Pending Agents', icon: ShieldAlert, badge: 42, badgeColor: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
      ],
    },
    {
      title: 'Students',
      key: 'students',
      icon: GraduationCap,
      items: [
        { id: 'students-all', label: 'All Students', icon: GraduationCap, badge: '2.8k' },
        { id: 'students-scholarship', label: 'Scholarship Students', icon: Award, badge: '1.4k' },
        { id: 'students-visa', label: 'Visa Processing', icon: FileCheck, badge: 186, badgeColor: 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300' },
        { id: 'students-selected', label: 'Selected Students', icon: CheckCircle2 },
      ],
    },
    {
      title: 'Scholarships',
      key: 'scholarships',
      icon: Award,
      items: [
        { id: 'scholarships-available', label: 'Available Scholarships', icon: Compass },
        { id: 'scholarships-applications', label: 'Applications', icon: FileText, badge: '840' },
        { id: 'scholarships-approved', label: 'Approved', icon: CheckCircle2 },
        { id: 'scholarships-rejected', label: 'Rejected', icon: UserX },
      ],
    },
  ];

  const singleItems: MenuItem[] = [
    { id: 'universities', label: 'Universities / Colleges', icon: Building2 },
    { id: 'documents', label: 'Documents', icon: FolderLock },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  const systemItems: MenuItem[] = [
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleItemClick = (tab: ViewTab) => {
    onSelectTab(tab);
    if (mobileOpen) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0f172a] text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800 select-none transition-colors duration-200">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-18 border-b border-slate-200/80 dark:border-slate-800/80 flex-shrink-0">
        <div
          id="sidebar-logo-brand"
          onClick={() => handleItemClick('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30 group-hover:scale-105 transition-transform duration-200">
            <GraduationCap className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight leading-none">
                  EduScholar
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                  PRO
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Scholarship Management
              </span>
            </motion.div>
          )}
        </div>

        {/* Collapse toggle button on desktop */}
        <button
          id="btn-sidebar-collapse-desktop"
          onClick={onToggleCollapse}
          className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <ChevronRight
            className={`w-4 h-4 transition-transform duration-300 ${
              isCollapsed ? '' : 'rotate-180'
            }`}
          />
        </button>
      </div>

      {/* Navigation Links Scrollable Area */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
        {/* Main Section */}
        <div>
          {!isCollapsed && (
            <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Main
            </div>
          )}
          <button
            id="nav-item-dashboard"
            onClick={() => handleItemClick('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 relative group ${
              currentTab === 'dashboard'
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-blue-50/60 dark:hover:bg-slate-800/70 hover:text-blue-600 dark:hover:text-slate-100'
            }`}
          >
            <LayoutDashboard
              className={`w-5 h-5 flex-shrink-0 transition-all duration-200 group-hover:scale-105 ${
                currentTab === 'dashboard'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-slate-200'
              }`}
            />
            {!isCollapsed && <span>Dashboard</span>}
            {currentTab === 'dashboard' && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-blue-600 dark:bg-blue-500 rounded-r shadow-xs shadow-blue-500/50"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        </div>

        {/* Expandable Sections */}
        {menuSections.map((section) => {
          const isExpanded = expandedSections[section.key] ?? false;
          const SectionIcon = section.icon;

          return (
            <div key={section.key} className="space-y-1">
              {!isCollapsed ? (
                <button
                  id={`section-toggle-${section.key}`}
                  onClick={() => toggleSection(section.key)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 group transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <SectionIcon className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-slate-400 transition-colors" />
                    <span>{section.title}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  </motion.div>
                </button>
              ) : (
                <div className="h-px bg-slate-200 dark:bg-slate-800 my-2 mx-2" />
              )}

              {/* Submenu Items */}
              <AnimatePresence initial={false}>
                {(isExpanded || isCollapsed) && (
                  <motion.div
                    initial={isCollapsed ? {} : { opacity: 0, height: 0 }}
                    animate={isCollapsed ? {} : { opacity: 1, height: 'auto' }}
                    exit={isCollapsed ? {} : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="overflow-hidden space-y-1"
                  >
                    {section.items.map((item) => {
                      const ItemIcon = item.icon;
                      const isActive = currentTab === item.id;

                      return (
                        <button
                          key={item.id}
                          id={`nav-item-${item.id}`}
                          onClick={() => handleItemClick(item.id)}
                          title={isCollapsed ? item.label : undefined}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                            isActive
                              ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-blue-50/60 dark:hover:bg-slate-800/70 hover:text-blue-600 dark:hover:text-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <ItemIcon
                              className={`w-4.5 h-4.5 flex-shrink-0 transition-all duration-200 group-hover:scale-105 ${
                                isActive
                                  ? 'text-blue-600 dark:text-blue-400'
                                  : 'text-slate-400 group-hover:text-blue-600 dark:group-hover:text-slate-200'
                              }`}
                            />
                            {!isCollapsed && <span className="truncate">{item.label}</span>}
                          </div>

                          {!isCollapsed && item.badge !== undefined && (
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                                item.badgeColor ||
                                'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}

                          {isActive && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-blue-600 dark:bg-blue-500 rounded-r shadow-xs shadow-blue-500/50"
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Single Navigation Items */}
        <div className="space-y-1 pt-1">
          {!isCollapsed && (
            <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Management
            </div>
          )}
          {singleItems.map((item) => {
            const ItemIcon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-blue-50/60 dark:hover:bg-slate-800/70 hover:text-blue-600 dark:hover:text-slate-100'
                }`}
              >
                <ItemIcon
                  className={`w-4.5 h-4.5 flex-shrink-0 transition-all duration-200 group-hover:scale-105 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-400 group-hover:text-blue-600 dark:group-hover:text-slate-200'
                  }`}
                />
                {!isCollapsed && <span>{item.label}</span>}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-blue-600 dark:bg-blue-500 rounded-r shadow-xs shadow-blue-500/50"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* System & Settings */}
        <div className="space-y-1 pt-1">
          {!isCollapsed && (
            <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              System
            </div>
          )}
          {systemItems.map((item) => {
            const ItemIcon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-blue-50/60 dark:hover:bg-slate-800/70 hover:text-blue-600 dark:hover:text-slate-100'
                }`}
              >
                <ItemIcon
                  className={`w-4.5 h-4.5 flex-shrink-0 transition-all duration-200 group-hover:scale-105 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-400 group-hover:text-blue-600 dark:group-hover:text-slate-200'
                  }`}
                />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}

          <button
            id="nav-item-logout"
            onClick={() => alert('Logout action: You are securely signed in as Administrator.')}
            title={isCollapsed ? 'Logout' : undefined}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-700 dark:hover:text-rose-300 transition-colors group"
          >
            <LogOut className="w-4.5 h-4.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Upgrade / System Status Box */}
      {!isCollapsed && (
        <div className="p-3 m-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 flex-shrink-0">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white">
              Autumn 2026 Intake
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-2">
            94% of scholarship allocations fulfilled.
          </p>
          <div className="w-full bg-slate-200 dark:bg-slate-700/80 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 dark:bg-blue-500 h-full rounded-full w-[94%] shadow-xs shadow-blue-500/50" />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        id="desktop-sidebar-container"
        className={`hidden lg:block fixed left-0 top-0 bottom-0 z-30 transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              id="mobile-sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-72 z-50 lg:hidden shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

