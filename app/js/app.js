// Configuration - This will be injected by Docker environment variables
const ENV_CONFIG = {
    environment: window.ENV_NAME || 'development',
    version: window.APP_VERSION || '1.0.0',
    serverIp: window.SERVER_IP || 'localhost'
};

// Initialize page on load
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    updateTimestamp();
    setInterval(updateTimestamp, 1000);
});

function initializePage() {
    // Set environment information
    document.getElementById('env-name').textContent = ENV_CONFIG.environment;
    document.getElementById('app-version').textContent = ENV_CONFIG.version;
    document.getElementById('server-info').textContent = ENV_CONFIG.serverIp;
    
    // Set environment badge
    const badge = document.getElementById('environment-badge');
    badge.textContent = ENV_CONFIG.environment;
    badge.className = `badge ${ENV_CONFIG.environment.toLowerCase()}`;
    
    // Set page title
    document.title = `${ENV_CONFIG.environment} - Cloud Demo`;
}

function updateTimestamp() {
    const now = new Date();
    const formatted = now.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('timestamp').textContent = formatted;
}

function checkHealth() {
    const statusBox = document.getElementById('health-status');
    const btn = document.getElementById('health-btn');
    
    btn.disabled = true;
    btn.textContent = 'Checking...';
    statusBox.textContent = 'Running health check...';
    statusBox.className = 'status-box';
    
    // Simulate health check (in real scenario, this would be an API call)
    setTimeout(() => {
        const isHealthy = Math.random() > 0.1; // 90% success rate
        
        if (isHealthy) {
            statusBox.innerHTML = `
                <strong style="color: #10b981;">✓ HEALTHY</strong><br>
                Server: ${ENV_CONFIG.serverIp}<br>
                Status: All systems operational<br>
                Response Time: ${Math.floor(Math.random() * 50 + 10)}ms<br>
                Uptime: ${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m
            `;
            statusBox.className = 'status-box success';
        } else {
            statusBox.innerHTML = `
                <strong style="color: #ef4444;">✗ DEGRADED</strong><br>
                Server: ${ENV_CONFIG.serverIp}<br>
                Status: Service experiencing issues<br>
                Error: Connection timeout
            `;
            statusBox.className = 'status-box error';
        }
        
        btn.disabled = false;
        btn.textContent = 'Check Server Health';
    }, 1500);
}

function loadStats() {
    const statsBox = document.getElementById('stats-display');
    const btn = document.getElementById('stats-btn');
    
    btn.disabled = true;
    btn.textContent = 'Loading...';
    statsBox.textContent = 'Fetching statistics...';
    statsBox.className = 'status-box';
    
    // Simulate stats fetching
    setTimeout(() => {
        const stats = {
            requests: Math.floor(Math.random() * 10000 + 1000),
            avgResponse: Math.floor(Math.random() * 100 + 50),
            errorRate: (Math.random() * 2).toFixed(2),
            activeConnections: Math.floor(Math.random() * 50 + 10)
        };
        
        statsBox.innerHTML = `
            <strong>Server Statistics</strong><br>
            Total Requests: ${stats.requests.toLocaleString()}<br>
            Avg Response Time: ${stats.avgResponse}ms<br>
            Error Rate: ${stats.errorRate}%<br>
            Active Connections: ${stats.activeConnections}<br>
            Environment: ${ENV_CONFIG.environment}
        `;
        statsBox.className = 'status-box success';
        
        btn.disabled = false;
        btn.textContent = 'Fetch Stats';
    }, 1000);
}

// Console Easter egg
console.log(`
%c🚀 Cloud Infrastructure Demo
%cEnvironment: ${ENV_CONFIG.environment}
%cVersion: ${ENV_CONFIG.version}
%cServer: ${ENV_CONFIG.serverIp}

Built with Vagrant + Docker + Nginx
`, 
'color: #10b981; font-size: 20px; font-weight: bold;',
'color: #3b82f6; font-size: 14px;',
'color: #f59e0b; font-size: 14px;',
'color: #8b5cf6; font-size: 14px;'
);
