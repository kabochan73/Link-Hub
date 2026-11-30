<?php

namespace Tests\Feature\Policies;

use App\Models\Category;
use App\Models\Link;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class LinkPolicyTest extends TestCase
{
    use LazilyRefreshDatabase;

    #[Test]
    public function カテゴリーの所有者はリンクを更新できる(): void
    {
        $owner = User::factory()->create();
        $category = Category::factory()->for($owner)->create();
        $link = Link::factory()->for($category)->create();

        $this->assertTrue($owner->can('update', $link));
    }

    #[Test]
    public function カテゴリーの所有者以外はリンクを更新できない(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $category = Category::factory()->for($owner)->create();
        $link = Link::factory()->for($category)->create();

        $this->assertFalse($other->can('update', $link));
    }

    #[Test]
    public function カテゴリーの所有者はリンクを削除できる(): void
    {
        $owner = User::factory()->create();
        $category = Category::factory()->for($owner)->create();
        $link = Link::factory()->for($category)->create();

        $this->assertTrue($owner->can('delete', $link));
    }

    #[Test]
    public function カテゴリーの所有者以外はリンクを削除できない(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $category = Category::factory()->for($owner)->create();
        $link = Link::factory()->for($category)->create();

        $this->assertFalse($other->can('delete', $link));
    }
}
