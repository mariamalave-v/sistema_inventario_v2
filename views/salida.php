<div class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
            <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <i data-lucide="log-out" class="text-orange-600 rotate-180"></i> Salida de Mercancía
            </h2>
            <p class="text-sm text-slate-500">Registre productos que salen del inventario.</p>
        </div>
        <button type="button" id="agregarProducto" class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <i data-lucide="plus" class="w-4 h-4"></i> Agregar Producto
        </button>
    </div>

    <div class="max-w-6xl mx-auto">
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <form id="formSalida">
                <div id="productosContainer" class="space-y-6 p-6">
                </div>

                <template id="productoTemplate">
                    <div class="producto-item bg-slate-50 p-4 rounded-lg border border-slate-200 relative">
                        <button type="button" class="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors" onclick="this.closest('.producto-item').remove()">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="md:col-span-2">
                                <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Producto</label>
                                <div class="flex gap-2">
                                    <div class="relative flex-1">
                                        <i data-lucide="search" class="absolute left-3 top-3 text-slate-400"></i>
                                        <input type="text" name="productos[][busqueda]" placeholder="Escanear código o buscar nombre..." class="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium">
                                    </div>
                                    <button type="button" class="flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors group">
                                        <i data-lucide="scan-line" class="group-hover:scale-110 transition-transform"></i>
                                        <span class="text-xs font-bold uppercase tracking-tighter">Escanear</span>
                                    </button>
                                </div>
                            </div>

                            <div class="md:col-span-2">
                                <label class="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2 italic">Información del Producto</label>
                                <div class="bg-slate-50/50 p-4 rounded-lg border border-dashed border-slate-200 flex items-center justify-between">
                                    <div class="flex items-center gap-3">
                                        <div class="p-2 bg-white rounded border border-slate-100">
                                            <i data-lucide="package"></i>
                                        </div>
                                        <div>
                                            <p class="text-sm font-bold text-slate-700">Ningún producto seleccionado</p>
                                            <p class="text-xs text-slate-400">Seleccione un producto para ver sus detalles</p>
                                        </div>
                                    </div>
                                    <div class="text-right">
                                        <p class="text-[10px] text-slate-400 font-bold uppercase">Stock Actual</p>
                                        <p class="text-xl font-black text-slate-300">--</p>
                                    </div>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                <div>
                                    <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Cantidad de Salida</label>
                                    <input type="number" name="productos[][cantidad]" placeholder="0" class="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none font-bold">
                                </div>

                                <div>
                                    <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Motivo de la Salida</label>
                                    <div class="relative">
                                        <i data-lucide="file-warning" class="absolute left-3 top-3 text-slate-400"></i>
                                        <select name="productos[][motivo]" class="motivo-salida w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none appearance-none cursor-pointer">
                                            <option value="" disabled selected>Seleccione motivo...</option>
                                            <option value="comercial">Salida Comercial</option>
                                            <option value="dano">Producto Dañado</option>
                                            <option value="vencimiento">Producto Vencido</option>
                                            <option value="devolucion">Devolución a Proveedor</option>
                                            <option value="error">Error de Inventario</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <!-- Sección de detalles de venta comercial (inicialmente oculta) -->
                            <div class="detalles-venta hidden md:col-span-2 mt-2 p-4 bg-blue-50 rounded-lg border border-blue-100">
                                <h4 class="text-sm font-bold text-blue-800 mb-3 flex items-center gap-2">
                                    <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                                    Detalles de la Venta
                                </h4>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label class="block text-xs font-medium text-blue-700 mb-1">Moneda</label>
                                        <select name="productos[][moneda]" class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option value="VES">Bolívares (VES)</option>
                                            <option value="USD">Dólares (USD)</option>
                                            <option value="EUR">Euros (EUR)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-medium text-blue-700 mb-1">Precio de Venta</label>
                                        <div class="relative">
                                            <span class="absolute left-3 top-2 text-slate-500 text-sm"></span>
                                            <input type="number" step="0.01" name="productos[][precio]" placeholder="0.00" class="w-full pl-10 pr-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-medium text-blue-700 mb-1">Método de Pago</label>
                                        <select name="productos[][metodo_pago]" class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option value="efectivo">Efectivo</option>
                                            <option value="transferencia">Transferencia</option>
                                            <option value="debito">Tarjeta de Débito</option>
                                            <option value="credito">Tarjeta de Crédito</option>
                                            <option value="pago_movil">Pago Móvil</option>
                                        </select>
                                    </div>
                                    <div class="md:col-span-3">
                                        <label class="block text-xs font-medium text-blue-700 mb-1">Notas Adicionales</label>
                                        <textarea name="productos[][notas]" rows="2" class="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Observaciones sobre la venta..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <!-- Resumen de la salida -->
                <div class="border-t border-slate-200 p-6 bg-slate-50">
                    <h3 class="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <i data-lucide="clipboard-list" class="text-orange-600"></i>
                        Resumen de la Salida
                    </h3>
                    
                    <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        <div class="grid grid-cols-12 bg-slate-50 border-b border-slate-200 p-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                            <div class="col-span-5">Producto</div>
                            <div class="col-span-2 text-center">Cantidad</div>
                            <div class="col-span-2 text-center">Motivo</div>
                            <div class="col-span-3 text-right">Acciones</div>
                        </div>
                        <div id="resumenProductos" class="divide-y divide-slate-100">
                            <div class="p-3 text-sm text-slate-500 text-center">
                                No hay productos agregados
                            </div>
                        </div>
                        <div class="bg-slate-50 p-3 border-t border-slate-200 flex justify-between items-center">
                            <span class="text-sm font-medium text-slate-700">Total de productos: <span id="totalProductos">0</span></span>
                            <button type="button" id="agregarProductoResumen" class="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                                <i data-lucide="plus" class="w-4 h-4"></i> Agregar otro producto
                            </button>
                        </div>
                    </div>
                </div>

                <script>
                    document.addEventListener('DOMContentLoaded', function() {
                        const productosContainer = document.getElementById('productosContainer');
                        const productoTemplate = document.getElementById('productoTemplate');
                        const agregarProductoBtn = document.getElementById('agregarProducto');
                        const agregarProductoResumenBtn = document.getElementById('agregarProductoResumen');
                        const resumenProductos = document.getElementById('resumenProductos');
                        const totalProductosSpan = document.getElementById('totalProductos');
                        
                        // Función para agregar un nuevo producto
                        function agregarProducto() {
                            const nuevoProducto = productoTemplate.content.cloneNode(true);
                            productosContainer.appendChild(nuevoProducto);
                            actualizarResumen();
                            
                            // Inicializar tooltips y eventos para el nuevo producto
                            const selects = productosContainer.querySelectorAll('select:not([x-data])');
                            selects.forEach(select => {
                                if (!select.hasAttribute('x-data')) {
                                    select.addEventListener('change', manejarCambioSelect);
                                }
                            });
                            
                            // Actualizar moneda en tiempo real
                            const monedaSelects = productosContainer.querySelectorAll('select[name$="[moneda]"]');
                            monedaSelects.forEach(select => {
                                if (!select.hasAttribute('data-initialized')) {
                                    select.addEventListener('change', function() {
                                        const simbolo = this.value === 'USD' ? '$' : this.value === 'EUR' ? '€' : 'Bs.';
                                        this.previousElementSibling.textContent = simbolo;
                                    });
                                    select.setAttribute('data-initialized', 'true');
                                }
                            });
                        }
                        
                        // Función para manejar cambios en los selects de motivo
                        function manejarCambioSelect(e) {
                            if (e.target.classList.contains('motivo-salida')) {
                                const detallesVenta = e.target.closest('.producto-item').querySelector('.detalles-venta');
                                if (e.target.value === 'comercial') {
                                    detallesVenta.classList.remove('hidden');
                                } else {
                                    detallesVenta.classList.add('hidden');
                                }
                            }
                        }
                        
                        // Función para actualizar el resumen
                        function actualizarResumen() {
                            const productos = document.querySelectorAll('.producto-item');
                            let total = 0;
                            
                            // Limpiar resumen
                            resumenProductos.innerHTML = '';
                            
                            if (productos.length === 0) {
                                resumenProductos.innerHTML = `
                                    <div class="p-3 text-sm text-slate-500 text-center">
                                        No hay productos agregados
                                    </div>
                                `;
                            } else {
                                productos.forEach((producto, index) => {
                                    const cantidad = producto.querySelector('input[type="number"]').value || '0';
                                    const motivo = producto.querySelector('.motivo-salida').value || 'No especificado';
                                    const motivoText = producto.querySelector(`.motivo-salida option[value="${motivo}"]`).textContent;
                                    
                                    const fila = document.createElement('div');
                                    fila.className = 'grid grid-cols-12 p-3 hover:bg-slate-50 items-center';
                                    fila.innerHTML = `
                                        <div class="col-span-5 font-medium text-slate-800">Producto ${index + 1}</div>
                                        <div class="col-span-2 text-center text-slate-600">${cantidad} und</div>
                                        <div class="col-span-2 text-center">
                                            <span class="px-2 py-1 text-xs rounded-full ${motivo === 'comercial' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}">
                                                ${motivoText}
                                            </span>
                                        </div>
                                        <div class="col-span-3 text-right">
                                            <button type="button" class="text-blue-600 hover:text-blue-800 mr-3" onclick="this.closest('.producto-item').scrollIntoView({behavior: 'smooth'});">
                                                <i data-lucide="edit" class="w-4 h-4 inline-block"></i>
                                            </button>
                                            <button type="button" class="text-red-600 hover:text-red-800" onclick="this.closest('.producto-item').remove(); actualizarResumen();">
                                                <i data-lucide="trash-2" class="w-4 h-4 inline-block"></i>
                                            </button>
                                        </div>
                                    `;
                                    resumenProductos.appendChild(fila);
                                    total++;
                                });
                            }
                            
                            totalProductosSpan.textContent = total;
                            
                            // Actualizar íconos de Lucide
                            if (window.lucide) {
                                window.lucide.createIcons();
                            }
                        }
                        
                        // Event Listeners
                        agregarProductoBtn.addEventListener('click', agregarProducto);
                        agregarProductoResumenBtn.addEventListener('click', agregarProducto);
                        
                        // Delegación de eventos para elementos dinámicos
                        document.addEventListener('change', function(e) {
                            if (e.target.matches('.motivo-salida, select[name$="[cantidad]"], select[name$="[moneda]"], select[name$="[metodo_pago]"], input[name$="[precio]"]')) {
                                actualizarResumen();
                            }
                        });
                        
                        // Agregar primer producto al cargar
                        agregarProducto();
                        
                        // Inicializar tooltips
                        if (window.tippy) {
                            tippy('[data-tippy-content]');
                        }
                    });
                </script>

                <div class="bg-slate-50 p-6 border-t border-slate-200 flex items-center justify-end gap-3">
                    <button type="reset" class="flex items-center gap-2 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 px-6 py-2.5 rounded-lg font-bold text-sm transition-all border border-slate-200 hover:border-red-200">
                        <i data-lucide="eraser"></i> Limpiar Formulario
                    </button>
                    <button type="submit" class="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-md active:scale-95">
                        <i data-lucide="clipboard-list"></i> Registrar Salida
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>