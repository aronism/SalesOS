import { useState } from 'react'

function Leads() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [priorityFilter, setPriorityFilter] = useState('All Priorities')
  const [selectedLead, setSelectedLead] = useState(null)

  const leads = [
    {
      name: 'John Smith',
      company: 'ABC Property',
      phone: '+61 400 123 456',
      status: 'New',
      priority: 'Hot',
      source: 'Website',
    },
    {
      name: 'Sarah Williams',
      company: 'Williams Investments',
      phone: '+61 410 555 321',
      status: 'Contacted',
      priority: 'Warm',
      source: 'Referral',
    },
    {
      name: 'Michael Brown',
      company: 'Brown Property Group',
      phone: '+61 420 777 888',
      status: 'Qualified',
      priority: 'Hot',
      source: 'Facebook',
    },
  ]

  const filteredLeads = leads.filter((lead) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      lead.name.toLowerCase().includes(search) ||
      lead.company.toLowerCase().includes(search) ||
      lead.phone.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All Statuses' ||
      lead.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All Priorities' ||
      lead.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  if (selectedLead) {
    return (
      <div className="leads-page">
        <div className="page-header">
          <div>
            <p className="eyebrow">LEAD PROFILE</p>
            <h2>{selectedLead.name}</h2>
            <p className="subtitle">{selectedLead.company}</p>
          </div>

          <button
            className="primary-button"
            onClick={() => setSelectedLead(null)}
          >
            ← Back to Leads
          </button>
        </div>

        <div className="lead-profile-card">
          <h3>Contact Information</h3>

          <div className="profile-grid">
            <div>
              <small>Name</small>
              <strong>{selectedLead.name}</strong>
            </div>

            <div>
              <small>Company</small>
              <strong>{selectedLead.company}</strong>
            </div>

            <div>
              <small>Phone</small>
              <strong>{selectedLead.phone}</strong>
            </div>

            <div>
              <small>Status</small>
              <strong>{selectedLead.status}</strong>
            </div>

            <div>
              <small>Priority</small>
              <strong>{selectedLead.priority}</strong>
            </div>

            <div>
              <small>Source</small>
              <strong>{selectedLead.source}</strong>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="leads-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">SALES PIPELINE</p>
          <h2>Leads</h2>
          <p className="subtitle">
            Manage prospects, follow-ups, and opportunities.
          </p>
        </div>

        <button className="primary-button">
          + Add Lead
        </button>
      </div>

      <div className="lead-toolbar">
        <input
          type="text"
          placeholder="Search leads..."
          className="search-input"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option>All Statuses</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        >
          <option>All Priorities</option>
          <option>Hot</option>
          <option>Warm</option>
          <option>Cold</option>
        </select>
      </div>

      <div className="leads-table">
        <div className="table-header">
          <span>Lead</span>
          <span>Phone</span>
          <span>Status</span>
          <span>Priority</span>
          <span>Source</span>
        </div>

        {filteredLeads.map((lead) => (
          <div
            className="lead-row"
            key={lead.name}
            onClick={() => setSelectedLead(lead)}
            style={{ cursor: 'pointer' }}
          >
            <div className="lead-name">
              <div className="lead-avatar">
                {lead.name.charAt(0)}
              </div>

              <div>
                <strong>{lead.name}</strong>
                <small>{lead.company}</small>
              </div>
            </div>

            <span>{lead.phone}</span>

            <span className="status-badge">
              {lead.status}
            </span>

            <span
              className={`priority-badge ${lead.priority.toLowerCase()}`}
            >
              {lead.priority}
            </span>

            <span>{lead.source}</span>
          </div>
        ))}

        {filteredLeads.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🔎</div>
            <h4>No leads found</h4>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leads