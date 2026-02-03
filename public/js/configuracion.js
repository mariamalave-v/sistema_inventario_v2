import { get, post, put, del } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('config');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const tabs = ['categories', 'brands', 'units'];
let currentTab = 'categories';
const endpoints = {
    categories: '/categories',
    brands: '/brands',
    units: '/units'
};
const titles = {
    categories: 'Categorías de Productos',
    brands: 'Marcas Comerciales',
    units: 'Unidades de Medida / Presentaciones'
};

const modal = document.getElementById('config-modal');
const form = document.getElementById('config-form');
const listContainer = document.getElementById('data-list');

// Define functions FIRST
function switchTab(tab) {
    currentTab = tab;
    // Update UI
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        if (t === tab) {
            btn.classList.add('bg-white', 'text-blue-600', 'shadow-sm');
            btn.classList.remove('text-slate-500');
        } else {
            btn.classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
            btn.classList.add('text-slate-500');
        }
    });

    document.getElementById('section-title').textContent = titles[tab];

    // Toggle extra fields
    if (tab === 'units') document.getElementById('field-abbrev').classList.remove('hidden');
    else document.getElementById('field-abbrev').classList.add('hidden');

    loadData();
}

async function loadData() {
    listContainer.innerHTML = '<tr><td colspan="2" class="px-6 py-8 text-center text-slate-400"><i data-lucide="loader-2" class="animate-spin mb-2"></i></td></tr>';
    lucide.createIcons();

    try {
        const data = await get(endpoints[currentTab]);

        if (data.length === 0) {
            listContainer.innerHTML = '<tr><td colspan="2" class="px-6 py-8 text-center text-slate-400 italic">No hay registros aún</td></tr>';
            return;
        }

        listContainer.innerHTML = data.map(item => `
            <tr class="hover:bg-slate-50 transition-colors group">
                <td class="px-6 py-4">
                    <div class="font-bold text-slate-700">${item.nombre}</div>
                    ${item.abreviatura ? `<div class="text-xs text-slate-400 font-mono">${item.abreviatura}</div>` : ''}
                </td>
                <td class="px-6 py-4 text-right">
                    <button onclick="editItem('${item.id}', '${item.nombre}', '${item.abreviatura || ''}')" class="text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50 transition-colors">
                        <i data-lucide="edit-2" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteItem('${item.id}')" class="text-red-400 hover:text-red-700 p-2 rounded hover:bg-red-50 transition-colors">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    } catch (error) {
        console.error(error);
        listContainer.innerHTML = '<tr><td colspan="2" class="text-center text-red-500 py-4">Error al cargar datos</td></tr>';
    }
}

function openModal() {
    modal.classList.remove('hidden');
    form.reset();
    document.getElementById('item-id').value = '';
}

function closeModal() {
    modal.classList.add('hidden');
}

function editItem(id, name, abbrev) {
    modal.classList.remove('hidden');
    document.getElementById('item-id').value = id;
    document.getElementById('item-name').value = name;
    if (currentTab === 'units') document.getElementById('item-abbrev').value = abbrev;
}

function deleteItem(id) {
    if (confirm('¿Eliminar este registro? Si está vinculado a productos podría causar errores.')) {
        del(`${endpoints[currentTab]}/${id}`)
            .then(() => loadData())
            .catch(() => alert('Error al eliminar'));
    }
}

// Attach to window for HTML onclick attributes
window.switchTab = switchTab;
window.openModal = openModal;
window.closeModal = closeModal;
window.editItem = editItem;
window.deleteItem = deleteItem;

// Init listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initial Load
    switchTab('categories'); // Load default tab

    // Explicit listeners not strictly needed if we use window.switchTab in HTML,
    // but good practice. Since HTML already has onclick="switchTab(...)", 
    // we don't need to add duplicated listeners here unless we remove onclick from HTML.
    // For now, relies on the window assignments above.
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('item-id').value;
    const name = document.getElementById('item-name').value;
    const abbrev = document.getElementById('item-abbrev').value;

    const payload = { nombre: name };
    if (currentTab === 'units') payload.abreviatura = abbrev;

    try {
        if (id) await put(`${endpoints[currentTab]}/${id}`, payload);
        else await post(endpoints[currentTab], payload);

        closeModal();
        loadData();
    } catch (error) {
        alert('Error al guardar: ' + error.message);
    }
});
