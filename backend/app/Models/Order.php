<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'order_number',
        'type',          // dine-in | delivery | takeaway
        'status',        // pending | preparing | delivering | complete | cancelled
        'subtotal',
        'delivery_fee',
        'total',
        'customer_name',
        'customer_email',
        'customer_phone',
        'delivery_address',
        'notes',
        'paid_at',
    ];

    protected function casts(): array
    {
        return [
            'subtotal'     => 'decimal:2',
            'delivery_fee' => 'decimal:2',
            'total'        => 'decimal:2',
            'paid_at'      => 'datetime',
        ];
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    protected static function booted(): void
    {
        static::creating(function (Order $order) {
            $order->order_number = 'ORD-' . strtoupper(substr(md5(uniqid()), 0, 6));
        });
    }
}
