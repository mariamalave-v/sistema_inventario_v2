import { get } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Initialize Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('dashboard');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

// Date
const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
const dateString = new Date().toLocaleDateString('es-ES', dateOptions);
document.getElementById('current-date').textContent = dateString.charAt(0).toUpperCase() + dateString.slice(1);

// Load Data
async function loadDashboard() {
    try {
        const data = await get('/dashboard/summary');

        // Render Low Stock
        const lowStockList = document.getElementById('low-stock-list');
        if (data.lowStock.length === 0) {
            lowStockList.innerHTML = `
                <tr>
                    <td colspan="5" class="px-5 py-8 text-center text-slate-500 text-sm">
                        <i data-lucide="check-circle" class="w-8 h-8 mx-auto mb-2 text-green-500"></i>
                        No hay alertas de bajo stock
                    </td>
                </tr>`;
        } else {
            lowStockList.innerHTML = data.lowStock.map(p => `
                <tr class="text-sm hover:bg-orange-50/20 transition-colors">
                    <td class="px-5 py-4">
                        <div class="font-medium text-slate-900">${p.name}</div>
                        <div class="text-[10px] text-slate-400 font-mono">${p.code || ''}</div>
                    </td>
                    <td class="px-5 py-4 text-slate-600 font-medium">${p.brand}</td>
                    <td class="px-5 py-4 text-center text-slate-500 font-medium">${p.presentation || '-'}</td>
                    <td class="px-5 py-4 text-center font-bold text-red-600 italic">${p.stock}</td>
                    <td class="px-5 py-4 text-right text-slate-600 font-medium">${p.min_stock}</td>
                </tr>
            `).join('');
        }

        // Render Recent Movements
        const movementsList = document.getElementById('movements-list');
        if (data.recentMovements.length === 0) {
            movementsList.innerHTML = `
                <tr>
                    <td colspan="4" class="px-5 py-8 text-center text-slate-500 text-sm">
                        <i data-lucide="package" class="w-8 h-8 mx-auto mb-2 text-slate-400"></i>
                        No hay movimientos recientes
                    </td>
                </tr>`;
        } else {
            movementsList.innerHTML = data.recentMovements.map(m => {
                const isEntrada = m.tipo === 'Entrada' || m.tipo === 'entrada';
                const badgeClass = isEntrada
                    ? 'bg-green-50 text-green-700 border-green-100'
                    : 'bg-orange-50 text-orange-700 border-orange-100';
                const icon = isEntrada ? 'arrow-down-left' : 'arrow-up-right';

                return `
                <tr class="text-sm hover:bg-slate-50 transition-colors">
                    <td class="px-5 py-4">
                        <div class="font-medium text-slate-900">${m.producto}</div>
                        <div class="text-[10px] text-slate-400 font-mono tracking-tighter">${m.producto_codigo || ''}</div>
                    </td>
                    <td class="px-5 py-4 text-center">
                        <span class="inline-flex items-center gap-1 px-2 py-1 rounded ${badgeClass} font-black text-[9px] uppercase border">
                            <i data-lucide="${icon}" class="w-2.5 h-2.5"></i> ${m.tipo}
                        </span>
                    </td>
                    <td class="px-5 py-4 font-mono font-bold text-slate-900 text-center">${m.cantidad}</td>
                    <td class="px-5 py-4 text-slate-400 text-right text-[10px]">${new Date(m.fecha).toLocaleDateString()}</td>
                </tr>`;
            }).join('');
        }

        // Render Sales Summary
        const salesList = document.getElementById('sales-list');
        if (data.salesSummary.length === 0) {
            salesList.innerHTML = `
                <tr>
                    <td colspan="5" class="px-8 py-8 text-center text-slate-500 text-sm">
                        <i data-lucide="shopping-cart" class="w-8 h-8 mx-auto mb-2 text-slate-400"></i>
                        No hay ventas registradas recientemente
                    </td>
                </tr>`;
        } else {
            salesList.innerHTML = data.salesSummary.map(s => `
                <tr class="text-sm hover:bg-slate-50 transition-colors">
                    <td class="px-8 py-4 font-mono font-bold text-blue-600 tracking-tighter">#${s.id}</td>
                    <td class="px-8 py-4 font-medium text-slate-700">${s.customer_name || 'Cliente Final'}</td>
                    <td class="px-8 py-4 text-slate-500 italic text-[11px] leading-tight">-</td>
                    <td class="px-8 py-4 font-bold text-slate-900 text-center">$${s.total}</td>
                    <td class="px-8 py-4 text-slate-400 text-right text-[10px] font-medium">${new Date(s.date).toLocaleDateString()}</td>
                </tr>
            `).join('');
        }

        // Re-init icons for new content
        lucide.createIcons();

    } catch (error) {
        console.error(error);
    }
}

loadDashboard();
