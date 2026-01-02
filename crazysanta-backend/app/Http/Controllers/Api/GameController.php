<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Services\GameService;

class GameController extends Controller
{
    /**
     * Отдает начальные данные игры из конфига
     */
    public function getInitData()
    {
        return response()->json([
            'gifts'      => config('game.gifts'),
            'recipients' => config('game.recipients'),
            'scoring'    => config('game.scoring')
        ]);
    }

    /**
     * Сохраняет имя помощника и возвращает его ID
     */
    public function storeAssistant(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255'
        ]);

        $id = DB::table('assistants')->insertGetId([
            'name'       => $validated['name'],
            'score'      => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'id'    => $id,
            'name'  => $validated['name'],
            'score' => 0
        ]);
    }
    /**
     * Обновляет текущий счет помощника
     */
    public function updateScore(Request $request, $id)
    {
        // Валидируем данные: score должен быть целым числом
        $validated = $request->validate([
            'score' => 'required|integer'
        ]);

        // Обновляем запись в базе данных
        $affected = DB::table('assistants')
            ->where('id', $id)
            ->update([
                'score' => $validated['score'],
                'updated_at' => now(),
            ]);

        if ($affected) {
            return response()->json(['status' => 'success', 'new_score' => $validated['score']]);
        }

        return response()->json(['status' => 'error', 'message' => 'Assistant not found'], 404);
    }
    /**
     * Удаляет помощника (завершение сессии)
     */
    public function destroy($id)
    {
        $deleted = DB::table('assistants')->where('id', $id)->delete();

        if ($deleted) {
            return response()->json(['status' => 'success', 'message' => 'Session finished']);
        }

        return response()->json(['status' => 'error', 'message' => 'Assistant not found'], 404);
    }
    public function giveGift(Request $request, GameService $gameService)
    {
        $validated = $request->validate([
            'gift_id' => 'required|integer',
            'recipient_id' => 'required|integer',
            'assistant_id' => 'required|integer'
        ]);

        // 1. Проверяем подарок через сервис
        $result = $gameService->evaluateGift($validated['gift_id'], $validated['recipient_id']);

        // 2. Обновляем очки в базе данных
        DB::table('assistants')
            ->where('id', $validated['assistant_id'])
            ->increment('score', $result['points']);

        // 3. Получаем новый итоговый счет
        $newTotal = DB::table('assistants')->where('id', $validated['assistant_id'])->value('score');

        return response()->json([
            'points_earned' => $result['points'],
            'new_total_score' => $newTotal,
            'mood' => $result['mood'],
            'dialog' => $result['dialog']
        ]);
    }
}
