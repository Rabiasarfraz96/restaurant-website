<?php

namespace App\Services;

use App\Models\MenuItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderService
{
    /**
     * Build and persist an order from validated request data.
     */
    public function create(array $data, ?User $user = null): Order
    {
        return DB::transaction(function () use ($data, $user) {
            // Fetch all menu items in one query
            $menuItemIds = collect($data['items'])->pluck('menu_item_id')->unique();
            $menuItems   = MenuItem::whereIn('id', $menuItemIds)->get()->keyBy('id');

            // Calculate subtotal
            $subtotal = collect($data['items'])->reduce(function (float $carry, array $line) use ($menuItems) {
                $item = $menuItems->get($line['menu_item_id']);
                return $carry + ($item ? $item->price * $line['quantity'] : 0);
            }, 0.0);

            // Delivery fee
            $deliveryFee = 0.0;
            if ($data['type'] === 'delivery') {
                $freeAbove = (float) Setting::get('delivery_free_above', 50);
                $fee       = (float) Setting::get('delivery_fee', 3.99);
                $deliveryFee = $subtotal >= $freeAbove ? 0.0 : $fee;
            }

            $total = $subtotal + $deliveryFee;

            // Create order
            $order = Order::create([
                'user_id'          => $user?->id,
                'type'             => $data['type'],
                'status'           => 'pending',
                'subtotal'         => $subtotal,
                'delivery_fee'     => $deliveryFee,
                'total'            => $total,
                'customer_name'    => $data['customer_name']    ?? null,
                'customer_email'   => $data['customer_email']   ?? null,
                'customer_phone'   => $data['customer_phone']   ?? null,
                'delivery_address' => $data['delivery_address'] ?? null,
                'notes'            => $data['notes']            ?? null,
            ]);

            // Create order items
            foreach ($data['items'] as $line) {
                $menuItem = $menuItems->get($line['menu_item_id']);
                if (! $menuItem) continue;

                OrderItem::create([
                    'order_id'      => $order->id,
                    'menu_item_id'  => $menuItem->id,
                    'name'          => $menuItem->name,
                    'price'         => $menuItem->price,
                    'quantity'      => $line['quantity'],
                    'subtotal'      => $menuItem->price * $line['quantity'],
                    'notes'         => $line['notes'] ?? null,
                ]);
            }

            Log::info('New order placed', [
                'order_number' => $order->order_number,
                'type'         => $order->type,
                'total'        => $order->total,
            ]);

            return $order;
        });
    }
}
