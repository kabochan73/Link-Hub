<?php

namespace Tests\Feature\Http\Requests;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class LinkRequestTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function タイトルとURLが空だとリンクの作成に失敗する(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->for($user)->create();

        $response = $this->actingAs($user)->post("/categories/{$category->id}/links", []);

        $response->assertSessionHasErrors(['title', 'url']);
    }

    #[Test]
    public function タイトルが256文字以上だとリンクの作成に失敗する(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->for($user)->create();

        $response = $this->actingAs($user)->post("/categories/{$category->id}/links", [
            'title' => str_repeat('a', 256),
            'url' => 'https://example.com',
        ]);

        $response->assertSessionHasErrors('title');
    }

    #[Test]
    public function URLの形式が不正だとリンクの作成に失敗する(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->for($user)->create();

        $response = $this->actingAs($user)->post("/categories/{$category->id}/links", [
            'title' => 'Laravel Docs',
            'url' => 'not-a-url',
        ]);

        $response->assertSessionHasErrors('url');
    }

    #[Test]
    public function URLが256文字以上だとリンクの作成に失敗する(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->for($user)->create();

        $response = $this->actingAs($user)->post("/categories/{$category->id}/links", [
            'title' => 'Laravel Docs',
            'url' => 'https://example.com/'.str_repeat('a', 256),
        ]);

        $response->assertSessionHasErrors('url');
    }

    #[Test]
    public function タイトルとURLが有効だとリンクの作成に成功する(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->for($user)->create();

        $response = $this->actingAs($user)->post("/categories/{$category->id}/links", [
            'title' => 'Laravel Docs',
            'url' => 'https://laravel.com',
        ]);

        $response->assertSessionDoesntHaveErrors();
        $this->assertDatabaseHas('links', [
            'category_id' => $category->id,
            'title' => 'Laravel Docs',
            'url' => 'https://laravel.com',
        ]);
    }
}
