import { get, post, put, del } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

document.getElementById('sidebar-container').innerHTML = renderSidebar('productos');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const modal = document.getElementById('product-modal');
const form = document.getElementById('product-form');
const listContainer = document.getElementById('products-list');
const searchInput = document.getElementById('search-input');

// Inputs for aux data
const presentationSelect = document.getElementById('presentation');

let allProducts = [];
let allCategories = [];
let allBrands = [];
let allSuppliers = [];
let allUnits = [];

window.applySelection = (inputId, hiddenId, resultsId, value, label) => {
    const hiddenInput = document.getElementById(hiddenId);
    if (hiddenInput) hiddenInput.value = value;

    const input = document.getElementById(inputId);
    if (input) input.value = label;

    const resultsDiv = document.getElementById(resultsId);
    if (resultsDiv) resultsDiv.classList.add('hidden');
};

function setupSearchableSelect(inputId, hiddenId, resultsId, dataArray) {
    const input = document.getElementById(inputId);
    const resultsDiv = document.getElementById(resultsId);
    const hiddenInput = document.getElementById(hiddenId);

    if (!input || !resultsDiv || !hiddenInput) return;

    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        hiddenInput.value = ''; // Reset ID while typing

        const filtered = dataArray.filter(item =>
            item.nombre.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            resultsDiv.innerHTML = `<div class="px-4 py-3 text-sm text-slate-500 italic">No se encontraron resultados</div>`;
        } else {
            resultsDiv.innerHTML = filtered.map(item => `
                <div class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm transition-colors border-b border-slate-50 last:border-0" 
                    onclick="applySelection('${inputId}', '${hiddenId}', '${resultsId}', '${item.id}', '${item.nombre.replace(/'/g, "\\'")}')">
                    <div class="font-medium text-slate-700">${item.nombre}</div>
                </div>
            `).join('');
        }

        resultsDiv.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !resultsDiv.contains(e.target)) {
            resultsDiv.classList.add('hidden');
        }
    });

    input.addEventListener('focus', () => {
        if (!input.value) {
            input.dispatchEvent(new Event('input'));
        }
    });
}

// Initialize data
async function initData() {
    try {
        const [categories, brands, suppliers, units] = await Promise.all([
            get('/categories'),
            get('/brands'),
            get('/suppliers'),
            get('/units')
        ]);

        allCategories = categories;
        allBrands = brands;
        allSuppliers = suppliers;
        allUnits = units;

        setupSearchableSelect('modal_category_search', 'category', 'modal_category_results', allCategories);
        setupSearchableSelect('modal_brand_search', 'brand', 'modal_brand_results', allBrands);
        setupSearchableSelect('modal_supplier_search', 'supplier', 'modal_supplier_results', allSuppliers);

        const unitsForSearch = allUnits.map(u => ({ ...u, id: u.nombre }));
        setupSearchableSelect('modal_presentation_search', 'presentation', 'modal_presentation_results', unitsForSearch);

        setupDateMask('modal_fecha_vencimiento_mask', 'modal_fecha_vencimiento_real');

        await loadProducts();
    } catch (e) { console.error('Error loading init data:', e); }
}

function setupDateMask(maskId, realId) {
    const maskInput = document.getElementById(maskId);
    const realInput = document.getElementById(realId);

    if (!maskInput || !realInput) return;

    maskInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 8) value = value.slice(0, 8);

        let formatted = "";
        if (value.length > 0) {
            formatted = value.slice(0, 2);
            if (value.length > 2) {
                formatted += "/" + value.slice(2, 4);
                if (value.length > 4) {
                    formatted += "/" + value.slice(4, 8);
                }
            }
        }
        e.target.value = formatted;

        if (formatted.length === 10) {
            const [d, m, y] = formatted.split("/");
            realInput.value = `${y}-${m}-${d}`;
        } else {
            realInput.value = "";
        }
    });

    realInput.addEventListener('change', (e) => {
        if (e.target.value) {
            const [y, m, d] = e.target.value.split("-");
            maskInput.value = `${d}/${m}/${y}`;
        } else {
            maskInput.value = "";
        }
    });
}

function populateSelect(element, data, useNameAsValue = false) {
    // Keep first option (-- Select --)
    const firstOpt = element.firstElementChild;
    element.innerHTML = '';
    element.appendChild(firstOpt);

    data.forEach(item => {
        const opt = document.createElement('option');
        // If useNameAsValue is true, the option value is the Name (e.g. "Kilo"), not ID.
        // This is because 'productos' table stores 'unidad_medida' as TEXT.
        opt.value = useNameAsValue ? item.nombre : item.id;
        opt.textContent = item.nombre + (item.abreviatura ? ` (${item.abreviatura})` : '');
        element.appendChild(opt);
    });
}

window.openModal = (id = null) => {
    modal.classList.remove('hidden');
    document.getElementById('modal-title').textContent = id ? 'Editar Producto' : 'Nuevo Producto';

    // Clear searchable inputs
    ['modal_category_search', 'modal_brand_search', 'modal_supplier_search', 'modal_presentation_search'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    if (id) {
        const p = allProducts.find(x => x.id === id);
        if (p) {
            document.getElementById('product-id').value = p.id;
            document.getElementById('code').value = p.codigo_producto;
            document.getElementById('name').value = p.nombre;
            document.getElementById('presentation').value = p.unidad_medida || '';
            document.getElementById('modal_presentation_search').value = p.unidad_medida || '';
            document.getElementById('price').value = p.precio_venta;
            document.getElementById('cost_price').value = p.precio_costo || 0;
            document.getElementById('stock').value = p.stock_actual;
            document.getElementById('min_stock').value = p.stock_minimo;
            document.getElementById('size').value = p.tamano || '';

            const realDate = document.getElementById('modal_fecha_vencimiento_real');
            const maskDate = document.getElementById('modal_fecha_vencimiento_mask');
            if (p.fecha_vencimiento) {
                const date = new Date(p.fecha_vencimiento);
                const y = date.getFullYear();
                const m = String(date.getMonth() + 1).padStart(2, '0');
                const d = String(date.getDate()).padStart(2, '0');
                realDate.value = `${y}-${m}-${d}`;
                maskDate.value = `${d}/${m}/${y}`;
            } else {
                realDate.value = '';
                maskDate.value = '';
            }

            // Set hidden IDs
            document.getElementById('category').value = p.id_categoria || '';
            document.getElementById('brand').value = p.id_marca || '';
            document.getElementById('supplier').value = p.id_proveedor || '';

            // Set Search Labels
            if (p.id_categoria) {
                const cat = allCategories.find(c => c.id == p.id_categoria);
                document.getElementById('modal_category_search').value = cat ? cat.nombre : '';
            }
            if (p.id_marca) {
                const brand = allBrands.find(b => b.id == p.id_marca);
                document.getElementById('modal_brand_search').value = brand ? brand.nombre : '';
            }
            if (p.id_proveedor) {
                const sup = allSuppliers.find(s => s.id == p.id_proveedor);
                document.getElementById('modal_supplier_search').value = sup ? sup.nombre : '';
            }
        }
    } else {
        form.reset();
        document.getElementById('product-id').value = '';
        document.getElementById('modal_fecha_vencimiento_real').value = '';
        document.getElementById('modal_fecha_vencimiento_mask').value = '';
    }
};

window.closeModal = () => modal.classList.add('hidden');

window.deleteProduct = async (id) => {
    if (confirm('Eliminar?')) {
        await del(`/products/${id}`);
        loadProducts();
    }
};

window.quickAdd = async (type) => {
    const name = prompt(`Ingrese el nombre de la nueva ${type === 'category' ? 'Categoría' : 'Marca'}:`);
    if (!name) return;

    try {
        const endpoint = type === 'category' ? '/categories' : '/brands';
        const res = await post(endpoint, { nombre: name });

        // Refresh selects and select new item
        if (res.success) {
            const data = await get(endpoint); // reload list
            const select = type === 'category' ? categorySelect : brandSelect;
            populateSelect(select, data);
            select.value = res.id; // Auto select new item
        }
    } catch (error) {
        alert('Error al crear: ' + error.message);
    }
};

async function loadProducts() {
    try {
        allProducts = await get('/products');
        renderTable(allProducts);
    } catch (e) { console.error(e); }
}

function renderTable(products) {
    listContainer.innerHTML = products.map(p => {
        const isLowStock = p.stock_actual <= p.stock_minimo;
        const expiryDate = p.fecha_vencimiento ? new Date(p.fecha_vencimiento).toLocaleDateString('es-ES') : '-';

        return `
            <tr class="hover:bg-slate-50 transition-colors group border-b border-slate-100 last:border-0">
                <td class="px-6 py-4 font-mono text-[11px] text-slate-500">${p.codigo_producto}</td>
                <td class="px-6 py-4">
                    <div class="font-bold text-slate-800 text-sm whitespace-nowrap">${p.nombre}</div>
                </td>
                <td class="px-6 py-4 text-[11px] text-slate-600">${p.categoria_nombre || '-'}</td>
                <td class="px-6 py-4 text-[11px] text-slate-600">${p.marca_nombre || '-'}</td>
                <td class="px-6 py-4 text-[11px] text-slate-500 italic">${p.unidad_medida || '-'}</td>
                <td class="px-6 py-4 text-[11px] text-slate-500">${p.tamano || '-'}</td>
                <td class="px-6 py-4 text-[11px] text-slate-600 whitespace-nowrap">${p.proveedor_nombre || '-'}</td>
                <td class="px-6 py-4 text-center">
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-black ${isLowStock ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}">
                        ${p.stock_actual}
                    </span>
                </td>
                <td class="px-6 py-4 text-center text-[11px] text-slate-400 font-bold">${p.stock_minimo}</td>
                <td class="px-6 py-4 text-right font-mono text-[11px] text-slate-500">$${Number(p.precio_costo || 0).toFixed(2)}</td>
                <td class="px-6 py-4 text-right font-mono text-[11px] text-blue-600 font-bold">$${Number(p.precio_venta || 0).toFixed(2)}</td>
                <td class="px-6 py-4 text-[11px] text-slate-500 whitespace-nowrap">${expiryDate}</td>
                <td class="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <div class="flex justify-end gap-1">
                        <button onclick="openModal(${p.id})" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                            <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
                        </button>
                        <button onclick="deleteProduct(${p.id})" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
    lucide.createIcons();
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        codigo_producto: document.getElementById('code').value,
        nombre: document.getElementById('name').value,
        unidad_medida: document.getElementById('presentation').value,
        precio_venta: document.getElementById('price').value,
        precio_costo: document.getElementById('cost_price').value,
        stock_actual: document.getElementById('stock').value,
        stock_minimo: document.getElementById('min_stock').value,
        id_categoria: document.getElementById('category').value || null,
        id_marca: document.getElementById('brand').value || null,
        id_proveedor: document.getElementById('supplier').value || null,
        tamano: document.getElementById('size') ? document.getElementById('size').value : null
    };

    const id = document.getElementById('product-id').value;
    if (id) await put(`/products/${id}`, data);
    else await post('/products', data);

    closeModal();
    loadProducts();
});

// Search filter
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allProducts.filter(p =>
        p.nombre.toLowerCase().includes(term) ||
        p.codigo_producto.toLowerCase().includes(term) ||
        (p.categoria_nombre && p.categoria_nombre.toLowerCase().includes(term)) ||
        (p.marca_nombre && p.marca_nombre.toLowerCase().includes(term)) ||
        (p.proveedor_nombre && p.proveedor_nombre.toLowerCase().includes(term))
    );
    renderTable(filtered);
});

initData();
