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

        // --- ЭТАП 1: ПРИОРИТЕТ КОНКРЕТНЫХ ПРЕДМЕТОВ (Specific Items) ---

        // 1. ОБОЖАЕТ предмет
        $happyIndex = array_search($giftName, $prefs['happy']['items'] ?? []);
        if ($happyIndex !== false) {
            return $this->formatResult($scoring['happy'], 'happy', $prefs['happy']['dialogs'], $happyIndex);
        }

        // 2. НЕНАВИДИТ предмет
        $angryIndex = array_search($giftName, $prefs['angry']['items'] ?? []);
        if ($angryIndex !== false) {
            return $this->formatResult($scoring['angry'], 'angry', $prefs['angry']['dialogs'], $angryIndex);
        }

        // 3. НРАВИТСЯ конкретный предмет
        $likedItemIndex = array_search($giftName, $prefs['liked']['items'] ?? []);
        if ($likedItemIndex !== false) {
            return $this->formatResult($scoring['liked'], 'liked', $prefs['liked']['dialogs'], $likedItemIndex);
        }

        // 4. НЕ НРАВИТСЯ конкретный предмет
        $dislikedItemIndex = array_search($giftName, $prefs['disliked']['items'] ?? []);
        if ($dislikedItemIndex !== false) {
            return $this->formatResult($scoring['disliked'], 'disliked', $prefs['disliked']['dialogs'], $dislikedItemIndex);
        }


        // --- ЭТАП 2: ПРИОРИТЕТ ТИПОВ (General Categories) ---

        // 5. НРАВИТСЯ ТИП (например, вся "одежда")
        if (in_array($giftType, $prefs['liked']['types'] ?? [])) {
            return $this->formatResult($scoring['liked'], 'liked', $prefs['liked']['dialogs']);
        }

        // 6. НЕ НРАВИТСЯ ТИП
        if (in_array($giftType, $prefs['disliked']['types'] ?? [])) {
            return $this->formatResult($scoring['disliked'], 'disliked', $prefs['disliked']['dialogs']);
        }


        // --- ЭТАП 3: ДЕФОЛТ ---

        // 7. НЕЙТРАЛЬНО (все равно)
        return $this->formatResult($scoring['neutral'], 'neutral', $prefs['neutral']['dialogs']);
    }

    private function formatResult($points, $mood, $dialogs, $index = null)
    {
        if ($index !== null && isset($dialogs[$index])) {
            $dialog = $dialogs[$index];
        } else {
            $dialog = !empty($dialogs) ? $dialogs[array_rand($dialogs)] : 'Спасибо!';
        }

        return [
            'points' => $points,
            'mood' => $mood,
            'dialog' => $dialog
        ];
    }
}
