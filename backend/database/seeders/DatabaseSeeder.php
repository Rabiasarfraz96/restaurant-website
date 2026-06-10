<?php

namespace Database\Seeders;

use App\Models\MenuItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Reservation;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin user ────────────────────────────────────────────────────────
        User::updateOrCreate(
            ['email' => 'admin@savoria.com'],
            [
                'name'     => 'Admin',
                'password' => Hash::make('password'),
                'role'     => 'admin',
            ]
        );

        // ── Menu items ────────────────────────────────────────────────────────
        $menuItems = [
            // Starters
            ['name' => 'Burrata & Heirloom Tomato', 'category' => 'starters', 'price' => 18.00, 'emoji' => '🫙', 'badge' => '',          'description' => 'Fresh burrata, heirloom tomatoes, aged balsamic, basil oil',            'is_popular' => false],
            ['name' => 'Tuna Tartare',               'category' => 'starters', 'price' => 24.00, 'emoji' => '🐟', 'badge' => 'Popular',   'description' => 'Yellowfin tuna, avocado, sesame, crispy wontons',                      'is_popular' => true ],
            ['name' => 'Beef Carpaccio',             'category' => 'starters', 'price' => 22.00, 'emoji' => '🥩', 'badge' => '',          'description' => 'Paper-thin wagyu, truffle oil, rocket, parmesan shavings',            'is_popular' => false],
            ['name' => 'French Onion Soup',          'category' => 'starters', 'price' => 16.00, 'emoji' => '🍲', 'badge' => '',          'description' => 'Slow-cooked caramelised onions, gruyère crouton',                     'is_popular' => false],
            // Mains
            ['name' => 'Wagyu Tenderloin',           'category' => 'mains',    'price' => 68.00, 'emoji' => '🥩', 'badge' => "Chef's Special", 'description' => '200g wagyu, bone marrow butter, roasted vegetables',              'is_popular' => true ],
            ['name' => 'Duck Confit',                'category' => 'mains',    'price' => 42.00, 'emoji' => '🍗', 'badge' => '',          'description' => '48-hour duck leg, cherry jus, potato gratin',                        'is_popular' => false],
            ['name' => 'Rack of Lamb',               'category' => 'mains',    'price' => 56.00, 'emoji' => '🍖', 'badge' => 'Seasonal',  'description' => 'French-trimmed lamb, herbed crust, mint jus',                        'is_popular' => false],
            ['name' => 'Chicken Roulade',            'category' => 'mains',    'price' => 36.00, 'emoji' => '🍗', 'badge' => '',          'description' => 'Stuffed free-range chicken, mushroom duxelles, cream sauce',         'is_popular' => false],
            // Pasta
            ['name' => 'Black Truffle Pasta',        'category' => 'pasta',    'price' => 38.00, 'emoji' => '🍝', 'badge' => "Chef's Pick", 'description' => 'Hand-rolled tagliatelle, shaved black truffle, parmesan',           'is_popular' => true ],
            ['name' => 'Lobster Risotto',            'category' => 'pasta',    'price' => 46.00, 'emoji' => '🦞', 'badge' => 'Popular',   'description' => 'Carnaroli rice, fresh lobster, saffron bisque',                      'is_popular' => true ],
            ['name' => 'Wild Mushroom Ravioli',      'category' => 'pasta',    'price' => 30.00, 'emoji' => '🍝', 'badge' => '',          'description' => 'Ricotta stuffed, porcini cream, sage butter',                        'is_popular' => false],
            // Seafood
            ['name' => 'Butter Poached Lobster',     'category' => 'seafood',  'price' => 54.00, 'emoji' => '🦞', 'badge' => 'Popular',   'description' => 'Atlantic lobster, herb butter, seasonal vegetables',                 'is_popular' => true ],
            ['name' => 'Sea Bass en Papillote',      'category' => 'seafood',  'price' => 44.00, 'emoji' => '🐟', 'badge' => '',          'description' => 'Wild sea bass, capers, olives, cherry tomatoes',                     'is_popular' => false],
            ['name' => 'Scallops & Black Pudding',   'category' => 'seafood',  'price' => 36.00, 'emoji' => '🍤', 'badge' => 'New',       'description' => 'Pan-seared scallops, cauliflower purée, micro herbs',                'is_popular' => false],
            // Desserts
            ['name' => "Vanilla Crème Brûlée",       'category' => 'desserts', 'price' => 18.00, 'emoji' => '🍮', 'badge' => 'Classic',   'description' => 'Classic French custard, caramelised sugar, fresh berries',           'is_popular' => true ],
            ['name' => 'Dark Chocolate Fondant',     'category' => 'desserts', 'price' => 16.00, 'emoji' => '🍫', 'badge' => 'Popular',   'description' => 'Warm chocolate, salted caramel ice cream, honeycomb',               'is_popular' => true ],
            ['name' => 'Mango Panna Cotta',          'category' => 'desserts', 'price' => 14.00, 'emoji' => '🥭', 'badge' => '',          'description' => 'Vanilla panna cotta, fresh mango compote, coconut',                 'is_popular' => false],
            // Drinks
            ['name' => 'Vintage Wine Flight',        'category' => 'drinks',   'price' => 42.00, 'emoji' => '🍷', 'badge' => 'Sommelier Pick', 'description' => '3 curated wines: white, rosé, and red selections',             'is_popular' => false],
            ['name' => 'Artisan Cocktails',          'category' => 'drinks',   'price' => 18.00, 'emoji' => '🍸', 'badge' => '',          'description' => 'Seasonal signature cocktails from our bar team',                     'is_popular' => false],
            ['name' => 'Premium Spirits',            'category' => 'drinks',   'price' => 15.00, 'emoji' => '🥃', 'badge' => '',          'description' => 'Whisky, gin, vodka — house selection or premium',                   'is_popular' => false],
        ];

        foreach ($menuItems as $i => $data) {
            MenuItem::updateOrCreate(
                ['name' => $data['name']],
                array_merge($data, ['is_available' => true, 'sort_order' => $i])
            );
        }

        // ── Default settings ──────────────────────────────────────────────────
        $defaults = [
            ['restaurant_name',        'Savoria Bistro',                     'string' ],
            ['restaurant_tagline',     'Where Every Dish Tells a Story',     'string' ],
            ['restaurant_address',     '123 Gourmet Lane, New York, NY 10001', 'string'],
            ['restaurant_phone',       '+1 (555) 012-3456',                  'string' ],
            ['restaurant_email',       'hello@savoria.com',                  'string' ],
            ['restaurant_currency',    'USD',                                 'string' ],
            ['delivery_enabled',       '1',                                   'boolean'],
            ['delivery_radius_km',     '10',                                  'integer'],
            ['delivery_min_order',     '20',                                  'float'  ],
            ['delivery_fee',           '3.99',                                'float'  ],
            ['delivery_free_above',    '50',                                  'float'  ],
        ];

        foreach ($defaults as [$key, $value, $type]) {
            Setting::firstOrCreate(['key' => $key], ['value' => $value, 'type' => $type]);
        }

        // ── Sample reservations ───────────────────────────────────────────────
        $sampleReservations = [
            ['first_name' => 'James',  'last_name' => 'Wilson',    'email' => 'james@email.com',  'phone' => '+1 555 0011', 'date' => now()->toDateString(), 'time' => '19:00', 'guests' => 4,  'occasion' => 'Anniversary', 'status' => 'confirmed'],
            ['first_name' => 'Maria',  'last_name' => 'Rodriguez', 'email' => 'maria@email.com',  'phone' => '+1 555 0033', 'date' => now()->toDateString(), 'time' => '18:00', 'guests' => 2,  'occasion' => 'Casual',      'status' => 'pending'  ],
            ['first_name' => 'Omar',   'last_name' => 'Al-Farsi',  'email' => 'omar@email.com',   'phone' => '+1 555 0044', 'date' => now()->toDateString(), 'time' => '21:00', 'guests' => 6,  'occasion' => 'Birthday',    'status' => 'confirmed'],
            ['first_name' => 'Sophie', 'last_name' => 'Martin',    'email' => 'sophie@email.com', 'phone' => '+1 555 0055', 'date' => now()->addDay()->toDateString(), 'time' => '19:30', 'guests' => 2, 'occasion' => 'Casual', 'status' => 'pending'],
        ];

        foreach ($sampleReservations as $r) {
            Reservation::firstOrCreate(['email' => $r['email'], 'date' => $r['date']], $r);
        }

        $this->command->info('✅ Savoria database seeded successfully.');
        $this->command->info('   Admin: admin@savoria.com / password');
    }
}
