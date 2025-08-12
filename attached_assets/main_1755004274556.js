// Main application logic for CRM Pro

class CRMApp {
    constructor() {
        this.currentPage = 'settings';
        this.currentWorkflowStep = 'settings';
        this.currentTab = 'claims';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadInitialData();
        this.showPage(this.currentPage);
        this.updateWorkflowStep(this.currentWorkflowStep);
    }

    bindEvents() {
        // Navigation events
        this.bindNavigationEvents();
        
        // Workflow events
        this.bindWorkflowEvents();
        
        // Page-specific events
        this.bindPageEvents();
        
        // Modal events
        this.bindModalEvents();
        
        // Form events
        this.bindFormEvents();
    }

    bindNavigationEvents() {
        // Sidebar navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                this.showPage(page);
                this.updateActiveNavItem(item);
            });
        });

        // Settings tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = btn.getAttribute('data-tab');
                this.showTab(tab);
                this.updateActiveTab(btn);
            });
        });
    }

    bindWorkflowEvents() {
        document.querySelectorAll('.workflow-step').forEach(step => {
            step.addEventListener('click', (e) => {
                e.preventDefault();
                const stepName = step.getAttribute('data-step');
                this.updateWorkflowStep(stepName);
                
                // Map workflow steps to pages
                const stepPageMap = {
                    'amazon-health': 'clients',
                    'api-credentials': 'api-credentials',
                    'manage-exclusions': 'manage-exclusions',
                    'settings': 'settings',
                    'icons': 'icons',
                    'claims-drug-groups': 'claims-drug-groups',
                    'statuses': 'statuses',
                    'enriched-data': 'enriched-data'
                };
                
                const targetPage = stepPageMap[stepName];
                if (targetPage) {
                    this.showPage(targetPage);
                }
            });
        });
    }

    bindPageEvents() {
        // Client search
        const clientSearch = document.getElementById('client-search');
        if (clientSearch) {
            clientSearch.addEventListener('input', Utils.debounce((e) => {
                this.filterClients(e.target.value);
            }, 300));
        }

        // Add buttons
        this.bindAddButtonEvents();
        
        // Form submissions
        this.bindFormSubmissions();
    }

    bindAddButtonEvents() {
        // Add Claim Type
        const addClaimTypeBtn = document.getElementById('add-claim-type');
        if (addClaimTypeBtn) {
            addClaimTypeBtn.addEventListener('click', () => {
                this.showAddClaimTypeModal();
            });
        }

        // Add Icon
        const addIconBtn = document.getElementById('add-icon');
        if (addIconBtn) {
            addIconBtn.addEventListener('click', () => {
                this.showAddIconModal();
            });
        }

        // Add Drug Group
        const addDrugGroupBtn = document.getElementById('add-drug-group');
        if (addDrugGroupBtn) {
            addDrugGroupBtn.addEventListener('click', () => {
                this.showAddDrugGroupModal();
            });
        }

        // Add Status Record
        const addNewRecordBtn = document.getElementById('add-new-record');
        if (addNewRecordBtn) {
            addNewRecordBtn.addEventListener('click', () => {
                this.showAddStatusModal();
            });
        }

        // Add Enriched Data
        const addEnrichedDataBtn = document.getElementById('add-enriched-data');
        if (addEnrichedDataBtn) {
            addEnrichedDataBtn.addEventListener('click', () => {
                this.showAddEnrichedDataModal();
            });
        }
    }

    bindModalEvents() {
        const modal = document.getElementById('modal');
        const modalClose = document.getElementById('modal-close');

        // Close modal events
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                Utils.hideModal();
            });
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    Utils.hideModal();
                }
            });
        }

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
                Utils.hideModal();
            }
        });
    }

    bindFormEvents() {
        // API Credentials form
        const credentialsForm = document.querySelector('.credentials-form');
        if (credentialsForm) {
            credentialsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveApiCredentials(credentialsForm);
            });
        }

        // Status form
        const statusForm = document.querySelector('.status-form');
        if (statusForm) {
            statusForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveStatus(statusForm);
            });
        }

        // Claims settings
        const saveChangesBtn = document.querySelector('.form-actions .btn-primary');
        if (saveChangesBtn) {
            saveChangesBtn.addEventListener('click', () => {
                this.saveClaimsSettings();
            });
        }

        const resetBtn = document.querySelector('.form-actions .btn-secondary');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetClaimsSettings();
            });
        }
    }

    bindFormSubmissions() {
        // Handle dynamic form submissions in modals
        document.addEventListener('submit', (e) => {
            if (e.target.closest('.modal')) {
                e.preventDefault();
                this.handleModalFormSubmission(e.target);
            }
        });
    }

    loadInitialData() {
        this.loadClients();
        this.loadApiCredentials();
        this.loadClaimsSettings();
        this.loadExclusions();
        this.loadIcons();
        this.loadDrugGroups();
        this.loadStatuses();
        this.loadEnrichedData();
    }

    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageName;
        }

        // Load page-specific data
        this.loadPageData(pageName);
    }

    showTab(tabName) {
        // Hide all tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });

        // Show target tab
        const targetTab = document.getElementById(`${tabName}-tab`);
        if (targetTab) {
            targetTab.classList.add('active');
            this.currentTab = tabName;
        }
    }

    updateActiveNavItem(activeItem) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }

    updateActiveTab(activeTab) {
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.classList.remove('active');
        });
        activeTab.classList.add('active');
    }

    updateWorkflowStep(stepName) {
        document.querySelectorAll('.workflow-step').forEach(step => {
            step.classList.remove('active');
        });

        const targetStep = document.querySelector(`[data-step="${stepName}"]`);
        if (targetStep) {
            targetStep.classList.add('active');
            this.currentWorkflowStep = stepName;
        }
    }

    loadPageData(pageName) {
        switch (pageName) {
            case 'clients':
                this.loadClients();
                break;
            case 'icons':
                this.loadIcons();
                break;
            case 'claims-drug-groups':
                this.loadDrugGroups();
                break;
            case 'statuses':
                this.loadStatuses();
                break;
            case 'enriched-data':
                this.loadEnrichedData();
                break;
        }
    }

    // Client methods
    loadClients() {
        const clientList = document.getElementById('client-list');
        if (!clientList) return;

        const clients = dataManager.getClients();
        clientList.innerHTML = '';

        if (clients.length === 0) {
            clientList.innerHTML = '<div class="client-item">No clients found</div>';
            return;
        }

        clients.forEach(client => {
            const clientElement = document.createElement('div');
            clientElement.className = 'client-item';
            clientElement.textContent = client;
            clientElement.addEventListener('click', () => {
                Utils.showToast(`Selected client: ${client}`, 'info');
            });
            clientList.appendChild(clientElement);
        });
    }

    filterClients(searchTerm) {
        const clientList = document.getElementById('client-list');
        if (!clientList) return;

        const filteredClients = dataManager.searchClients(searchTerm);
        clientList.innerHTML = '';

        if (filteredClients.length === 0) {
            clientList.innerHTML = '<div class="client-item">No clients found</div>';
            return;
        }

        filteredClients.forEach(client => {
            const clientElement = document.createElement('div');
            clientElement.className = 'client-item';
            clientElement.textContent = client;
            clientElement.addEventListener('click', () => {
                Utils.showToast(`Selected client: ${client}`, 'info');
            });
            clientList.appendChild(clientElement);
        });
    }

    // API Credentials methods
    loadApiCredentials() {
        const credentials = dataManager.getApiCredentials();
        const usernameField = document.getElementById('api-username');
        const passwordField = document.getElementById('api-password');
        const errorMessage = document.getElementById('credentials-error');

        if (usernameField) usernameField.value = credentials.username || '';
        if (passwordField) passwordField.value = credentials.password || '';
        
        if (errorMessage) {
            errorMessage.style.display = credentials.isConfigured ? 'none' : 'block';
        }
    }

    saveApiCredentials(form) {
        const formData = Utils.formToObject(form);
        const credentials = {
            username: formData['api-username'] || '',
            password: formData['api-password'] || '',
            isConfigured: !!(formData['api-username'] && formData['api-password'])
        };

        if (dataManager.saveApiCredentials(credentials)) {
            Utils.showToast('API credentials saved successfully', 'success');
            this.loadApiCredentials();
        } else {
            Utils.showToast('Failed to save API credentials', 'error');
        }
    }

    // Claims Settings methods
    loadClaimsSettings() {
        const settings = dataManager.getClaimsSettings();
        
        const processingTimeSelect = document.getElementById('processing-time');
        const thresholdInput = document.getElementById('threshold');
        const emailNotificationsCheckbox = document.getElementById('email-notifications');

        if (processingTimeSelect) processingTimeSelect.value = settings.processingTime || 24;
        if (thresholdInput) thresholdInput.value = settings.autoApprovalThreshold || 1000;
        if (emailNotificationsCheckbox) emailNotificationsCheckbox.checked = settings.emailNotifications;

        this.loadRequiredDocuments(settings.requiredDocuments || []);
    }

    loadRequiredDocuments(documents) {
        const docList = document.querySelector('.documentation-list');
        if (!docList) return;

        docList.innerHTML = '';
        documents.forEach(doc => {
            const docItem = document.createElement('div');
            docItem.className = 'doc-item';
            docItem.innerHTML = `
                <span>${Utils.sanitizeHtml(doc)}</span>
                <button class="btn-remove" onclick="app.removeRequiredDocument('${doc}')">
                    <i class="fas fa-times"></i>
                </button>
            `;
            docList.appendChild(docItem);
        });
    }

    removeRequiredDocument(docName) {
        const settings = dataManager.getClaimsSettings();
        const index = settings.requiredDocuments.indexOf(docName);
        
        if (index > -1) {
            settings.requiredDocuments.splice(index, 1);
            dataManager.saveClaimsSettings(settings);
            this.loadRequiredDocuments(settings.requiredDocuments);
            Utils.showToast(`Removed ${docName} from required documents`, 'success');
        }
    }

    saveClaimsSettings() {
        const processingTime = document.getElementById('processing-time')?.value || 24;
        const threshold = document.getElementById('threshold')?.value || 1000;
        const emailNotifications = document.getElementById('email-notifications')?.checked || false;
        
        const currentSettings = dataManager.getClaimsSettings();
        const settings = {
            processingTime: parseInt(processingTime),
            autoApprovalThreshold: parseInt(threshold),
            emailNotifications,
            requiredDocuments: currentSettings.requiredDocuments || []
        };

        if (dataManager.saveClaimsSettings(settings)) {
            Utils.showToast('Claims settings saved successfully', 'success');
        } else {
            Utils.showToast('Failed to save claims settings', 'error');
        }
    }

    resetClaimsSettings() {
        const defaultSettings = {
            processingTime: 24,
            autoApprovalThreshold: 1000,
            emailNotifications: true,
            requiredDocuments: ['Medical Records', 'Insurance Verification']
        };

        if (dataManager.saveClaimsSettings(defaultSettings)) {
            this.loadClaimsSettings();
            Utils.showToast('Claims settings reset to defaults', 'success');
        }
    }

    // Exclusions methods
    loadExclusions() {
        const exclusions = dataManager.getExclusions();
        const typeSelect = document.getElementById('exclusion-type');
        const exclusionsTextarea = document.getElementById('client-exclusions');

        if (typeSelect) typeSelect.value = exclusions.type || '';
        if (exclusionsTextarea) exclusionsTextarea.value = exclusions.exclusions || '';
    }

    // Icons methods
    loadIcons() {
        const tableBody = document.getElementById('icons-table-body');
        if (!tableBody) return;

        const icons = dataManager.getIcons();
        tableBody.innerHTML = '';

        if (icons.length === 0) {
            tableBody.innerHTML = '<tr class="empty-state"><td colspan="4">No items to display</td></tr>';
            return;
        }

        icons.forEach(icon => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${Utils.sanitizeHtml(icon.fileName)}</td>
                <td>${Utils.sanitizeHtml(icon.screenReaderText)}</td>
                <td>
                    <i class="${Utils.sanitizeHtml(icon.iconClass)}"></i>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="app.editIcon('${icon.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.deleteIcon('${icon.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showAddIconModal() {
        const modalContent = `
            <form id="icon-form">
                <div class="form-group">
                    <label for="icon-filename">File Name:</label>
                    <input type="text" id="icon-filename" name="fileName" required>
                </div>
                <div class="form-group">
                    <label for="icon-screen-reader">Screen Reader Text:</label>
                    <input type="text" id="icon-screen-reader" name="screenReaderText" required>
                </div>
                <div class="form-group">
                    <label for="icon-class">Icon Class:</label>
                    <input type="text" id="icon-class" name="iconClass" placeholder="e.g., fas fa-home" required>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Icon</button>
                </div>
            </form>
        `;
        Utils.showModal('Add Icon', modalContent);
    }

    editIcon(id) {
        const icons = dataManager.getIcons();
        const icon = icons.find(i => i.id === id);
        if (!icon) return;

        const modalContent = `
            <form id="icon-form" data-id="${id}">
                <div class="form-group">
                    <label for="icon-filename">File Name:</label>
                    <input type="text" id="icon-filename" name="fileName" value="${Utils.sanitizeHtml(icon.fileName)}" required>
                </div>
                <div class="form-group">
                    <label for="icon-screen-reader">Screen Reader Text:</label>
                    <input type="text" id="icon-screen-reader" name="screenReaderText" value="${Utils.sanitizeHtml(icon.screenReaderText)}" required>
                </div>
                <div class="form-group">
                    <label for="icon-class">Icon Class:</label>
                    <input type="text" id="icon-class" name="iconClass" value="${Utils.sanitizeHtml(icon.iconClass)}" required>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Icon</button>
                </div>
            </form>
        `;
        Utils.showModal('Edit Icon', modalContent);
    }

    deleteIcon(id) {
        if (confirm('Are you sure you want to delete this icon?')) {
            if (dataManager.removeIcon(id)) {
                this.loadIcons();
                Utils.showToast('Icon deleted successfully', 'success');
            } else {
                Utils.showToast('Failed to delete icon', 'error');
            }
        }
    }

    // Drug Groups methods
    loadDrugGroups() {
        const tableBody = document.getElementById('drug-groups-table-body');
        if (!tableBody) return;

        const drugGroups = dataManager.getDrugGroups();
        tableBody.innerHTML = '';

        if (drugGroups.length === 0) {
            tableBody.innerHTML = '<tr class="empty-state"><td colspan="5">No items to display</td></tr>';
            return;
        }

        drugGroups.forEach(group => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${Utils.sanitizeHtml(group.name)}</td>
                <td>
                    <span class="status-badge ${group.enabled ? 'active' : 'inactive'}">
                        ${group.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                </td>
                <td>${Utils.sanitizeHtml(group.sourceId)}</td>
                <td>${Utils.sanitizeHtml(group.includedProducts)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="app.editDrugGroup('${group.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.deleteDrugGroup('${group.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showAddDrugGroupModal() {
        const modalContent = `
            <form id="drug-group-form">
                <div class="form-group">
                    <label for="group-name">Claims/Drug/Group Name:</label>
                    <input type="text" id="group-name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="group-enabled">Group Enabled:</label>
                    <select id="group-enabled" name="enabled">
                        <option value="true">Enabled</option>
                        <option value="false">Disabled</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="group-source-id">Source ID:</label>
                    <input type="text" id="group-source-id" name="sourceId" required>
                </div>
                <div class="form-group">
                    <label for="group-products">Included Product NDC(s):</label>
                    <textarea id="group-products" name="includedProducts" rows="4"></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Drug Group</button>
                </div>
            </form>
        `;
        Utils.showModal('Add Drug Group', modalContent);
    }

    editDrugGroup(id) {
        const drugGroups = dataManager.getDrugGroups();
        const group = drugGroups.find(g => g.id === id);
        if (!group) return;

        const modalContent = `
            <form id="drug-group-form" data-id="${id}">
                <div class="form-group">
                    <label for="group-name">Claims/Drug/Group Name:</label>
                    <input type="text" id="group-name" name="name" value="${Utils.sanitizeHtml(group.name)}" required>
                </div>
                <div class="form-group">
                    <label for="group-enabled">Group Enabled:</label>
                    <select id="group-enabled" name="enabled">
                        <option value="true" ${group.enabled ? 'selected' : ''}>Enabled</option>
                        <option value="false" ${!group.enabled ? 'selected' : ''}>Disabled</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="group-source-id">Source ID:</label>
                    <input type="text" id="group-source-id" name="sourceId" value="${Utils.sanitizeHtml(group.sourceId)}" required>
                </div>
                <div class="form-group">
                    <label for="group-products">Included Product NDC(s):</label>
                    <textarea id="group-products" name="includedProducts" rows="4">${Utils.sanitizeHtml(group.includedProducts)}</textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Drug Group</button>
                </div>
            </form>
        `;
        Utils.showModal('Edit Drug Group', modalContent);
    }

    deleteDrugGroup(id) {
        if (confirm('Are you sure you want to delete this drug group?')) {
            if (dataManager.removeDrugGroup(id)) {
                this.loadDrugGroups();
                Utils.showToast('Drug group deleted successfully', 'success');
            } else {
                Utils.showToast('Failed to delete drug group', 'error');
            }
        }
    }

    // Status methods
    loadStatuses() {
        const tableBody = document.getElementById('status-table-body');
        if (!tableBody) return;

        const statuses = dataManager.getStatuses();
        tableBody.innerHTML = '';

        if (statuses.length === 0) {
            tableBody.innerHTML = '<tr class="empty-state"><td colspan="3">No statuses configured</td></tr>';
            return;
        }

        statuses.forEach(status => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${Utils.sanitizeHtml(status.name)}</td>
                <td>
                    <span class="status-badge" style="background-color: ${status.color}20; color: ${status.color};">
                        ${Utils.sanitizeHtml(status.abbreviation)}
                    </span>
                </td>
                <td>${status.sortOrder || 0}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    saveStatus(form) {
        const formData = Utils.formToObject(form);
        const status = {
            name: formData['status-name'],
            abbreviation: formData['status-abbreviation'],
            color: '#' + Math.floor(Math.random()*16777215).toString(16), // Random color
            sortOrder: dataManager.getStatuses().length + 1
        };

        if (dataManager.addStatus(status)) {
            form.reset();
            this.loadStatuses();
            Utils.showToast('Status added successfully', 'success');
        } else {
            Utils.showToast('Failed to add status', 'error');
        }
    }

    showAddStatusModal() {
        const modalContent = `
            <form id="status-form">
                <div class="form-group">
                    <label for="modal-status-name">Display Status Name:</label>
                    <input type="text" id="modal-status-name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="modal-status-abbreviation">Abbreviation:</label>
                    <input type="text" id="modal-status-abbreviation" name="abbreviation" required>
                </div>
                <div class="form-group">
                    <label for="modal-status-color">Color:</label>
                    <input type="color" id="modal-status-color" name="color" value="#4F46E5">
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Status</button>
                </div>
            </form>
        `;
        Utils.showModal('Add Status', modalContent);
    }

    // Enriched Data methods
    loadEnrichedData() {
        const tableBody = document.getElementById('enriched-data-table-body');
        if (!tableBody) return;

        const enrichedData = dataManager.getEnrichedData();
        tableBody.innerHTML = '';

        if (enrichedData.length === 0) {
            tableBody.innerHTML = '<tr class="empty-state"><td colspan="3">No items to display</td></tr>';
            return;
        }

        enrichedData.forEach(data => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${Utils.sanitizeHtml(data.name)}</td>
                <td>${Utils.sanitizeHtml(data.fileName)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="app.editEnrichedData('${data.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.deleteEnrichedData('${data.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showAddEnrichedDataModal() {
        const modalContent = `
            <form id="enriched-data-form">
                <div class="form-group">
                    <label for="enriched-name">Name:</label>
                    <input type="text" id="enriched-name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="enriched-filename">File Name:</label>
                    <input type="text" id="enriched-filename" name="fileName" required>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Data</button>
                </div>
            </form>
        `;
        Utils.showModal('Add Enriched Data', modalContent);
    }

    editEnrichedData(id) {
        const enrichedData = dataManager.getEnrichedData();
        const data = enrichedData.find(d => d.id === id);
        if (!data) return;

        const modalContent = `
            <form id="enriched-data-form" data-id="${id}">
                <div class="form-group">
                    <label for="enriched-name">Name:</label>
                    <input type="text" id="enriched-name" name="name" value="${Utils.sanitizeHtml(data.name)}" required>
                </div>
                <div class="form-group">
                    <label for="enriched-filename">File Name:</label>
                    <input type="text" id="enriched-filename" name="fileName" value="${Utils.sanitizeHtml(data.fileName)}" required>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Data</button>
                </div>
            </form>
        `;
        Utils.showModal('Edit Enriched Data', modalContent);
    }

    deleteEnrichedData(id) {
        if (confirm('Are you sure you want to delete this enriched data record?')) {
            if (dataManager.removeEnrichedData(id)) {
                this.loadEnrichedData();
                Utils.showToast('Enriched data deleted successfully', 'success');
            } else {
                Utils.showToast('Failed to delete enriched data', 'error');
            }
        }
    }

    // Modal form submission handler
    handleModalFormSubmission(form) {
        Utils.showLoading();
        
        setTimeout(() => {
            try {
                const formData = Utils.formToObject(form);
                const formId = form.id;
                const itemId = form.getAttribute('data-id');

                switch (formId) {
                    case 'icon-form':
                        this.handleIconFormSubmission(formData, itemId);
                        break;
                    case 'drug-group-form':
                        this.handleDrugGroupFormSubmission(formData, itemId);
                        break;
                    case 'status-form':
                        this.handleStatusFormSubmission(formData, itemId);
                        break;
                    case 'enriched-data-form':
                        this.handleEnrichedDataFormSubmission(formData, itemId);
                        break;
                }
                
                Utils.hideModal();
            } catch (error) {
                Utils.showToast('An error occurred while saving', 'error');
            } finally {
                Utils.hideLoading();
            }
        }, 500);
    }

    handleIconFormSubmission(formData, itemId) {
        const iconData = {
            fileName: formData.fileName,
            screenReaderText: formData.screenReaderText,
            iconClass: formData.iconClass
        };

        if (itemId) {
            // Update existing icon
            if (dataManager.updateIcon(itemId, iconData)) {
                Utils.showToast('Icon updated successfully', 'success');
                this.loadIcons();
            } else {
                Utils.showToast('Failed to update icon', 'error');
            }
        } else {
            // Add new icon
            if (dataManager.addIcon(iconData)) {
                Utils.showToast('Icon added successfully', 'success');
                this.loadIcons();
            } else {
                Utils.showToast('Failed to add icon', 'error');
            }
        }
    }

    handleDrugGroupFormSubmission(formData, itemId) {
        const groupData = {
            name: formData.name,
            enabled: formData.enabled === 'true',
            sourceId: formData.sourceId,
            includedProducts: formData.includedProducts
        };

        if (itemId) {
            // Update existing drug group
            if (dataManager.updateDrugGroup(itemId, groupData)) {
                Utils.showToast('Drug group updated successfully', 'success');
                this.loadDrugGroups();
            } else {
                Utils.showToast('Failed to update drug group', 'error');
            }
        } else {
            // Add new drug group
            if (dataManager.addDrugGroup(groupData)) {
                Utils.showToast('Drug group added successfully', 'success');
                this.loadDrugGroups();
            } else {
                Utils.showToast('Failed to add drug group', 'error');
            }
        }
    }

    handleStatusFormSubmission(formData, itemId) {
        const statusData = {
            name: formData.name,
            abbreviation: formData.abbreviation,
            color: formData.color || '#4F46E5',
            sortOrder: dataManager.getStatuses().length + 1
        };

        if (dataManager.addStatus(statusData)) {
            Utils.showToast('Status added successfully', 'success');
            this.loadStatuses();
        } else {
            Utils.showToast('Failed to add status', 'error');
        }
    }

    handleEnrichedDataFormSubmission(formData, itemId) {
        const enrichedData = {
            name: formData.name,
            fileName: formData.fileName
        };

        if (itemId) {
            // Update existing enriched data
            if (dataManager.updateEnrichedData(itemId, enrichedData)) {
                Utils.showToast('Enriched data updated successfully', 'success');
                this.loadEnrichedData();
            } else {
                Utils.showToast('Failed to update enriched data', 'error');
            }
        } else {
            // Add new enriched data
            if (dataManager.addEnrichedData(enrichedData)) {
                Utils.showToast('Enriched data added successfully', 'success');
                this.loadEnrichedData();
            } else {
                Utils.showToast('Failed to add enriched data', 'error');
            }
        }
    }

    showAddClaimTypeModal() {
        const modalContent = `
            <form id="claim-type-form">
                <div class="form-group">
                    <label for="claim-type-name">Claim Type Name:</label>
                    <input type="text" id="claim-type-name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="claim-type-description">Description:</label>
                    <textarea id="claim-type-description" name="description" rows="4"></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="Utils.hideModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Claim Type</button>
                </div>
            </form>
        `;
        Utils.showModal('Add Claim Type', modalContent);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CRMApp();
});
