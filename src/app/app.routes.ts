import { Routes } from '@angular/router';


export const routes: Routes = [

    {path:'',redirectTo:'home',pathMatch:'full'},

    {path:'home',loadComponent:()=>import('./features/home/home.component').then((c)=>c.HomeComponent),title:'home'},
    {path:'brands',loadComponent:()=>import('./features/brands/brands.component').then((c)=>c.BrandsComponent),title:'brands'},
    {path:'categories',loadComponent:()=>import('./features/categories/categories.component').then((c)=>c.CategoriesComponent),title:'categories'},
    {path:'cart',loadComponent:()=>import('./features/cart/cart.component').then((c)=>c.CartComponent),title:'cart'},
    {path:'change-pass',loadComponent:()=>import('./features/change-pass/change-pass.component').then((c)=>c.ChangePassComponent),title:'change-pass'},
    {path:'checkout',loadComponent:()=>import('./features/checkout/checkout.component').then((c)=>c.CheckoutComponent),title:'checkout'},
    {path:'forget-password',loadComponent:()=>import('./features/forget-pass/forget-pass.component').then((c)=>c.ForgetPassComponent),title:'forget-password'},
    {path:'login',loadComponent:()=>import('./features/login/login.component').then((c)=>c.LoginComponent),title:'login'},
    {path:'orders',loadComponent:()=>import('./features/orders/orders.component').then((c)=>c.OrdersComponent),title:'orders'},
    {path:'payment',loadComponent:()=>import('./features/payment/payment.component').then((c)=>c.PaymentComponent),title:'payment'},
    {path:'register',loadComponent:()=>import('./features/register/register.component').then((c)=>c.RegisterComponent),title:'register'},
    {path:'product-details/:id',loadComponent:()=>import('./features/product/product.component').then((c)=>c.ProductComponent),title:'product-details'},
    {path:'shop',loadComponent:()=>import('./features/shop/shop.component').then((c)=>c.ShopComponent),title:'shop'},
    {path:'wishlist',loadComponent:()=>import('./features/wishlist/wishlist.component').then((c)=>c.WishlistComponent),title:'wishlist'},
    
];
