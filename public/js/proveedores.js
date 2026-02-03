import { get, post, put, del } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Init Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('proveedores');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const suppliersList = document.getElementById('suppliers-list');
const supplierForm = document.getElementById('supplier-form');
const searchInput = document.getElementById('supplier-search');

let allSuppliers = [];
let allProducts = [];
let editingId = null;

async function loadSuppliers() {
    try {
        const [suppliers, products] = await Promise.all([
            get('/suppliers'),
            get('/products')
        ]);
        allSuppliers = suppliers;
        allProducts = products;
        renderSuppliers(allSuppliers);
    } catch (error) {
        console.error('Error loading suppliers:', error);
        suppliersList.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-12 text-center text-red-500">
                    <i data-lucide="alert-circle" class="w-12 h-12 mx-auto mb-3 text-red-300"></i>
                    <p class="text-sm font-medium">Error al cargar proveedores</p>
                </td>
            </tr>
        `;
        lucide.createIcons();
    }
}

function renderSuppliers(suppliers) {
    if (suppliers.length === 0) {
        suppliersList.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-12 text-center text-slate-500">
                    <i data-lucide="users" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
                    <p class="text-sm font-medium">No hay proveedores registrados</p>
                    <p class="text-xs mt-1">Agrega tu primer proveedor para comenzar</p>
                </td>
            </tr>
        `;
    } else {
        suppliersList.innerHTML = suppliers.map(prov => `
            <tr class="text-sm hover:bg-slate-50 transition-all group">
                <td class="px-6 py-5">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors uppercase">
                            ${prov.nombre.substring(0, 2)}
                        </div>
                        <div>
                            <div class="font-bold text-slate-900 leading-none">${prov.nombre}</div>
                            <div class="text-[10px] text-slate-400 font-mono mt-1">ID: ${prov.id}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-5">
                    <div class="flex flex-col gap-1">
                        ${prov.contacto ? `
                        <span class="font-medium text-slate-700 flex items-center gap-1.5">
                            <i data-lucide="user" class="w-3.5 h-3.5 text-slate-400"></i> ${prov.contacto}
                        </span>
                        ` : ''}
                        ${prov.telefono ? `
                        <span class="text-xs text-blue-600 font-bold flex items-center gap-1.5">
                            <i data-lucide="phone" class="w-3 h-3 text-blue-400"></i> ${prov.telefono}
                        </span>
                        ` : ''}
                    </div>
                </td>
                <td class="px-6 py-5">
                    <div class="flex items-start gap-1.5 max-w-[200px]">
                        <i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5"></i>
                        <span class="text-xs text-slate-600 leading-tight">${prov.direccion || 'No especificada'}</span>
                    </div>
                </td>
                <td class="px-6 py-5">
                    <div class="flex flex-wrap gap-1 justify-center max-w-[250px] mx-auto">
                        ${allProducts
                .filter(p => p.id_proveedor == prov.id)
                .slice(0, 3)
                .map(p => `
                                <span class="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-medium border border-slate-200">
                                    ${p.nombre}
                                </span>
                            `).join('') || '<span class="text-[10px] text-slate-400">Sin productos</span>'}
                        ${allProducts.filter(p => p.id_proveedor == prov.id).length > 3 ?
                `<span class="text-[10px] text-blue-500 font-bold ml-1">+${allProducts.filter(p => p.id_proveedor == prov.id).length - 3}</span>` : ''}
                    </div>
                </td>
                <td class="px-6 py-5 text-right">
                    <div class="flex items-center justify-end gap-2">
                        <button class="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100 btn-edit" data-id="${prov.id}" title="Editar">
                            <i data-lucide="pencil" class="w-4 h-4"></i>
                        </button>
                        <button class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100 btn-delete" data-id="${prov.id}" title="Eliminar">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    lucide.createIcons();

    // Attach delete events
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.currentTarget.dataset.id;
            if (confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
                try {
                    await del(`/suppliers/${id}`);
                    loadSuppliers();
                } catch (error) {
                    alert('Error al eliminar proveedor: ' + error.message);
                }
            }
        });
    });

    // Attach edit events
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const prov = allSuppliers.find(s => s.id == id);
            if (prov) {
                editingId = id;
                document.getElementById('nombre').value = prov.nombre;
                document.getElementById('contacto').value = prov.contacto || '';
                document.getElementById('telefono').value = prov.telefono || '';
                document.getElementById('correo').value = prov.correo || '';
                document.getElementById('direccion').value = prov.direccion || '';

                // Change button text
                const submitBtn = supplierForm.querySelector('button[type="submit"]');
                submitBtn.innerHTML = '<i data-lucide="refresh-cw" class="w-4 h-4"></i> Actualizar Proveedor';
                lucide.createIcons();

                // Scroll to form
                supplierForm.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = allSuppliers.filter(prov =>
        prov.nombre.toLowerCase().includes(query) ||
        (prov.contacto && prov.contacto.toLowerCase().includes(query)) ||
        (prov.telefono && prov.telefono.toLowerCase().includes(query))
    );
    renderSuppliers(filtered);
});

supplierForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(supplierForm);
    const data = Object.fromEntries(formData.entries());

    try {
        if (editingId) {
            await put(`/suppliers/${editingId}`, data);
            alert('Proveedor actualizado con éxito');
            editingId = null;
            const submitBtn = supplierForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i data-lucide="save" class="w-4 h-4"></i> Registrar Proveedor';
        } else {
            await post('/suppliers', data);
            alert('Proveedor registrado con éxito');
        }
        supplierForm.reset();
        loadSuppliers();
    } catch (error) {
        alert('Error al procesar solicitud: ' + error.message);
    }
});

loadSuppliers();
