<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller
{
    /**
     * Return today's key metrics.
     */
    public function stats(): JsonResponse
    {
        $today     = Carbon::today();
        $yesterday = Carbon::yesterday();

        // Revenue
        $todayRevenue     = Order::whereDate('created_at', $today)
            ->whereNotIn('status', ['cancelled'])
            ->sum('total');
        $yesterdayRevenue = Order::whereDate('created_at', $yesterday)
            ->whereNotIn('status', ['cancelled'])
            ->sum('total');

        // Orders
        $todayOrders     = Order::whereDate('created_at', $today)->count();
        $yesterdayOrders = Order::whereDate('created_at', $yesterday)->count();

        // Reservations today
        $todayReservations = Reservation::whereDate('date', $today)->count();

        // Average order value (last 30 days)
        $avgOrder = Order::whereDate('created_at', '>=', Carbon::now()->subDays(30))
            ->whereNotIn('status', ['cancelled'])
            ->avg('total') ?? 0;

        $revenueChange = $yesterdayRevenue > 0
            ? round((($todayRevenue - $yesterdayRevenue) / $yesterdayRevenue) * 100, 1)
            : 0;

        $ordersChange = $yesterdayOrders > 0
            ? round((($todayOrders - $yesterdayOrders) / $yesterdayOrders) * 100, 1)
            : 0;

        return response()->json([
            'revenue'          => round($todayRevenue, 2),
            'orders'           => $todayOrders,
            'reservations'     => $todayReservations,
            'avg_order'        => round($avgOrder, 2),
            'revenue_change'   => $revenueChange,
            'orders_change'    => $ordersChange,
        ]);
    }

    /**
     * Return daily revenue for the last 7 days (for bar chart).
     */
    public function revenue(): JsonResponse
    {
        $days = collect(range(6, 0))->map(function (int $daysAgo) {
            $date = Carbon::today()->subDays($daysAgo);

            $revenue = Order::whereDate('created_at', $date)
                ->whereNotIn('status', ['cancelled'])
                ->sum('total');

            return [
                'day'     => $date->format('D'),   // Mon, Tue …
                'date'    => $date->toDateString(),
                'revenue' => round($revenue, 2),
            ];
        });

        return response()->json($days->values());
    }
}
