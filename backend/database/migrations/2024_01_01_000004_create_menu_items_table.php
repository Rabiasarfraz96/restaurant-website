<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('menu_items', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->text('description');
            $table->decimal('price', 8, 2);
            $table->enum('category', ['starters', 'mains', 'pasta', 'seafood', 'desserts', 'drinks']);
            $table->string('emoji', 10)->nullable()->default('🍽️');
            $table->string('badge', 40)->nullable();
            $table->string('image_path')->nullable();
            $table->boolean('is_available')->default(true);
            $table->boolean('is_popular')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['category', 'is_available']);
            $table->index('is_popular');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('menu_items');
    }
};
