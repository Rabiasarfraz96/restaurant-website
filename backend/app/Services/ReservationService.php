<?php

namespace App\Services;

use App\Models\Reservation;
use Illuminate\Support\Facades\Log;

class ReservationService
{
    /**
     * Create a new reservation and send confirmation.
     */
    public function create(array $data): Reservation
    {
        $reservation = Reservation::create(array_merge($data, [
            'status' => 'pending',
        ]));

        // Log for now — swap in Mail::queue() when SMTP is configured
        Log::info('New reservation created', [
            'id'    => $reservation->id,
            'name'  => "{$reservation->first_name} {$reservation->last_name}",
            'email' => $reservation->email,
            'date'  => $reservation->date,
            'time'  => $reservation->time,
            'code'  => $reservation->confirmation_code,
        ]);

        return $reservation;
    }
}
