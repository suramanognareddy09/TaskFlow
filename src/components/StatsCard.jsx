
import React from 'react';

const StatsCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  background,
  progress,
  trend
}) => {
  return (
    <div className="stats-card animate-fade">

      <div className="stats-top">
        <div>
          <p className="stats-title">{title}</p>
          <h2 className="stats-value">{value}</h2>
        </div>

        <div
          className="stats-icon"
          style={{
            color: color,
            background: background
          }}
        >
          {Icon && <Icon size={22} strokeWidth={2} />}
        </div>
      </div>

      <div className="stats-bottom">
        <div className="stats-progress-track">
          <div
            className="stats-progress-fill"
            style={{
              width: `${Math.min(100, Math.max(0, progress || 0))}%`,
              background: color
            }}
          />
        </div>

        <div className="stats-footer">
          <span>{subtitle}</span>
          {trend && (
            <span className="stats-trend">{trend}</span>
          )}
        </div>
      </div>

    </div>
  );
};

export default StatsCard;
