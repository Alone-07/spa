<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/check-health', function () {
    return response()->json(['status' => 'healthy']);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/shops', [ServiceController::class, 'list']);

Route::middleware('auth:api')->group(function ()  {
    Route::get('/authenticate/me', [AuthController::class, 'me']);
    Route::get('/logout', [AuthController::class, 'logout']);

    Route::get('/appointments', [ServiceController::class, 'listAppointments']);
    Route::post('/book-appointment/{serviceProvider}', [ServiceController::class, 'bookAppointment']);
    Route::post('/accept-appointment/{appointment}', [ServiceController::class, 'acceptAppointment']);
    Route::post('/reject-appointment/{appointment}', [ServiceController::class, 'rejectAppointment']);
});