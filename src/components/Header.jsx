
import React from 'react';
import {
  Search,
  Bell,
  Menu,
  CalendarDays,
  ChevronDown,
  Sparkles
} from 'lucide-react';

const Header = ({
  onMenuClick = () => {},
  searchQuery = '',
  onSearchChange = () => {}
}) => {

  // Dynamic greeting
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 17
      ? 'Good afternoon'
      : 'Good evening';

  // Current date
  const currentDate = new Date().toLocaleDateString(
    'en-US',
    {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }
  );

  return (
    <header className="dashboard-header">

      {/* Left Section */}
      <div className="header-left">

        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="welcome-section">

          <div className="welcome-heading">
            <h1>
              {greeting}, Manogna
              <span className="wave"> ✨</span>
            </h1>
          </div>

          <p>
            Ready to make today productive?
            Here's your workspace overview.
          </p>

        </div>

      </div>

      {/* Right Section */}
      <div className="header-right">

        {/* Search */}
        <div className="header-search">

          <Search size={18} />

          <input
            type="search"
            placeholder="Search your tasks..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search tasks"
          />

          <span className="search-shortcut">⌘ K</span>

        </div>

        {/* Date */}
        <div className="header-date">
          <div className="date-icon">
            <CalendarDays size={19} />
          </div>

          <div>
            <span>Today</span>
            <p>{currentDate}</p>
          </div>
        </div>

        {/* Notification */}
        <button
          className="notification-btn"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        {/* Profile */}
        <button
          className="header-profile"
          aria-label="User profile"
        >
          <div className="header-avatar">M</div>
          <ChevronDown size={16} />
        </button>

      </div>

    </header>
  );
};

export default Header;
