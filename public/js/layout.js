export function renderSidebar(activePage) {
    const menuItems = [
        { name: 'Dashboard', icon: 'layout-dashboard', href: '/dashboard.html', id: 'dashboard' },
        { name: 'Productos', icon: 'package', href: '/productos.html', id: 'productos' },
        { name: 'Entradas', icon: 'arrow-down-left', href: '/entrada.html', id: 'entrada' },
        { name: 'Salidas', icon: 'arrow-up-right', href: '/salida.html', id: 'salida' },
        { name: 'Proveedores', icon: 'truck', href: '/proveedores.html', id: 'proveedores' },
        { name: 'Informes', icon: 'file-bar-chart', href: '/informes.html', id: 'informes' },
    ];

    return `
        <aside class="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col fixed inset-y-0 z-50">
            <div class="h-16 flex items-center px-6 border-b border-slate-200">
                <span class="text-blue-600 font-bold text-lg tracking-wider uppercase">Inventario Hub</span>
            </div>
            
            <nav class="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                ${menuItems.map(item => `
                    <a href="${item.href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activePage === item.id
            ? 'bg-blue-50 text-blue-600'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }">
                        <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                        ${item.name}
                    </a>
                `).join('')}
            </nav>

            <div class="p-4 border-t border-slate-200">
                <button id="logout-btn" class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors">
                    <i data-lucide="log-out" class="w-5 h-5"></i>
                    Cerrar Sesión
                </button>
            </div>
        </aside>
    `;
}

export function renderMobileHeader() {
    return `
        <header class="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-40">
            <span class="text-blue-600 font-bold text-lg uppercase">Inv. Hub</span>
            <button class="p-2 text-slate-600">
                <i data-lucide="menu" class="w-6 h-6"></i>
            </button>
        </header>
    `;
}

export function initLayout() {
    lucide.createIcons();

    document.getElementById('logout-btn')?.addEventListener('click', () => {
        // Clear session (in this simple version, just redirect)
        window.location.href = '/login.html';
    });
}
