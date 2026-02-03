import { get, post } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Initialize Sidebar & Header
document.getElementById('sidebar-container').innerHTML = renderSidebar('salida');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const productosContainer = document.getElementById('productosContainer');
const productoTemplate = document.getElementById('productoTemplate');
const btnAdd = document.getElementById('agregarProducto');
const btnAddResumen = document.getElementById('btn-add-another');
const resumenProductos = document.getElementById('resumenProductos');
const totalProductosSpan = document.getElementById('totalProductos');
const formSalida = document.getElementById('formSalida');
const alertContainer = document.getElementById('alert-container');

// State for products selected in each item slot
const itemsData = new Map(); // element -> product object

function addItem() {
    const clone = productoTemplate.content.cloneNode(true);
    const item = clone.querySelector('.producto-item');

    // Add unique ID for internal tracking
    const itemId = Date.now() + Math.random();
    item.dataset.itemId = itemId;

    // Attach local events
    const btnRemove = item.querySelector('.btn-remove');
    btnRemove.addEventListener('click', () => {
        item.remove();
        updateSummary();
    });

    const selectReason = item.querySelector('.select-reason');
    const detailsCommercial = item.querySelector('.details-commercial');
    selectReason.addEventListener('change', () => {
        if (selectReason.value === 'comercial') {
            detailsCommercial.classList.remove('hidden');
        } else {
            detailsCommercial.classList.add('hidden');
        }
        updateSummary();
    });

    const btnSearch = item.querySelector('.btn-search');
    const inputSearch = item.querySelector('.input-search');

    const performSearch = async () => {
        const code = inputSearch.value.trim();
        if (!code) return;

        btnSearch.disabled = true;
        btnSearch.innerHTML = '<i data-lucide="loader-2" class="animate-spin w-3.5 h-3.5"></i>';
        lucide.createIcons();

        try {
            const res = await get(`/movements/search?code=${encodeURIComponent(code)}`);
            const product = res.product;

            // Show Info
            item.querySelector('.info-producto').classList.remove('hidden');
            item.querySelector('.nombre-display').textContent = product.nombre;
            item.querySelector('.presentacion-display').textContent = product.presentacion || 'Unidad';
            item.querySelector('.stock-display').textContent = product.stock_actual;
            item.querySelector('.input-product-id').value = product.id;

            itemsData.set(itemId, product);
            updateSummary();
        } catch (error) {
            item.querySelector('.info-producto').classList.add('hidden');
            item.querySelector('.input-product-id').value = '';
            itemsData.delete(itemId);
            alert('Producto no encontrado');
        } finally {
            btnSearch.disabled = false;
            btnSearch.innerHTML = '<i data-lucide="scan-line" class="w-3.5 h-3.5"></i> Buscar';
            lucide.createIcons();
        }
    };

    btnSearch.addEventListener('click', performSearch);
    inputSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });

    // Quantity change affects summary
    item.querySelector('.input-quantity').addEventListener('input', updateSummary);

    productosContainer.appendChild(clone);
    lucide.createIcons();
    updateSummary();
}

function updateSummary() {
    const items = document.querySelectorAll('.producto-item');
    resumenProductos.innerHTML = '';
    let total = 0;

    if (items.length === 0) {
        resumenProductos.innerHTML = '<tr><td colspan="4" class="px-4 py-6 text-center text-slate-400 italic">No hay productos agregados</td></tr>';
    } else {
        items.forEach((item, index) => {
            const productId = item.querySelector('.input-product-id').value;
            const productName = item.querySelector('.nombre-display').textContent;
            const quantity = item.querySelector('.input-quantity').value || 0;
            const reason = item.querySelector('.select-reason');
            const reasonText = reason.options[reason.selectedIndex].text;
            const isCommercial = reason.value === 'comercial';

            const tr = document.createElement('tr');
            tr.className = 'hover:bg-slate-50 transition-colors';
            tr.innerHTML = `
                <td class="px-4 py-3">
                    <span class="text-xs font-bold text-slate-800">${productId ? productName : 'Sin seleccionar'}</span>
                </td>
                <td class="px-4 py-3 text-center font-mono font-bold">${quantity}</td>
                <td class="px-4 py-3 text-center text-[10px]">
                    <span class="px-2 py-0.5 rounded-full border ${isCommercial ? 'bg-green-50 text-green-700 border-green-100' : 'bg-slate-50 text-slate-600 border-slate-100'} font-black uppercase">
                        ${reasonText}
                    </span>
                </td>
                <td class="px-4 py-3 text-right">
                    <button type="button" class="text-slate-400 hover:text-red-500" onclick="document.querySelector('[data-item-id=\\'${item.dataset.itemId}\\']').querySelector('.btn-remove').click()">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            `;
            resumenProductos.appendChild(tr);
            total++;
        });
    }

    totalProductosSpan.textContent = total;
    lucide.createIcons();
}

btnAdd.addEventListener('click', addItem);
btnAddResumen.addEventListener('click', addItem);

formSalida.addEventListener('submit', async (e) => {
    e.preventDefault();

    const items = document.querySelectorAll('.producto-item');
    const payload = [];
    let isValid = true;

    if (items.length === 0) {
        alert('Debe agregar al menos un producto');
        return;
    }

    items.forEach(item => {
        const product_id = item.querySelector('.input-product-id').value;
        const quantity = parseInt(item.querySelector('.input-quantity').value);
        const reason = item.querySelector('.select-reason').value;
        const price = item.querySelector('.input-price').value;
        const currency = item.querySelector('.input-currency').value;
        const payment_method = item.querySelector('.input-payment').value;
        const notes = item.querySelector('.input-notes').value;

        // Basic check for search
        const productData = itemsData.get(parseFloat(item.dataset.itemId));

        if (!product_id || !quantity) {
            isValid = false;
            item.classList.add('border-red-500');
            return;
        }

        // Check stock locally before sending (extra safety)
        if (productData && productData.stock_actual < quantity) {
            isValid = false;
            alert(`Stock insuficiente para ${productData.nombre}. Disponible: ${productData.stock_actual}`);
            return;
        }

        payload.push({
            product_id,
            quantity,
            reason,
            price,
            currency,
            payment_method,
            notes,
            reference: 'Manual' // Could add a header-wide field for this if needed
        });
    });

    if (!isValid) {
        alert('Por favor complete todos los campos y verifique el stock');
        return;
    }

    try {
        const res = await post('/movements/exit', { items: payload });

        alertContainer.innerHTML = `
            <div class="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2 mb-4 animate-in fade-in slide-in-from-top-2">
                <i data-lucide="check-circle" class="w-5 h-5"></i>
                ${res.message}
            </div>
        `;
        lucide.createIcons();

        // Clear form
        productosContainer.innerHTML = '';
        itemsData.clear();
        addItem(); // add a fresh empty row

        setTimeout(() => alertContainer.innerHTML = '', 5000);
    } catch (error) {
        alertContainer.innerHTML = `
            <div class="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2 mb-4">
                <i data-lucide="alert-circle" class="w-5 h-5"></i>
                Error: ${error.message}
            </div>
        `;
        lucide.createIcons();
    }
});

// Start with one product item
addItem();
