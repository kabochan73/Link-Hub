<?php

namespace App\Http\Controllers;

use App\Http\Requests\LinkRequest;
use App\Models\Category;
use App\Models\Link;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class LinkController extends Controller
{
    public function store(LinkRequest $request, Category $category): RedirectResponse
    {
        Gate::authorize('update', $category);

        $category->links()->create($request->validated());

        return redirect()->route('categories.show', $category);
    }

    public function update(LinkRequest $request, Link $link): RedirectResponse
    {
        Gate::authorize('update', $link);

        $link->update($request->validated());

        return redirect()->route('categories.show', $link->category);
    }

    public function destroy(Link $link): RedirectResponse
    {
        Gate::authorize('delete', $link);

        $category = $link->category;

        $link->delete();

        return redirect()->route('categories.show', $category);
    }
}
