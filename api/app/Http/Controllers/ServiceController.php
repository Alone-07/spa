<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\ServiceProvider;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ServiceController extends Controller
{
    private const SERVICE_PENDING_STATUS = 'pending';
    private const SERVICE_ACCEPTED_STATUS = 'accepted';
    private const SERVICE_REJECTED_STATUS = 'rejected';

    public function list() {
        return ServiceProvider::where('isAvailable', true)->get();
    }

    public function bookAppointment(ServiceProvider $serviceProvider, Request $request) {
        
        try{
            $validated = $request->validate([
                'date' => 'required|string',
                'time' => 'required|string',
            ]);

            $user = Auth::user();
            $data = [
                'user_id' => $user->id,
                'service_provider_id' => $serviceProvider->id,
                'service' => $serviceProvider->specialization,
                'date' => $validated['date'],
                'time_slot' => $validated['time'],
                'status' => self::SERVICE_PENDING_STATUS,
            ];

            DB::beginTransaction();

            Appointment::create($data);

        }catch(\Exception $err){
            DB::rollBack();
            return response()->json(['error' => $err->getMessage()], 400);
        }

        DB::commit();
        return response()->json([
            'msg' => 'Appointed'
        ], 200);
    }

    public function listAppointments() {
        $user = Auth::user();
        $appointmetsSend =  Appointment::where('user_id', $user->id)->get();
        $appointmetsReceived = [];

        $serviceProvider = ServiceProvider::where('user_id', $user->id)->first();
        
        if(isset($serviceProvider)) {
            $appointmetsReceived = Appointment::where('service_provider_id', $serviceProvider->id)->get();
        }

        return response()->json([
            'sent' => $appointmetsSend,
            'received' => $appointmetsReceived,
        ], 200);
    }

    public function acceptAppointment(Appointment $appointment) {
        $user = Auth::user();

        if($appointment->service_provider_id === $user->id) {
            return response()->json(null, 403);
        }

        $appointment->status = self::SERVICE_ACCEPTED_STATUS;
        $appointment->save();

        return response()->json([
            'msg' => 'Appointment accepted'
        ], 200);
    }
    
    public function rejectAppointment(Appointment $appointment) {
        $user = Auth::user();

        if($appointment->service_provider_id === $user->id) {
            return response()->json(null, 403);
        }

        $appointment->status = self::SERVICE_REJECTED_STATUS;
        $appointment->save();

        return response()->json([
            'msg' => 'Appointment rejected'
        ], 200);
    }
}
