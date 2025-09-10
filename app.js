// Data Dashboard Application
class DataDashboard {
    constructor() {
        // Application state
        this.data = [];
        this.filteredData = [];
        this.currentView = 'card'; // 'card' or 'table'
        this.currentPage = 1;
        this.itemsPerPage = 25;
        this.totalPages = 0;
        this.searchQuery = '';
        this.sortField = 'name';
        this.sortDirection = 'asc';
        this.filters = {
            category: '',
            department: '',
            status: '',
            location: '',
            priority: ''
        };
        this.loading = false;
        this.error = null;
        this.searchTimeout = null;

        // Initialize the application
        this.init();
    }

    async init() {
        try {
            this.setupEventListeners();
            await this.loadData();
            this.populateFilters();
            this.applyFiltersAndSearch();
        } catch (error) {
            console.error('Failed to initialize dashboard:', error);
            this.handleError(error);
        }
    }

    async loadData() {
        this.setLoading(true);
        this.error = null;
        
        try {
            // Sample data (simulating API response)
            const sampleData = [
                {
                    "id": 1,
                    "name": "Record 001",
                    "title": "Sample Title 1",
                    "category": "Customer Support",
                    "department": "Business Development",
                    "status": "Completed",
                    "location": "Singapore",
                    "email": "user1@company.com",
                    "phone": "+1-811-443-2053",
                    "salary": 48523,
                    "experience": 9,
                    "rating": 5.0,
                    "created_date": "2025-01-30",
                    "last_login": "2025-08-13",
                    "description": "This is a sample description for record 1. It contains detailed information about the item.",
                    "tags": ["react", "javascript", "aws", "sql"],
                    "priority": "High",
                    "progress": 20
                },
                {
                    "id": 2,
                    "name": "Record 002",
                    "title": "Sample Title 2",
                    "category": "HR",
                    "department": "IT",
                    "status": "Pending",
                    "location": "Berlin",
                    "email": "user2@company.com",
                    "phone": "+1-234-567-8901",
                    "salary": 75000,
                    "experience": 5,
                    "rating": 4.2,
                    "created_date": "2024-11-15",
                    "last_login": "2025-09-01",
                    "description": "This is a sample description for record 2. It contains detailed information about the item.",
                    "tags": ["python", "nodejs", "docker"],
                    "priority": "Medium",
                    "progress": 65
                },
                {
                    "id": 3,
                    "name": "Record 003",
                    "title": "Sample Title 3",
                    "category": "Technology",
                    "department": "Engineering",
                    "status": "Active",
                    "location": "New York",
                    "email": "user3@company.com",
                    "phone": "+1-555-123-4567",
                    "salary": 95000,
                    "experience": 7,
                    "rating": 4.8,
                    "created_date": "2024-08-22",
                    "last_login": "2025-09-08",
                    "description": "This is a sample description for record 3. It contains detailed information about the item.",
                    "tags": ["kubernetes", "aws", "typescript"],
                    "priority": "Critical",
                    "progress": 89
                }
            ];

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            this.data = sampleData;
            this.setLoading(false);
            console.log('Data loaded successfully:', this.data.length, 'records');
            
        } catch (error) {
            console.error('Error loading data:', error);
            this.setLoading(false);
            this.handleError(error);
            throw error;
        }
    }

    handleError(error) {
        this.error = error;
        this.showError();
    }

    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('search-input');
        const clearSearch = document.getElementById('clear-search');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        if (clearSearch) {
            clearSearch.addEventListener('click', () => {
                if (searchInput) {
                    searchInput.value = '';
                    this.handleSearch('');
                }
            });
        }

        // Filters
        const filterSelects = ['category-filter', 'department-filter', 'status-filter', 'location-filter', 'priority-filter'];
        filterSelects.forEach(id => {
            const select = document.getElementById(id);
            if (select) {
                select.addEventListener('change', (e) => {
                    const filterType = id.replace('-filter', '');
                    this.filters[filterType] = e.target.value;
                    this.applyFiltersAndSearch();
                });
            }
        });

        const clearFiltersBtn = document.getElementById('clear-filters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        // Sorting
        const sortFieldSelect = document.getElementById('sort-field');
        if (sortFieldSelect) {
            sortFieldSelect.addEventListener('change', (e) => {
                this.sortField = e.target.value;
                this.applyFiltersAndSearch();
            });
        }

        const sortDirectionBtn = document.getElementById('sort-direction');
        if (sortDirectionBtn) {
            sortDirectionBtn.addEventListener('click', () => {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
                this.updateSortDirectionUI();
                this.applyFiltersAndSearch();
            });
        }

        // View toggle
        const cardViewBtn = document.getElementById('card-view');
        const tableViewBtn = document.getElementById('table-view');
        
        if (cardViewBtn) {
            cardViewBtn.addEventListener('click', () => {
                this.setView('card');
            });
        }
        
        if (tableViewBtn) {
            tableViewBtn.addEventListener('click', () => {
                this.setView('table');
            });
        }

        // Pagination
        const itemsPerPageSelect = document.getElementById('items-per-page');
        if (itemsPerPageSelect) {
            itemsPerPageSelect.addEventListener('change', (e) => {
                this.itemsPerPage = parseInt(e.target.value);
                this.currentPage = 1;
                this.applyFiltersAndSearch();
            });
        }

        // Pagination buttons
        const paginationButtons = [
            { id: 'first-page', action: () => this.goToPage(1) },
            { id: 'prev-page', action: () => this.goToPage(Math.max(1, this.currentPage - 1)) },
            { id: 'next-page', action: () => this.goToPage(Math.min(this.totalPages, this.currentPage + 1)) },
            { id: 'last-page', action: () => this.goToPage(this.totalPages) }
        ];

        paginationButtons.forEach(({ id, action }) => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', action);
            }
        });

        // Error retry
        const retryBtn = document.getElementById('retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                this.loadData().then(() => {
                    this.populateFilters();
                    this.applyFiltersAndSearch();
                });
            });
        }

        // Table header sorting
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('sortable')) {
                const field = e.target.getAttribute('data-field');
                if (field === this.sortField) {
                    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
                } else {
                    this.sortField = field;
                    this.sortDirection = 'asc';
                }
                const sortFieldSelect = document.getElementById('sort-field');
                if (sortFieldSelect) {
                    sortFieldSelect.value = this.sortField;
                }
                this.updateSortDirectionUI();
                this.applyFiltersAndSearch();
            }
        });
    }

    handleSearch(query) {
        // Clear existing timeout
        if (this.searchTimeout) {
            clearTimeout(this.searchTimeout);
        }

        // Update clear button visibility
        const clearBtn = document.getElementById('clear-search');
        if (clearBtn) {
            if (query.trim()) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
        }

        // Debounce search with 300ms delay
        this.searchTimeout = setTimeout(() => {
            this.searchQuery = query.toLowerCase();
            this.currentPage = 1;
            this.applyFiltersAndSearch();
        }, 300);
    }

    populateFilters() {
        if (this.data.length === 0) return;
        
        const categories = [...new Set(this.data.map(item => item.category))].sort();
        const departments = [...new Set(this.data.map(item => item.department))].sort();
        const statuses = [...new Set(this.data.map(item => item.status))].sort();
        const locations = [...new Set(this.data.map(item => item.location))].sort();
        const priorities = [...new Set(this.data.map(item => item.priority))].sort();

        this.populateSelect('category-filter', categories);
        this.populateSelect('department-filter', departments);
        this.populateSelect('status-filter', statuses);
        this.populateSelect('location-filter', locations);
        this.populateSelect('priority-filter', priorities);
    }

    populateSelect(selectId, options) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        const currentValue = select.value;
        
        // Clear existing options except the first one
        while (select.children.length > 1) {
            select.removeChild(select.lastChild);
        }
        
        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option;
            optionElement.textContent = option;
            select.appendChild(optionElement);
        });
        
        // Restore previous selection if it still exists
        if (currentValue && options.includes(currentValue)) {
            select.value = currentValue;
        }
    }

    clearFilters() {
        this.filters = {
            category: '',
            department: '',
            status: '',
            location: '',
            priority: ''
        };
        
        // Reset filter UI
        Object.keys(this.filters).forEach(filterType => {
            const select = document.getElementById(`${filterType}-filter`);
            if (select) {
                select.value = '';
            }
        });
        
        this.currentPage = 1;
        this.applyFiltersAndSearch();
    }

    applyFiltersAndSearch() {
        if (this.data.length === 0) {
            console.log('No data available for filtering');
            return;
        }

        let filtered = [...this.data];

        // Apply search
        if (this.searchQuery) {
            filtered = filtered.filter(item => {
                const searchFields = [
                    item.name,
                    item.title,
                    item.email,
                    item.description,
                    ...(item.tags || [])
                ].join(' ').toLowerCase();
                
                return searchFields.includes(this.searchQuery);
            });
        }

        // Apply filters
        Object.keys(this.filters).forEach(filterType => {
            const filterValue = this.filters[filterType];
            if (filterValue) {
                filtered = filtered.filter(item => item[filterType] === filterValue);
            }
        });

        // Apply sorting
        filtered.sort((a, b) => {
            let aVal = a[this.sortField];
            let bVal = b[this.sortField];
            
            // Handle different data types
            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }
            
            if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
            if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        this.filteredData = filtered;
        this.calculatePagination();
        this.renderData();
        this.updateResultsInfo();
        this.renderPagination();
        this.updateTableHeaders();
        
        console.log('Applied filters and search. Results:', this.filteredData.length);
    }

    calculatePagination() {
        this.totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        if (this.currentPage > this.totalPages && this.totalPages > 0) {
            this.currentPage = Math.max(1, this.totalPages);
        }
    }

    getCurrentPageData() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        return this.filteredData.slice(startIndex, endIndex);
    }

    renderData() {
        if (this.loading || this.error) return;
        
        if (this.currentView === 'card') {
            this.renderCardView();
        } else {
            this.renderTableView();
        }
    }

    renderCardView() {
        const container = document.getElementById('card-view-container');
        if (!container) return;
        
        const pageData = this.getCurrentPageData();

        if (pageData.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-32);">
                    <p style="color: var(--color-text-secondary); font-size: var(--font-size-lg);">No records found</p>
                </div>
            `;
            return;
        }

        container.innerHTML = pageData.map(item => this.createCardHTML(item)).join('');
    }

    createCardHTML(item) {
        return `
            <div class="data-card fade-in">
                <div class="data-card__header">
                    <div>
                        <h3 class="data-card__title">${this.escapeHtml(item.name)}</h3>
                        <p class="data-card__subtitle">${this.escapeHtml(item.title)}</p>
                    </div>
                    <div class="status-badge status-badge--${item.status.toLowerCase()}">${item.status}</div>
                </div>
                
                <div class="data-card__body">
                    <div class="data-card__info">
                        <div class="data-card__info-item">
                            <span class="data-card__info-label">Category</span>
                            <span class="data-card__info-value">${this.escapeHtml(item.category)}</span>
                        </div>
                        <div class="data-card__info-item">
                            <span class="data-card__info-label">Department</span>
                            <span class="data-card__info-value">${this.escapeHtml(item.department)}</span>
                        </div>
                        <div class="data-card__info-item">
                            <span class="data-card__info-label">Location</span>
                            <span class="data-card__info-value">${this.escapeHtml(item.location)}</span>
                        </div>
                        <div class="data-card__info-item">
                            <span class="data-card__info-label">Experience</span>
                            <span class="data-card__info-value">${item.experience} years</span>
                        </div>
                    </div>
                    
                    <p class="data-card__description">${this.escapeHtml(item.description)}</p>
                    
                    <div class="data-card__tags">
                        ${item.tags.map(tag => `<span class="tag">${this.escapeHtml(tag)}</span>`).join('')}
                    </div>
                    
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${item.progress}%"></div>
                    </div>
                    <div class="progress-text">${item.progress}% Complete</div>
                </div>
                
                <div class="data-card__footer">
                    <div class="rating">
                        <div class="rating-stars">
                            ${this.createStarRating(item.rating)}
                        </div>
                        <span class="rating-value">${item.rating}</span>
                    </div>
                    <div class="priority-badge priority-badge--${item.priority.toLowerCase()}">${item.priority}</div>
                </div>
            </div>
        `;
    }

    renderTableView() {
        const tbody = document.getElementById('table-body');
        if (!tbody) return;
        
        const pageData = this.getCurrentPageData();

        if (pageData.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="10" style="text-align: center; padding: var(--space-32);">
                        <p style="color: var(--color-text-secondary);">No records found</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = pageData.map(item => this.createTableRowHTML(item)).join('');
    }

    createTableRowHTML(item) {
        return `
            <tr class="fade-in">
                <td>${this.escapeHtml(item.name)}</td>
                <td>${this.escapeHtml(item.title)}</td>
                <td>${this.escapeHtml(item.category)}</td>
                <td>${this.escapeHtml(item.department)}</td>
                <td><span class="status-badge status-badge--${item.status.toLowerCase()}">${item.status}</span></td>
                <td>${this.escapeHtml(item.location)}</td>
                <td>$${item.salary.toLocaleString()}</td>
                <td>${item.experience} years</td>
                <td>
                    <div class="table-rating">
                        <div class="table-rating-stars">
                            ${this.createTableStarRating(item.rating)}
                        </div>
                        <span class="table-rating-value">${item.rating}</span>
                    </div>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn" title="View">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                        </button>
                        <button class="action-btn" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }

    createStarRating(rating) {
        const stars = [];
        const fullStars = Math.floor(rating);
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push('<svg class="star filled" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>');
            } else {
                stars.push('<svg class="star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>');
            }
        }
        
        return stars.join('');
    }

    createTableStarRating(rating) {
        const stars = [];
        const fullStars = Math.floor(rating);
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push('<svg class="table-star filled" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>');
            } else {
                stars.push('<svg class="table-star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>');
            }
        }
        
        return stars.join('');
    }

    setView(view) {
        this.currentView = view;
        
        // Update view buttons
        const cardBtn = document.getElementById('card-view');
        const tableBtn = document.getElementById('table-view');
        const cardContainer = document.getElementById('card-view-container');
        const tableContainer = document.getElementById('table-view-container');
        
        if (cardBtn && tableBtn && cardContainer && tableContainer) {
            if (view === 'card') {
                cardBtn.classList.add('view-btn--active');
                tableBtn.classList.remove('view-btn--active');
                cardContainer.classList.remove('hidden');
                tableContainer.classList.add('hidden');
            } else {
                tableBtn.classList.add('view-btn--active');
                cardBtn.classList.remove('view-btn--active');
                tableContainer.classList.remove('hidden');
                cardContainer.classList.add('hidden');
            }
            
            this.renderData();
        }
    }

    updateSortDirectionUI() {
        const btn = document.getElementById('sort-direction');
        if (!btn) return;
        
        const icon = btn.querySelector('.sort-icon');
        const text = btn.querySelector('.sort-direction-text');
        
        if (icon && text) {
            if (this.sortDirection === 'desc') {
                icon.classList.add('desc');
                text.textContent = 'Descending';
            } else {
                icon.classList.remove('desc');
                text.textContent = 'Ascending';
            }
        }
    }

    updateTableHeaders() {
        const headers = document.querySelectorAll('.data-table th.sortable');
        headers.forEach(header => {
            const field = header.getAttribute('data-field');
            header.classList.remove('sort-asc', 'sort-desc');
            
            if (field === this.sortField) {
                header.classList.add(`sort-${this.sortDirection}`);
            }
        });
    }

    renderPagination() {
        this.updatePaginationButtons();
        this.renderPageNumbers();
        this.updatePaginationStatus();
    }

    updatePaginationButtons() {
        const firstBtn = document.getElementById('first-page');
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        const lastBtn = document.getElementById('last-page');
        
        if (firstBtn) firstBtn.disabled = this.currentPage === 1;
        if (prevBtn) prevBtn.disabled = this.currentPage === 1;
        if (nextBtn) nextBtn.disabled = this.currentPage === this.totalPages;
        if (lastBtn) lastBtn.disabled = this.currentPage === this.totalPages;
    }

    renderPageNumbers() {
        const container = document.getElementById('page-numbers');
        if (!container) return;
        
        if (this.totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        
        const maxVisible = 5;
        const halfVisible = Math.floor(maxVisible / 2);
        
        let startPage = Math.max(1, this.currentPage - halfVisible);
        let endPage = Math.min(this.totalPages, startPage + maxVisible - 1);
        
        if (endPage - startPage + 1 < maxVisible) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }
        
        const pages = [];
        
        // Add first page and ellipsis if needed
        if (startPage > 1) {
            pages.push(this.createPageButton(1));
            if (startPage > 2) {
                pages.push('<button class="page-btn ellipsis">...</button>');
            }
        }
        
        // Add visible page numbers
        for (let i = startPage; i <= endPage; i++) {
            pages.push(this.createPageButton(i));
        }
        
        // Add ellipsis and last page if needed
        if (endPage < this.totalPages) {
            if (endPage < this.totalPages - 1) {
                pages.push('<button class="page-btn ellipsis">...</button>');
            }
            pages.push(this.createPageButton(this.totalPages));
        }
        
        container.innerHTML = pages.join('');
        
        // Add click listeners to page buttons
        container.querySelectorAll('.page-btn:not(.ellipsis)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = parseInt(e.target.textContent);
                if (!isNaN(page)) {
                    this.goToPage(page);
                }
            });
        });
    }

    createPageButton(page) {
        const isActive = page === this.currentPage ? ' active' : '';
        return `<button class="page-btn${isActive}">${page}</button>`;
    }

    updatePaginationStatus() {
        const statusEl = document.getElementById('pagination-status-text');
        if (statusEl) {
            statusEl.textContent = `Page ${this.currentPage} of ${this.totalPages}`;
        }
    }

    goToPage(page) {
        if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
            this.currentPage = page;
            this.renderData();
            this.renderPagination();
        }
    }

    updateResultsInfo() {
        const resultsEl = document.getElementById('results-count');
        if (!resultsEl) return;
        
        const total = this.filteredData.length;
        const start = (this.currentPage - 1) * this.itemsPerPage + 1;
        const end = Math.min(this.currentPage * this.itemsPerPage, total);
        
        if (total === 0) {
            resultsEl.textContent = 'No records found';
        } else {
            resultsEl.textContent = `Showing ${start}-${end} of ${total} records`;
        }
    }

    setLoading(loading) {
        this.loading = loading;
        const spinner = document.getElementById('loading-spinner');
        const dataContainer = document.getElementById('data-container');
        const errorState = document.getElementById('error-state');
        
        if (spinner && dataContainer && errorState) {
            if (loading) {
                spinner.classList.remove('hidden');
                dataContainer.classList.add('hidden');
                errorState.classList.add('hidden');
            } else {
                spinner.classList.add('hidden');
                if (!this.error) {
                    dataContainer.classList.remove('hidden');
                }
            }
        }
    }

    showError() {
        const spinner = document.getElementById('loading-spinner');
        const dataContainer = document.getElementById('data-container');
        const errorState = document.getElementById('error-state');
        
        if (spinner && dataContainer && errorState) {
            spinner.classList.add('hidden');
            dataContainer.classList.add('hidden');
            errorState.classList.remove('hidden');
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing dashboard...');
    new DataDashboard();
});