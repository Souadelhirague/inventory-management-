<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        //
        
        if($request->filter == 0 && $request->search!=''){
            return Product::where('name', 'like', "%{$request->search}%")->with('category')->paginate(5);

        }
         if($request->filter!= 0 && $request->search!='')
            {
            return Product::where('category_id', $request->filter)->where('name', 'like', "%{$request->search}%")->with('category')->paginate(5);  
            } 
             if($request->filter!= 0 && $request->search=='')
            {
            return Product::where('category_id', $request->filter)->with('category')->paginate(5);  
            } 
            if($request->filter==0 && $request->search=='')
            {
            return Product::with('category')->paginate(5);  
            } 
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreProductRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $fields=$request->validate([
            'name'=>'required|max:255|',
            'price'=>'required|numeric',
            'minimum_stock'=>'required|numeric',
            'status'=>'required|max:255',
            'category_id'=>'required|exists:categories,id',
        ]);
        $response=Gate::inspect('create', Product::class );
        if($response->allowed()){
           $product=Product::create($fields);
           $message='product added successfuly';
          return $product;
        }
        // else {
        //     return response()->message();
        // }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function show(Product $product)
    {
        //
    }


    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateProductRequest  $request
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Product $product)
    {
       $fields=$request->validate([
            'name'=>'required|max:255|',
            'price'=>'required|numeric',
            'minimum_stock'=>'required|numeric',
            'status'=>'required|max:255',
             'stock'=>'required|numeric',
            'category_id'=>'required|exists:categories,id',
        ]);
        $response=Gate::inspect('update', Product::class );
        if($response->allowed()){
           return $product->update($fields);
        }
        // else {
        //     return $response->message();
        // }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function destroy(Product $product)
    {
        
         $response=Gate::inspect('create', Product::class );
         if($response->allowed()){
           return $product->delete();
        }
         else {
             return $response->message();
         }
    }
}
