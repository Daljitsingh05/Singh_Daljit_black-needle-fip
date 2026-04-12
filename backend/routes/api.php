<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Contact;
use App\Models\Artist;
use App\Models\Gallery;


Route::post('/contact', function (Request $request) {

    $data = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'message' => 'required|string'
    ]);

    Contact::create($data);

    return response()->json([
        "status" => true,
        "message" => "Saved successfully"
    ]);
});

Route::get('/artists', function () {
    return Artist::all();
});

Route::get('/gallery', function () {
    return Gallery::all();
});