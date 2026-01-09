<?php

namespace App\Services;

class GameService
{
    public function evaluateGift($giftId, $recipientId)
    {
        $config = config('game');
        $gift = collect($config['gifts'])->firstWhere('id', $giftId);
        $recipient = collect($config['recipients'])->firstWhere('id', $recipientId);

        if (!$gift || !$recipient) {
            return ['points' => 0, 'mood' => 'neutral', 'dialog' => '...'];
        }

        $prefs = $recipient['preferences'];
        $scoring = $config['scoring'];
        $giftName = $gift['name'];
        $giftType = $gift['type'];

        // --- ЭТАП 1: КОНКРЕТНЫЕ ПРЕДМЕТОВ ---

        foreach (['happy', 'angry', 'liked', 'disliked'] as $mood) {
            $itemIndex = array_search($giftName, $prefs[$mood]['items'] ?? []);
            if ($itemIndex !== false) {
                return $this->formatResult($scoring[$mood], $mood, $prefs[$mood]['dialogs'] ?? [], $itemIndex);
            }
        }

        // --- ЭТАП 2: ТИПЫ (с учетом порядка) ---

        foreach (['liked', 'disliked'] as $mood) {
            $typeIndex = array_search($giftType, $prefs[$mood]['types'] ?? []);
            if ($typeIndex !== false) {
                // Индекс диалога = кол-во предметов + порядковый номер типа
                $itemsCount = count($prefs[$mood]['items'] ?? []);
                $dialogIndex = $itemsCount + $typeIndex;

                return $this->formatResult($scoring[$mood], $mood, $prefs[$mood]['dialogs'] ?? [], $dialogIndex);
            }
        }

        // --- ЭТАП 3: ДЕФОЛТ ---
        return $this->formatResult($scoring['neutral'], 'neutral', $prefs['neutral']['dialogs'] ?? []);
    }

    private function formatResult($points, $mood, $dialogs, $index = null)
    {
        // Если индекс определен и такой диалог есть — берем его
        if ($index !== null && isset($dialogs[$index])) {
            $dialog = $dialogs[$index];
        } else {
            // Иначе (для нейтрального или если забыли прописать) — рандом
            $dialog = !empty($dialogs) ? $dialogs[array_rand($dialogs)] : 'Спасибо!';
        }

        return [
            'points' => $points,
            'mood'   => $mood,
            'dialog' => $dialog
        ];
    }
}
