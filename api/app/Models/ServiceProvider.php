<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Class ServiceProvider
 * 
 * @property int $id
 * @property int $user_id
 * @property string $name
 * @property string|null $specialization
 * @property string|null $address
 * @property string $email
 * @property int $phone
 * @property int|null $alternative_phone
 * @property string $start_time
 * @property string $end_time
 * @property bool $isAvailable
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 *
 * @package App\Models
 */
class ServiceProvider extends Model
{
	protected $table = 'service_providers';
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
		'phone' => 'int',
		'alternative_phone' => 'int',
		'isAvailable' => 'bool'
	];

	protected $fillable = [
		'user_id',
		'name',
		'specialization',
		'address',
		'email',
		'phone',
		'alternative_phone',
		'start_time',
		'end_time',
		'isAvailable'
	];
}
