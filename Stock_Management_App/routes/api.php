<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/
Route::post('/register', 'App\Http\Controllers\AuthController@register');
Route::post('/login', 'App\Http\Controllers\AuthController@login');
Route::middleware('auth:sanctum')->group(
    function(){
        Route::get('/user', function (Request $request) {
              return $request->user();});
        Route::post('/logout', 'App\Http\Controllers\AuthController@logout');
        Route::apiResource('/purchase', 'App\Http\Controllers\PurchaseController');
       Route::apiResource('/product', 'App\Http\Controllers\ProductController');
        Route::apiResource('/category', 'App\Http\Controllers\CategoryController');
        Route::apiResource('/supplier', 'App\Http\Controllers\SupplierController');
        Route::apiResource('/sale', 'App\Http\Controllers\SaleController');
        Route::get('/dashboard', 'App\Http\Controllers\DashboardController@index');
        Route::get('/dashboard/{filter}', 'App\Http\Controllers\DashboardController@handaleChart');
}
);
 