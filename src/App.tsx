import { useMemo, useState } from 'react'
import './App.css'

interface TabDefinition {
  id: string
  label: string
  description: string
  body: JSX.Element
}

const App = (): JSX.Element => {
  const tabs = useMemo<TabDefinition[]>(() => [
    {
      id: 'dashboard',
      label: 'Dashboard',
      description: 'Key metrics and quick project insights.',
      body: (
        <section>
          <h2>Welcome to Facebase</h2>
          <p>
            Keep track of your community stats, upcoming events, and recent activity all
            in one place. Customize this area with widgets that matter the most to your
            team.
          </p>
        </section>
      )
    },
    {
      id: 'profiles',
      label: 'Profiles',
      description: 'Manage member profiles and permissions.',
      body: (
        <section>
          <h2>Member Profiles</h2>
          <p>
            Browse the list of members, update their contact information, and control
            access permissions. Integrate with your backend directory service to keep
            everything synchronized.
          </p>
        </section>
      )
    },
    {
      id: 'media',
      label: 'Media Library',
      description: 'Upload, catalog, and share your assets.',
      body: (
        <section>
          <h2>Media Library</h2>
          <p>
            Organize all visual assets with tagging, search, and curated collections.
            Drag and drop files to upload or connect cloud storage for automatic
            ingestion.
          </p>
        </section>
      )
    },
    {
      id: 'settings',
      label: 'Settings',
      description: 'Configure branding, integrations, and notifications.',
      body: (
        <section>
          <h2>Workspace Settings</h2>
          <p>
            Update organization branding, connect integrations, and fine-tune your
            notification preferences. Changes are saved instantly so your team stays in
            sync.
          </p>
        </section>
      )
    }
  ], [])

  const [activeTab, setActiveTab] = useState<string>(tabs[0].id)

  const currentTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0]

  return (
    <div className="App">
      <header className="App__header">
        <div className="App__brand">
          <div className="App__logo" aria-hidden="true">
            FB
          </div>
          <div>
            <h1>Facebase</h1>
            <p>Your hub for community storytelling</p>
          </div>
        </div>
      </header>

      <main className="App__main">
        <nav className="Tabs" aria-label="Primary">
          <ul role="tablist">
            {tabs.map((tab) => (
              <li key={tab.id} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  className={activeTab === tab.id ? 'Tabs__tab Tabs__tab--active' : 'Tabs__tab'}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="Tabs__label">{tab.label}</span>
                  <span className="Tabs__description">{tab.description}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section
          role="tabpanel"
          id={`panel-${currentTab.id}`}
          aria-labelledby={`tab-${currentTab.id}`}
          className="Tabs__panel"
        >
          {currentTab.body}
        </section>
      </main>

      <footer className="App__footer">
        <small>© {new Date().getFullYear()} Facebase. Crafted for community builders.</small>
      </footer>
    </div>
  )
}

export default App
