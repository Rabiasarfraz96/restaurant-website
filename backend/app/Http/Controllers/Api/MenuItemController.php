<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MenuItemController extends Controller
{
    /**
     * List all menu items (public).
     * Supports: ?category=, ?popular=true, ?limit=, ?search=
     */
    public function index(Request $request): JsonResponse
    {
        $query = MenuItem::query()->orderBy('sort_order')->orderBy('name');

        if ($request->filled('category') && $request->category !== 'all') {
            $query->byCategory($request->category);
        }

        if ($request->boolean('popular')) {
            $query->popular();
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        // Public callers only see available items
        if (! optional($request->user())->isAdmin()) {
            $query->available();
        }

        if ($request->filled('limit')) {
            $query->limit((int) $request->limit);
        }

        $items = $query->get();

        return response()->json([
            'data' => $items,
            'meta' => [
                'total'      => $items->count(),
                'categories' => MenuItem::distinct()->pluck('category'),
            ],
        ]);
    }

    /**
     * Show a single menu item.
     */
    public function show(int $id): JsonResponse
    {
        $item = MenuItem::findOrFail($id);
        return response()->json(['data' => $item]);
    }

    /**
     * Create a new menu item (admin).
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'         => ['required', 'string', 'max:120'],
            'description'  => ['required', 'string', 'max:500'],
            'price'        => ['required', 'numeric', 'min:0'],
            'category'     => ['required', 'in:starters,mains,pasta,seafood,desserts,drinks'],
            'emoji'        => ['nullable', 'string', 'max:10'],
            'badge'        => ['nullable', 'string', 'max:40'],
            'is_available' => ['boolean'],
            'is_popular'   => ['boolean'],
            'sort_order'   => ['integer'],
        ]);

        $item = MenuItem::create($validated);

        return response()->json(['data' => $item, 'message' => 'Menu item created.'], 201);
    }

    /**
     * Update an existing menu item (admin).
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $item = MenuItem::findOrFail($id);

        $validated = $request->validate([
            'name'         => ['sometimes', 'string', 'max:120'],
            'description'  => ['sometimes', 'string', 'max:500'],
            'price'        => ['sometimes', 'numeric', 'min:0'],
            'category'     => ['sometimes', 'in:starters,mains,pasta,seafood,desserts,drinks'],
            'emoji'        => ['nullable', 'string', 'max:10'],
            'badge'        => ['nullable', 'string', 'max:40'],
            'is_available' => ['boolean'],
            'is_popular'   => ['boolean'],
            'sort_order'   => ['integer'],
        ]);

        $item->update($validated);

        return response()->json(['data' => $item, 'message' => 'Menu item updated.']);
    }

    /**
     * Delete a menu item (admin).
     */
    public function destroy(int $id): JsonResponse
    {
        $item = MenuItem::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Menu item deleted.']);
    }

    /**
     * Toggle availability (admin).
     */
    public function toggle(int $id): JsonResponse
    {
        $item = MenuItem::findOrFail($id);
        $item->update(['is_available' => ! $item->is_available]);

        return response()->json([
            'data'    => $item,
            'message' => 'Availability toggled.',
        ]);
    }
}
