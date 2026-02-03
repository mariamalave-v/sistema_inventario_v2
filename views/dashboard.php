<div class="flex items-end justify-between pb-6 border-b border-gray-300">
    <h2 class="text-2xl font-black text-slate-800 tracking-tight">Resumen general de las operaciones</h2>
    <div class="text-sm font-medium text-slate-500 italic bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
<?php
$meses = [
    1 => 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];
$dias = [
    'domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'
];
$fecha = getdate();
$dia_semana = $dias[$fecha['wday']];
$dia = $fecha['mday'];
$mes = $meses[$fecha['mon']];
$anio = $fecha['year'];
echo ucfirst($dia_semana) . ', ' . $dia . ' de ' . $mes . ' de ' . $anio;
?>
    </div>
</div>

<div class="grid lg:grid-cols-2 gap-8">
    <div class="bg-white rounded-xl shadow-sm border-2 border-orange-300 flex flex-col">
        <div class="p-5 flex items-center justify-between shrink-0 border-b border-orange-50 bg-orange-50/30">
            <div class="flex items-center gap-2 text-orange-700">
                <i data-lucide="alert-triangle"></i>
                <h3 class="font-bold uppercase tracking-tighter text-sm">Alertas de Bajo Stock</h3>
            </div>
        </div>
        <div class="flex-1">
            <table class="w-full text-left">
                <thead>
                    <tr class="text-slate-400 text-[10px] uppercase tracking-widest bg-slate-50/50 border-b border-slate-200">
                        <th class="px-5 py-3 font-semibold">Producto</th>
                        <th class="px-5 py-3 font-semibold">Marca</th>
                        <th class="px-5 py-3 font-semibold text-center">Pres.</th>
                        <th class="px-5 py-3 font-semibold text-center">Stock</th>
                        <th class="px-5 py-3 font-semibold text-right">Mín.</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    <?php if (empty($lowStockAlerts)): ?>
                    <tr>
                        <td colspan="5" class="px-5 py-8 text-center text-slate-500 text-sm">
                            <i data-lucide="check-circle" class="w-8 h-8 mx-auto mb-2 text-green-500"></i>
                            No hay alertas de bajo stock
                        </td>
                    </tr>
                    <?php else: ?>
                        <?php foreach (array_slice($lowStockAlerts, 0, 3) as $prod): ?>
                        <tr class="text-sm hover:bg-orange-50/20 transition-colors">
                            <td class="px-5 py-4">
                                <div class="font-medium text-slate-900"><?php echo htmlspecialchars($prod['nombre']); ?></div>
                                <div class="text-[10px] text-slate-400 font-mono"><?php echo htmlspecialchars($prod['id']); ?></div>
                            </td>
                            <td class="px-5 py-4 text-slate-600 font-medium"><?php echo htmlspecialchars($prod['marca'] ?? 'Sin marca'); ?></td>
                            <td class="px-5 py-4 text-center text-slate-500 font-medium"><?php echo htmlspecialchars($prod['presentacion']); ?></td>
                            <td class="px-5 py-4 text-center font-bold text-red-600 italic"><?php echo $prod['stock']; ?></td>
                            <td class="px-5 py-4 text-right text-slate-600 font-medium"><?php echo $prod['minimo']; ?></td>
                        </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
        <a href="?view=bajo-stock" class="p-3 text-center text-xs font-bold text-orange-600 hover:bg-orange-50 border-t border-orange-200 transition-colors flex items-center justify-center gap-1">
            VER ALERTAS CRÍTICAS <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </a>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-slate-300 flex flex-col">
        <div class="p-5 flex items-center justify-between shrink-0 border-b border-slate-200">
            <div class="flex items-center gap-2 text-slate-800">
                <i data-lucide="arrow-up-right" class="text-blue-500 w-4 h-4"></i>
                <h3 class="font-bold uppercase tracking-tighter text-sm">Movimientos Recientes</h3>
            </div>
        </div>
        <div class="flex-1">
            <table class="w-full text-left">
                <thead>
                    <tr class="text-slate-400 text-[10px] uppercase tracking-widest bg-slate-50/50 border-b border-slate-200">
                        <th class="px-5 py-3 font-semibold">Producto</th>
                        <th class="px-5 py-3 font-semibold text-center whitespace-nowrap">Tipo</th>
                        <th class="px-5 py-3 font-semibold text-center">Cant.</th>
                        <th class="px-5 py-3 font-semibold text-right">Fecha</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    <?php if (empty($recentMovements)): ?>
                    <tr>
                        <td colspan="4" class="px-5 py-8 text-center text-slate-500 text-sm">
                            <i data-lucide="package" class="w-8 h-8 mx-auto mb-2 text-slate-400"></i>
                            No hay movimientos recientes
                        </td>
                    </tr>
                    <?php else: ?>
                        <?php foreach ($recentMovements as $mov): ?>
                        <tr class="text-sm hover:bg-slate-50 transition-colors">
                            <td class="px-5 py-4">
                                <div class="font-medium text-slate-900"><?php echo htmlspecialchars($mov['producto']); ?></div>
                                <div class="text-[10px] text-slate-400 font-mono tracking-tighter"><?php echo htmlspecialchars($mov['producto_codigo'] ?? ''); ?></div>
                            </td>
                            <td class="px-5 py-4 text-center">
                                <?php if ($mov['tipo'] === 'Entrada'): ?>
                                <span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-50 text-green-700 font-black text-[9px] uppercase border border-green-100">
                                    <i data-lucide="arrow-down-left" class="w-2.5 h-2.5"></i> Entrada
                                </span>
                                <?php else: ?>
                                <span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-orange-50 text-orange-700 font-black text-[9px] uppercase border border-orange-200">
                                    <i data-lucide="arrow-up-right" class="w-2.5 h-2.5"></i> Salida
                                </span>
                                <?php endif; ?>
                            </td>
                            <td class="px-5 py-4 font-mono font-bold text-slate-900 text-center"><?php echo $mov['cantidad']; ?></td>
                            <td class="px-5 py-4 text-slate-400 text-right text-[10px]"><?php echo $mov['fecha']; ?></td>
                        </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
        <a href="?view=informes" class="p-3 text-center text-xs font-bold text-blue-600 hover:bg-blue-50 border-t border-slate-200 transition-colors flex items-center justify-center gap-1">
            VER HISTORIAL DE MOVIMIENTOS <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </a>
    </div>
</div>

<div class="bg-white rounded-xl shadow-sm border border-slate-300 flex flex-col">
    <div class="p-5 flex items-center justify-between shrink-0 border-b border-slate-200 bg-slate-50/30">
        <div class="flex items-center gap-2 text-slate-800">
            <i data-lucide="shopping-cart" class="text-green-600 w-4 h-4"></i>
            <h3 class="font-bold uppercase tracking-tighter text-sm">Últimas Ventas Realizadas</h3>
        </div>
    </div>
    <div class="flex-1 overflow-x-auto">
        <table class="w-full text-left">
            <thead>
                <tr class="text-slate-400 text-[10px] uppercase tracking-widest bg-slate-50/50 border-b border-slate-200">
                    <th class="px-8 py-3 font-semibold">ID Factura</th>
                    <th class="px-8 py-3 font-semibold">Cliente</th>
                    <th class="px-8 py-3 font-semibold">Productos</th>
                    <th class="px-8 py-3 font-semibold text-center">Total Pago</th>
                    <th class="px-8 py-3 font-semibold text-right">Hora</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                <?php if (empty($salesSummary)): ?>
                <tr>
                    <td colspan="5" class="px-8 py-8 text-center text-slate-500 text-sm">
                        <i data-lucide="shopping-cart" class="w-8 h-8 mx-auto mb-2 text-slate-400"></i>
                        No hay ventas registradas recientemente
                    </td>
                </tr>
                <?php else: ?>
                    <?php foreach ($salesSummary as $sale): ?>
                    <tr class="text-sm hover:bg-slate-50 transition-colors">
                        <td class="px-8 py-4 font-mono font-bold text-blue-600 tracking-tighter"><?php echo htmlspecialchars($sale['fecha']); ?></td>
                        <td class="px-8 py-4 font-medium text-slate-700">-</td>
                        <td class="px-8 py-4 text-slate-500 italic text-[11px] leading-tight"><?php echo $sale['ventas']; ?> ventas</td>
                        <td class="px-8 py-4 font-bold text-slate-900 text-center"><?php echo $sale['monto']; ?></td>
                        <td class="px-8 py-4 text-slate-400 text-right text-[10px] font-medium">-</td>
                    </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
    <a href="?view=informes" class="p-3 text-center text-xs font-bold text-green-700 hover:bg-green-50 border-t border-slate-200 transition-colors flex items-center justify-center gap-1">
        VER REGISTRO COMPLETO DE VENTAS <i data-lucide="chevron-right" class="w-4 h-4"></i>
    </a>
</div>