<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
      return Category::all();
    }


    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreCategoryRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
       $fields=$request->validate([
        'name'=>'required|max:255',
       ]);
       $user=$request->user();
       $response=Gate::inspect('create', Category::class);
       if($response->allowed()){
          Category::create($fields);
     return Category::all();
       }
       else{
            return ['message'=>$response->message()];
        }
   }


    /**
     * Update the specified resource in storage.
     *
     * @param  \App\Http\Requests\UpdateCategoryRequest  $request
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function update(UpdateCategoryRequest $request, Category $category)
    {
        $fields=$request->validate([
            'name'=>'required|max:255',
        ]);
        $response=Gate::inspect('update',$category);
        if($response->allowed()){
            $category->update($fields);
        return $category;
        }
        else{
            return $response->message();
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function destroy(Category $category)
    {
        $response= Gate::inspect('delete',$category);
        if($response->allowed()){
            $category->delete();
        return [
            "message"=>"categroy deleted"
        ];
        }
        else{
            return $response->message();
        }
        
    }
}
