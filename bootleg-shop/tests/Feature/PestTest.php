<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use function Pest\Laravel\actingAs;

uses(RefreshDatabase::class);

it('returns a successful response for the wishlist route', function () {
    $user = User::factory()->create();

    actingAs($user)
        ->get('/wishlist')
        ->assertStatus(200);
});
