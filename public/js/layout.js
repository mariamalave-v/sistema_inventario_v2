export function renderSidebar(activePage) {
    const menuItems = [
        { name: 'Inicio', icon: 'layout-dashboard', href: '/dashboard.html', id: 'dashboard' },
        { name: 'Productos', icon: 'package', href: '/productos.html', id: 'productos' },
        { name: 'Entradas', icon: 'arrow-down-left', href: '/entrada.html', id: 'entrada' },
        { name: 'Salidas', icon: 'arrow-up-right', href: '/salida.html', id: 'salida' },
        { name: 'Proveedores', icon: 'truck', href: '/proveedores.html', id: 'proveedores' },
        { name: 'Informes', icon: 'file-bar-chart', href: '/informes.html', id: 'informes' },
        { name: 'Bajo Stock', icon: 'alert-triangle', href: '/bajo-stock.html', id: 'bajo-stock' },
        { name: 'Configuración', icon: 'settings', href: '/configuracion.html', id: 'config' },
    ];

    return `
        <aside class="w-64 bg-slate-900 border-r border-slate-800 hidden lg:flex flex-col fixed inset-y-0 z-50">
            <div class="h-20 flex flex-col justify-center items-center px-4 border-b border-slate-800">
                <span class="text-white font-bold text-lg tracking-wider uppercase leading-none">LA ESQUINA <span class="text-blue-400">EXPRESS</span></span>
                <span class="text-[11px] text-slate-500 font-bold uppercase tracking-[0.15em] mt-2">Sistema de Inventario</span>
            </div>
            
            <nav class="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                ${menuItems.map(item => `
                    <a href="${item.href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activePage === item.id
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }">
                        <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                        ${item.name}
                    </a>
                `).join('')}
            </nav>

            <div class="p-4 border-t border-slate-800">
                <button id="logout-btn" class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-900/20 hover:text-red-400 w-full transition-all duration-200">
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
