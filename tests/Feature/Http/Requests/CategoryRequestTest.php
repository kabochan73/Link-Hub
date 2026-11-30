<?php

namespace Tests\Feature\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class CategoryRequestTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function 名前が空だとカテゴリーの作成に失敗する(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/categories', []);

        $response->assertSessionHasErrors('name');
    }

    #[Test]
    public function 名前が256文字以上だとカテゴリーの作成に失敗する(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/categories', [
            'name' => str_repeat('a', 256),
        ]);

        $response->assertSessionHasErrors('name');
    }

    #[Test]
    public function 名前が有効だとカテゴリーの作成に成功する(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/categories', [
            'name' => 'tech',
        ]);

        $response->assertSessionDoesntHaveErrors();
        $this->assertDatabaseHas('categories', ['user_id' => $user->id, 'name' => 'tech']);
    }
}
