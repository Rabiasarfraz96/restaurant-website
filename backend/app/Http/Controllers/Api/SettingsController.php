<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    /**
     * Get all settings.
     */
    public function index(): JsonResponse
    {
        $settings = Setting::all()->keyBy('key')->map(fn($s) => $s->value);
        return response()->json(['data' => $settings]);
    }

    /**
     * Update restaurant info.
     */
    public function updateRestaurant(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'            => ['required', 'string', 'max:120'],
            'tagline'         => ['nullable', 'string', 'max:200'],
            'address'         => ['required', 'string', 'max:300'],
            'phone'           => ['required', 'string', 'max:30'],
            'email'           => ['required', 'email'],
            'google_maps_url' => ['nullable', 'url'],
            'currency'        => ['required', 'string', 'size:3'],
        ]);

        foreach ($validated as $key => $value) {
            Setting::set("restaurant_{$key}", $value);
        }

        return response()->json(['message' => 'Restaurant info updated.']);
    }

    /**
     * Update opening hours.
     */
    public function updateHours(Request $request): JsonResponse
    {
        $request->validate([
            'hours'               => ['required', 'array'],
            'hours.*.day'         => ['required', 'string'],
            'hours.*.open'        => ['nullable', 'string'],
            'hours.*.close'       => ['nullable', 'string'],
            'hours.*.closed'      => ['boolean'],
        ]);

        Setting::set('opening_hours', $request->hours, 'json');

        return response()->json(['message' => 'Opening hours updated.']);
    }

    /**
     * Update delivery settings.
     */
    public function updateDelivery(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'enabled'     => ['boolean'],
            'radius_km'   => ['integer', 'min:1'],
            'min_order'   => ['numeric', 'min:0'],
            'fee'         => ['numeric', 'min:0'],
            'free_above'  => ['numeric', 'min:0'],
        ]);

        foreach ($validated as $key => $value) {
            $type = is_bool($value) ? 'boolean' : (is_int($value) ? 'integer' : 'float');
            Setting::set("delivery_{$key}", $value, $type);
        }

        return response()->json(['message' => 'Delivery settings updated.']);
    }
}
