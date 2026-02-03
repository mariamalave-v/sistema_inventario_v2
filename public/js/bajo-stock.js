import { get } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('bajo-stock');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const listContainer = document.getElementById('low-stock-list');
const productCount = document.getElementById('product-count');

async function loadLowStock() {
    try {
        const products = await get('/products');
        const lowStockProducts = products.filter(p => p.stock_actual <= p.stock_minimo);

        renderTable(lowStockProducts);
        productCount.textContent = `${lowStockProducts.length} PRODUCTOS`;
    } catch (error) {
        console.error('Error loading low stock data:', error);
        listContainer.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-12 text-center text-red-500">
                    <i data-lucide="alert-circle" class="w-10 h-10 mx-auto mb-3 text-red-300"></i>
                    <p class="text-sm font-medium">Error al cargar datos del stock</p>
                </td>
            </tr>
        `;
        lucide.createIcons();
    }
}

function renderTable(products) {
    if (products.length === 0) {
        listContainer.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-12 text-center text-slate-500 font-medium">
                    No hay alertas de bajo stock en este momento.
                    <p class="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Inventario en niveles óptimos</p>
                </td>
            </tr>
        `;
        return;
    }

    listContainer.innerHTML = products.map(p => `
        <tr class="text-sm hover:bg-orange-50/30 transition-colors">
            <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                    <div class="p-1.5 bg-orange-100 text-orange-600 rounded-lg">
                        <i data-lucide="package" class="w-4 h-4"></i>
                    </div>
                    <div>
                        <div class="font-medium text-slate-800 leading-tight">${p.nombre}</div>
                        <div class="text-[10px] text-slate-400 font-mono mt-0.5">${p.codigo_producto}</div>
                    </div>
                </div>
            </td>
            <td class="px-4 py-4 text-center text-slate-600 text-sm">${p.unidad_medida || 'Unidad'}</td>
            <td class="px-4 py-4 text-center">
                <span class="inline-block px-2 py-0.5 bg-red-50 text-red-700 font-semibold rounded text-xs border border-red-100">
                    ${p.stock_actual}
                </span>
            </td>
            <td class="px-4 py-4 text-center text-slate-500 font-medium">${p.stock_minimo}</td>
            <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-1 text-red-600 font-semibold">
                    <i data-lucide="trending-down" class="w-4 h-4"></i>
                    <span>-${p.stock_minimo - p.stock_actual}</span>
                </div>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
}

loadLowStock();
