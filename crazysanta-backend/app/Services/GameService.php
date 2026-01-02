<?php

namespace App\Services;

class GameService
{
    public function evaluateGift($giftId, $recipientId)
    {
        $config = config('game');

        // 1. Ищем данные подарка и ребенка в конфиге
        $gift = collect($config['gifts'])->firstWhere('id', $giftId);
        $recipient = collect($config['recipients'])->firstWhere('id', $recipientId);

        if (!$gift || !$recipient) {
            return [
                'points' => 0,
                'mood' => 'neutral',
                'dialog' => 'Хм, я не знаю, что с этим делать...'
            ];
        }

        $prefs = $recipient['preferences'];
        $scoring = $config['scoring'];

        // 2. Логика определения эмоции и очков

        // Проверка: ОБОЖАЕТ (конкретный предмет)
        if (in_array($gift['name'], $prefs['happy']['items'])) {
            return $this->formatResult($scoring['happy'], 'happy', $prefs['happy']['dialogs']);
        }

        // Проверка: НЕНАВИДИТ (конкретный предмет)
        if (in_array($gift['name'], $prefs['angry']['items'])) {
            return $this->formatResult($scoring['angry'], 'angry', $prefs['angry']['dialogs']);
        }

        // Проверка: НРАВИТСЯ (по типу категории)
        if (in_array($gift['type'], $prefs['liked']['types'])) {
            return $this->formatResult($scoring['liked'], 'liked', $prefs['liked']['dialogs']);
        }

        // Проверка: НЕ НРАВИТСЯ (по типу категории)
        if (in_array($gift['type'], $prefs['disliked']['types'])) {
            return $this->formatResult($scoring['disliked'], 'disliked', $prefs['disliked']['dialogs']);
        }

        // По умолчанию - НЕЙТРАЛЬНО
        return $this->formatResult($scoring['neutral'], 'neutral', $prefs['neutral']['dialogs']);
    }

    private function formatResult($points, $mood, $dialogs)
    {
        // Выбираем случайную фразу из массива доступных для этой эмоции
        return [
            'points' => $points,
            'mood' => $mood,
            'dialog' => $dialogs[array_rand($dialogs)]
        ];
    }
}
