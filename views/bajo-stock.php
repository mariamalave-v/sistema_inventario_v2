<div class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="relative p-5 bg-gradient-to-r from-orange-50 to-orange-50/50 rounded-xl shadow-sm border border-orange-100 overflow-hidden">
        <div class="absolute -right-4 -top-4 w-20 h-20 bg-orange-200/30 rounded-full"></div>
        <div class="absolute -right-6 -bottom-6 w-28 h-28 bg-orange-100/20 rounded-full"></div>
        
        <div class="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div class="space-y-0.5">
                <div class="flex items-center gap-2">
                    <div class="p-2 bg-white/90 rounded-lg shadow-sm border border-orange-100">
                        <i data-lucide="alert-triangle" class="w-5 h-5 text-orange-500"></i>
                    </div>
                    <h2 class="text-xl font-bold text-orange-700">
                        Control de Reposición
                    </h2>
                </div>
                <p class="text-xs text-orange-600/80 font-medium uppercase tracking-wider">
                    Alertas de Stock Crítico
                </p>
            </div>
            
            <div class="flex-shrink-0 bg-gradient-to-r from-orange-500 to-orange-400 text-white px-4 py-2 rounded-lg font-bold text-xs shadow-sm hover:shadow transition-all flex items-center gap-1.5">
                <i data-lucide="alert-circle" class="w-3.5 h-3.5"></i>
                <span class="whitespace-nowrap"><?php echo count($lowStockAlerts); ?> PRODUCTOS</span>
            </div>
        </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
        <table class="w-full text-left border-collapse">
            <thead>
                <tr class="text-slate-600 text-[10px] font-bold uppercase tracking-wider bg-orange-50 border-b border-orange-100">
                    <th class="px-6 py-3">Identificador / Producto</th>
                    <th class="px-4 py-3 text-center">Presentación</th>
                    <th class="px-4 py-3 text-center">Stock Actual</th>
                    <th class="px-4 py-3 text-center">Stock Mínimo</th>
                    <th class="px-6 py-3 text-right">Déficit</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-orange-50">
                <?php foreach ($lowStockAlerts as $prod): ?>
                <tr class="text-sm hover:bg-orange-50/30 transition-colors">
                    <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                            <div class="p-1.5 bg-orange-100 text-orange-600 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                <i data-lucide="package" class="w-4 h-4"></i>
                            </div>
                            <div>
                                <div class="font-medium text-slate-800 leading-tight"><?php echo $prod['nombre']; ?></div>
                                <div class="text-[10px] text-slate-400 font-mono mt-0.5"><?php echo $prod['id']; ?></div>
                            </div>
                        </div>
                    </td>
                    <td class="px-4 py-4 text-center text-slate-600 text-sm"><?php echo $prod['presentacion']; ?></td>
                    <td class="px-4 py-4 text-center">
                        <span class="inline-block px-2 py-0.5 bg-red-50 text-red-700 font-semibold rounded text-xs border border-red-100">
                            <?php echo $prod['stock']; ?>
                        </span>
                    </td>
                    <td class="px-4 py-4 text-center text-slate-500 font-medium"><?php echo $prod['minimo']; ?></td>
                    <td class="px-6 py-4 text-right">
                        <div class="flex items-center justify-end gap-1 text-red-600 font-semibold">
                            <i data-lucide="trending-down" class="w-4 h-4"></i>
                            <span>-<?php echo $prod['minimo'] - $prod['stock']; ?></span>
                        </div>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        <div class="p-6 bg-slate-50 border-t border-orange-100 flex items-center justify-between">
            <p class="text-xs text-slate-500 italic font-medium">
                * El déficit representa la cantidad necesaria para alcanzar el stock mínimo configurado.
            </p>
            <a href="?view=proveedores" class="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all">
                <i data-lucide="truck"></i> Contactar Proveedores
            </a>
        </div>
    </div>
</div>