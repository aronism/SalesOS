import { useState } from 'react'
import './App.css'
import Leads from './Leads.jsx'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="salesos">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-mark">S</div>
          <div>
            <h1>SalesOS</h1>
            <span>Sales Operating System</span>
          </div>
        </div>

        <nav>
          <a
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => setActivePage('dashboard')}
          >
            ⌂ Dashboard
          </a>

          <a
            className={activePage === 'leads' ? 'active' : ''}
            onClick={() => setActivePage('leads')}
          >
            👥 Leads
          </a>

          <a>📞 Calls</a>
          <a>📅 Appointments</a>
          <a>✓ Tasks</a>
          <a>📣 Campaigns</a>
          <a>📊 Analytics</a>
        </nav>

        <div className="sidebar-bottom">
          <a>⚙ Settings</a>
        </div>
      </aside>

      <main className="main">
        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'leads' && <Leads />}
      </main>
    </div>
  )
}

function Dashboard() {
  return (
    <>
      <header className="topbar">
        <div>
          <p className="eyebrow">COMMAND CENTER</p>
          <h2>Good afternoon, Aaron.</h2>
          <p className="subtitle">
            Here's what needs your attention today.
          </p>
        </div>

        <div className="profile">
          <div className="notification">🔔</div>
          <div className="avatar">A</div>
        </div>
      </header>

      <section className="stats">
        <StatCard
          label="Calls Made"
          value="0"
          icon="📞"
          detail="Today's activity"
        />

        <StatCard
          label="Leads Contacted"
          value="0"
          icon="👥"
          detail="Unique prospects"
        />

        <StatCard
          label="Appointments"
          value="0"
          icon="📅"
          detail="Booked today"
        />

        <StatCard
          label="Performance"
          value="0%"
          icon="🎯"
          detail="Daily score"
        />
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-label">PRIORITY</p>
              <h3>🔥 Hot Leads</h3>
            </div>

            <button>View all</button>
          </div>

          <div className="empty-state">
            <div className="empty-icon">🔥</div>
            <h4>No hot leads yet</h4>
            <p>
              High-priority prospects will appear here when SalesOS
              identifies them.
            </p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-label">TODAY</p>
              <h3>📋 Tasks</h3>
            </div>

            <button>View all</button>
          </div>

          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h4>No tasks yet</h4>
            <p>
              Your upcoming calls, follow-ups, and reminders will appear
              here.
            </p>
          </div>
        </div>
      </section>

      <section className="panel activity">
        <div className="panel-header">
          <div>
            <p className="panel-label">ACTIVITY</p>
            <h3>Recent Activity</h3>
          </div>
        </div>

        <div className="empty-state compact">
          <div className="empty-icon">◷</div>
          <h4>No activity yet</h4>
          <p>
            Calls, appointments, lead updates, and other sales activity
            will appear here.
          </p>
        </div>
      </section>
    </>
  )
}

function StatCard({ label, value, icon, detail }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-icon">{icon}</span>
        <span className="stat-detail">{detail}</span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default App