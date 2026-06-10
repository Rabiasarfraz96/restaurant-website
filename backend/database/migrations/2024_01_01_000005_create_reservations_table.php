<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('first_name', 80);
            $table->string('last_name', 80);
            $table->string('email', 120);
            $table->string('phone', 30)->nullable();
            $table->date('date');
            $table->string('time', 10);
            $table->unsignedSmallInteger('guests')->default(2);
            $table->string('occasion', 60)->nullable();
            $table->text('notes')->nullable();
            $table->enum('status', ['pending', 'confirmed', 'cancelled', 'no-show'])->default('pending');
            $table->string('confirmation_code', 12)->nullable()->unique();
            $table->timestamps();

            $table->index(['date', 'status']);
            $table->index('email');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
