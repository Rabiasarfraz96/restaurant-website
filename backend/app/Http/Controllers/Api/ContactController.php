<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:120'],
            'email'   => ['required', 'email', 'max:150'],
            'subject' => ['required', 'string', 'max:200'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $msg = ContactMessage::create($validated);

        // TODO: dispatch a notification/mail job here
        // Mail::to('hello@savoria.com')->queue(new ContactMessageReceived($msg));

        return response()->json([
            'message' => 'Your message has been received. We\'ll get back to you within 24 hours.',
        ], 201);
    }
}
