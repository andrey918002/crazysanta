<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Services\GameService;

class GameController extends Controller
{
    public function getInitData()
    {
        return response()->json([
            'gifts'      => config('game.gifts'),
            'recipients' => config('game.recipients'),
            'scoring'    => config('game.scoring')
        ]);
    }

    public function storeAssistant(Request $request)
    {
        $validated = $request->validate(['name' => 'required|string|max:255']);

        $id = DB::table('assistants')->insertGetId([
            'name'       => $validated['name'],
            'score'      => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['id' => $id, 'name' => $validated['name'], 'score' => 0]);
    }

    /**
     * НОВАЯ ЛОГИКА: Обработка раунда (3 подарка сразу)
     */
    public function giveBatchGifts(Request $request, GameService $gameService)
    {
        $validated = $request->validate([
            'assistant_id' => 'required|integer',
            'pairs'        => 'required|array|size:3', // Ожидаем массив из 3 пар {gift_id, recipient_id}
        ]);

        $roundTotalPoints = 0;
        $details = [];

        foreach ($validated['pairs'] as $pair) {
            $res = $gameService->evaluateGift($pair['gift_id'], $pair['recipient_id']);
            $roundTotalPoints += $res['points'];
            $details[] = $res;
        }

        // Обновляем общий счет в БД
        DB::table('assistants')
            ->where('id', $validated['assistant_id'])
            ->increment('score', $roundTotalPoints);

        $newTotal = DB::table('assistants')->where('id', $validated['assistant_id'])->value('score');

        return response()->json([
            'round_points'    => $roundTotalPoints,
            'new_total_score' => $newTotal,
            'details'         => $details
        ]);
    }

    public function destroy($id)
    {
        DB::table('assistants')->where('id', $id)->delete();
        return response()->json(['status' => 'success']);
    }
}
