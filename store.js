/**
 * Green Leaf Café - Data Store
 * Simulates a backend database using Window.localStorage
 */

const Store = {
    // Keys
    KEYS: {
        MENU: 'glc_menu',
        ORDERS: 'glc_orders',
        TABLES: 'glc_tables'
    },

    // Default Data
    DEFAULTS: {
        MENU: [
            { id: 1, name: 'Ceremonial Matcha Latte', price: 5.50, category: 'tea', image: '/Users/mpa/.gemini/antigravity/brain/102b71a1-0a0b-4e0c-a247-a0fb88bea796/matcha_latte_art_1767702766112.png', description: 'Premium grade matcha whisked to perfection with oat milk.' },
            { id: 2, name: 'Honey Oat Latte', price: 6.00, category: 'coffee', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop', description: 'Espresso with steamed oat milk and local raw honey.' },
            { id: 3, name: 'Single Origin Pour Over', price: 4.50, category: 'coffee', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop', description: 'Rotating selection of ethically sourced beans.' },
            { id: 4, name: 'Pistachio Rose Cake', price: 7.00, category: 'dessert', image: 'https://images.unsplash.com/photo-1551024601-bec027388419?q=80&w=1000&auto=format&fit=crop', description: 'Light sponge cake with pistachio cream and rose petals.' },
            { id: 5, name: 'Lemon Basil Tart', price: 4.00, category: 'dessert', image: 'https://images.unsplash.com/photo-1563729768-749156637eac?q=80&w=1000&auto=format&fit=crop', description: 'Zesty lemon curd with a hint of fresh basil on a buttery crust.' },
            { id: 6, name: 'Lavender Chamomile', price: 4.50, category: 'tea', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=1000&auto=format&fit=crop', description: 'A soothing blend of organic chamomile flowers and lavender.' }
        ],
        ORDERS: [], // Array of { id, items: [], total, table, status, timestamp }
        TABLES: [1, 2, 3, 4, 5, 6, 7, 8]
    },

    // Initialization
    init() {
        if (!localStorage.getItem(this.KEYS.MENU)) {
            localStorage.setItem(this.KEYS.MENU, JSON.stringify(this.DEFAULTS.MENU));
        }
        if (!localStorage.getItem(this.KEYS.ORDERS)) {
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(this.DEFAULTS.ORDERS));
        }
    },

    // Getters
    getMenu() {
        return JSON.parse(localStorage.getItem(this.KEYS.MENU) || '[]');
    },

    getOrders() {
        return JSON.parse(localStorage.getItem(this.KEYS.ORDERS) || '[]');
    },

    // Actions
    addOrder(order) {
        const orders = this.getOrders();
        const newOrder = {
            id: 'ORD-' + Date.now().toString().slice(-6),
            items: order.items,
            total: order.total,
            table: order.table,
            status: 'pending', // pending, preparing, ready, completed
            timestamp: new Date().toISOString()
        };
        orders.push(newOrder);
        this._save(this.KEYS.ORDERS, orders);
        return newOrder;
    },

    updateOrderStatus(orderId, status) {
        const orders = this.getOrders();
        const order = orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            this._save(this.KEYS.ORDERS, orders);
        }
    },

    updateMenuItem(updatedItem) {
        const menu = this.getMenu();
        const index = menu.findIndex(i => i.id === updatedItem.id);
        if (index !== -1) {
            menu[index] = updatedItem;
        } else {
            // new item
            updatedItem.id = Date.now();
            menu.push(updatedItem);
        }
        this._save(this.KEYS.MENU, menu);
    },

    deleteMenuItem(id) {
        let menu = this.getMenu();
        menu = menu.filter(i => i.id !== id);
        this._save(this.KEYS.MENU, menu);
    },

    // Private Save & Broadcast
    _save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
        // Dispatch event for other tabs
        window.dispatchEvent(new StorageEvent('storage', {
            key: key,
            newValue: JSON.stringify(data)
        }));
    },

    // Formatting Helpers
    formatCurrency(amount) {
        return '$' + parseFloat(amount).toFixed(2);
    }
};

// Initialize on load
Store.init();
