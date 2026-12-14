
import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Clock3,
  CheckCircle2,
  CalendarDays,
  Settings,
  LogOut,
  Sparkles,
  Plus,
  X
} from 'lucide-react';

const Sidebar = ({
  activeItem = 'Overview',
  onNavigate = () => {},
  isOpen = false,
  onClose = () => {}
}) => {

  const navigation = [
    {
      title: 'WORKSPACE',
      items: [
        { name: 'Overview', icon: LayoutDashboard },
        { name: 'My Tasks', icon: CheckSquare },
        { name: 'In Progress', icon: Clock3 },
        { name: 'Completed', icon: CheckCircle2 },
        { name: 'Calendar', icon: CalendarDays }
      ]
    }
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        {/* Logo */}
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>

          <div className="brand-name">
            <h2>taskflow<span>.</span></h2>
            <p>WORK SMARTER</p>
          </div>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        {/* Create Task Button */}
        <button
          className="sidebar-create"
          onClick={() => onNavigate('Create Task')}
        >
          <Plus size={19} strokeWidth={2.5} />
          <span>Create New Task</span>
        </button>

        {/* Navigation */}
        <nav className="sidebar-navigation">

          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>

              <p className="nav-heading">
                {group.title}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem === item.name;

                return (
                  <button
                    key={item.name}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onNavigate(item.name);
                      onClose();
                    }}
                  >
                    <Icon size={19} strokeWidth={1.8} />
                    <span>{item.name}</span>

                    {item.name === 'My Tasks' && (
                      <span className="nav-count">All</span>
                    )}
                  </button>
                );
              })}

            </div>
          ))}

        </nav>

        {/* Bottom Section */}
        <div className="sidebar-bottom">

          <button
            className={`nav-item settings-link ${
              activeItem === 'Settings' ? 'active' : ''
            }`}
            onClick={() => {
              onNavigate('Settings');
              onClose();
            }}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          {/* User Profile */}
          <div className="sidebar-profile">

            <div className="profile-avatar">
              M
            </div>

            <div className="profile-info">
              <h4>Manogna</h4>
              <p>Personal Workspace</p>
            </div>

            <button
              className="profile-logout"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut size={17} />
            </button>

          </div>

        </div>

      </aside>
    </>
  );
};

export default Sidebar;
