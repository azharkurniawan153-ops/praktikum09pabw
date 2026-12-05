<?php

namespace Modules\Peminjaman\Providers;

use Illuminate\Support\ServiceProvider;

class PeminjamanServiceProvider extends ServiceProvider
{
    protected string $name = 'Peminjaman';

    public function register(): void
    {
        $this->app->register(RouteServiceProvider::class);
    }

    public function boot(): void
    {
        $this->loadMigrationsFrom(module_path($this->name, 'database/migrations'));
    }
}
