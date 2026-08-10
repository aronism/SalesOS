import { useEffect, useState } from 'react'

function Leads() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [priorityFilter, setPriorityFilter] = useState('All Priorities')
  const [selectedLead, setSelectedLead] = useState(null)
  const [showAddLead, setShowAddLead] = useState(false)

  const [newLead, setNewLead] = useState({
    name: '',
    company: '',
    phone: '',
    status: 'New',
    priority: 'Warm',
    source: '',
  })

  // Load leads from Local Storage when the page loads
  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem('salesos_leads')

    if (savedLeads) {
      try {
        return JSON.parse(savedLeads)
      } catch (error) {
        console.error('Could not load saved leads:', error)
      }
    }

    return [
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
  })

  // Save leads whenever the leads list changes
  useEffect(() => {
    localStorage.setItem(
      'salesos_leads',
      JSON.stringify(leads)
    )
  }, [leads])

  // Filter leads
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

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority
    )
  })

  // Save a new lead
  const handleSaveLead = () => {
    if (!newLead.name.trim()) {
      alert('Please enter the lead name.')
      return
    }

    const leadToAdd = {
      ...newLead,
      name: newLead.name.trim(),
      company: newLead.company.trim(),
      phone: newLead.phone.trim(),
      source: newLead.source.trim(),
    }

    setLeads((currentLeads) => [
      ...currentLeads,
      leadToAdd,
    ])

    setNewLead({
      name: '',
      company: '',
      phone: '',
      status: 'New',
      priority: 'Warm',
      source: '',
    })

    setShowAddLead(false)
  }

  // ADD LEAD SCREEN
  if (showAddLead) {
    return (
      <div className="leads-page">
        <div className="page-header">
          <div>
            <p className="eyebrow">NEW PROSPECT</p>
            <h2>Add Lead</h2>
            <p className="subtitle">
              Add a new prospect to your sales pipeline.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowAddLead(false)}
          >
            ← Back to Leads
          </button>
        </div>

        <div className="lead-profile-card">
          <h3>Lead Information</h3>

          <div className="profile-grid">
            <div>
              <small>Name</small>

              <input
                type="text"
                placeholder="John Smith"
                value={newLead.name}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    name: event.target.value,
                  })
                }
              />
            </div>

            <div>
              <small>Company</small>

              <input
                type="text"
                placeholder="ABC Property"
                value={newLead.company}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    company: event.target.value,
                  })
                }
              />
            </div>

            <div>
              <small>Phone</small>

              <input
                type="text"
                placeholder="+61 400 123 456"
                value={newLead.phone}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    phone: event.target.value,
                  })
                }
              />
            </div>

            <div>
              <small>Status</small>

              <select
                value={newLead.status}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    status: event.target.value,
                  })
                }
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
              </select>
            </div>

            <div>
              <small>Priority</small>

              <select
                value={newLead.priority}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    priority: event.target.value,
                  })
                }
              >
                <option>Hot</option>
                <option>Warm</option>
                <option>Cold</option>
              </select>
            </div>

            <div>
              <small>Source</small>

              <input
                type="text"
                placeholder="Website"
                value={newLead.source}
                onChange={(event) =>
                  setNewLead({
                    ...newLead,
                    source: event.target.value,
                  })
                }
              />
            </div>
          </div>

          <button
            className="primary-button"
            onClick={handleSaveLead}
          >
            Save Lead
          </button>
        </div>
      </div>
    )
  }

  // LEAD PROFILE SCR
  // LEAD PROFILE SCREEN
if (selectedLead) {
  return (
    <div className="leads-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">LEAD PROFILE</p>

          <h2>{selectedLead.name}</h2>

          <p className="subtitle">
            {selectedLead.company}
          </p>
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

        <button
          className="primary-button"
          onClick={() => {
            setNewLead({
              name: selectedLead.name,
              company: selectedLead.company,
              phone: selectedLead.phone,
              status: selectedLead.status,
              priority: selectedLead.priority,
              source: selectedLead.source,
            })

            setSelectedLead(null)
            setShowAddLead(true)
          }}
        >
          ✏️ Edit Lead
        </button>
      </div>
    </div>
  )
}

  // MAIN LEADS SCREEN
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

        <button
          className="primary-button"
          onClick={() => setShowAddLead(true)}
        >
          + Add Lead
        </button>
      </div>

      <div className="lead-toolbar">
        <input
          type="text"
          placeholder="Search leads..."
          className="search-input"
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
        >
          <option>All Statuses</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) =>
            setPriorityFilter(event.target.value)
          }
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
            key={`${lead.name}-${lead.phone}`}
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

            <p>
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leads