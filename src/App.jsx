
import { useState, useEffect } from 'react'
import './App.css'

// Utility functions
const Utils = {
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },
  
  sanitizeHtml(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
  },
  
  saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
      return false;
    }
  },
  
  loadFromStorage(key, defaultValue = null) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return defaultValue;
    }
  },
  
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
};

// Data Manager
class DataManager {
  constructor() {
    this.storagePrefix = 'crmPro_';
    this.initializeDefaultData();
  }

  initializeDefaultData() {
    if (!this.getClients().length) {
      const defaultClients = [
        'Aarctic', 'Abbott', 'AbbVie', 'AbbVie (AdHoc)', 'Aceleron',
        'Accenture', 'Accord BioPharma', 'Acer', 'Acrerus Pharma',
        'Adaris', 'AdHoc DataFeed 2', 'AdHoc DataFeed 3',
        'AdHoc DataFeed 4', 'AdHoc DataFeed 5'
      ];
      this.saveClients(defaultClients);
    }

    if (!this.getApiCredentials()) {
      this.saveApiCredentials({ username: '', password: '', isConfigured: false });
    }

    if (!this.getClaimsSettings()) {
      this.saveClaimsSettings({
        processingTime: 24,
        autoApprovalThreshold: 1000,
        emailNotifications: true,
        requiredDocuments: ['Medical Records', 'Insurance Verification']
      });
    }
  }

  save(key, data) {
    return Utils.saveToStorage(this.storagePrefix + key, data);
  }

  load(key, defaultValue = null) {
    return Utils.loadFromStorage(this.storagePrefix + key, defaultValue);
  }

  getClients() {
    return this.load('clients', []);
  }

  saveClients(clients) {
    return this.save('clients', clients);
  }

  searchClients(searchTerm) {
    const clients = this.getClients();
    if (!searchTerm) return clients;
    
    const term = searchTerm.toLowerCase();
    return clients.filter(client => 
      client.toLowerCase().includes(term)
    );
  }

  getApiCredentials() {
    return this.load('apiCredentials', { username: '', password: '', isConfigured: false });
  }

  saveApiCredentials(credentials) {
    return this.save('apiCredentials', credentials);
  }

  getClaimsSettings() {
    return this.load('claimsSettings', {
      processingTime: 24,
      autoApprovalThreshold: 1000,
      emailNotifications: true,
      requiredDocuments: []
    });
  }

  saveClaimsSettings(settings) {
    return this.save('claimsSettings', settings);
  }

  getIcons() {
    return this.load('icons', []);
  }

  saveIcons(icons) {
    return this.save('icons', icons);
  }

  addIcon(icon) {
    const icons = this.getIcons();
    icon.id = Utils.generateId();
    icon.createdAt = new Date().toISOString();
    icons.push(icon);
    this.saveIcons(icons);
    return icon;
  }

  removeIcon(id) {
    const icons = this.getIcons();
    const index = icons.findIndex(icon => icon.id === id);
    if (index > -1) {
      icons.splice(index, 1);
      this.saveIcons(icons);
      return true;
    }
    return false;
  }

  getDrugGroups() {
    return this.load('drugGroups', []);
  }

  saveDrugGroups(drugGroups) {
    return this.save('drugGroups', drugGroups);
  }

  addDrugGroup(drugGroup) {
    const drugGroups = this.getDrugGroups();
    drugGroup.id = Utils.generateId();
    drugGroup.createdAt = new Date().toISOString();
    drugGroups.push(drugGroup);
    this.saveDrugGroups(drugGroups);
    return drugGroup;
  }

  getStatuses() {
    return this.load('statuses', []);
  }

  saveStatuses(statuses) {
    return this.save('statuses', statuses);
  }

  addStatus(status) {
    const statuses = this.getStatuses();
    status.id = Utils.generateId();
    status.createdAt = new Date().toISOString();
    statuses.push(status);
    this.saveStatuses(statuses);
    return status;
  }

  getEnrichedData() {
    return this.load('enrichedData', []);
  }

  saveEnrichedData(enrichedData) {
    return this.save('enrichedData', enrichedData);
  }

  addEnrichedData(data) {
    const enrichedData = this.getEnrichedData();
    data.id = Utils.generateId();
    data.createdAt = new Date().toISOString();
    enrichedData.push(data);
    this.saveEnrichedData(enrichedData);
    return data;
  }

  getExclusions() {
    return this.load('exclusions', { type: '', exclusions: '' });
  }

  saveExclusions(exclusions) {
    return this.save('exclusions', exclusions);
  }
}

// Toast Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-exclamation-circle',
    warning: 'fas fa-exclamation-triangle',
    info: 'fas fa-info-circle'
  };

  return (
    <div className={`toast ${type} show`}>
      <div className="toast-content">
        <i className={`toast-icon ${icons[type] || icons.info}`}></i>
        <div className="toast-message">
          <div className="toast-text">{message}</div>
        </div>
        <button className="toast-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

// Modal Component
const Modal = ({ isOpen, title, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal open" onClick={(e) => e.target.classList.contains('modal') && onClose()}>
      <div className="modal-content">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [dataManager] = useState(() => new DataManager());
  const [currentPage, setCurrentPage] = useState('settings');
  const [currentWorkflowStep, setCurrentWorkflowStep] = useState('settings');
  const [currentTab, setCurrentTab] = useState('claims');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to dark mode
  });
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [apiCredentials, setApiCredentials] = useState({});
  const [claimsSettings, setClaimsSettings] = useState({});
  const [icons, setIcons] = useState([]);
  const [drugGroups, setDrugGroups] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [enrichedData, setEnrichedData] = useState([]);
  const [exclusions, setExclusions] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    const filtered = dataManager.searchClients(searchTerm);
    setFilteredClients(filtered);
  }, [searchTerm, clients, dataManager]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const loadInitialData = () => {
    setClients(dataManager.getClients());
    setApiCredentials(dataManager.getApiCredentials());
    setClaimsSettings(dataManager.getClaimsSettings());
    setIcons(dataManager.getIcons());
    setDrugGroups(dataManager.getDrugGroups());
    setStatuses(dataManager.getStatuses());
    setEnrichedData(dataManager.getEnrichedData());
    setExclusions(dataManager.getExclusions());
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const showModal = (title, content) => {
    setModalTitle(title);
    setModalContent(content);
    setModalOpen(true);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    showToast(`Switched to ${!isDarkMode ? 'dark' : 'light'} mode`, 'info');
  };

  const stepPageMap = {
    'clients': 'clients',
    'api-credentials': 'api-credentials',
    'manage-exclusions': 'manage-exclusions',
    'settings': 'settings',
    'icons': 'icons',
    'claims-drug-groups': 'claims-drug-groups',
    'statuses': 'statuses',
    'enriched-data': 'enriched-data'
  };

  const handleWorkflowStep = (stepName) => {
    setCurrentWorkflowStep(stepName);
    const targetPage = stepPageMap[stepName];
    if (targetPage) {
      setCurrentPage(targetPage);
    }
  };

  const handleApiCredentialsSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const credentials = {
      username: formData.get('api-username'),
      password: formData.get('api-password'),
      isConfigured: !!(formData.get('api-username') && formData.get('api-password'))
    };

    if (dataManager.saveApiCredentials(credentials)) {
      setApiCredentials(credentials);
      showToast('API credentials saved successfully', 'success');
    } else {
      showToast('Failed to save API credentials', 'error');
    }
  };

  const handleClaimsSettingsSubmit = () => {
    const settings = {
      ...claimsSettings,
      processingTime: parseInt(claimsSettings.processingTime || 24),
      autoApprovalThreshold: parseInt(claimsSettings.autoApprovalThreshold || 1000),
    };

    if (dataManager.saveClaimsSettings(settings)) {
      showToast('Claims settings saved successfully', 'success');
    } else {
      showToast('Failed to save claims settings', 'error');
    }
  };

  const showAddIconModal = () => {
    const content = (
      <form onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const iconData = {
          fileName: formData.get('fileName'),
          screenReaderText: formData.get('screenReaderText'),
          iconClass: formData.get('iconClass')
        };

        if (dataManager.addIcon(iconData)) {
          setIcons(dataManager.getIcons());
          showToast('Icon added successfully', 'success');
          setModalOpen(false);
        }
      }}>
        <div className="form-group">
          <label htmlFor="icon-filename">File Name:</label>
          <input type="text" id="icon-filename" name="fileName" required />
        </div>
        <div className="form-group">
          <label htmlFor="icon-screen-reader">Screen Reader Text:</label>
          <input type="text" id="icon-screen-reader" name="screenReaderText" required />
        </div>
        <div className="form-group">
          <label htmlFor="icon-class">Icon Class:</label>
          <input type="text" id="icon-class" name="iconClass" placeholder="e.g., fas fa-home" required />
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
          <button type="submit" className="btn btn-primary">Add Icon</button>
        </div>
      </form>
    );
    showModal('Add Icon', content);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="logo">
            <i className="fas fa-chart-line"></i>
            <span>Client Settings</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-menu">
            <span className="menu-item welcome">Welcome, John Doe</span>
            <span className="menu-divider">|</span>
            <a href="#" className="menu-item" onClick={(e) => { e.preventDefault(); showToast('Modules section coming soon', 'info'); }}>Modules</a>
            <span className="menu-divider">|</span>
            <a href="#" className="menu-item" onClick={(e) => { e.preventDefault(); showToast('Preferences section coming soon', 'info'); }}>Preferences</a>
            <span className="menu-divider">|</span>
            <a href="#" className="menu-item" onClick={(e) => { e.preventDefault(); showToast('Help section coming soon', 'info'); }}>Help</a>
            <span className="menu-divider">|</span>
            <a href="#" className="menu-item logout" onClick={(e) => { e.preventDefault(); showToast('Logout functionality coming soon', 'info'); }}>Logout</a>
          </div>
          
          <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}>
            <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          
          <div className="notification-bell">
            <i className="fas fa-bell"></i>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className="sidebar">
        <nav className="sidebar-nav">
          <a href="#" 
             className={`nav-item ${currentPage === 'clients' ? 'active' : ''}`}
             onClick={() => setCurrentPage('clients')}>
            <i className="fas fa-users"></i>
            <span>Client</span>
          </a>
          <div className="nav-dropdown">
            <a href="#" className="nav-item dropdown-toggle">
              <i className="fas fa-question-circle"></i>
              <span>What would you like to do</span>
              <i className="fas fa-chevron-down dropdown-arrow"></i>
            </a>
            <div className="dropdown-menu">
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'create-edit-project' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('create-edit-project')}>
                <i className="fas fa-project-diagram"></i>
                <span>Create/edit a project</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'create-cards' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('create-cards')}>
                <i className="fas fa-id-card"></i>
                <span>Create Cards</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'browse-storefront' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('browse-storefront')}>
                <i className="fas fa-store"></i>
                <span>Browse the storefront</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'order-history' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('order-history')}>
                <i className="fas fa-history"></i>
                <span>View my order history</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'shipping-address' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('shipping-address')}>
                <i className="fas fa-shipping-fast"></i>
                <span>Maintain Shipping Address</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'manage-statement' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('manage-statement')}>
                <i className="fas fa-file-invoice"></i>
                <span>Manage Statement</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'client-settings' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('client-settings')}>
                <i className="fas fa-user-cog"></i>
                <span>Client Settings</span>
              </a>
              <a href="#" 
                 className={`dropdown-item ${currentPage === 'multi-product-cf-tool' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('multi-product-cf-tool')}>
                <i className="fas fa-tools"></i>
                <span>Build multi-product CF Tool</span>
              </a>
            </div>
          </div>
          <a href="#" 
             className={`nav-item ${currentPage === 'project-type' ? 'active' : ''}`}
             onClick={() => setCurrentPage('project-type')}>
            <i className="fas fa-folder-open"></i>
            <span>Project Type</span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {/* Progress Bar Navigation */}
        <div className="progress-nav">
          <div className="progress-header">
            <h3>Setup Progress</h3>
            <span className="progress-percentage">
              {Math.round(((Object.keys({
                'clients': 1, 'api-credentials': 2, 'manage-exclusions': 3, 'settings': 4,
                'icons': 5, 'claims-drug-groups': 6, 'statuses': 7, 'enriched-data': 8
              }).indexOf(currentWorkflowStep) + 1) / 8) * 100)}%
            </span>
          </div>
          
          <div className="progress-bar-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${((Object.keys({
                    'clients': 1, 'api-credentials': 2, 'manage-exclusions': 3, 'settings': 4,
                    'icons': 5, 'claims-drug-groups': 6, 'statuses': 7, 'enriched-data': 8
                  }).indexOf(currentWorkflowStep) + 1) / 8) * 100}%` 
                }}
              />
            </div>
          </div>
          
          <div className="progress-steps">
            {[
              { key: 'clients', label: 'Client', step: 1 },
              { key: 'api-credentials', label: 'API Credentials', step: 2 },
              { key: 'manage-exclusions', label: 'Manage Exclusions', step: 3 },
              { key: 'settings', label: 'Settings', step: 4 },
              { key: 'icons', label: 'Icons', step: 5 },
              { key: 'claims-drug-groups', label: 'Claims Drug Groups', step: 6 },
              { key: 'statuses', label: 'Statuses', step: 7 },
              { key: 'enriched-data', label: 'Enriched Data', step: 8 }
            ].map((step, index) => {
              const stepIndex = Object.keys({
                'clients': 1, 'api-credentials': 2, 'manage-exclusions': 3, 'settings': 4,
                'icons': 5, 'claims-drug-groups': 6, 'statuses': 7, 'enriched-data': 8
              }).indexOf(currentWorkflowStep);
              const isCompleted = index < stepIndex;
              const isActive = step.key === currentWorkflowStep;
              
              return (
                <div key={step.key} className="progress-step-container">
                  <div 
                    className={`progress-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    onClick={() => handleWorkflowStep(step.key)}
                  >
                    <div className="step-circle">
                      {isCompleted ? (
                        <i className="fas fa-check"></i>
                      ) : (
                        <span className="step-number">{step.step}</span>
                      )}
                    </div>
                    {index < 7 && <div className="step-connector" />}
                  </div>
                  <div className="step-label">{step.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Page Content */}
        <div className="page-content">
          {/* Clients Page */}
          {currentPage === 'clients' && (
            <div className="page active">
              <div className="page-header">
                <h1>Client Management</h1>
                <p>Manage your client database</p>
              </div>
              
              <div className="search-bar">
                <input 
                  type="text" 
                  placeholder="Search clients..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fas fa-search"></i>
              </div>

              <div className="client-list">
                {filteredClients.length === 0 ? (
                  <div className="client-item">No clients found</div>
                ) : (
                  filteredClients.map((client, index) => (
                    <div key={index} 
                         className="client-item"
                         onClick={() => showToast(`Selected client: ${client}`, 'info')}>
                      {client}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* API Credentials Page */}
          {currentPage === 'api-credentials' && (
            <div className="page active">
              <div className="page-header">
                <h1>CoverageFinder Credentials</h1>
                <p>Configure your API access credentials</p>
              </div>

              <form className="credentials-form" onSubmit={handleApiCredentialsSubmit}>
                <div className="form-group">
                  <label htmlFor="api-username">API User Name:</label>
                  <input 
                    type="text" 
                    id="api-username" 
                    name="api-username"
                    defaultValue={apiCredentials.username || ''}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="api-password">API Password:</label>
                  <input 
                    type="password" 
                    id="api-password" 
                    name="api-password"
                    defaultValue={apiCredentials.password || ''}
                  />
                </div>

                {!apiCredentials.isConfigured && (
                  <div className="error-message">
                    API credentials are not provided.
                  </div>
                )}

                <button type="submit" className="btn btn-primary">Save</button>
              </form>
            </div>
          )}

          {/* Settings Page */}
          {currentPage === 'settings' && (
            <div className="page active">
              <div className="page-header">
                <h1>Settings</h1>
                <p>Configure your CRM system and integrations</p>
              </div>

              <div className="settings-tabs">
                {['claims', 'drug-groups', 'statuses', 'api-credentials', 'enriched-data'].map(tab => (
                  <button key={tab}
                          className={`tab-btn ${currentTab === tab ? 'active' : ''}`}
                          onClick={() => setCurrentTab(tab)}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
                  </button>
                ))}
              </div>

              <div className="tab-content">
                {currentTab === 'claims' && (
                  <div className="tab-pane active">
                    <div className="settings-section">
                      <div className="section-header">
                        <div>
                          <h2>Claims Configuration</h2>
                          <p>Manage claim processing settings and workflows</p>
                        </div>
                        <button className="btn btn-primary">
                          <i className="fas fa-plus"></i> Add Claim Type
                        </button>
                      </div>

                      <div className="claims-config">
                        <div className="config-row">
                          <div className="config-item">
                            <label>Default Processing Time</label>
                            <select 
                              value={claimsSettings.processingTime || 24}
                              onChange={(e) => setClaimsSettings({...claimsSettings, processingTime: e.target.value})}>
                              <option value="24">24 hours</option>
                              <option value="48">48 hours</option>
                              <option value="72">72 hours</option>
                            </select>
                          </div>

                          <div className="config-item">
                            <label>Auto-approval Threshold</label>
                            <input 
                              type="number" 
                              value={claimsSettings.autoApprovalThreshold || 1000} 
                              min="0"
                              onChange={(e) => setClaimsSettings({...claimsSettings, autoApprovalThreshold: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="config-row">
                          <div className="config-item">
                            <label>
                              <input 
                                type="checkbox" 
                                checked={claimsSettings.emailNotifications || false}
                                onChange={(e) => setClaimsSettings({...claimsSettings, emailNotifications: e.target.checked})}
                              />
                              Send email notifications for claim updates
                            </label>
                          </div>
                        </div>

                        <div className="form-actions">
                          <button type="button" className="btn btn-secondary">Reset</button>
                          <button type="button" className="btn btn-primary" onClick={handleClaimsSettingsSubmit}>
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Icons Page */}
          {currentPage === 'icons' && (
            <div className="page active">
              <div className="page-header">
                <h1>Icon Management</h1>
                <p>Upload and manage system icons</p>
                <button className="btn btn-primary" onClick={showAddIconModal}>
                  <i className="fas fa-plus"></i> Add Icons
                </button>
              </div>

              <div className="data-table">
                <table>
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>Screen Reader Text</th>
                      <th>Icon</th>
                      <th>Edit/Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {icons.length === 0 ? (
                      <tr className="empty-state">
                        <td colSpan="4">No items to display</td>
                      </tr>
                    ) : (
                      icons.map(icon => (
                        <tr key={icon.id}>
                          <td>{icon.fileName}</td>
                          <td>{icon.screenReaderText}</td>
                          <td><i className={icon.iconClass}></i></td>
                          <td>
                            <div className="action-buttons">
                              <button className="action-btn edit">
                                <i className="fas fa-edit"></i>
                              </button>
                              <button className="action-btn delete" 
                                      onClick={() => {
                                        if (confirm('Are you sure you want to delete this icon?')) {
                                          dataManager.removeIcon(icon.id);
                                          setIcons(dataManager.getIcons());
                                          showToast('Icon deleted successfully', 'success');
                                        }
                                      }}>
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Add other pages as needed */}
        </div>
      </main>

      {/* Modal */}
      <Modal 
        isOpen={modalOpen}
        title={modalTitle}
        onClose={() => setModalOpen(false)}
      >
        {modalContent}
      </Modal>

      {/* Toast */}
      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
