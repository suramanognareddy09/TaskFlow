
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';

const Calendar = ({ tasks = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString('default', {
    month: 'long',
    year: 'numeric'
  });

  const days = Array.from(
    { length: firstDay + daysInMonth },
    (_, index) => index < firstDay ? null : index - firstDay + 1
  );

  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  const getTasksForDate = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    return tasks.filter(task => task.dueDate === date);
  };

  const isToday = (day) => {
    const today = new Date();

    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    );
  };

  return (
    <section className="calendar-page">

      <div className="calendar-heading">
        <div>
          <span className="section-eyebrow">PLAN YOUR WORK</span>
          <h2>Task Calendar</h2>
          <p>Keep track of your upcoming deadlines.</p>
        </div>

        <div className="calendar-icon">
          <CalendarDays size={26} />
        </div>
      </div>

      <div className="calendar-card">

        <div className="calendar-toolbar">
          <h3>{monthName}</h3>

          <div className="calendar-navigation">
            <button onClick={() => changeMonth(-1)} aria-label="Previous month">
              <ChevronLeft size={20} />
            </button>

            <button onClick={() => setCurrentDate(new Date())}>
              Today
            </button>

            <button onClick={() => changeMonth(1)} aria-label="Next month">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="calendar-grid">

          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          ))}

          {days.map((day, index) => (
            <div
              className={`calendar-day ${isToday(day) ? 'today' : ''}`}
              key={index}
            >
              {day && (
                <>
                  <span className="calendar-date">{day}</span>

                  <div className="calendar-day-tasks">
                    {getTasksForDate(day).map(task => (
                      <div
                        className={`calendar-task ${task.priority?.toLowerCase() || 'low'}`}
                        key={task.id}
                        title={task.title}
                      >
                        {task.title}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Calendar;
