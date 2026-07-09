<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Purchase extends Model
{
    use HasFactory;
    protected $fillable=['supplier_id','total_price', 'total_items'];
    
    // public function products(){
    //     return $this->hasMany(Product::class)
    // }
    public function supplier(){
        return $this->belongsTo(Supplier::class);
    }
        public function saleItems(){
        return $this->hasMany(SaleItem::class);
    }
    public function purchaseItems(){
        return $this->hasMany(PurchaseItem::class);
    }
}
