import { get } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('informes');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const breakdownList = document.getElementById('breakdown-list');
const periodBtns = document.querySelectorAll('.period-btn');

async function loadReports(period = 'diario') {
    try {
        // Update UI buttons
        periodBtns.forEach(btn => {
            if (btn.dataset.period === period) {
                btn.classList.add('bg-white', 'text-blue-600', 'shadow-sm');
                btn.classList.remove('text-slate-500', 'hover:text-slate-700');
            } else {
                btn.classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
                btn.classList.add('text-slate-500', 'hover:text-slate-700');
            }
        });

        // Fetch Data
        const data = await get(`/reports/summary?period=${period}`);

        // Update Cards
        document.getElementById('total-ventas').textContent = `$${data.profitData.ventas.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        document.getElementById('total-costos').textContent = `$${data.profitData.costos.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        document.getElementById('ganancia-neta').textContent = `$${data.profitData.ganancia.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        document.getElementById('margen-utilidad').textContent = data.profitData.margen;
        document.getElementById('top-categoria').textContent = data.profitData.top_categoria || '--';

        // Update Table
        if (data.categoryBreakdown.length === 0) {
            breakdownList.innerHTML = `
                <tr>
                    <td colspan="5" class="px-6 py-12 text-center text-slate-500">
                        <i data-lucide="bar-chart-3" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
                        <p class="text-sm font-medium">No hay datos de ventas para este período</p>
                        <p class="text-xs mt-1">Intenta con otro período o registra algunas ventas</p>
                    </td>
                </tr>
            `;
        } else {
            breakdownList.innerHTML = data.categoryBreakdown.map(cat => `
                <tr class="text-sm hover:bg-slate-50/50 transition-colors">
                    <td class="px-6 py-4 font-bold text-slate-800">${cat.categoria}</td>
                    <td class="px-6 py-4 text-center font-mono text-slate-600">$${cat.ventas.toFixed(2)}</td>
                    <td class="px-6 py-4 text-center font-mono text-slate-600">$${cat.costos.toFixed(2)}</td>
                    <td class="px-6 py-4 text-center">
                        <span class="font-black text-blue-600">
                            $${cat.utilidad.toFixed(2)}
                        </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <div class="flex items-center justify-end gap-1.5 text-green-500 font-bold text-xs">
                            <i data-lucide="trending-up" class="w-3 h-3"></i> ${cat.ventas > 0 ? Math.round((cat.utilidad / cat.ventas) * 100) : 0}%
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        lucide.createIcons();
    } catch (error) {
        console.error('Error loading reports:', error);
        // Fallback or error message
    }
}

periodBtns.forEach(btn => {
    btn.addEventListener('click', () => loadReports(btn.dataset.period));
});

loadReports();
