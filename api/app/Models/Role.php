<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Class Role
 * 
 * @property int $id
 * @property string $name
 *
 * @package App\Models
 */
class Role extends Model
{
	protected $table = 'roles';
	protected $keyType = 'string';

    public $incrementing = false;
	public $timestamps = false;

	protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->id = (string) Str::uuid();
        });
    }


	protected $fillable = [
		'name'
	];
}
