<?php

namespace Modules\Buku\Providers;

use Illuminate\Support\ServiceProvider;

class BukuServiceProvider extends ServiceProvider
{
    protected string $name = 'Buku';

    public function register(): void
    {
        $this->app->register(RouteServiceProvider::class);
    }

    public function boot(): void
    {
        $this->loadMigrationsFrom(module_path($this->name, 'database/migrations'));
    }
}
