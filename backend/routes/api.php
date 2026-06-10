<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MenuItemController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\SettingsController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/login',   [AuthController::class, 'login']);
Route::post('/contact', [ContactController::class, 'store']);

// Public menu (read-only)
Route::get('/menu-items',      [MenuItemController::class, 'index']);
Route::get('/menu-items/{id}', [MenuItemController::class, 'show']);

// Public reservation booking
Route::post('/reservations', [ReservationController::class, 'store']);

// Public order placement
Route::post('/orders', [OrderController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::get('/user',    [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/user/password', [AuthController::class, 'updatePassword']);

    // Dashboard (admin only)
    Route::middleware('role:admin')->group(function () {

        // Dashboard stats
        Route::get('/dashboard/stats',   [DashboardController::class, 'stats']);
        Route::get('/dashboard/revenue', [DashboardController::class, 'revenue']);

        // Menu management
        Route::post('/menu-items',              [MenuItemController::class, 'store']);
        Route::put('/menu-items/{id}',          [MenuItemController::class, 'update']);
        Route::delete('/menu-items/{id}',       [MenuItemController::class, 'destroy']);
        Route::patch('/menu-items/{id}/toggle', [MenuItemController::class, 'toggle']);

        // Reservations management
        Route::get('/reservations',                        [ReservationController::class, 'index']);
        Route::patch('/reservations/{id}/status',          [ReservationController::class, 'updateStatus']);
        Route::delete('/reservations/{id}',                [ReservationController::class, 'destroy']);

        // Orders management
        Route::get('/orders',                 [OrderController::class, 'index']);
        Route::get('/orders/{id}',            [OrderController::class, 'show']);
        Route::patch('/orders/{id}/status',   [OrderController::class, 'updateStatus']);

        // Settings
        Route::put('/settings/restaurant', [SettingsController::class, 'updateRestaurant']);
        Route::put('/settings/hours',      [SettingsController::class, 'updateHours']);
        Route::put('/settings/delivery',   [SettingsController::class, 'updateDelivery']);
        Route::get('/settings',            [SettingsController::class, 'index']);
    });
});
