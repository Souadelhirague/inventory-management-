<?php

namespace App\Http\Controllers;

use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
class SupplierController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        // return Supplier::with('purchase')->paginate(10);
        if($request->search!=''){
            return Supplier::where('name', 'like', "%{$request->search}%")->with('purchases')->paginate(5);

        }
        if($request->search==''){
            return Supplier::with('purchases')->paginate(5);

        }
    }

   
    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreSupplierRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $fields=$request->validate([
        'name'=>'required|max:255',
        'phone'=>'required|max:255',
        'address'=>'required',
        'email'=>'required|email|unique:suppliers,email',
       ]);
      Supplier::create($fields);
     return Supplier::all();
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Supplier  $supplier
     * @return \Illuminate\Http\Response
     */
    public function show(Supplier $supplier)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Supplier  $supplier
     * @return \Illuminate\Http\Response
     */
    public function edit(Supplier $supplier)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateSupplierRequest  $request
     * @param  \App\Models\Supplier  $supplier
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Supplier $supplier)
    {
        $fields=$request->validate([
        'name'=>'required|max:255',
        'phone'=>'required|max:255',
        'address'=>'required',
        'email'=>'required|email|unique:suppliers,email'
       ]);
     $response=Gate::inspect('update', Supplier::class );
        if($response->allowed()){
           return $supplier->update($fields);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Supplier  $supplier
     * @return \Illuminate\Http\Response
     */
    public function destroy(Supplier $supplier)
    {
        
         $response=Gate::inspect('create', Product::class );
         if($response->allowed()){
           return $supplier->delete();
        }
         else {
             return $response->message();
         }
    }
        
    
}
