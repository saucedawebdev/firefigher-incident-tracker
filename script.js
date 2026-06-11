const incidentType = document.getElementById('incidentType');
const incidentLocation = document.getElementById('incidentLocation');
const addIncident = document.getElementById('addIncident');
const incidentCount = document.getElementById('incidentCount');
const incidentList = document.getElementById('incidentList');
const searchIncident = document.getElementById('searchIncident');

const STORAGE_KEY = 'incidents';

let incidents = loadIncidents();

function loadIncidents() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveIncidents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
}

function updateCount() {
    incidentCount.textContent = incidents.length;
}

function createIncidentCard(incident) {
    const card = document.createElement('div');
    card.classList.add('incident-card', incident.status === 'Resolved' ? 'resolved' : 'active');

    const incidentTitle = document.createElement('h3');
    incidentTitle.textContent = incident.type;

    const locationText = document.createElement('p');
    locationText.textContent = `Location: ${incident.location}`;

    const statusText = document.createElement('p');
    statusText.classList.add('status-text', incident.status === 'Resolved' ? 'resolved' : 'active');
    statusText.textContent = `Status: ${incident.status}`;

    const activeTimestampText = document.createElement('p');
    activeTimestampText.classList.add('timestamp-text');
    activeTimestampText.textContent = `Active since: ${incident.activeTimestamp}`;

    const resolvedTimestampText = document.createElement('p');
    resolvedTimestampText.classList.add('timestamp-text');
    if (incident.resolvedTimestamp) {
        resolvedTimestampText.textContent = `Resolved at: ${incident.resolvedTimestamp}`;
    } else {
        resolvedTimestampText.style.display = 'none';
    }

    const resolveBtn = document.createElement('button');
    resolveBtn.textContent = incident.status === 'Resolved' ? 'Resolved' : 'Resolve';
    resolveBtn.disabled = incident.status === 'Resolved';
    resolveBtn.addEventListener('click', () => {
        incident.status = 'Resolved';
        incident.resolvedTimestamp = new Date().toLocaleString();
        saveIncidents();
        renderIncidents(searchIncident.value);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        incidents = incidents.filter(i => i.id !== incident.id);
        saveIncidents();
        updateCount();
        renderIncidents(searchIncident.value);
    });

    card.appendChild(incidentTitle);
    card.appendChild(locationText);
    card.appendChild(statusText);
    card.appendChild(activeTimestampText);
    card.appendChild(resolvedTimestampText);
    card.appendChild(resolveBtn);
    card.appendChild(deleteBtn);

    return card;
}

function renderIncidents(searchTerm = '') {
    incidentList.innerHTML = '';
    const query = searchTerm.toLowerCase().trim();

    const filtered = incidents.filter(incident => {
        if (!query) return true;
        return (
            incident.type.toLowerCase().includes(query) ||
            incident.location.toLowerCase().includes(query) ||
            incident.status.toLowerCase().includes(query)
        );
    });

    filtered.forEach(incident => {
        incidentList.appendChild(createIncidentCard(incident));
    });
}

addIncident.addEventListener('click', () => {
    const type = incidentType.value.trim();
    const location = incidentLocation.value.trim();

    if (!type || !location) return;

    const incident = {
        id: Date.now(),
        type,
        location,
        status: 'Active',
        activeTimestamp: new Date().toLocaleString(),
        resolvedTimestamp: null
    };

    incidents.push(incident);
    saveIncidents();
    updateCount();
    renderIncidents(searchIncident.value);

    incidentType.selectedIndex = 0;
    incidentLocation.value = '';
});

searchIncident.addEventListener('input', () => {
    renderIncidents(searchIncident.value);
});

updateCount();
renderIncidents();
