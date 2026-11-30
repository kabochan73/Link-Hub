<?php

namespace Tests\Feature\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class RegisterRequestTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function 名前とパスワードが空だと登録に失敗する(): void
    {
        $response = $this->post('/register', []);

        $response->assertSessionHasErrors(['name', 'password']);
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
    }

    #[Test]
    public function 名前が256文字以上だと登録に失敗する(): void
    {
        $response = $this->post('/register', [
            'name' => str_repeat('a', 256),
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('name');
    }

    #[Test]
    public function パスワードが8文字未満だと登録に失敗する(): void
    {
        $response = $this->post('/register', [
            'name' => 'newuser',
            'password' => 'short1',
            'password_confirmation' => 'short1',
        ]);

        $response->assertSessionHasErrors('password');
    }

    #[Test]
    public function パスワード確認が一致しないと登録に失敗する(): void
    {
        $response = $this->post('/register', [
            'name' => 'newuser',
            'password' => 'password123',
            'password_confirmation' => 'different123',
        ]);

        $response->assertSessionHasErrors('password');
    }

    #[Test]
    public function 全項目が有効だと登録に成功する(): void
    {
        $response = $this->post('/register', [
            'name' => 'newuser',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionDoesntHaveErrors();
        $this->assertDatabaseHas('users', ['name' => 'newuser']);
    }
}
