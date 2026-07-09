<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;
    protected $fillable=['name', 'price', 'stock', 'minimum_stock', 'status', 'category_id'];
    public function category(){
        return $this->belongsTo(Category::class);
    }
    public function sales(){
        return $this->belongsTo(Sale::class);
    }
    // public function purchase(){
    //     return $this->belongsTo(Purchase::class);
    // }
    public function supliers(){
        return $this->belongsToMany(Supplier::class);
    }
    public function saleItems(){
        return $this->hasMany(SaleItem::class);
    }
        public function purchaseItems(){
        return $this->hasMany(PurchaseItem::class);
    }
}
