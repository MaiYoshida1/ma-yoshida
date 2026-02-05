<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    protected $table = 'movies';
    protected $primaryKey = 'movie_id';
    public $incrementing = false; // 手動投入
    protected $keyType = 'int';

    public $timestamps = false;   // Laravel標準の created_at/updated_at は使わない

    protected $guarded = [];
}
