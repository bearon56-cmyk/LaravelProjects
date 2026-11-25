<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCartRequest;
use App\Http\Requests\UpdateCartRequest;
use App\Models\Cart;
use App\Models\Product;
use Illuminate\Foundation\Auth\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display a listing of the resource.
     */

        public function index(Request $request)
    {

        return Inertia::render('Cart', [
            'carts' => Auth::user()->carts,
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
    public function store(StoreCartRequest $request, Product $product)
    {
        $user = Auth::user();
        if ($user->carts()->wherePivot('product_id', $product->id)->exists()) {
            $user->carts()->updateExistingPivot($product->id, [
                'quantity' => DB::raw('quantity + 1')
            ]);
        }
        else{
            $user->carts()->attach($product->id, ['quantity'=> 1]);
        }
        return back();
    }

    /**
     * Display the specified resource.
     */
    public function show(Cart $cart)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Cart $cart)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCartRequest $request, Cart $cart)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(StoreCartRequest $request)
    {
        $user = Auth::user();
        $productId = $request->product;
        $cartProductPivot= $user->carts()->wherePivot('product_id', $productId)->first();

        if($cartProductPivot){
            if($cartProductPivot->pivot->quantity > 1){
                $user->carts()->updateExistingPivot($productId, [
                    'quantity' => DB::raw('quantity - 1')
                ]);

            } else{
                $user->carts()->detach($productId);
            };
        }
        return back();
    }
}
