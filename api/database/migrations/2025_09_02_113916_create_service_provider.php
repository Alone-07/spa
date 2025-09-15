<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {

        Schema::create('service_providers', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id');
            $table->string('name');
            $table->string('specialization')->nullable();
            $table->string('address')->nullable();
            $table->string('email')->unique();
            $table->integer('phone')->unique();
            $table->integer('alternative_phone')->unique()->nullable();
            $table->string('start_time');
            $table->string('end_time');
            $table->boolean('isAvailable')->default(true);
            $table->timestamps();
        });

        Schema::create('appointments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id');
            $table->foreignUuid('service_provider_id');
            $table->string('service');
            $table->date('date');
            $table->string('time_slot')->nullable();
            $table->string('status')->array_values(['confirmed', 'cancelled', 'pending', 'rescheduled']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('service_providers');
        Schema::dropIfExists('appointments');
    }
};
