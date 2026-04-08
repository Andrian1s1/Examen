<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('products');
});

// keep the old /products path working by redirecting to root
Route::get('/products', function () {
    return redirect('/');
});
