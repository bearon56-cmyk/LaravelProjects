<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Requests\StoreWishlistItemRequest;
use App\Http\Requests\UpdateWishlistItemRequest;
use App\Models\Product;
use App\Models\WishlistItem;

class WishlistItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('WishlistPage', [
            'wishlistItem' => Auth::user()->wishlist,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreWishlistItemRequest $request, Product $product)
    {
        $user = Auth::user();

        $user->wishlist()->syncWithoutDetaching($product->id);
        return back();
    }

    /**
     * Display the specified resource.
     */
    public function show(WishlistItem $wishlistItem)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(WishlistItem $wishlistItem)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateWishlistItemRequest $request, WishlistItem $wishlistItem)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(WishlistItem $wishlistItem)
    {
        //
    }
}
