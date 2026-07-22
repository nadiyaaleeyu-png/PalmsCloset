/**
 * ============================================================
 * STYLO - Main Application Script
 * ============================================================
 * A complete Vanilla JavaScript fashion wardrobe application
 * with AI styling, outfit management, and interactive features.
 * ============================================================
 */

// ==============================
// DATA STORE
// ==============================

const AppData = {
    user: {
        name: 'Alex Chen',
        initials: 'A',
        bio: 'Fashion enthusiast • Minimalist style',
        preferences: ['Minimalist', 'Classic', 'Neutral', 'Tailored', 'Modern'],
        favoriteColors: ['#2C2C2C', '#F5F5F5', '#8B7355', '#C4A882', '#FFB6A0'],
    },

    items: [
        {
            id: 1,
            name: 'White Silk Blouse',
            category: 'tops',
            color: 'White',
            brand: 'Theory',
            season: 'all',
            occasion: 'work',
            image: '👔',
            favorite: false,
            dateAdded: '2026-01-15',
        },
        {
            id: 2,
            name: 'Tailored Black Trousers',
            category: 'bottoms',
            color: 'Black',
            brand: 'Armani',
            season: 'all',
            occasion: 'work',
            image: '👖',
            favorite: false,
            dateAdded: '2026-01-10',
        },
        {
            id: 3,
            name: 'Camel Wool Coat',
            category: 'outerwear',
            color: 'Camel',
            brand: 'Max Mara',
            season: 'fall',
            occasion: 'casual',
            image: '🧥',
            favorite: true,
            dateAdded: '2025-12-20',
        },
        {
            id: 4,
            name: 'Leather Loafers',
            category: 'shoes',
            color: 'Brown',
            brand: 'Gucci',
            season: 'all',
            occasion: 'work',
            image: '👞',
            favorite: false,
            dateAdded: '2026-01-05',
        },
        {
            id: 5,
            name: 'Cashmere Sweater',
            category: 'tops',
            color: 'Cream',
            brand: 'Prada',
            season: 'winter',
            occasion: 'casual',
            image: '🧶',
            favorite: false,
            dateAdded: '2025-12-28',
        },
        {
            id: 6,
            name: 'Silk Midi Dress',
            category: 'dresses',
            color: 'Navy',
            brand: 'Dior',
            season: 'spring',
            occasion: 'evening',
            image: '👗',
            favorite: true,
            dateAdded: '2026-01-02',
        },
        {
            id: 7,
            name: 'Leather Crossbody Bag',
            category: 'accessories',
            color: 'Black',
            brand: 'Saint Laurent',
            season: 'all',
            occasion: 'casual',
            image: '👜',
            favorite: false,
            dateAdded: '2025-12-15',
        },
        {
            id: 8,
            name: 'Wool Blazer',
            category: 'outerwear',
            color: 'Navy',
            brand: 'Brunello Cucinelli',
            season: 'fall',
            occasion: 'work',
            image: '🧥',
            favorite: false,
            dateAdded: '2026-01-08',
        },
    ],

    outfits: [
        {
            id: 1,
            name: 'Modern Minimalist',
            items: [1, 2, 4],
            image: '✨',
            favorite: true,
            tags: ['work', 'minimalist'],
            dateCreated: '2026-01-18',
        },
        {
            id: 2,
            name: 'Cozy Winter Chic',
            items: [5, 3, 7],
            image: '❄️',
            favorite: false,
            tags: ['casual', 'winter'],
            dateCreated: '2026-01-12',
        },
        {
            id: 3,
            name: 'Evening Elegance',
            items: [6, 8, 4],
            image: '🌙',
            favorite: true,
            tags: ['evening', 'elegant'],
            dateCreated: '2026-01-05',
        },
        {
            id: 4,
            name: 'Business Casual',
            items: [1, 2, 8],
            image: '💼',
            favorite: false,
            tags: ['work', 'casual'],
            dateCreated: '2026-01-02',
        },
    ],

    aiSuggestions: [
        {
            id: 'ai1',
            name: 'Weekend Brunch',
            items: [5, 2, 7],
            image: '🥂',
            confidence: 95,
        },
        {
            id: 'ai2',
            name: 'Date Night',
            items: [6, 4, 3],
            image: '🌹',
            confidence: 92,
        },
        {
            id: 'ai3',
            name: 'Office Power',
            items: [1, 2, 8],
            image: '💪',
            confidence: 88,
        },
        {
            id: 'ai4',
            name: 'Casual Friday',
            items: [5, 7, 4],
            image: '😌',
            confidence: 85,
        },
    ],

    collections: [
        { id: 1, name: 'Work Ready', icon: '💼', count: 4 },
        { id: 2, name: 'Date Night', icon: '🌙', count: 3 },
        { id: 3, name: 'Weekend Vibes', icon: '☀️', count: 2 },
        { id: 4, name: 'Travel Capsule', icon: '✈️', count: 3 },
    ],

    favorites: {
        items: [3, 6],
        outfits: [1, 3],
    },

    chatHistory: [
        {
            id: 1,
            type: 'user',
            message: 'What outfit works for a casual Friday?',
            timestamp: '2026-01-20T10:30:00',
        },
        {
            id: 2,
            type: 'ai',
            message: 'For a casual Friday, I\'d recommend pairing your cream cashmere sweater with tailored black trousers and leather loafers. Add the camel coat if it\'s chilly. This creates a polished yet relaxed look that\'s perfect for the office.',
            timestamp: '2026-01-20T10:30:05',
            outfit: {
                name: 'Casual Friday',
                items: [5, 2, 4],
                image: '😌',
            },
        },
    ],
};

// ==============================
// STATE MANAGEMENT
// ==============================

let State = {
    currentPage: 'home',
    currentTab: 'ai-suggestions',
    currentFilter: 'all',
    isFabOpen: false,
    isDrawerOpen: false,
    isSearchActive: false,
    selectedItems: [],
    editingItemId: null,
    itemIdCounter: 9,
    outfitIdCounter: 5,
};

// ==============================
// DOM REFS
// ==============================

const DOM = {
    pages: document.querySelectorAll('.page'),
    navItems: document.querySelectorAll('.nav-item'),
    navProfile: document.querySelector('.nav-profile-btn'),
    searchInput: document.querySelector('.search-input'),
    searchClear: document.querySelector('.search-clear'),
    searchContainer: document.querySelector('.search-container'),

    // Home
    usernameDisplay: document.querySelector('.username-display'),
    suggestionsTrack: document.getElementById('suggestions-track'),
    recentOutfits: document.getElementById('recent-outfits'),

    // Outfits
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    aiOutfitsGrid: document.getElementById('ai-outfits-grid'),
    myOutfitsGrid: document.getElementById('my-outfits-grid'),
    collectionsGrid: document.querySelector('.collections-grid'),
    createOutfitBtn: document.getElementById('create-outfit-btn'),

    // Closet
    closetGrid: document.getElementById('closet-grid'),
    filterChips: document.querySelectorAll('.filter-chip'),
    addItemBtn: document.getElementById('add-item-btn'),
    emptyState: document.getElementById('closet-empty'),
    emptyAddBtn: document.getElementById('empty-add-btn'),

    // AI
    chatMessages: document.getElementById('chat-messages'),
    chatInput: document.getElementById('chat-input'),
    chatSendBtn: document.getElementById('chat-send-btn'),
    quickChatBtns: document.querySelectorAll('.quick-chat-btn'),

    // Profile
    profileName: document.querySelector('.profile-name'),
    profileBio: document.querySelector('.profile-bio'),
    savedOutfitsGrid: document.getElementById('saved-outfits-grid'),
    statNumbers: document.querySelectorAll('.stat-number'),

    // FAB
    fabMain: document.querySelector('.fab-main'),
    fabActions: document.querySelector('.fab-actions'),
    fabActionBtns: document.querySelectorAll('.fab-action'),

    // Drawer
    drawerOverlay: document.getElementById('add-item-drawer'),
    drawerClose: document.querySelector('.drawer-close'),
    addItemForm: document.getElementById('add-item-form'),
    uploadArea: document.getElementById('upload-area'),
    imageUpload: document.getElementById('image-upload'),

    // Toast
    toastContainer: document.getElementById('toast-container'),

    // Quick Actions
    quickActionBtns: document.querySelectorAll('.quick-action-btn'),
    sectionViewAll: document.querySelectorAll('.section-view-all'),
};

// ==============================
// UTILITY FUNCTIONS
// ==============================

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getCategoryLabel(category) {
    const labels = {
        tops: 'Tops',
        bottoms: 'Bottoms',
        dresses: 'Dresses',
        outerwear: 'Outerwear',
        shoes: 'Shoes',
        accessories: 'Accessories',
    };
    return labels[category] || category;
}

function getCategoryEmoji(category) {
    const emojis = {
        tops: '👔',
        bottoms: '👖',
        dresses: '👗',
        outerwear: '🧥',
        shoes: '👞',
        accessories: '👜',
    };
    return emojis[category] || '👕';
}

function getItemById(id) {
    return AppData.items.find(item => item.id === id);
}

function getOutfitById(id) {
    return AppData.outfits.find(outfit => outfit.id === id);
}

function getItemsByCategory(category) {
    if (category === 'all') return AppData.items;
    return AppData.items.filter(item => item.category === category);
}

function getItemsByIds(ids) {
    return ids.map(id => getItemById(id)).filter(Boolean);
}

function getOutfitItems(outfit) {
    return getItemsByIds(outfit.items);
}

function isItemFavorited(itemId) {
    return AppData.favorites.items.includes(itemId);
}

function isOutfitFavorited(outfitId) {
    return AppData.favorites.outfits.includes(outfitId);
}

function toggleItemFavorite(itemId) {
    const index = AppData.favorites.items.indexOf(itemId);
    if (index > -1) {
        AppData.favorites.items.splice(index, 1);
        const item = getItemById(itemId);
        if (item) item.favorite = false;
        return false;
    } else {
        AppData.favorites.items.push(itemId);
        const item = getItemById(itemId);
        if (item) item.favorite = true;
        return true;
    }
}

function toggleOutfitFavorite(outfitId) {
    const index = AppData.favorites.outfits.indexOf(outfitId);
    if (index > -1) {
        AppData.favorites.outfits.splice(index, 1);
        const outfit = getOutfitById(outfitId);
        if (outfit) outfit.favorite = false;
        return false;
    } else {
        AppData.favorites.outfits.push(outfitId);
        const outfit = getOutfitById(outfitId);
        if (outfit) outfit.favorite = true;
        return true;
    }
}

// ==============================
// TOAST NOTIFICATIONS
// ==============================

function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✅',
        error: '❌',
        info: '💡',
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || '💡'}</span>
        <span>${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    // Auto-remove after duration
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, duration);

    // Allow manual dismiss
    toast.addEventListener('click', () => {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 300);
    });
}

// ==============================
// RENDER FUNCTIONS
// ==============================

function renderHome() {
    // Update username
    if (DOM.usernameDisplay) {
        DOM.usernameDisplay.textContent = AppData.user.name.split(' ')[0];
    }

    // Render AI Suggestions
    renderAISuggestions();

    // Render Recent Outfits
    renderRecentOutfits();

    // Update stat counters
    updateStats();
}

function renderAISuggestions() {
    if (!DOM.suggestionsTrack) return;

    DOM.suggestionsTrack.innerHTML = AppData.aiSuggestions.map(suggestion => `
        <div class="suggestion-card" data-suggestion-id="${suggestion.id}">
            <div class="suggestion-card-image">${suggestion.image}</div>
            <div class="suggestion-card-info">
                <h4>${suggestion.name}</h4>
                <p>${suggestion.confidence}% match</p>
            </div>
        </div>
    `).join('');

    // Add click handlers
    DOM.suggestionsTrack.querySelectorAll('.suggestion-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.suggestionId;
            const suggestion = AppData.aiSuggestions.find(s => s.id === id);
            if (suggestion) {
                showToast(`✨ "${suggestion.name}" - ${suggestion.confidence}% match`, 'info');
                // Navigate to AI Stylist
                navigateTo('ai');
                // Add to chat
                addChatMessage('user', `I like the "${suggestion.name}" suggestion. Can you tell me more?`);
                setTimeout(() => {
                    addChatMessage('ai', `Great choice! "${suggestion.name}" is a versatile look. It combines classic pieces that work well together. Would you like me to suggest similar combinations?`);
                }, 500);
            }
        });
    });
}

function renderRecentOutfits() {
    if (!DOM.recentOutfits) return;

    const recent = AppData.outfits.slice(0, 4);
    DOM.recentOutfits.innerHTML = recent.map(outfit => `
        <div class="outfit-card" data-outfit-id="${outfit.id}">
            <div class="outfit-card-image">${outfit.image}</div>
            <div class="outfit-card-info">
                <h4>${outfit.name}</h4>
                <p>${outfit.tags.join(' • ')}</p>
            </div>
            <button class="favorite-btn ${isOutfitFavorited(outfit.id) ? 'active' : ''}" data-outfit-id="${outfit.id}">
                ${isOutfitFavorited(outfit.id) ? '❤️' : '🤍'}
            </button>
        </div>
    `).join('');

    // Add click handlers
    DOM.recentOutfits.querySelectorAll('.outfit-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.favorite-btn')) return;
            const id = parseInt(card.dataset.outfitId);
            const outfit = getOutfitById(id);
            if (outfit) {
                showToast(`👗 ${outfit.name} - ${outfit.tags.join(', ')}`, 'info');
            }
        });

        const favBtn = card.querySelector('.favorite-btn');
        if (favBtn) {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(favBtn.dataset.outfitId);
                const isFav = toggleOutfitFavorite(id);
                favBtn.textContent = isFav ? '❤️' : '🤍';
                favBtn.classList.toggle('active');
                showToast(isFav ? '❤️ Added to favorites' : '💔 Removed from favorites', isFav ? 'success' : 'info');
                renderSavedOutfits();
                updateStats();
            });
        }
    });
}

function renderOutfits() {
    renderAISuggestionsTab();
    renderMyOutfitsTab();
    renderCollectionsTab();
}

function renderAISuggestionsTab() {
    if (!DOM.aiOutfitsGrid) return;

    DOM.aiOutfitsGrid.innerHTML = AppData.aiSuggestions.map(suggestion => `
        <div class="outfit-card" data-suggestion-id="${suggestion.id}">
            <div class="outfit-card-image">${suggestion.image}</div>
            <div class="outfit-card-info">
                <h4>${suggestion.name}</h4>
                <p>${suggestion.confidence}% match • AI Generated</p>
            </div>
            <button class="favorite-btn" data-suggestion-id="${suggestion.id}">🤍</button>
        </div>
    `).join('');

    DOM.aiOutfitsGrid.querySelectorAll('.outfit-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.favorite-btn')) return;
            const id = card.dataset.suggestionId;
            const suggestion = AppData.aiSuggestions.find(s => s.id === id);
            if (suggestion) {
                showToast(`✨ "${suggestion.name}" - ${suggestion.confidence}% match`, 'info');
            }
        });

        const favBtn = card.querySelector('.favorite-btn');
        if (favBtn) {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isFav = favBtn.textContent === '❤️';
                favBtn.textContent = isFav ? '🤍' : '❤️';
                favBtn.classList.toggle('active');
                showToast(isFav ? '💔 Removed from favorites' : '❤️ Added to favorites', isFav ? 'info' : 'success');
            });
        }
    });
}

function renderMyOutfitsTab() {
    if (!DOM.myOutfitsGrid) return;

    if (AppData.outfits.length === 0) {
        DOM.myOutfitsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-icon">✨</div>
                <h3>No outfits yet</h3>
                <p>Create your first outfit by combining items from your closet.</p>
                <button class="btn btn-primary" onclick="openCreateOutfit()">Create Outfit</button>
            </div>
        `;
        return;
    }

    DOM.myOutfitsGrid.innerHTML = AppData.outfits.map(outfit => `
        <div class="outfit-card" data-outfit-id="${outfit.id}">
            <div class="outfit-card-image">${outfit.image}</div>
            <div class="outfit-card-info">
                <h4>${outfit.name}</h4>
                <p>${outfit.tags.join(' • ')}</p>
                <div class="outfit-card-actions">
                    <button class="outfit-view-btn">View</button>
                    <button class="outfit-share-btn">Share</button>
                </div>
            </div>
            <button class="favorite-btn ${isOutfitFavorited(outfit.id) ? 'active' : ''}" data-outfit-id="${outfit.id}">
                ${isOutfitFavorited(outfit.id) ? '❤️' : '🤍'}
            </button>
        </div>
    `).join('');

    DOM.myOutfitsGrid.querySelectorAll('.outfit-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.favorite-btn')) return;
            if (e.target.closest('.outfit-card-actions')) return;
            const id = parseInt(card.dataset.outfitId);
            const outfit = getOutfitById(id);
            if (outfit) {
                const items = getOutfitItems(outfit);
                const itemNames = items.map(i => i.name).join(' + ');
                showToast(`👗 ${outfit.name}: ${itemNames}`, 'info');
            }
        });

        const favBtn = card.querySelector('.favorite-btn');
        if (favBtn) {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(favBtn.dataset.outfitId);
                const isFav = toggleOutfitFavorite(id);
                favBtn.textContent = isFav ? '❤️' : '🤍';
                favBtn.classList.toggle('active');
                showToast(isFav ? '❤️ Added to favorites' : '💔 Removed from favorites', isFav ? 'success' : 'info');
                renderSavedOutfits();
                updateStats();
            });
        }

        card.querySelector('.outfit-view-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(card.dataset.outfitId);
            const outfit = getOutfitById(id);
            if (outfit) {
                const items = getOutfitItems(outfit);
                showToast(`👗 ${outfit.name} - ${items.length} items`, 'info');
            }
        });

        card.querySelector('.outfit-share-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(card.dataset.outfitId);
            const outfit = getOutfitById(id);
            if (outfit) {
                // Simulate sharing
                showToast(`🔗 "${outfit.name}" share link copied!`, 'success');
            }
        });
    });
}

function renderCollectionsTab() {
    if (!DOM.collectionsGrid) return;

    DOM.collectionsGrid.innerHTML = AppData.collections.map(collection => `
        <div class="collection-card" data-collection-id="${collection.id}">
            <div class="collection-icon">${collection.icon}</div>
            <h4>${collection.name}</h4>
            <p>${collection.count} outfits</p>
        </div>
    `).join('');

    DOM.collectionsGrid.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.collectionId);
            const collection = AppData.collections.find(c => c.id === id);
            if (collection) {
                showToast(`📁 ${collection.name} - ${collection.count} outfits`, 'info');
            }
        });
    });
}

function renderCloset(filter = 'all') {
    if (!DOM.closetGrid) return;

    const items = getItemsByCategory(filter);

    if (items.length === 0) {
        DOM.closetGrid.innerHTML = '';
        if (DOM.emptyState) DOM.emptyState.style.display = 'block';
        return;
    }

    if (DOM.emptyState) DOM.emptyState.style.display = 'none';

    DOM.closetGrid.innerHTML = items.map(item => `
        <div class="closet-item" data-item-id="${item.id}">
            <div class="closet-item-image">${item.image}</div>
            <div class="closet-item-info">
                <h4>${item.name}</h4>
                <span class="item-category">${getCategoryLabel(item.category)} • ${item.color}</span>
            </div>
            <div class="item-actions">
                <button class="favorite-btn ${isItemFavorited(item.id) ? 'active' : ''}" data-item-id="${item.id}">
                    ${isItemFavorited(item.id) ? '❤️' : '🤍'}
                </button>
                <button class="edit-btn" data-item-id="${item.id}">✎</button>
                <button class="delete-btn" data-item-id="${item.id}">✕</button>
            </div>
        </div>
    `).join('');

    // Item card click - show details
    DOM.closetGrid.querySelectorAll('.closet-item').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.item-actions')) return;
            const id = parseInt(card.dataset.itemId);
            const item = getItemById(id);
            if (item) {
                showToast(`👕 ${item.name} - ${getCategoryLabel(item.category)} • ${item.brand || 'No brand'}`, 'info');
            }
        });

        // Favorite
        const favBtn = card.querySelector('.favorite-btn');
        if (favBtn) {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(favBtn.dataset.itemId);
                const isFav = toggleItemFavorite(id);
                favBtn.textContent = isFav ? '❤️' : '🤍';
                favBtn.classList.toggle('active');
                showToast(isFav ? '❤️ Added to favorites' : '💔 Removed from favorites', isFav ? 'success' : 'info');
                updateStats();
            });
        }

        // Edit
        const editBtn = card.querySelector('.edit-btn');
        if (editBtn) {
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(editBtn.dataset.itemId);
                openEditItem(id);
            });
        }

        // Delete
        const deleteBtn = card.querySelector('.delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(deleteBtn.dataset.itemId);
                if (confirm('Are you sure you want to delete this item?')) {
                    deleteItem(id);
                }
            });
        }
    });
}

function renderSavedOutfits() {
    if (!DOM.savedOutfitsGrid) return;

    const saved = AppData.outfits.filter(o => isOutfitFavorited(o.id));
    if (saved.length === 0) {
        DOM.savedOutfitsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 16px; color: var(--color-text-light);">
                No saved outfits yet
            </div>
        `;
        return;
    }

    DOM.savedOutfitsGrid.innerHTML = saved.map(outfit => `
        <div class="saved-outfit-thumb" data-outfit-id="${outfit.id}" title="${outfit.name}">
            ${outfit.image}
        </div>
    `).join('');

    DOM.savedOutfitsGrid.querySelectorAll('.saved-outfit-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
            const id = parseInt(thumb.dataset.outfitId);
            const outfit = getOutfitById(id);
            if (outfit) {
                navigateTo('outfits');
                // Switch to My Outfits tab
                switchTab('my-outfits');
                showToast(`👗 ${outfit.name}`, 'info');
            }
        });
    });
}

function updateStats() {
    const itemsCount = AppData.items.length;
    const outfitsCount = AppData.outfits.length;
    const favoritesCount = AppData.favorites.items.length + AppData.favorites.outfits.length;

    document.querySelectorAll('[data-stat="items"]').forEach(el => {
        el.textContent = itemsCount;
    });

    document.querySelectorAll('[data-stat="outfits"]').forEach(el => {
        el.textContent = outfitsCount;
    });

    document.querySelectorAll('[data-stat="favorites"]').forEach(el => {
        el.textContent = favoritesCount;
    });
}

// ==============================
// AI STYLIST CHAT FUNCTIONS
// ==============================

function addChatMessage(type, message, outfit = null) {
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message ${type === 'user' ? 'user-message' : 'ai-message'}`;

    let content = `<p>${message}</p>`;

    if (outfit) {
        content += `
            <div class="outfit-suggestion">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
                    <span style="font-size:1.5rem;">${outfit.image || '👗'}</span>
                    <strong>${outfit.name || 'Suggested Outfit'}</strong>
                </div>
                <button class="btn btn-primary" style="font-size:0.75rem;padding:6px 14px;margin-top:4px;" onclick="saveAISuggestion('${outfit.id || 'temp'}')">
                    Save Outfit
                </button>
            </div>
        `;
    }

    messageEl.innerHTML = `
        <div class="message-avatar">${type === 'user' ? '👤' : '🤖'}</div>
        <div class="message-bubble">${content}</div>
    `;

    DOM.chatMessages.appendChild(messageEl);
    DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

function getAIResponse(prompt) {
    // Simulate AI thinking
    const thinking = document.createElement('div');
    thinking.className = 'chat-message ai-message';
    thinking.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-bubble">
            <p>Thinking...</p>
        </div>
    `;
    DOM.chatMessages.appendChild(thinking);
    DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;

    // Simulate response delay
    const delay = 800 + Math.random() * 600;

    setTimeout(() => {
        thinking.remove();

        const responses = getAIResponseByPrompt(prompt);
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];

        // Check if we should include an outfit suggestion
        let outfit = null;
        if (randomResponse.includes('suggest') || randomResponse.includes('recommend')) {
            const randomOutfit = AppData.outfits[Math.floor(Math.random() * AppData.outfits.length)];
            if (randomOutfit) {
                outfit = {
                    id: randomOutfit.id,
                    name: randomOutfit.name,
                    image: randomOutfit.image,
                };
            }
        }

        addChatMessage('ai', randomResponse, outfit);
        showToast('🤖 AI Stylist replied', 'info');
    }, delay);
}

function getAIResponseByPrompt(prompt) {
    const lower = prompt.toLowerCase();

    if (lower.includes('casual friday') || lower.includes('friday')) {
        return [
            'For a casual Friday, I\'d recommend pairing your cream cashmere sweater with tailored black trousers and leather loafers. Add the camel coat if it\'s chilly. This creates a polished yet relaxed look that\'s perfect for the office.',
            'Casual Friday is the perfect time to experiment! Try your white silk blouse with tailored trousers and a blazer. Roll up the sleeves for a more relaxed feel. Complete with loafers for a smart-casual vibe.',
            'I suggest a layered look for Casual Friday: A fine-knit sweater over a collared shirt, paired with dark denim or chinos. Finish with clean sneakers or loafers for comfort without sacrificing style.',
        ];
    }

    if (lower.includes('date night') || lower.includes('date')) {
        return [
            'For a date night, your silk midi dress is perfect! Pair it with leather loafers and the camel wool coat draped over your shoulders. This creates an elegant, sophisticated look that\'s romantic and refined.',
            'Date night calls for something special. I recommend your silk midi dress with statement accessories. The camel coat adds warmth and style. Confidence is your best accessory!',
            'How about your navy silk dress with simple gold jewelry and strappy heels? If you don\'t have heels, the leather loafers work too for a more modern, comfortable vibe.',
        ];
    }

    if (lower.includes('color') || lower.includes('match') || lower.includes('go together')) {
        return [
            'Color matching is key! For your wardrobe, I recommend pairing neutral tones like cream, camel, and navy together. These colors are timeless and always look elegant. Add a pop of color with accessories!',
            'Based on your wardrobe, I see you have a great neutral palette. Try combining cream with camel for a monochromatic look, or navy with cream for high contrast. Black and white always work for a classic, sophisticated style.',
            'Your favorite colors (neutral tones) are incredibly versatile. They pair beautifully with almost anything. Consider adding a burgundy or forest green accessory to create visual interest while staying sophisticated.',
        ];
    }

    if (lower.includes('work') || lower.includes('office') || lower.includes('business')) {
        return [
            'For a work-ready look, I\'d suggest your white silk blouse with tailored black trousers and the wool blazer. Complete the look with leather loafers. This power outfit exudes confidence and professionalism.',
            'The wool blazer is a versatile workwear piece. Pair it with your silk blouse and tailored trousers. This combination works for presentations, meetings, and everyday office wear.',
            'For a modern office look, try the cashmere sweater over a collared shirt with tailored trousers. It\'s comfortable yet professional, perfect for a creative workplace environment.',
        ];
    }

    // Default responses
    return [
        'That\'s a great question! Based on your wardrobe, I think you have some fantastic options. Let me suggest a combination that would work well for you. What\'s the occasion?',
        'I love how you\'re thinking about your style! Your wardrobe has some really versatile pieces. I\'d be happy to help you create the perfect look. What\'s the weather like today?',
        'Great question! Looking at your closet, I see several pieces that would work together beautifully. Would you like me to suggest a complete outfit or help with a specific item?',
        'That\'s an excellent question. Your style preferences lean towards minimalist and classic, which gives us a great foundation to build from. Let me suggest something that aligns with your aesthetic.',
    ];
}

function saveAISuggestion(outfitId) {
    // Find the outfit or create a new one
    const existing = AppData.outfits.find(o => o.id === outfitId || o.id === parseInt(outfitId));
    if (existing) {
        const isFav = toggleOutfitFavorite(existing.id);
        showToast(isFav ? '❤️ Outfit saved to favorites!' : '💔 Outfit removed from favorites', isFav ? 'success' : 'info');
        renderOutfits();
        renderSavedOutfits();
        updateStats();
        return;
    }

    // Create a new outfit from AI suggestion
    const newOutfit = {
        id: AppData.outfitIdCounter++,
        name: `AI Outfit ${AppData.outfits.length + 1}`,
        items: AppData.items.slice(0, 3).map(i => i.id),
        image: '✨',
        favorite: true,
        tags: ['ai-generated', 'style'],
        dateCreated: new Date().toISOString().split('T')[0],
    };

    AppData.outfits.push(newOutfit);
    AppData.favorites.outfits.push(newOutfit.id);
    showToast('✨ AI outfit saved to your collection!', 'success');
    renderOutfits();
    renderSavedOutfits();
    updateStats();
}

// ==============================
// NAVIGATION FUNCTIONS
// ==============================

function navigateTo(page) {
    // Update pages
    DOM.pages.forEach(p => p.classList.remove('active'));
    const target = document.querySelector(`#page-${page}`);
    if (target) target.classList.add('active');

    // Update nav
    DOM.navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    State.currentPage = page;

    // Close FAB if open
    if (State.isFabOpen) {
        toggleFab(false);
    }

    // Render content based on page
    switch (page) {
        case 'home':
            renderHome();
            break;
        case 'outfits':
            renderOutfits();
            break;
        case 'closet':
            renderCloset(State.currentFilter);
            break;
        case 'profile':
            renderSavedOutfits();
            break;
        case 'ai':
            // Chat already rendered
            break;
    }

    // Update search placeholder
    const searchPlaceholders = {
        home: 'Search wardrobe, outfits...',
        outfits: 'Search outfits...',
        closet: 'Search clothing items...',
        ai: 'Ask your stylist...',
        profile: 'Search saved items...',
    };
    if (DOM.searchInput) {
        DOM.searchInput.placeholder = searchPlaceholders[page] || 'Search...';
        DOM.searchInput.value = '';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchTab(tabId) {
    DOM.tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
        btn.setAttribute('aria-selected', btn.dataset.tab === tabId);
    });

    DOM.tabContents.forEach(content => {
        content.classList.toggle('active', content.id === `tab-${tabId}`);
    });

    State.currentTab = tabId;
}

function switchFilter(filter) {
    DOM.filterChips.forEach(chip => {
        chip.classList.toggle('active', chip.dataset.filter === filter);
    });
    State.currentFilter = filter;
    renderCloset(filter);
}

// ==============================
// FAB FUNCTIONS
// ==============================

function toggleFab(open) {
    State.isFabOpen = open !== undefined ? open : !State.isFabOpen;
    DOM.fabMain.classList.toggle('open', State.isFabOpen);
    DOM.fabActions.classList.toggle('open', State.isFabOpen);
}

// ==============================
// DRAWER FUNCTIONS
// ==============================

function openDrawer() {
    DOM.drawerOverlay.classList.add('open');
    State.isDrawerOpen = true;
    document.body.style.overflow = 'hidden';

    // Reset form
    DOM.addItemForm.reset();
    State.editingItemId = null;
    DOM.uploadArea.classList.remove('has-image');
    const existingImg = DOM.uploadArea.querySelector('img');
    if (existingImg) existingImg.remove();
}

function closeDrawer() {
    DOM.drawerOverlay.classList.remove('open');
    State.isDrawerOpen = false;
    document.body.style.overflow = '';
}

function openEditItem(itemId) {
    const item = getItemById(itemId);
    if (!item) return;

    State.editingItemId = itemId;
    openDrawer();

    // Populate form
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-color').value = item.color || '';
    document.getElementById('item-brand').value = item.brand || '';
    document.getElementById('item-season').value = item.season || 'all';
    document.getElementById('item-occasion').value = item.occasion || 'casual';

    // Show image
    if (item.image) {
        DOM.uploadArea.classList.add('has-image');
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        DOM.uploadArea.prepend(img);
    }

    document.querySelector('.drawer-header h3').textContent = 'Edit Item';
    document.querySelector('.drawer-form .btn-primary').textContent = 'Update Item';
}

function deleteItem(itemId) {
    const index = AppData.items.findIndex(i => i.id === itemId);
    if (index > -1) {
        AppData.items.splice(index, 1);
        // Remove from favorites
        const favIndex = AppData.favorites.items.indexOf(itemId);
        if (favIndex > -1) AppData.favorites.items.splice(favIndex, 1);
        renderCloset(State.currentFilter);
        updateStats();
        showToast('🗑️ Item deleted', 'info');
    }
}

// ==============================
// FORM HANDLING
// ==============================

function handleAddItemSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('item-name').value.trim();
    const category = document.getElementById('item-category').value;
    const color = document.getElementById('item-color').value.trim();
    const brand = document.getElementById('item-brand').value.trim();
    const season = document.getElementById('item-season').value;
    const occasion = document.getElementById('item-occasion').value;

    if (!name) {
        showToast('Please enter an item name', 'error');
        return;
    }

    const imageEl = DOM.uploadArea.querySelector('img');
    const image = imageEl ? imageEl.src : getCategoryEmoji(category);

    if (State.editingItemId) {
        // Edit existing item
        const item = getItemById(State.editingItemId);
        if (item) {
            item.name = name;
            item.category = category;
            item.color = color || item.color;
            item.brand = brand || item.brand;
            item.season = season;
            item.occasion = occasion;
            if (image && image !== item.image) item.image = image;
            showToast('✅ Item updated successfully!', 'success');
        }
    } else {
        // Add new item
        const newItem = {
            id: AppData.itemIdCounter++,
            name,
            category,
            color: color || 'Unspecified',
            brand: brand || '',
            season,
            occasion,
            image,
            favorite: false,
            dateAdded: new Date().toISOString().split('T')[0],
        };
        AppData.items.push(newItem);
        showToast('👕 Item added to your closet!', 'success');
    }

    closeDrawer();
    renderCloset(State.currentFilter);
    updateStats();

    // Reset form
    DOM.addItemForm.reset();
    State.editingItemId = null;
    DOM.uploadArea.classList.remove('has-image');
    const img = DOM.uploadArea.querySelector('img');
    if (img) img.remove();
    document.querySelector('.drawer-header h3').textContent = 'Add New Item';
    document.querySelector('.drawer-form .btn-primary').textContent = 'Add to Closet';
}

// ==============================
// SEARCH FUNCTIONALITY
// ==============================

function performSearch(query) {
    if (!query || query.length < 2) {
        // Clear search results or show all
        return;
    }

    const lower = query.toLowerCase();

    // Search items
    const itemResults = AppData.items.filter(item =>
        item.name.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower) ||
        (item.brand && item.brand.toLowerCase().includes(lower))
    );

    // Search outfits
    const outfitResults = AppData.outfits.filter(outfit =>
        outfit.name.toLowerCase().includes(lower) ||
        outfit.tags.some(tag => tag.toLowerCase().includes(lower))
    );

    // Show results via toast
    if (itemResults.length === 0 && outfitResults.length === 0) {
        showToast('🔍 No results found for "' + query + '"', 'info');
        return;
    }

    let message = `🔍 Found ${itemResults.length} items`;
    if (outfitResults.length > 0) {
        message += ` and ${outfitResults.length} outfits`;
    }
    showToast(message, 'info');

    // Navigate to relevant page
    if (itemResults.length > 0 && State.currentPage !== 'closet') {
        navigateTo('closet');
        // Highlight matching items? We'll just render the closet
        renderCloset('all');
    } else if (outfitResults.length > 0 && State.currentPage !== 'outfits') {
        navigateTo('outfits');
    }
}

// ==============================
// EVENT LISTENERS
// ==============================

// Navigation
DOM.navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.dataset.page;
        if (page && page !== State.currentPage) {
            navigateTo(page);
        }
    });
});

// Search
DOM.searchInput.addEventListener('input', (e) => {
    const value = e.target.value;
    DOM.searchContainer.classList.toggle('has-value', value.length > 0);
    if (value.length >= 2) {
        performSearch(value);
    }
});

DOM.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.length >= 2) {
        performSearch(e.target.value);
    }
});

DOM.searchClear.addEventListener('click', () => {
    DOM.searchInput.value = '';
    DOM.searchContainer.classList.remove('has-value');
    DOM.searchInput.focus();
});

// Tabs
DOM.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab) switchTab(tab);
    });
});

// Filters
DOM.filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        if (filter) switchFilter(filter);
    });
});

// FAB
DOM.fabMain.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFab();
});

DOM.fabActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        toggleFab(false);
        if (action === 'add-item') {
            openAddItem();
        } else if (action === 'create-outfit') {
            openCreateOutfit();
        }
    });
});

// Quick Actions
DOM.quickActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'add-item') {
            openAddItem();
        } else if (action === 'create-outfit') {
            openCreateOutfit();
        }
    });
});

// View All buttons
DOM.sectionViewAll.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        if (page) {
            navigateTo(page);
        } else if (btn.closest('.section-header')?.querySelector('.section-title')?.textContent.includes('AI')) {
            navigateTo('outfits');
            switchTab('ai-suggestions');
        }
    });
});

// Profile
DOM.navProfile.addEventListener('click', () => {
    navigateTo('profile');
});

// Add Item Button
DOM.addItemBtn.addEventListener('click', openAddItem);

// Empty state add button
DOM.emptyAddBtn.addEventListener('click', openAddItem);

function openAddItem() {
    State.editingItemId = null;
    document.querySelector('.drawer-header h3').textContent = 'Add New Item';
    document.querySelector('.drawer-form .btn-primary').textContent = 'Add to Closet';
    DOM.addItemForm.reset();
    DOM.uploadArea.classList.remove('has-image');
    const img = DOM.uploadArea.querySelector('img');
    if (img) img.remove();
    openDrawer();
}

function openCreateOutfit() {
    if (AppData.items.length < 2) {
        showToast('👕 Add at least 2 items to your closet first!', 'error');
        return;
    }

    // Create a random outfit from available items
    const shuffled = [...AppData.items].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(4, shuffled.length));

    if (selected.length >= 2) {
        const newOutfit = {
            id: AppData.outfitIdCounter++,
            name: `My Outfit ${AppData.outfits.length + 1}`,
            items: selected.map(i => i.id),
            image: '✨',
            favorite: false,
            tags: ['custom', 'new'],
            dateCreated: new Date().toISOString().split('T')[0],
        };
        AppData.outfits.push(newOutfit);
        showToast(`✨ Created "${newOutfit.name}" from ${selected.length} items!`, 'success');
        renderOutfits();
        renderSavedOutfits();
        updateStats();

        // Navigate to outfits
        navigateTo('outfits');
        switchTab('my-outfits');
    } else {
        showToast('👕 Add more items to create outfits!', 'error');
    }
}

// Drawer
DOM.drawerClose.addEventListener('click', closeDrawer);
DOM.drawerOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.drawerOverlay) closeDrawer();
});

// Upload area
DOM.uploadArea.addEventListener('click', () => {
    DOM.imageUpload.click();
});

DOM.imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            img.src = event.target.result;
            img.alt = 'Uploaded item';
            DOM.uploadArea.classList.add('has-image');
            const existingImg = DOM.uploadArea.querySelector('img');
            if (existingImg) existingImg.remove();
            DOM.uploadArea.prepend(img);
        };
        reader.readAsDataURL(file);
    }
});

// Drag and drop for upload
DOM.uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    DOM.uploadArea.classList.add('dragover');
});

DOM.uploadArea.addEventListener('dragleave', () => {
    DOM.uploadArea.classList.remove('dragover');
});

DOM.uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    DOM.uploadArea.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            img.src = event.target.result;
            img.alt = 'Uploaded item';
            DOM.uploadArea.classList.add('has-image');
            const existingImg = DOM.uploadArea.querySelector('img');
            if (existingImg) existingImg.remove();
            DOM.uploadArea.prepend(img);
        };
        reader.readAsDataURL(file);
    }
});

// Form submit
DOM.addItemForm.addEventListener('submit', handleAddItemSubmit);

// Chat
DOM.chatSendBtn.addEventListener('click', sendChatMessage);
DOM.chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
    }
});

function sendChatMessage() {
    const message = DOM.chatInput.value.trim();
    if (!message) return;

    addChatMessage('user', message);
    DOM.chatInput.value = '';

    // Get AI response
    getAIResponse(message);
}

DOM.quickChatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const prompt = btn.dataset.prompt;
        if (prompt) {
            DOM.chatInput.value = prompt;
            sendChatMessage();
        }
    });
});

// Create Outfit Button (page header)
DOM.createOutfitBtn.addEventListener('click', openCreateOutfit);

// ==============================
// KEYBOARD SHORTCUTS
// ==============================

document.addEventListener('keydown', (e) => {
    // Escape to close drawer
    if (e.key === 'Escape' && State.isDrawerOpen) {
        closeDrawer();
    }

    // Escape to close FAB
    if (e.key === 'Escape' && State.isFabOpen) {
        toggleFab(false);
    }

    // Ctrl+K or Cmd+K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        DOM.searchInput.focus();
    }

    // Number shortcuts for navigation
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 5) {
            const pages = ['home', 'outfits', 'closet', 'ai', 'profile'];
            if (pages[num - 1]) {
                e.preventDefault();
                navigateTo(pages[num - 1]);
            }
        }
    }
});

// ==============================
// SERVICE WORKER / PWA (Placeholder)
// ==============================

// Check if we should register a service worker for PWA support
if ('serviceWorker' in navigator) {
    // Service worker registration would go here in production
    console.log('📱 PWA support available');
}

// ==============================
// INITIALIZATION
// ==============================

function init() {
    console.log('✨ Stylo initialized');

    // Load home page
    navigateTo('home');

    // Render all initial content
    renderHome();
    renderOutfits();
    renderCloset('all');
    renderSavedOutfits();
    updateStats();

    // Set default tab
    switchTab('ai-suggestions');

    // Show welcome toast
    setTimeout(() => {
        showToast('👋 Welcome to Stylo! Your AI fashion wardrobe.', 'info', 4000);
    }, 600);

    // Handle offline status
    window.addEventListener('online', () => {
        showToast('🌐 Back online!', 'success');
    });

    window.addEventListener('offline', () => {
        showToast('📡 You are offline. Some features may be limited.', 'error');
    });
}

// Start the app
document.addEventListener('DOMContentLoaded', init);

// ==============================
// EXPOSE FUNCTIONS FOR HTML
// ==============================

// Make certain functions globally accessible for inline handlers
window.navigateTo = navigateTo;
window.switchTab = switchTab;
window.openDrawer = openDrawer;
window.closeDrawer = closeDrawer;
window.openAddItem = openAddItem;
window.openEditItem = openEditItem;
window.openCreateOutfit = openCreateOutfit;
window.deleteItem = deleteItem;
window.toggleFab = toggleFab;
window.showToast = showToast;
window.saveAISuggestion = saveAISuggestion;
window.addChatMessage = addChatMessage;
window.performSearch = performSearch;

console.log('✅ Stylo ready!');