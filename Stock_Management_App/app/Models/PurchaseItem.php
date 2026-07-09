<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PurchaseItem extends Model
{
    use HasFactory;
    protected $fillable=['product_id','stock','unit_cost','supplier_id','total_cost'];
    protected static function booted(){
        static::created(function($purchaseitem){//returns an obeject not array
                $purchaseitem->product->increment('stock', $purchaseitem->stock);
        });
    }
    public function product(){
        return $this->belongsTo(Product::class);
    }
      public function purchase(){
        return $this->belongsTo(Purchase::class);
    }  
}
