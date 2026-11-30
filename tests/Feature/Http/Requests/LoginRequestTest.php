<?php

namespace Tests\Feature\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class LoginRequestTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function 名前とパスワードが空だとログインに失敗する(): void
    {
        $response = $this->post('/login', []);

        $response->assertSessionHasErrors(['name', 'password']);
    }

    #[Test]
    public function 全項目が有効だとログインに成功する(): void
    {
        $user = User::factory()->create([
            'name' => 'tester',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->post('/login', [
            'name' => 'tester',
            'password' => 'password123',
        ]);

        $response->assertSessionDoesntHaveErrors();
        $this->assertAuthenticatedAs($user);
    }
}
