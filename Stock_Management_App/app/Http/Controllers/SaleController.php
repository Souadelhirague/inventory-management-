<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Product;
use Illuminate\Http\Request;

class SaleController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
      $total_revenue=Sale::sum('total_price');
      $total_sales=SaleItem::sum('quantity');
      return 
        [
            'sales'=>Sale::with('saleItems')->paginate(10),
            'total_revenue'=>['total'=>$total_revenue,'title'=>'Total Revenue'],
            'total_sales'=>['total'=>$total_sales, 'title'=>'Total Sales']];

    }
    

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreSaleRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'items'=>'required|array',
            'items.*.product_id'=>'required|exists:products,id',
            'items.*.quantity'=>'required|min:1',
        ]);
        $total_price=collect($data['items'])->sum(function($item){
            $product=Product::where('id', $item['product_id'])->first();
            return $item['quantity'] * $product->price;
            //$item is an array not object so we cant use it
            //  for relatioships 
            // whenever you want to use relationships
            //  you sould use an object$$$$$
        
            });
      $sale=Sale::create([
        'total_price'=>$total_price,
      ]);
      foreach($data['items'] as $item){
         $sale->saleItems()->create([
            'product_id'=>$item['product_id'],
            'quantity'=>$item['quantity'],
         ]);
      }
      
      return [
         'sales'=>Sale::with('saleItems')->paginate(10)
      ];
      
     
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Sale  $sale
     * @return \Illuminate\Http\Response
     */
    public function show(Sale $sale)
    {
        //
    }
    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSaleRequest  $request
     * @param  \App\Models\Sale  $sale
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Sale $sale)
    {
        $data=$request->validate([
            'items'=>'required|array',
            'items.*.id'=>'required[exists:sale_items,id',
            'items.*.product_id'=>'required|exists:products,id',
            'items.*.quantity'=>'required|min:1',
        ]);
        $total_price=collect($data['items'])->sum(function($item){
            $product=Product::where('id', $item['product_id'])->first();
            return $item['quantity'] * $product->price;
            //$item is an array not object so we cant use it
            //  for relatioships 
            // whenever you want to use relationships
            //  you sould use an object$$$$$
        
            });
      $sale->update([
        'total_price'=>$total_price,
      ]);
      foreach($data['items'] as $item){

         $sale->saleItems()->where('id', $item['id'])->update([
            'product_id'=>$item['product_id'],
            'quantity'=>$item['quantity'],
         ]);
      }
      return Sale::with('saleItems')->paginate(10);
     
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Sale  $sale
     * @return \Illuminate\Http\Response
     */
    public function destroy(Sale $sale)
    {
        $sale->delete();
        return ['message'=>"deleted successfuly!"];
    }
}
