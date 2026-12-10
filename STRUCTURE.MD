ADMIN
|
v
LOGIN
|
v
AUTHENTICATION
|
v
ROLE VERIFICATION
|
v
ADMIN DASHBOARD
|
+---- Products
|       |
|       +---- View shoes
|       +---- Add shoe
|       +---- Edit shoe
|       +---- Delete/archive shoe
|
+---- Inventory
|
+---- Orders
|
+---- Customers
|
+---- Settings



nike-store/
│
├── public/
│   ├── images/
│   │   ├── shoes/
│   │   ├── banners/
│   │   └── customers/
│   ├── icons/
│   └── logo.svg
│
├── src/
│   │
│   ├── app/
│   │   │
│   │   ├── (store)/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── products/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── cart/
│   │   │   │   └── page.tsx
│   │   │   ├── checkout/
│   │   │   │   └── page.tsx
│   │   │   └── orders/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   │
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── products/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   ├── categories/
│   │   │   │   └── page.tsx
│   │   │   ├── inventory/
│   │   │   │   └── page.tsx
│   │   │   ├── orders/
│   │   │   │   └── page.tsx
│   │   │   ├── customers/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   ├── api/
│   │   │   ├── products/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── categories/
│   │   │   │   └── route.ts
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── register/
│   │   │   │   │   └── route.ts
│   │   │   │   └── logout/
│   │   │   │       └── route.ts
│   │   │   ├── orders/
│   │   │   │   └── route.ts
│   │   │   └── cart/
│   │   │       └── route.ts
│   │   │
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── favicon.ico
│   │
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── AdminNavbar.tsx
│   │   │   ├── DashboardStats.tsx
│   │   │   ├── RecentOrders.tsx
│   │   │   ├── ProductTable.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   └── InventoryTable.tsx
│   │   │
│   │   ├── store/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── auth/
│   │   ├── cart/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── mongodb.ts
│   │   ├── auth.ts
│   │   ├── utils.ts
│   │   └── validations/
│   │       ├── product.schema.ts
│   │       └── user.schema.ts
│   │
│   ├── models/
│   │   ├── Product.ts
│   │   ├── User.ts
│   │   ├── Category.ts
│   │   ├── Order.ts
│   │   ├── Cart.ts
│   │   └── Review.ts
│   │
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── user.service.ts
│   │   ├── category.service.ts
│   │   ├── order.service.ts
│   │   ├── cart.service.ts
│   │   └── auth.service.ts
│   │
│   ├── hooks/
│   │   ├── useCart.ts
│   │   └── useProducts.ts
│   │
│   ├── context/
│   │   └── CartContext.tsx
│   │
│   ├── types/
│   │   ├── product.types.ts
│   │   ├── user.types.ts
│   │   └── order.types.ts
│   │
│   └── middleware.ts
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
