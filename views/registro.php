<div class="space-y-6">
<!-- INICIO VISTA REGISTRO -->
              <div class="flex items-center justify-between border-b border-gray-200 pb-4">
                <div>
                  <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <i data-lucide="plus-circle" class="text-blue-600"></i> Registro de Entrada
                  </h2>
                  <p class="text-sm text-slate-500">Gestione la entrada de nueva mercancía al almacén.</p>
                </div>
              </div>

              <?php 
              echo '<!-- Categorías disponibles: ' . count($categories) . ' -->';
              echo '<!-- Proveedores disponibles: ' . count($providers) . ' -->';
              ?>

              <?php if (isset($_SESSION['success'])): ?>
                <div class="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
                  <i data-lucide="check-circle" class="w-5 h-5"></i>
                  <?php echo htmlspecialchars($_SESSION['success']); unset($_SESSION['success']); ?>
                </div>
              <?php endif; ?>
              
              <?php if (isset($_SESSION['error'])): ?>
                <div class="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2">
                  <i data-lucide="alert-circle" class="w-5 h-5"></i>
                  <?php echo htmlspecialchars($_SESSION['error']); unset($_SESSION['error']); ?>
                </div>
              <?php endif; ?>

              <div class="max-w-4xl mx-auto">
                <form method="POST" action="?view=registro&action=entry_store" id="entryForm" class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div class="p-8 space-y-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Código de Barras</label>
                        <div class="flex gap-2">
                          <div class="relative flex-1">
                            <i data-lucide="barcode" class="absolute left-3 top-3 text-slate-400"></i>
                            <input 
                              type="text" 
                              name="codigo_barras"
                              id="codigo_barras"
                              placeholder="Escanear o digitar..."
                              class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
                              required
                            />
                          </div>
                          <button type="button" onclick="searchProduct(event)" class="flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors group">
                            <i data-lucide="search" class="group-hover:scale-110 transition-transform"></i>
                            <span class="text-xs font-bold uppercase tracking-tighter">Buscar</span>
                          </button>
                        </div>
                      </div>
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Número de Factura</label>
                        <div class="relative">
                          <i data-lucide="hash" class="absolute left-3 top-3 text-slate-400"></i>
                          <input 
                            type="text" 
                            name="factura"
                            placeholder="FAC-00000"
                            class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div class="md:col-span-2">
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Nombre del Producto</label>
                        <div class="relative">
                          <i data-lucide="tag" class="absolute left-3 top-3 text-slate-400"></i>
                          <input type="text" name="nombre_producto" id="nombre_producto" placeholder="Ej: Harina PAN 1kg" class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>
                      </div>
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Categoría</label>
                        <select name="categoria" id="categoria" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none" required>
                          <option value="">Seleccione una categoría</option>
                          <?php foreach ($categories as $cat): ?>
                            <option value="<?php echo htmlspecialchars($cat['nombre']); ?>"><?php echo htmlspecialchars($cat['nombre']); ?></option>
                          <?php endforeach; ?>
                        </select>
                      </div>
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Presentación</label>
                        <div class="flex gap-2">
                          <input type="text" name="presentacion_cantidad" placeholder="Cant." class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                          <select name="presentacion_unidad" class="w-24 px-2 py-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none" required>
                            <option value="KG">KG</option><option value="LT">LT</option><option value="UNID">UNID</option><option value="GR">GR</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Proveedor</label>
                        <div class="relative">
                          <i data-lucide="truck" class="absolute left-3 top-3 text-slate-400"></i>
                          <input type="text" name="proveedor" id="proveedor" placeholder="Empresa proveedora" class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>
                      </div>
                      <div>
                        <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Cantidad a Ingresar</label>
                        <input type="number" name="cantidad" placeholder="0" min="1" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold" required />
                      </div>
                    </div>
                  </div>
                  <div class="bg-slate-50 p-6 border-t border-slate-200 flex items-center justify-end gap-3">
                    <button type="button" onclick="clearForm()" class="flex items-center gap-2 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 px-6 py-2.5 rounded-lg font-bold text-sm transition-all border border-slate-200 hover:border-red-200">
                      <i data-lucide="eraser"></i> Limpiar
                    </button>
                    <button type="submit" class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-md active:scale-95">
                      <i data-lucide="save"></i> Guardar Registro
                    </button>
                  </div>
                </form>
              </div>
            </div>
            
            <script>
            function searchProduct(event) {
                const barcode = document.getElementById('codigo_barras').value.trim();
                if (!barcode) {
                    alert('Por favor ingrese un código de barras');
                    return;
                }
                
                console.log('Buscando producto con código:', barcode);
                
                // Mostrar indicador de carga
                const button = event.target;
                const originalText = button.innerHTML;
                button.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Buscando...';
                button.disabled = true;
                
                fetch(`?action=search_product&barcode=${encodeURIComponent(barcode)}`)
                    .then(response => {
                        console.log('Respuesta HTTP:', response.status, response.statusText);
                        if (!response.ok) {
                            throw new Error(`HTTP error! status: ${response.status}`);
                        }
                        return response.json();
                    })
                    .then(data => {
                        console.log('Datos JSON recibidos:', data);
                        
                        // Restaurar botón
                        button.innerHTML = originalText;
                        button.disabled = false;
                        
                        if (data.success && data.product) {
                            const product = data.product;
                            console.log('Producto encontrado:', product);
                            
                            document.getElementById('nombre_producto').value = product.nombre || '';
                            document.getElementById('categoria').value = product.categoria || '';
                            document.getElementById('proveedor').value = product.proveedor || '';
                            
                            // Mostrar información del producto
                            const info = document.createElement('div');
                            info.className = 'bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mt-2';
                            info.innerHTML = `<i data-lucide="info" class="w-4 h-4 inline mr-2"></i>Producto encontrado: ${product.nombre} (Stock actual: ${product.stock_actual})`;
                            
                            const existing = document.querySelector('.bg-blue-50');
                            if (existing) existing.remove();
                            document.getElementById('codigo_barras').parentNode.appendChild(info);
                            
                            // Re-inicializar iconos
                            if (typeof lucide !== 'undefined') {
                                lucide.createIcons();
                            }
                        } else {
                            console.log('Producto no encontrado');
                            
                            // Producto no encontrado, limpiar campos para nuevo registro
                            document.getElementById('nombre_producto').value = '';
                            document.getElementById('categoria').value = '';
                            document.getElementById('proveedor').value = '';
                            
                            const info = document.createElement('div');
                            info.className = 'bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg mt-2';
                            info.innerHTML = `<i data-lucide="alert-triangle" class="w-4 h-4 inline mr-2"></i>Producto no encontrado. Complete los datos para registrar uno nuevo.`;
                            
                            const existing = document.querySelector('.bg-yellow-50');
                            if (existing) existing.remove();
                            document.getElementById('codigo_barras').parentNode.appendChild(info);
                            
                            if (typeof lucide !== 'undefined') {
                                lucide.createIcons();
                            }
                        }
                    })
                    .catch(error => {
                        console.error('Error completo:', error);
                        
                        // Restaurar botón
                        button.innerHTML = originalText;
                        button.disabled = false;
                        
                        // Mostrar error detallado
                        const errorInfo = document.createElement('div');
                        errorInfo.className = 'bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mt-2';
                        errorInfo.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 inline mr-2"></i>Error: ${error.message}`;
                        
                        const existing = document.querySelector('.bg-red-50');
                        if (existing) existing.remove();
                        document.getElementById('codigo_barras').parentNode.appendChild(errorInfo);
                        
                        if (typeof lucide !== 'undefined') {
                            lucide.createIcons();
                        }
                    });
            }
            
            function clearForm() {
                document.getElementById('entryForm').reset();
                document.querySelectorAll('.bg-blue-50, .bg-yellow-50').forEach(el => el.remove());
            }
            
            // Auto-buscar al presionar Enter en el campo de código
            document.getElementById('codigo_barras').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    searchProduct(e);
                }
            });
            
            // Test inmediato al cargar
            console.log('Script de registro cargado');
            console.log('Elemento codigo_barras:', document.getElementById('codigo_barras'));
            
            // Forzar inicialización inmediata
            setTimeout(function() {
                console.log('Inicialización forzada de iconos...');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                    console.log('Iconos inicializados forzadamente');
                } else {
                    console.error('Lucide sigue sin estar disponible');
                }
            }, 100);
            
            // Ejecutar test de búsqueda automáticamente
            setTimeout(function() {
                console.log('Ejecutando test automático de búsqueda...');
                testSearch();
            }, 2000);
            
            // Inicializar iconos cuando el DOM esté listo
            document.addEventListener('DOMContentLoaded', function() {
                console.log('DOM cargado, verificando Lucide...');
                console.log('typeof lucide:', typeof lucide);
                
                if (typeof lucide !== 'undefined') {
                    console.log('Lucide disponible, creando iconos...');
                    try {
                        lucide.createIcons();
                        console.log('Iconos Lucide creados exitosamente');
                        
                        // Verificar iconos creados
                        const icons = document.querySelectorAll('[data-lucide]');
                        console.log('Total de iconos procesados:', icons.length);
                        
                        icons.forEach((icon, index) => {
                            const hasSvg = icon.querySelector('svg');
                            console.log(`Icono ${index + 1} (${icon.getAttribute('data-lucide')}):`, hasSvg ? 'SVG creado' : 'Sin SVG');
                        });
                    } catch (error) {
                        console.error('Error al crear iconos:', error);
                    }
                } else {
                    console.error('Lucide no está disponible');
                }
            });
            
            // También inicializar después de cualquier cambio dinámico
            setTimeout(function() {
                if (typeof lucide !== 'undefined') {
                    console.log('Re-inicializando iconos...');
                    lucide.createIcons();
                }
            }, 1000);
            
            // Test de búsqueda simple
            function testSearch() {
                console.log('Test de búsqueda iniciado');
                const barcode = 'HAR001';
                console.log('Buscando producto de prueba:', barcode);
                
                fetch(`?action=search_product&barcode=${encodeURIComponent(barcode)}`)
                    .then(response => {
                        console.log('Respuesta HTTP test:', response.status);
                        return response.json();
                    })
                    .then(data => {
                        console.log('Datos test recibidos:', data);
                    })
                    .catch(error => {
                        console.error('Error test:', error);
                    });
            }
            </script>