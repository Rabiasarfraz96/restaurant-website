<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'first_name',
        'last_name',
        'email',
        'phone',
        'date',
        'time',
        'guests',
        'occasion',
        'notes',
        'status',
        'confirmation_code',
    ];

    protected function casts(): array
    {
        return [
            'date'   => 'date',
            'guests' => 'integer',
        ];
    }

    // Computed attribute for full name
    public function getNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    protected static function booted(): void
    {
        static::creating(function (Reservation $reservation) {
            $reservation->confirmation_code = strtoupper(substr(md5(uniqid()), 0, 8));
        });
    }
}
