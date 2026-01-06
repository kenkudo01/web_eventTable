<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Event;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        Event::create([
            'date' => '2025-06-10',
            'title' => 'Birthday Party',
            'location' => 'Budapest',
            'note' => 'Bring a cake!',
        ]);

        Event::create([
            'date' => '2025-06-15',
            'title' => 'Workshop',
            'location' => 'ELTE Campus',
            'note' => 'Bring your laptop.',
        ]);

        Event::create([
            'date' => '2025-07-01',
            'title' => 'Tokyo Tech Meetup',
            'location' => 'Tokyo Midtown',
            'note' => 'Networking event for tech enthusiasts.',
        ]);

        Event::create([
            'date' => '2025-07-10',
            'title' => 'Tokyo Summer Festival',
            'location' => 'Ueno Park',
            'note' => 'Enjoy food stalls and performances.',
        ]);

        Event::create([
            'date' => '2025-08-05',
            'title' => 'Tokyo International Conference',
            'location' => 'Tokyo Big Sight',
            'note' => 'Global speakers and panels.',
        ]);
    }
}
