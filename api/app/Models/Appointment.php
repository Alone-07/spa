<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Class Appointment
 * 
 * @property int $id
 * @property int $user_id
 * @property int $service_provider_id
 * @property string $service
 * @property Carbon $date
 * @property string|null $time_slot
 * @property string $status
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 *
 * @package App\Models
 */
class Appointment extends Model
{
	protected $table = 'appointments';
	protected $keyType = 'string';

    public $incrementing = false;

	protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->id = (string) Str::uuid();
        });
    }

	protected $casts = [
		'user_id' => 'int',
		'service_provider_id' => 'int',
		'date' => 'datetime'
	];

	protected $fillable = [
		'user_id',
		'service_provider_id',
		'service',
		'date',
		'time_slot',
		'status'
	];
}
