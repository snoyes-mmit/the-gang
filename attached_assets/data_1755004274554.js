// Data management for CRM Pro application

class DataManager {
    constructor() {
        this.storagePrefix = 'crmPro_';
        this.init();
    }

    init() {
        // Initialize default data if not exists
        this.initializeDefaultData();
    }

    initializeDefaultData() {
        // Initialize clients data
        if (!this.getClients().length) {
            const defaultClients = [
                'Aarctic', 'Abbott', 'AbbVie', 'AbbVie (AdHoc)', 'Aceleron',
                'Accenture', 'Accord BioPharma', 'Acer', 'Acrerus Pharma',
                'Adaris', 'AdHoc DataFeed 2', 'AdHoc DataFeed 3',
                'AdHoc DataFeed 4', 'AdHoc DataFeed 5'
            ];
            this.saveClients(defaultClients);
        }

        // Initialize empty arrays for other data types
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

    // Generic storage methods
    save(key, data) {
        return Utils.saveToStorage(this.storagePrefix + key, data);
    }

    load(key, defaultValue = null) {
        return Utils.loadFromStorage(this.storagePrefix + key, defaultValue);
    }

    // Client methods
    getClients() {
        return this.load('clients', []);
    }

    saveClients(clients) {
        return this.save('clients', clients);
    }

    addClient(clientName) {
        const clients = this.getClients();
        if (!clients.includes(clientName)) {
            clients.push(clientName);
            clients.sort();
            this.saveClients(clients);
            return true;
        }
        return false;
    }

    removeClient(clientName) {
        const clients = this.getClients();
        const index = clients.indexOf(clientName);
        if (index > -1) {
            clients.splice(index, 1);
            this.saveClients(clients);
            return true;
        }
        return false;
    }

    // API Credentials methods
    getApiCredentials() {
        return this.load('apiCredentials', { username: '', password: '', isConfigured: false });
    }

    saveApiCredentials(credentials) {
        return this.save('apiCredentials', credentials);
    }

    // Claims Settings methods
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

    // Icons methods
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

    updateIcon(id, updatedIcon) {
        const icons = this.getIcons();
        const index = icons.findIndex(icon => icon.id === id);
        if (index > -1) {
            icons[index] = { ...icons[index], ...updatedIcon, updatedAt: new Date().toISOString() };
            this.saveIcons(icons);
            return icons[index];
        }
        return null;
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

    // Drug Groups methods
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

    updateDrugGroup(id, updatedGroup) {
        const drugGroups = this.getDrugGroups();
        const index = drugGroups.findIndex(group => group.id === id);
        if (index > -1) {
            drugGroups[index] = { ...drugGroups[index], ...updatedGroup, updatedAt: new Date().toISOString() };
            this.saveDrugGroups(drugGroups);
            return drugGroups[index];
        }
        return null;
    }

    removeDrugGroup(id) {
        const drugGroups = this.getDrugGroups();
        const index = drugGroups.findIndex(group => group.id === id);
        if (index > -1) {
            drugGroups.splice(index, 1);
            this.saveDrugGroups(drugGroups);
            return true;
        }
        return false;
    }

    // Statuses methods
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

    updateStatus(id, updatedStatus) {
        const statuses = this.getStatuses();
        const index = statuses.findIndex(status => status.id === id);
        if (index > -1) {
            statuses[index] = { ...statuses[index], ...updatedStatus, updatedAt: new Date().toISOString() };
            this.saveStatuses(statuses);
            return statuses[index];
        }
        return null;
    }

    removeStatus(id) {
        const statuses = this.getStatuses();
        const index = statuses.findIndex(status => status.id === id);
        if (index > -1) {
            statuses.splice(index, 1);
            this.saveStatuses(statuses);
            return true;
        }
        return false;
    }

    // Enriched Data methods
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

    updateEnrichedData(id, updatedData) {
        const enrichedData = this.getEnrichedData();
        const index = enrichedData.findIndex(data => data.id === id);
        if (index > -1) {
            enrichedData[index] = { ...enrichedData[index], ...updatedData, updatedAt: new Date().toISOString() };
            this.saveEnrichedData(enrichedData);
            return enrichedData[index];
        }
        return null;
    }

    removeEnrichedData(id) {
        const enrichedData = this.getEnrichedData();
        const index = enrichedData.findIndex(data => data.id === id);
        if (index > -1) {
            enrichedData.splice(index, 1);
            this.saveEnrichedData(enrichedData);
            return true;
        }
        return false;
    }

    // Exclusions methods
    getExclusions() {
        return this.load('exclusions', { type: '', exclusions: '' });
    }

    saveExclusions(exclusions) {
        return this.save('exclusions', exclusions);
    }

    // Search methods
    searchClients(searchTerm) {
        const clients = this.getClients();
        if (!searchTerm) return clients;
        
        const term = searchTerm.toLowerCase();
        return clients.filter(client => 
            client.toLowerCase().includes(term)
        );
    }

    // Export/Import methods
    exportData() {
        const data = {
            clients: this.getClients(),
            apiCredentials: this.getApiCredentials(),
            claimsSettings: this.getClaimsSettings(),
            icons: this.getIcons(),
            drugGroups: this.getDrugGroups(),
            statuses: this.getStatuses(),
            enrichedData: this.getEnrichedData(),
            exclusions: this.getExclusions(),
            exportDate: new Date().toISOString()
        };
        return data;
    }

    importData(data) {
        try {
            if (data.clients) this.saveClients(data.clients);
            if (data.apiCredentials) this.saveApiCredentials(data.apiCredentials);
            if (data.claimsSettings) this.saveClaimsSettings(data.claimsSettings);
            if (data.icons) this.saveIcons(data.icons);
            if (data.drugGroups) this.saveDrugGroups(data.drugGroups);
            if (data.statuses) this.saveStatuses(data.statuses);
            if (data.enrichedData) this.saveEnrichedData(data.enrichedData);
            if (data.exclusions) this.saveExclusions(data.exclusions);
            return true;
        } catch (error) {
            console.error('Failed to import data:', error);
            return false;
        }
    }

    // Clear all data
    clearAllData() {
        const keys = [
            'clients', 'apiCredentials', 'claimsSettings', 'icons',
            'drugGroups', 'statuses', 'enrichedData', 'exclusions'
        ];
        
        keys.forEach(key => {
            localStorage.removeItem(this.storagePrefix + key);
        });
        
        this.initializeDefaultData();
    }
}

// Create global instance
window.dataManager = new DataManager();
