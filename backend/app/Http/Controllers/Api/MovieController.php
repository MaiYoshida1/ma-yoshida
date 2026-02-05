<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Movie;
use Illuminate\Http\Request;

class MovieController extends Controller
{
    // GET /api/movies?q=テスト
    public function index(Request $request)
    {
        $q = $request->query('q');

        $query = Movie::query()
            ->where('dispflag', 1)
            ->where('delflag', 0)
            ->orderByRaw('sort IS NULL, sort ASC') // NULLは後ろ
            ->orderBy('movie_id');

        if (!empty($q)) {
            $query->where('title', 'ILIKE', '%' . $q . '%');
        }

        $movies = $query->get([
            'movie_id',
            'title',
            'country',
            'release_date',
            'runtime_minutes',
            'overview',
            'image',
            'genres',
            'casts',
            'director',
            'rating',
            'sort',
        ]);

        return response()->json(['data' => $movies]);
    }

    // GET /api/movies/{id}
    public function show(int $id)
    {
        $movie = Movie::query()
            ->where('dispflag', 1)
            ->where('delflag', 0)
            ->where('movie_id', $id)
            ->first();

        if (!$movie) {
            return response()->json(['message' => 'Movie not found'], 404);
        }

        return response()->json(['data' => $movie]);
    }
}
