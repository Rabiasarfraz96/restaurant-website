<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function __construct(
        private readonly OrderService $orderService
    ) {}

    /**
     * List all orders (admin).
     * Supports: ?status=, ?type=, ?date=, ?page=
     */
    public function index(Request $request): JsonResponse
    {
        $query = Order::with('items')->orderByDesc('created_at');

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->filled('type') && $request->type !== 'all') {
            $query->where('type', $request->type);
        }

        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date);
        }

        $orders = $query->paginate(25);

        return response()->json([
            'data' => $orders->items(),
            'meta' => [
                'current_page' => $orders->currentPage(),
                'last_page'    => $orders->lastPage(),
                'total'        => $orders->total(),
            ],
        ]);
    }

    /**
     * Show a single order with items (admin).
     */
    public function show(int $id): JsonResponse
    {
        $order = Order::with('items.menuItem')->findOrFail($id);
        return response()->json(['data' => $order]);
    }

    /**
     * Place a new order (public).
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type'                  => ['required', 'in:dine-in,delivery,takeaway'],
            'items'                 => ['required', 'array', 'min:1'],
            'items.*.menu_item_id'  => ['required', 'integer', 'exists:menu_items,id'],
            'items.*.quantity'      => ['required', 'integer', 'min:1'],
            'customer_name'         => ['nullable', 'string', 'max:120'],
            'customer_email'        => ['nullable', 'email'],
            'customer_phone'        => ['nullable', 'string', 'max:30'],
            'delivery_address'      => ['nullable', 'string', 'max:300'],
            'notes'                 => ['nullable', 'string', 'max:300'],
        ]);

        $order = $this->orderService->create($validated, $request->user());

        return response()->json([
            'data'    => $order->load('items'),
            'message' => 'Order placed successfully!',
        ], 201);
    }

    /**
     * Update order status (admin).
     */
    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'status' => ['required', 'in:pending,preparing,delivering,complete,cancelled'],
        ]);

        $order = Order::findOrFail($id);
        $order->update(['status' => $request->status]);

        return response()->json([
            'data'    => $order,
            'message' => 'Order status updated.',
        ]);
    }
}
