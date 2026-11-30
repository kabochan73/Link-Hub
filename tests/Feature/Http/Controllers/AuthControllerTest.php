<?php

namespace Tests\Feature\Http\Controllers;

use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function 登録に成功するとログイン状態でカテゴリー一覧へ遷移する(): void
    {
        $response = $this->post('/register', [
            'name' => 'newuser',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertRedirect(route('categories.index'));
        $this->assertAuthenticated();
        $this->assertDatabaseHas('users', ['name' => 'newuser']);
    }

    #[Test]
    public function 名前が重複していると登録に失敗する(): void
    {
        User::factory()->create(['name' => 'existinguser']);

        $response = $this->post('/register', [
            'name' => 'existinguser',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('name');
        $this->assertGuest();
    }

    #[Test]
    public function 正しい名前とパスワードでログインに成功する(): void
    {
        $user = User::factory()->create([
            'name' => 'tester',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->post('/login', [
            'name' => 'tester',
            'password' => 'password123',
        ]);

        $response->assertRedirect(route('categories.index'));
        $this->assertAuthenticatedAs($user);
    }

    #[Test]
    public function パスワードが間違っているとログインに失敗する(): void
    {
        User::factory()->create([
            'name' => 'tester',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->from('/login')->post('/login', [
            'name' => 'tester',
            'password' => 'wrong-password',
        ]);

        $response->assertRedirect('/login');
        $response->assertSessionHasErrors([
            'name' => '名前またはパスワードが間違っています',
        ]);
        $this->assertGuest();
    }

    #[Test]
    public function ログアウトするとゲスト状態に戻る(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/logout');

        $response->assertRedirect(route('top'));
        $this->assertGuest();
    }
}
