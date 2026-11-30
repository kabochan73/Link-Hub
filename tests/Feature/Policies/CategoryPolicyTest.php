<?php

namespace Tests\Feature\Policies;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class CategoryPolicyTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function 所有者はカテゴリーを閲覧できる(): void
    {
        $owner = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertTrue($owner->can('view', $category));
    }

    #[Test]
    public function 所有者以外はカテゴリーを閲覧できない(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertFalse($other->can('view', $category));
    }

    #[Test]
    public function 所有者はカテゴリーを更新できる(): void
    {
        $owner = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertTrue($owner->can('update', $category));
    }

    #[Test]
    public function 所有者以外はカテゴリーを更新できない(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertFalse($other->can('update', $category));
    }

    #[Test]
    public function 所有者はカテゴリーを削除できる(): void
    {
        $owner = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertTrue($owner->can('delete', $category));
    }

    #[Test]
    public function 所有者以外はカテゴリーを削除できない(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $category = Category::factory()->for($owner)->create();

        $this->assertFalse($other->can('delete', $category));
    }
}
