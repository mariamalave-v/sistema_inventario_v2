import { get, post, put, del } from './api.js'; // I need to add put/del to api.js first!
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Init Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('productos');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const modal = document.getElementById('product-modal');
const form = document.getElementById('product-form');
const listContainer = document.getElementById('products-list');
const searchInput = document.getElementById('search-input');

let allProducts = [];

// Globals for inline onclick handlers (attached to window)
window.openModal = (id = null) => {
    modal.classList.remove('hidden');
    document.getElementById('modal-title').textContent = id ? 'Editar Producto' : 'Nuevo Producto';

    if (id) {
        const product = allProducts.find(p => p.id === id);
        if (product) {
            document.getElementById('product-id').value = product.id;
            document.getElementById('code').value = product.code;
            document.getElementById('name').value = product.name;
            document.getElementById('presentation').value = product.presentation || 'Unidad';
            document.getElementById('price').value = product.price;
            document.getElementById('stock').value = product.stock;
            document.getElementById('min_stock').value = product.min_stock;
        }
    } else {
        form.reset();
        document.getElementById('product-id').value = '';
    }
};

window.closeModal = () => {
    modal.classList.add('hidden');
};

window.deleteProduct = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
        await fetch(`/api/products/${id}`, { method: 'DELETE' }); // Using raw fetch as I haven't updated api.js yet
        loadProducts();
    } catch (error) {
        alert('Error al eliminar: ' + error.message);
    }
};

// Load Data
async function loadProducts() {
    listContainer.innerHTML = '<tr><td colspan="5" class="p-8 text-center text-slate-500">Cargando...</td></tr>';
    try {
        allProducts = await get('/products');
        renderTable(allProducts);
    } catch (error) {
        listContainer.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-red-500">Error: ${error.message}</td></tr>`;
    }
}

function renderTable(products) {
    if (products.length === 0) {
        listContainer.innerHTML = `
            <tr>
                <td colspan="5" class="p-8 text-center text-slate-500 flex flex-col items-center">
                    <i data-lucide="package-open" class="w-10 h-10 mb-2 text-slate-300"></i>
                    No se encontraron productos.
                </td>
            </tr>`;
        lucide.createIcons();
        return;
    }

    listContainer.innerHTML = products.map(p => `
        <tr class="hover:bg-slate-50 transition-colors group">
            <td class="px-6 py-4 font-mono text-xs text-slate-500">${p.code}</td>
            <td class="px-6 py-4">
                <div class="font-medium text-slate-900">${p.name}</div>
                <div class="text-[10px] text-slate-400 font-medium uppercase tracking-wider">${p.presentation || 'Unidad'}</div>
            </td>
            <td class="px-6 py-4 text-center">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${p.stock <= p.min_stock
            ? 'bg-red-100 text-red-700'
            : 'bg-green-100 text-green-700'
        }">
                    ${p.stock}
                </span>
            </td>
            <td class="px-6 py-4 text-right font-mono text-slate-600">$${p.price}</td>
            <td class="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                <button onclick="openModal(${p.id})" class="text-blue-600 hover:text-blue-800 p-1"><i data-lucide="edit-2" class="w-4 h-4"></i></button>
                <button onclick="deleteProduct(${p.id})" class="text-red-500 hover:text-red-700 p-1 ml-2"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
}

// Search
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allProducts.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term)
    );
    renderTable(filtered);
});

// Save
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const id = document.getElementById('product-id').value;

    try {
        let res;
        if (id) {
            // Update
            // Using raw fetch for now as api.js needs update
            const response = await fetch(`/api/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            res = await response.json();
            if (!response.ok) throw new Error(res.error);
        } else {
            // Create
            res = await post('/products', data);
        }

        closeModal();
        loadProducts();
    } catch (error) {
        alert(error.message);
    }
});

// Initial Load
loadProducts();
