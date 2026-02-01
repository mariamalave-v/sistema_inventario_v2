<div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <i data-lucide="package" class="text-blue-600"></i> Catálogo de Productos
            </h2>
            <p class="text-sm text-slate-500 italic">Inventario segmentado por departamentos operativos.</p>
        </div>
        <a href="?view=registro" class="flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-700 transition-all shadow-md">
            <i data-lucide="plus-circle"></i> Nuevo Producto
        </a>
    </div>

    <?php foreach ($categories as $cat): ?>
        <?php
        $productsInCat = array_filter($inventoryData, function ($p) use ($cat) {
            return $p['categoria'] === $cat;
        });
        ?>
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-2 h-6 bg-blue-600 rounded-full"></div>
                    <h3 class="font-black text-slate-800 uppercase tracking-widest text-sm"><?php echo htmlspecialchars($cat); ?></h3>
                </div>
                <span class="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-blue-200">
                    <?php echo count($productsInCat); ?> ÍTEMS
                </span>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead>
                        <tr class="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100">
                            <th class="px-6 py-3 font-semibold">Código</th>
                            <th class="px-6 py-3 font-semibold">Nombre del Producto</th>
                            <th class="px-6 py-3 font-semibold text-center">Presentación</th>
                            <th class="px-6 py-3 font-semibold text-center">Stock</th>
                            <th class="px-6 py-3 font-semibold text-center">Estado</th>
                            <th class="px-6 py-3 font-semibold text-right">Precio</th>
                            <th class="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50">
                        <?php foreach ($productsInCat as $p): ?>
                        <tr class="text-sm hover:bg-slate-50/50 transition-colors">
                            <td class="px-6 py-4 font-mono text-xs font-bold text-blue-600"><?php echo htmlspecialchars($p['id']); ?></td>
                            <td class="px-6 py-4">
                                <div class="font-bold text-slate-800"><?php echo htmlspecialchars($p['nombre']); ?></div>
                            </td>
                            <td class="px-6 py-4 text-center text-slate-500 font-medium"><?php echo htmlspecialchars($p['presentacion']); ?></td>
                            <td class="px-6 py-4 text-center font-mono font-black text-slate-900"><?php echo $p['stock']; ?></td>
                            <td class="px-6 py-4 text-center">
                                <?php if ($p['status'] === 'Normal'): ?>
                                <span class="text-green-600 bg-green-50 px-2 py-0.5 rounded text-[9px] font-black border border-green-100">OK</span>
                                <?php elseif ($p['status'] === 'Bajo'): ?>
                                <span class="text-orange-600 bg-orange-50 px-2 py-0.5 rounded text-[9px] font-black border border-orange-100">BAJO</span>
                                <?php elseif ($p['status'] === 'Crítico'): ?>
                                <span class="text-red-600 bg-red-50 px-2 py-0.5 rounded text-[9px] font-black border border-red-100">CRÍTICO</span>
                                <?php else: ?>
                                <span class="text-slate-600 bg-slate-50 px-2 py-0.5 rounded text-[9px] font-black border border-slate-100">SIN STOCK</span>
                                <?php endif; ?>
                            </td>
                            <td class="px-6 py-4 text-right font-black text-slate-900"><?php echo '$' . number_format($p['precio'], 2); ?></td>
                            <td class="px-6 py-4 text-right">
                                <button class="p-1.5 hover:bg-white rounded-lg text-slate-300 hover:text-slate-600 border border-transparent hover:border-slate-200 transition-all">
                                    <i data-lucide="more-vertical"></i>
                                </button>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    <?php endforeach; ?>
</div>