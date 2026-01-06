<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{

    public function index()
    {
        return Event::all();
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date',
            'title' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'note' => 'required|string',
        ]);

        $event = Event::create($validated);

        return response()->json($event, 201);
    }



    public function show($id)
    {
        $event = Event::findOrFail($id);
        return $event;
    }

    public function update(Request $request, $id)
    {
        $event = Event::findOrFail($id);

        $validated = $request->validate([
            'date' => 'required|date',
            'title' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'note' => 'required|string',
        ]);

        $event->update($validated);

        return response()->json($event);
    }


    public function destroy($id)
    {
        $event = Event::findOrFail($id);
        $event->delete();

        return response()->json(['message' => 'Event deleted successfully']);
    }
}
