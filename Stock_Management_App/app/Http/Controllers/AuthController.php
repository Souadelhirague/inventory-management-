<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
class AuthController extends Controller
{
    //
    public function register(Request $request){
        $fields=$request->validate([
            'name'=>'required|max:255',
            'email'=>'required|email:unique',
            'password'=>'required|confirmed',
            'role'=>'required',
            
        ]);
        $user=User::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'password'=>Hash::make($request->password),
            'role'=>$request->role,
        ]);
        $token=$user->createToken($request->name);
        return ['role'=>$user->role, 'token'=>$token->plainTextToken];

    }
    public function login(Request $request){
        $fields=$request->validate([
            "email"=>"required|email|exists:users",
            "password"=>"required",
        ]);
        $user=User::where('email', $request->email)->first();
        if(!$user || !Hash::check($request->password, $user->password)){
            return ['errors'=>[
                               'email'=>['the provider credentials are incorrec']
                                ]
                    ] ;
        }
         else{
             $token = $user->createToken($user->name); 
            return ['user'=>$user, 'token'=>$token->plainTextToken];

         }
        
    } 
    public function logout(Request $request){
     $request->user()->tokens()->delete();
     return ['message'=>'you are logged out'];
    }
}
