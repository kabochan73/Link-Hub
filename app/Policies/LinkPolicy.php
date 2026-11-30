<?php

namespace App\Policies;

use App\Models\Link;
use App\Models\User;

class LinkPolicy
{
    public function update(User $user, Link $link): bool
    {
        return $user->id === $link->category->user_id;
    }

    public function delete(User $user, Link $link): bool
    {
        return $user->id === $link->category->user_id;
    }
}
