<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    use HasFactory;
    protected $fillable=['product_id','quantity'];
    public function sale(){
        return $this->belongsTo(Sale::class);
    }
    public function product(){
        return belongsTo(Product::class);
    }
    public function Purchase(){
        return $this->belongsTo(Purchase::class);
    }
}
