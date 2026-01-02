<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Santa's Assistant Game Configuration
    |--------------------------------------------------------------------------
    */

    // Список всех подарков в БД (справочник для конвейера)
    'gifts' => [
        ['id' => 1, 'name' => 'RC Car', 'type' => 'toy'],
        ['id' => 2, 'name' => 'Chocolate Bar', 'type' => 'candy'],
        ['id' => 3, 'name' => 'Woolen Scarf', 'type' => 'clothes'],
        ['id' => 4, 'name' => 'Teddy Bear', 'type' => 'toy'],
        ['id' => 5, 'name' => 'Lollipop', 'type' => 'candy'],
        ['id' => 6, 'name' => 'Christmas Sweater', 'type' => 'clothes'],
    ],

    // Система оценки (судейство)
    'scoring' => [
        'happy' => 100, // Любит конкретный подарок
        'liked' => 10,  // Нравится тип подарка
        'neutral' => 0,   // Все равно
        'disliked' => -10, // Не нравится тип
        'angry' => -100,// Противно (конкретный подарок или тип)
    ],

    // Получатели и их предпочтения
    'recipients' => [
        [
            'id'   => 1,
            'name' => 'Little Fofka',
            'preferences' => [
                'happy' => [
                    'items' => ['RC Car'],
                    'dialogs' => ['This is exactly what I wanted!', 'Best Christmas ever! My own RC Car!', 'WOW! You are the best Santa assistant!']
                ],
                'liked' => [
                    'types' => ['toy'],
                    'dialogs' => ['Oh, I really like toys!', 'A new toy! Thank you so much!', 'I love playing with things like this.']
                ],
                'neutral' => [
                    'types' => ['clothes'],
                    'dialogs' => ['Well... what am I supposed to do with this?', 'Clothes? Okay, I guess...', 'Not very exciting, but thanks.']
                ],
                'disliked' => [
                    'types' => ['candy'],
                    'dialogs' => ['I dont really like sweets.', 'Mom says candy is bad for my teeth.', 'Ugh, not a big fan of sugar.']
                ],
                'angry' => [
                    'items' => ['Lollipop'],
                    'dialogs' => ['I hate lollipops!', 'This is disgusting!', 'Are you trying to ruin my Christmas?']
                ],
            ]
        ],
        [
            'id'   => 2,
            'name' => 'Boris Racoon',
            'preferences' => [
                'happy' => [
                    'items' => ['Chocolate Bar'],
                    'dialogs' => ['YES! Chocolate! My favorite!', 'I could eat this all day!', 'This is a dream come true!']
                ],
                'liked' => [
                    'types' => ['candy'],
                    'dialogs' => ['Sweets! Thank you!', 'I love candy!', 'Yummy! This looks delicious.']
                ],
                'neutral' => [
                    'types' => ['toy'],
                    'dialogs' => ['An okay gift, I suppose.', 'I will put this in my room.', 'Thanks, I will find a use for it.']
                ],
                'disliked' => [
                    'types' => ['clothes'],
                    'dialogs' => ['Clothes again? Boring...', 'I was hoping for something else.', 'I have enough sweaters already.']
                ],
                'angry' => [
                    'items' => ['Woolen Scarf'],
                    'dialogs' => ['It is so itchy! I hate it!', 'A scarf? Worst gift ever!', 'Take it back, I wont wear this!']
                ],
            ]
        ],
    ],
];
