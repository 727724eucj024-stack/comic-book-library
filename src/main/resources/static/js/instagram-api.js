// Instagram-Inspired API and UI Helper Functions
const API_BASE = 'http://localhost:8080/api';

// Generic API call function with enhanced error handling
async function apiCall(method, endpoint, data = null) {
    const url = `${API_BASE}${endpoint}`;
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        showAlert('❌ Error: ' + error.message, 'danger');
        throw error;
    }
}

// Enhanced alert system with auto-dismiss
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = message;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '80px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '1001';
    alertDiv.style.minWidth = '300px';
    alertDiv.style.animation = 'slideIn 0.3s ease';
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => alertDiv.remove(), 300);
    }, 3000);
}

// Format date to readable format
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Format time difference (e.g., "2 hours ago")
function formatTimeAgo(dateString) {
    if (!dateString) return 'just now';
    
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    
    return Math.floor(seconds) + " seconds ago";
}

// Clear form fields
function clearForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
    }
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Debounce function for search
function debounce(func, wait) {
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

// Smooth scroll to element
function smoothScroll(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Loading spinner
function showLoader() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 1002;
        ">
            <div style="
                width: 40px;
                height: 40px;
                border: 4px solid var(--ig-border);
                border-top: 4px solid var(--ig-primary);
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
        </div>
    `;
    document.body.appendChild(loader);
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}

// Add to style tag
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create a feed item (like Instagram post)
function createFeedItem(data, type = 'book') {
    const avatar = data.name ? data.name.charAt(0).toUpperCase() : '📚';
    const timestamp = data.createdAt || new Date().toISOString();
    
    let content = '';
    if (type === 'book') {
        content = `
            <strong>${data.title}</strong><br>
            <small>by ${data.author || 'Unknown'}</small><br>
            <small>ISBN: ${data.isbn || 'N/A'}</small>
        `;
    } else if (type === 'member') {
        content = `
            <strong>${data.name}</strong><br>
            <small>${data.email || 'N/A'}</small><br>
            <small>${data.phone || 'N/A'}</small>
        `;
    }
    
    return `
        <div class="feed-item">
            <div class="feed-header">
                <div class="feed-avatar">${avatar}</div>
                <div class="feed-info">
                    <div class="feed-name">${data.name || data.title}</div>
                    <div class="feed-time">${formatTimeAgo(timestamp)}</div>
                </div>
            </div>
            <div class="feed-content">
                ${content}
            </div>
            <div class="feed-actions">
                <span class="feed-action">❤️ Like</span>
                <span class="feed-action">💬 Comment</span>
                <span class="feed-action">📤 Share</span>
            </div>
        </div>
    `;
}

// Batch load items into feed
function loadItemsIntoFeed(items, feedId, type = 'book') {
    const feedContainer = document.getElementById(feedId);
    if (feedContainer) {
        feedContainer.innerHTML = items.map(item => createFeedItem(item, type)).join('');
    }
}

// Filter and search functionality
function filterItems(items, query) {
    const q = query.toLowerCase();
    return items.filter(item => {
        const searchFields = [
            item.name,
            item.title,
            item.author,
            item.email,
            item.phone,
            item.isbn,
            item.address
        ].filter(Boolean);
        
        return searchFields.some(field => 
            String(field).toLowerCase().includes(q)
        );
    });
}

// Debounced search
const debouncedSearch = debounce(function(query, items, feedId, type) {
    const filtered = filterItems(items, query);
    loadItemsIntoFeed(filtered, feedId, type);
}, 300);

// Export functions for use in HTML
window.showAlert = showAlert;
window.showModal = showModal;
window.hideModal = hideModal;
window.clearForm = clearForm;
window.formatDate = formatDate;
window.formatTimeAgo = formatTimeAgo;
window.smoothScroll = smoothScroll;
window.apiCall = apiCall;
window.createFeedItem = createFeedItem;
window.loadItemsIntoFeed = loadItemsIntoFeed;
window.filterItems = filterItems;
window.debouncedSearch = debouncedSearch;
window.showLoader = showLoader;
window.hideLoader = hideLoader;
