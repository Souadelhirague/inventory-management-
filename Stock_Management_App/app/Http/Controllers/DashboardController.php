<?php

namespace App\Http\Controllers;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\PurchaseItem;
use App\Models\Product;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
        public function index()
    {
        $thirtyDaysAgo=now()->subDays(30);
      $total_revenue=Sale::where('created_at', '>=', $thirtyDaysAgo)->sum('total_price');
      $total_sales=SaleItem::where('created_at', '>=', $thirtyDaysAgo)->sum('quantity');
      $total_products=PurchaseItem::where('created_at', '>=', $thirtyDaysAgo)->sum('stock');
      $total_suppliers=Supplier::where('created_at', '>=', $thirtyDaysAgo)->count();
      return 
        [
            'sales'=>Sale::with('saleItems')->paginate(10),
            'total_revenue'=>['total'=>$total_revenue,'title'=>'Total Revenue'],
            'total_sales'=>['total'=>$total_sales, 'title'=>'Total Sales'],
            'total_products'=>['total'=>$total_products, 'title'=>'Products'],
            'total_suppliers'=>['total'=>$total_suppliers, 'title'=>'Suppliers']
            ];
// 
    }
    public function handaleChart(Request $request, $filter){
        // $chartFilter=$request->filter;
        $thisYear=now()->year;//date('Y') about php 
        $thisMonth=now()->month;     
        if($filter=='this year'){
         $total_sales=DB::table('sales')->select(
         DB::raw('MONTH(created_at) as label'),
         DB::raw('sum(total_price) as total')
         )->whereYear('created_at', $thisYear)->groupBy(DB::raw('MONTH(created_at)'))
         ->orderBy(DB::raw('MONTH(created_at)'))->get();
         return $total_sales;
        }
        if($filter=='this month'){
         $total_sales=DB::table('sales')->select(
         DB::raw('DAY(created_at) as label'),
         DB::raw('sum(total_price) as total')
         )->whereYear('created_at', $thisYear)
         ->whereMonth('created_at', $thisMonth)
         ->groupBy('label')
         ->orderBy('label')->get();
           return $total_sales;
        }
        if($filter == 'this week'){
         $total_sales=DB::table('sales')
         ->selectRaw('DAYNAME(created_at) as label, SUM(total_price) as total')
         ->whereBetween('created_at',
         [now()->startOfWeek(),
          now()->endOfWeek()])
         ->groupBy('label')
         ->get();
           return $total_sales;
        }
        
    //     $query=Sale::query();
    //   if($filter=='this year'){
    //     $query->whereYear('created_at', now()->year);
    //   }
    //   if($filter=='this month'){
    //     $query->whereMonth('created_at', now()->month);
    //   }
    //   if($filter=='this week'){
    //     $query->whereWeek('created_at', now()->week);
    //   }
    //   $data=$query->get()

                   
                
        
        
    }
}
