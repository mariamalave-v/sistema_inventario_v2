<div class="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
    <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <i data-lucide="users" class="text-blue-600"></i> Lista de Proveedores
                </h2>
                <p class="text-sm text-slate-500 italic">Directorio actual de aliados comerciales y suministros.</p>
            </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[10px] uppercase tracking-widest bg-slate-50/50 border-b border-slate-100">
                            <th class="px-6 py-4 font-semibold">Empresa / ID</th>
                            <th class="px-6 py-4 font-semibold">Contacto Directo</th>
                            <th class="px-6 py-4 font-semibold">Ubicación / Dirección</th>
                            <th class="px-6 py-4 font-semibold">Productos Suministrados</th>
                            <th class="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <?php if (empty($proveedoresData)): ?>
                        <tr>
                            <td colspan="5" class="px-6 py-12 text-center text-slate-500">
                                <i data-lucide="users" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
                                <p class="text-sm font-medium">No hay proveedores registrados</p>
                                <p class="text-xs mt-1">Agrega tu primer proveedor para comenzar</p>
                            </td>
                        </tr>
                        <?php else: ?>
                            <?php foreach ($proveedoresData as $prov): ?>
                            <tr class="text-sm hover:bg-slate-50 transition-all group">
                                <td class="px-6 py-5">
                                    <div class="flex items-center gap-3">
                                        <div class="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors uppercase">
                                            <?php echo substr(htmlspecialchars($prov['nombre']), 0, 2); ?>
                                        </div>
                                        <div>
                                            <div class="font-bold text-slate-900 leading-none"><?php echo htmlspecialchars($prov['nombre']); ?></div>
                                            <div class="text-[10px] text-slate-400 font-mono mt-1"><?php echo htmlspecialchars($prov['id']); ?></div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-5">
                                    <div class="flex flex-col gap-1">
                                        <?php if (!empty($prov['contacto'])): ?>
                                        <span class="font-medium text-slate-700 flex items-center gap-1.5">
                                            <i data-lucide="user" class="w-3.5 h-3.5 text-slate-400"></i> <?php echo htmlspecialchars($prov['contacto']); ?>
                                        </span>
                                        <?php endif; ?>
                                        <?php if (!empty($prov['telefono'])): ?>
                                        <span class="text-xs text-blue-600 font-bold flex items-center gap-1.5">
                                            <i data-lucide="phone" class="w-3 h-3 text-blue-400"></i> <?php echo htmlspecialchars($prov['telefono']); ?>
                                        </span>
                                        <?php endif; ?>
                                    </div>
                                </td>
                                <td class="px-6 py-5">
                                    <div class="flex items-start gap-1.5 max-w-[200px]">
                                        <i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5"></i>
                                        <span class="text-xs text-slate-600 leading-tight"><?php echo htmlspecialchars($prov['direccion'] ?? 'No especificada'); ?></span>
                                    </div>
                                </td>
                                <td class="px-6 py-5">
                                    <div class="flex flex-wrap gap-1.5 max-w-[250px]">
                                        <span class="bg-slate-100 text-slate-600 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-slate-200">
                                            Productos asociados
                                        </span>
                                    </div>
                                </td>
                                <td class="px-6 py-5 text-right">
                                    <div class="flex items-center justify-end gap-2">
                                        <button class="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100">
                                            <i data-lucide="mail"></i>
                                        </button>
                                        <button class="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                                            <i data-lucide="more-vertical"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <div class="space-y-6">
        <div class="flex items-center gap-3 border-b border-gray-200 pb-4">
            <div class="bg-blue-100 p-2 rounded-lg">
                <i data-lucide="user-plus" class="text-blue-600"></i>
            </div>
            <div>
                <h2 class="text-xl font-bold text-slate-800">Registrar Nuevo Proveedor</h2>
                <p class="text-xs text-slate-500 italic uppercase tracking-wider font-semibold">Formulario de Alta</p>
            </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <form>
                <div class="p-8 space-y-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                        <div class="md:col-span-2">
                            <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Nombre Comercial de la Empresa</label>
                            <div class="relative">
                                <i data-lucide="briefcase" class="absolute left-3 top-3.5 text-slate-400 w-4 h-4"></i>
                                <input type="text" placeholder="Ej: Distribuidora Nacional C.A." class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium">
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Nombre de Persona de Contacto</label>
                            <div class="relative">
                                <i data-lucide="user" class="absolute left-3 top-3.5 text-slate-400 w-4 h-4"></i>
                                <input type="text" placeholder="Ej: Juan Pérez" class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium">
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Teléfono / Celular</label>
                            <div class="relative">
                                <i data-lucide="phone" class="absolute left-3 top-3.5 text-slate-400 w-4 h-4"></i>
                                <input type="text" placeholder="0412-0000000" class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono">
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="md:col-span-2">
                            <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Dirección Fiscal / Ubicación</label>
                            <div class="relative">
                                <i data-lucide="map-pin" class="absolute left-3 top-3.5 text-slate-400 w-4 h-4"></i>
                                <input type="text" placeholder="Calle, Sector, Ciudad, Estado" class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium italic">
                            </div>
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Productos que Suministra (Separados por coma)</label>
                            <div class="relative">
                                <i data-lucide="package" class="absolute left-3 top-3.5 text-slate-400 w-4 h-4"></i>
                                <input type="text" placeholder="Ej: Harina, Arroz, Aceite, Pasta..." class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-slate-50 p-6 border-t border-slate-200 flex items-center justify-end gap-3">
                    <button type="reset" class="flex items-center gap-2 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 px-6 py-2.5 rounded-lg font-bold text-sm transition-all border border-slate-200 hover:border-red-200">
                        <i data-lucide="eraser"></i> Limpiar Formulario
                    </button>
                    <button type="submit" class="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-2.5 rounded-lg font-bold text-sm transition-all shadow-md active:scale-95">
                        <i data-lucide="save"></i> Registrar Proveedor
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>