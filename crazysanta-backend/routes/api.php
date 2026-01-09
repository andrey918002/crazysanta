<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\GameController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

/*
|--------------------------------------------------------------------------
| Santa's Assistant Game Routes
|--------------------------------------------------------------------------
*/

// Получить данные подарков и получателей из конфига
Route::get('/init-data', [GameController::class, 'getInitData']);

// Регистрация нового помощника в БД
Route::post('/assistant', [GameController::class, 'storeAssistant']);

// Обновление баллов (добавим этот маршрут "на вырост")
Route::patch('/assistant/{id}/score', [GameController::class, 'updateScore']);

// удаление помощника
Route::delete('/assistant/{id}', [GameController::class, 'destroy']);

Route::post('/give-batch-gifts', [GameController::class, 'giveBatchGifts']);


