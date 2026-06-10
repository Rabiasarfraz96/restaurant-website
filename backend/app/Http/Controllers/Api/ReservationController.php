<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Services\ReservationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function __construct(
        private readonly ReservationService $reservationService
    ) {}

    /**
     * List all reservations (admin).
     * Supports: ?status=, ?date=, ?page=
     */
    public function index(Request $request): JsonResponse
    {
        $query = Reservation::query()->orderByDesc('date')->orderBy('time');

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->filled('date')) {
            $query->whereDate('date', $request->date);
        }

        $reservations = $query->paginate(20);

        return response()->json([
            'data' => $reservations->items(),
            'meta' => [
                'current_page' => $reservations->currentPage(),
                'last_page'    => $reservations->lastPage(),
                'total'        => $reservations->total(),
            ],
        ]);
    }

    /**
     * Create a new reservation (public).
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:80'],
            'last_name'  => ['required', 'string', 'max:80'],
            'email'      => ['required', 'email', 'max:120'],
            'phone'      => ['nullable', 'string', 'max:30'],
            'date'       => ['required', 'date', 'after_or_equal:today'],
            'time'       => ['required', 'string'],
            'guests'     => ['required', 'integer', 'min:1', 'max:50'],
            'occasion'   => ['nullable', 'string', 'max:60'],
            'notes'      => ['nullable', 'string', 'max:500'],
        ]);

        $reservation = $this->reservationService->create($validated);

        return response()->json([
            'data'    => $reservation,
            'message' => 'Reservation confirmed! A confirmation has been sent to your email.',
        ], 201);
    }

    /**
     * Update reservation status (admin).
     */
    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'status' => ['required', 'in:pending,confirmed,cancelled,no-show'],
        ]);

        $reservation = Reservation::findOrFail($id);
        $reservation->update(['status' => $request->status]);

        return response()->json([
            'data'    => $reservation,
            'message' => 'Status updated.',
        ]);
    }

    /**
     * Delete a reservation (admin).
     */
    public function destroy(int $id): JsonResponse
    {
        $reservation = Reservation::findOrFail($id);
        $reservation->delete();

        return response()->json(['message' => 'Reservation deleted.']);
    }
}
