<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::orderBy('created_at', 'desc')->get();
        return response()->json($products, Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        try {
            $data = $request->only(['name','price','stock','category']);
            $product = Product::create($data);
            return response()->json($product, Response::HTTP_CREATED);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Could not create product', 'error' => $e->getMessage()], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function show(Product $product)
    {
        return response()->json($product, Response::HTTP_OK);
    }

    public function update(Request $request, Product $product)
    {
        try {
            $data = $request->only(['name','price','stock','category']);
            $product->update($data);
            return response()->json($product, Response::HTTP_OK);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Could not update product', 'error' => $e->getMessage()], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
