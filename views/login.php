<?php
use App\Http\Controllers\AuthController;

/** @var AuthController $authController */
/** @var string|null $authError */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ingreso | Sistema de Inventario</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-100 text-slate-900">
    <div class="min-h-screen flex items-center justify-center px-4 py-16">
        <div class="w-full max-w-4xl grid gap-12 lg:grid-cols-2 items-center">
            <div class="hidden lg:flex flex-col gap-10">
                <div class="space-y-3">
                    <span class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-[11px] font-semibold uppercase tracking-[0.25em]">La Esquina Express</span>
                    <h1 class="text-3xl font-extrabold text-slate-800 leading-tight">
                        Control centralizado de inventario
                        <span class="block text-blue-600">con acceso seguro.</span>
                    </h1>
                    <p class="text-sm text-slate-500 leading-relaxed max-w-md">
                        Monitorea existencias, gestiona movimientos y consulta reportes desde una plataforma intuitiva con control de roles y permisos.
                    </p>
                </div>

                <div class="grid gap-4">
                    <div class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm">
                        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <i data-lucide="shield-check" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <p class="text-sm font-semibold text-slate-700">Autenticación robusta</p>
                            <p class="text-xs text-slate-500">Sesiones auditadas con recuperación de credenciales y caducidad configurable.</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm">
                        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <i data-lucide="bar-chart-3" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <p class="text-sm font-semibold text-slate-700">Indicadores en vivo</p>
                            <p class="text-xs text-slate-500">Visualiza tendencias y alertas de stock en tiempo real para decisiones rápidas.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="w-full">
                <div class="bg-white border border-slate-200 rounded-3xl shadow-xl px-8 py-10 space-y-7">
                    <div class="space-y-2 text-center">
                        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-[0.3em]">
                            <i data-lucide="log-in" class="w-4 h-4"></i>
                            Acceso
                        </div>
                        <h2 class="text-2xl font-bold text-slate-800">Ingresa al sistema</h2>
                        <p class="text-sm text-slate-500">Utiliza tus credenciales corporativas para continuar.</p>
                    </div>

                    <?php if (!empty($authError)): ?>
                        <div class="flex items-center gap-3 p-4 rounded-2xl border border-red-100 bg-red-50 text-red-600 text-sm">
                            <i data-lucide="alert-circle" class="w-5 h-5"></i>
                            <span><?php echo htmlspecialchars($authError, ENT_QUOTES, 'UTF-8'); ?></span>
                        </div>
                    <?php endif; ?>

                    <form method="POST" class="space-y-5">
                        <input type="hidden" name="action" value="login">

                        <div class="space-y-2">
                            <label for="identifier" class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Usuario o correo</label>
                            <div class="relative">
                                <i data-lucide="user" class="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400"></i>
                                <input
                                    id="identifier"
                                    name="identifier"
                                    type="text"
                                    required
                                    autofocus
                                    class="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                                    placeholder="admin@sistema.com"
                                >
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label for="password" class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Contraseña</label>
                            <div class="relative">
                                <i data-lucide="lock" class="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400"></i>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    class="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                                    placeholder="••••••••"
                                >
                            </div>
                        </div>

                        <div class="flex items-center justify-between text-xs text-slate-500">
                            <label class="flex items-center gap-2 select-none cursor-pointer">
                                <input type="checkbox" name="remember" class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500">
                                <span>Mantener sesión iniciada</span>
                            </label>
                            <a href="#" class="font-semibold text-blue-600 hover:text-blue-500">¿Olvidaste tu contraseña?</a>
                        </div>

                        <button type="submit" class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-500 hover:shadow-lg">
                            <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            Ingresar
                        </button>
                    </form>

                    <div class="pt-6 border-t border-slate-200 text-xs text-slate-400 text-center">
                        &copy; <?php echo date('Y'); ?> La Esquina Express &middot; Plataforma de inventario empresarial.
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
