<div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
            <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <i data-lucide="bar-chart-3" class="text-blue-600"></i> Informes de Ganancias
            </h2>
            <p class="text-sm text-slate-500 italic">Análisis financiero detallado de ingresos y rentabilidad.</p>
        </div>

        <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <a href="?view=informes&period=diario" class="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all <?php echo ($_GET['period'] ?? 'diario') === 'diario' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'; ?>">
                <i data-lucide="calendar-clock"></i> DIARIO
            </a>
            <a href="?view=informes&period=semanal" class="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all <?php echo ($_GET['period'] ?? '') === 'semanal' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'; ?>">
                <i data-lucide="calendar-days"></i> SEMANAL
            </a>
            <a href="?view=informes&period=mensual" class="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all <?php echo ($_GET['period'] ?? '') === 'mensual' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'; ?>">
                <i data-lucide="calendar-range"></i> MENSUAL
            </a>
        </div>
    </div>

    <?php $period = $_GET['period'] ?? 'diario'; ?>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Ventas</p>
            <div class="flex items-center justify-between">
                <h3 class="text-2xl font-black text-slate-900">$<?php echo number_format($profitData['ventas'] ?? 0, 2); ?></h3>
                <div class="bg-blue-50 p-2 rounded-lg text-blue-600">
                    <i data-lucide="shopping-cart"></i>
                </div>
            </div>
            <p class="text-[11px] text-green-500 font-bold mt-2 flex items-center gap-1">
                <i data-lucide="trending-up"></i> +<?php echo $profitData['crecimiento'] ?? 15; ?>% vs período anterior
            </p>
        </div>

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Costos de Inversión</p>
            <div class="flex items-center justify-between">
                <h3 class="text-2xl font-black text-slate-900">$<?php echo number_format($profitData['costos'] ?? 0, 2); ?></h3>
                <div class="bg-orange-50 p-2 rounded-lg text-orange-600">
                    <i data-lucide="truck"></i>
                </div>
            </div>
            <p class="text-[11px] text-slate-400 font-medium mt-2">70% de los ingresos totales</p>
        </div>

        <div class="bg-white p-6 rounded-xl border border-blue-100 shadow-sm bg-blue-50/20">
            <p class="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Ganancia Neta</p>
            <div class="flex items-center justify-between">
                <h3 class="text-2xl font-black text-blue-700">$<?php echo number_format($profitData['ganancia'] ?? 0, 2); ?></h3>
                <div class="bg-blue-600 p-2 rounded-lg text-white">
                    <i data-lucide="dollar-sign"></i>
                </div>
            </div>
            <p class="text-[11px] text-blue-500 font-bold mt-2">Margen de utilidad: <?php echo $profitData['margen'] ?? 30; ?>%</p>
        </div>

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Líder en Ventas</p>
            <div class="flex items-center justify-between">
                <h3 class="text-xl font-bold text-slate-800"><?php echo $profitData['top_categoria'] ?? 'Víveres'; ?></h3>
                <div class="bg-purple-50 p-2 rounded-lg text-purple-600">
                    <i data-lucide="tag"></i>
                </div>
            </div>
            <p class="text-[11px] text-slate-400 font-medium mt-2">Mayor rotación de inventario</p>
        </div>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 bg-slate-50 border-b border-slate-200">
            <h4 class="font-black text-slate-800 text-xs uppercase tracking-widest">Desglose por Departamento</h4>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left">
                <thead>
                    <tr class="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100">
                        <th class="px-6 py-4 font-semibold">Categoría</th>
                        <th class="px-6 py-4 font-semibold text-center">Ventas Totales</th>
                        <th class="px-6 py-4 font-semibold text-center">Costo Mercancía</th>
                        <th class="px-6 py-4 font-semibold text-center">Utilidad Bruta</th>
                        <th class="px-6 py-4 font-semibold text-right">Rendimiento</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-50">
                    <?php if (empty($categoryBreakdown)): ?>
                    <tr>
                        <td colspan="5" class="px-6 py-12 text-center text-slate-500">
                            <i data-lucide="bar-chart-3" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
                            <p class="text-sm font-medium">No hay datos de ventas para este período</p>
                            <p class="text-xs mt-1">Intenta con otro período o registra algunas ventas</p>
                        </td>
                    </tr>
                    <?php else: ?>
                        <?php foreach ($categoryBreakdown as $idx => $cat): ?>
                        <tr class="text-sm hover:bg-slate-50/50 transition-colors">
                            <td class="px-6 py-4 font-bold text-slate-800"><?php echo htmlspecialchars($cat['categoria']); ?></td>
                            <td class="px-6 py-4 text-center font-mono text-slate-600">$<?php echo number_format($cat['ventas'], 2); ?></td>
                            <td class="px-6 py-4 text-center font-mono text-slate-600">$<?php echo number_format($cat['costos'], 2); ?></td>
                            <td class="px-6 py-4 text-center">
                                <span class="font-black text-blue-600">
                                    $<?php echo number_format($cat['utilidad'], 2); ?>
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end gap-1.5 text-green-500 font-bold text-xs">
                                    <i data-lucide="trending-up"></i> <?php echo $cat['ventas'] > 0 ? round(($cat['utilidad'] / $cat['ventas']) * 100, 1) : 0; ?>%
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