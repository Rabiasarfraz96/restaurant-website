<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price',
        'category',
        'emoji',
        'badge',
        'is_available',
        'is_popular',
        'sort_order',
        'image_path',
    ];

    protected function casts(): array
    {
        return [
            'price'        => 'decimal:2',
            'is_available' => 'boolean',
            'is_popular'   => 'boolean',
            'sort_order'   => 'integer',
        ];
    }

    // Scopes
    public function scopeAvailable($query)
    {
        return $query->where('is_available', true);
    }

    public function scopeByCategory($query, string $category)
    {
        return $query->where('category', $category);
    }

    public function scopePopular($query)
    {
        return $query->where('is_popular', true);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
