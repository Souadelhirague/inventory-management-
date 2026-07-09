<?php

namespace App\Http\Controllers;

use App\Models\Purchase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use App\Models\Supplier;
class PurchaseController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        // return Purchase::with('purchaseItems')->paginate(10);->where('name', 'like', "%{$request->search}%")
        if($request->search!=''){
            return Purchase::with('supplier')->where('name', 'like', "%{$request->search}%")->paginate(5);

        }
        if($request->search==''){
            return Purchase::with('supplier')->paginate(5);

        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StorePurchaseRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
      $this->authorize('create', Purchase::class);
      $data=$request->validate([
        'supplier_id'=>'required|exists:suppliers,id',
        'items'=>'required|array',
        'items.*.product_id'=>'required|exists:products,id',
        'items.*.stock'=>'required|integer|min:1',
        'items.*.unit_cost'=>'required|numeric|min:0',
      ]);
      $total_price=collect($data['items'])->sum(function($item){
        return $item['stock'] * $item['unit_cost'];
      });
      $total_items=collect($data['items'])->sum(function($item){
        return $item['stock'];
      });
      $purchase=Purchase::create([
        'supplier_id'=>$data['supplier_id'],
        'total_price'=>$total_price,
        'total_items'=>$total_items
      ]);
      foreach($data['items'] as $item){
        $total_cost=$item['stock'] * $item['unit_cost'];
         $purchase->purchaseItems()->create([
          'product_id'=>$item['product_id'],
          'supplier_id'=>$data['supplier_id'],
          'stock'=>$item['stock'],
          'unit_cost'=>$item['unit_cost'],
          'total_cost'=>$total_cost,
      ]);
      }
     return Purchase::with('purchaseItems')->paginate(10);
    }
    
    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Purchase  $purchase
     * @return \Illuminate\Http\Response
     */
    public function show(Purchase $purchase)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdatePurchaseRequest  $request
     * @param  \App\Models\Purchase  $purchase
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Purchase $purchase)
    {
         $data=$request->validate([
        'supplier_id'=>'required|exists:suppliers,id',
        'items'=>'required|array',
        'items.*.product_id'=>'required|exists:products,id',
        'items.*.id'=>'required|exists:purchase_items,id',
        'items.*.stock'=>'required|integer|min:0',
        'items.*.unit_cost'=>'required|numeric|min:0',
      ]);
      $total_price=collect($data['items'])->sum(function($item){
        return $item['stock'] * $item['unit_cost'];
      });
       $total_items=collect($data['items'])->sum(function($item){
        return $item['stock'];
      });
      $purchase->update([
        'supplier_id'=>$data['supplier_id'],
        'total_price'=>$total_price,
        'total_items'=>$total_items
      ]);
      foreach($data['items'] as $item){
        $total_cost=$item['stock'] * $item['unit_cost'];
         $purchase->purchaseItems()->where('id', $item['id'])->update([
          'product_id'=>$item['product_id'],
          'supplier_id'=>$data['supplier_id'],
          'stock'=>$item['stock'],
          'unit_cost'=>$item['unit_cost'],
          'total_cost'=>$total_cost,
      ]);
      }
     return [$purchase->purchaseItems()->get()];
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Purchase  $purchase
     * @return \Illuminate\Http\Response
     */
    public function destroy(Purchase $purchase)
    {
       
        return  $purchase->delete();
    }
}
