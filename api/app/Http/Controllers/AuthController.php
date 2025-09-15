<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\ServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Exception;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    // Register
    public function register(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string',
                'email' => 'required|email|unique:users',
                'password' => 'required|string|min:6',
                'phone' => 'required|string|min:10',
                'shop_name' => 'nullable|string|max:255',
                'specialization' => 'nullable|string|max:255',
                'address' => 'nullable|string|max:255',
                'start_time' => 'nullable|string|max:255',
                'end_time' => 'nullable|string|max:255',
                'role' => 'required|string|max:255',
                'alternative_phone' => 'nullable|string|min:10',
            ]);
            
            DB::beginTransaction();
            $role = strtolower($validated['role']);
            $role_id = Role::where('name', $role)->first();

            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => bcrypt($validated['password']),
                'role_id' => $role_id,
            ]);

            if($role === 'service-provider') {
                $service_provider = ServiceProvider::create([
                    'user_id' => $user->id,
                    'email' => $validated['email'],
                    'name' => $validated['shop_name'],
                    'specialization' => $validated['specialization'],
                    'address' => $validated['address'],
                    'phone' => $validated['phone'],
                    'alternative_phone' => $validated['alternative_phone'],
                    'start_time' => $validated['start_time'],
                    'end_time' => $validated['end_time'],
                    'isAvailable' => true,
                ]);
            }

        }catch (\Exception $err) {
            DB::rollBack();
            return response()->json($err, 400);
        }
        DB::commit();
        return response()->json(null, 201);
    }

    // Login
    public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (! $token = Auth::attempt($credentials)) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $user = User::where('email', $credentials['email'])->first();
        $user->is_logged_in = true;
        $user->save();

        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth()->factory()->getTTL() * 60
        ], 200);
    }

    // Get Authenticated User
    public function me()
    {
        $user = Auth::user();
        return response()->json(User::with('role')->where('id', $user->id)->first());
    }

    // Logout
    public function logout()
    {

        $user = Auth::user();

        $user  = User::where('id', $user->id);
        $user->update(['is_logged_in' => false]);

        Auth::logout();

        return response()->json(['message' => 'Successfully logged out']);
    }

    // Refresh Token
    public function refresh()
    {
        return response()->json([
            'access_token' => Auth::refresh(),
            'token_type' => 'bearer',
            'expires_in' => auth()->factory()->getTTL() * 60
        ]);
    }
}
