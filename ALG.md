# NIKE STORE
## Full-Stack E-Commerce Application — Project Development Documentation

**Project Type:** Full-stack E-commerce Website  
**Frontend & Backend:** Next.js + TypeScript  
**Styling:** Tailwind CSS  
**Database:** MongoDB  
**ODM:** Mongoose  
**Architecture:** Next.js Full-stack Application

---

# 1. Project Overview

The objective is to develop a Nike-inspired e-commerce website where customers can browse shoes, view product details, create accounts, add products to their shopping carts and complete purchases.

The application will also have an administrative panel where administrators can manage the shoe inventory, add new shoes, update existing products, delete products and monitor customer orders.

The application will be built entirely using Next.js. We will not create a separate Express.js or NestJS backend.

## 1.1 Main System Actors

The system will have two primary actors:

### Administrator
- Sign in to the administration panel.
- Add new shoes.
- Upload shoe images.
- Set prices and available sizes.
- Manage product categories.
- Update shoe information.
- Delete products.
- Manage stock.
- View customer orders.
- Update order statuses.

### Customer
- Browse available shoes.
- Search and filter products.
- View individual shoe details.
- Register an account.
- Sign in and sign out.
- Add shoes to a shopping cart.
- Select shoe sizes and quantities.
- Place orders.
- Make payments.
- View order history.

---

# 2. Technology Stack

| Technology | Responsibility |
|---|---|
| Next.js | Frontend, backend and routing |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| MongoDB | Database |
| Mongoose | Database modelling and queries |
| Zod | Input validation |
| Auth.js or secure sessions | Authentication |
| Cloudinary | Product image storage |
| Git & GitHub | Version control |
| Vercel | Application deployment |

---

# 3. System Architecture

The application will follow a layered architecture.

```text
NIKE STORE
    |
    |
    +-----------------------------+
    |                             |
    v                             v
 CUSTOMER INTERFACE          ADMIN INTERFACE
    |                             |
    +-------------+---------------+
                  |
                  v
          NEXT.JS APPLICATION
                  |
          +-------+-------+
          |               |
          v               v
      FRONTEND         BACKEND
                         |
                  +------+------+
                  |             |
                  v             v
              API ROUTES     SERVICES
                  |             |
                  +------+------+
                         |
                         v
                    MONGOOSE
                         |
                         v
                      MONGODB
```

## 3.1 Application Layers

**Frontend Layer**

Responsible for displaying pages, collecting user input and interacting with the backend.

**API Layer**

Responsible for receiving HTTP requests and returning responses.

**Service Layer**

Responsible for implementing business logic and database operations.

**Model Layer**

Defines the structure of the documents stored in MongoDB.

**Database Layer**

Responsible for persistent storage of application data.

---

# 4. Database Design

We will begin by designing the database before implementing the user interfaces.

The database will initially contain the following collections:

| Collection | Purpose |
|---|---|
| products | Shoe information and inventory |
| users | Customer and administrator accounts |
| categories | Shoe categories |
| carts | Customer shopping carts |
| orders | Customer purchases |
| reviews | Product reviews |

## 4.1 Products Collection

This will be our first database collection.

Each document will represent a shoe product.

### Proposed product structure

```json
{
  "name": "Nike Air Max 270",
  "slug": "nike-air-max-270",
  "description": "Comfortable everyday sneakers",
  "price": 15000,
  "category": "Men",
  "brand": "Nike",
  "images": [
    "image-url-1",
    "image-url-2"
  ],
  "variants": [
    {
      "color": "Black",
      "sizes": [
        {
          "size": 40,
          "stock": 5
        },
        {
          "size": 41,
          "stock": 10
        }
      ]
    }
  ],
  "featured": true,
  "status": "active",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Product fields

| Field | Description |
|---|---|
| name | Shoe name |
| slug | Unique product URL identifier |
| description | Product description |
| price | Selling price |
| category | Men, Women, Kids, etc. |
| brand | Shoe brand |
| images | Product image URLs |
| variants | Available colors, sizes and stock |
| featured | Whether to display as featured |
| status | Active or inactive |
| createdAt | Creation timestamp |
| updatedAt | Last update timestamp |

### Important database considerations

- Each product must have a unique slug.
- Prices must be positive.
- Stock cannot be negative.
- Sizes must be validated.
- A product can have multiple images.
- A product can have multiple colors.
- Each size/color combination should have its own stock quantity.
- Products with orders should generally be archived rather than permanently deleted.

---

# 5. Development Workflow and Algorithms

We will implement the application in the following order.

# PHASE 1 — DATABASE AND PRODUCT FOUNDATION

**Objective:** Establish the shoe database and implement the operations required to manage products.

### Step 1.1 — Initialize the project

1. Create the Next.js application.
2. Configure TypeScript.
3. Configure Tailwind CSS.
4. Understand the App Router.
5. Establish the initial folder structure.
6. Configure environment variables.
7. Initialize Git.

### Step 1.2 — Configure MongoDB

1. Create a MongoDB Atlas database.
2. Configure database credentials.
3. Install Mongoose.
4. Create the database connection file.
5. Establish a reusable MongoDB connection.
6. Test the connection.

### Step 1.3 — Create the Product Model

1. Define the product schema.
2. Define product validation rules.
3. Configure timestamps.
4. Configure unique indexes.
5. Create the Mongoose Product model.

**Expected result:** The application can communicate with MongoDB and understands the structure of a shoe document.

### Step 1.4 — Implement Product Services

Create the following operations:

| Operation | Function |
|---|---|
| Create | Insert a shoe |
| Read all | Retrieve all shoes |
| Read one | Retrieve a specific shoe |
| Update | Modify shoe information |
| Delete/archive | Remove or deactivate a shoe |
| Search | Search shoes by name |
| Filter | Filter by category, size and price |

### Product creation algorithm

```text
START

RECEIVE product information

VALIDATE required fields

IF validation fails
    RETURN validation errors
END IF

CHECK whether slug already exists

IF slug exists
    RETURN duplicate product error
END IF

CONNECT TO DATABASE

CREATE product document

SAVE product to MongoDB

RETURN success response

END
```

### Step 1.5 — Create Product APIs

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Retrieve all products |
| GET | /api/products/[id] | Retrieve one product |
| POST | /api/products | Create product |
| PATCH | /api/products/[id] | Update product |
| DELETE | /api/products/[id] | Archive/delete product |

**Phase 1 deliverable:** A working product backend capable of managing shoes in MongoDB.

---

# PHASE 2 — ADMIN AUTHENTICATION AND DASHBOARD

**Objective:** Allow authorized administrators to manage the shoe inventory.

### Step 2.1 — User Model

Create a user schema containing:

- First name
- Last name
- Email
- Password hash
- Role
- Account status
- Created timestamp

Roles:

```text
ADMIN
CUSTOMER
```

### Step 2.2 — Authentication

Implement:

1. Administrator login.
2. Password hashing.
3. Session management.
4. Logout.
5. Authentication verification.
6. Role-based authorization.

Administrator accounts should be created through a secure setup process, not through an unrestricted public admin-registration endpoint.

### Step 2.3 — Admin Dashboard

Create the following sections:

```text
ADMIN DASHBOARD
│
├── Dashboard Overview
│
├── Products
│   ├── All Products
│   ├── Add Product
│   ├── Edit Product
│   └── Manage Inventory
│
├── Orders
│   ├── All Orders
│   └── Order Details
│
├── Customers
│
└── Settings
```

### Step 2.4 — Add Shoe Algorithm

```text
START

ADMIN SIGNS IN

VERIFY ADMIN SESSION

IF administrator is not authenticated
    REDIRECT TO LOGIN
END IF

ADMIN OPENS ADD PRODUCT PAGE

DISPLAY PRODUCT FORM

ADMIN ENTERS:
    Shoe name
    Description
    Price
    Category
    Images
    Colors
    Sizes
    Stock quantities

SUBMIT FORM

VALIDATE INPUT

UPLOAD IMAGES TO IMAGE STORAGE

SEND PRODUCT DATA TO API

VERIFY ADMIN PERMISSIONS

SAVE PRODUCT TO MONGODB

RETURN RESPONSE

IF successful
    DISPLAY SUCCESS MESSAGE
ELSE
    DISPLAY ERROR MESSAGE
END IF

END
```

**Phase 2 deliverable:** An administrator can securely sign in and manage the shoe inventory through a dashboard.

---

# PHASE 3 — CUSTOMER-FACING STOREFRONT

**Objective:** Display products stored in MongoDB through the Nike-inspired interface.

### Step 3.1 — Homepage

Implement:

- Navigation bar.
- Hero section.
- Featured shoes.
- Popular products.
- Special offers.
- Customer testimonials.
- Newsletter.
- Footer.

### Step 3.2 — Product Listing

Implement:

- Product grid.
- Product images.
- Product names.
- Prices.
- Categories.
- Search functionality.
- Sorting.
- Filtering.

### Step 3.3 — Product Details

When a customer selects a shoe:

1. Retrieve the product using its slug.
2. Display its images.
3. Display its description.
4. Display its price.
5. Display available colors.
6. Display available sizes.
7. Display available stock.
8. Allow the customer to select a size and quantity.

### Product retrieval algorithm

```text
START

CUSTOMER OPENS PRODUCTS PAGE

REQUEST PRODUCTS FROM DATABASE

RETRIEVE ACTIVE PRODUCTS

APPLY SEARCH OR FILTER CONDITIONS

RETURN MATCHING PRODUCTS

DISPLAY PRODUCT GRID

END
```

**Phase 3 deliverable:** Customers can browse real products retrieved from MongoDB.

---

# PHASE 4 — CUSTOMER AUTHENTICATION

**Objective:** Allow customers to create accounts and access personalized shopping functionality.

### Step 4.1 — Registration

Collect:

- First name
- Last name
- Email
- Password
- Password confirmation

### Registration algorithm

```text
START

CUSTOMER OPENS REGISTRATION PAGE

ENTER REGISTRATION DETAILS

VALIDATE INPUT

CHECK WHETHER EMAIL EXISTS

IF EMAIL EXISTS
    RETURN ACCOUNT ALREADY EXISTS
END IF

HASH PASSWORD

CREATE CUSTOMER ACCOUNT

SAVE USER TO DATABASE

RETURN SUCCESS

END
```

### Step 4.2 — Login

```text
START

CUSTOMER ENTERS EMAIL AND PASSWORD

VALIDATE INPUT

FIND CUSTOMER BY EMAIL

IF CUSTOMER DOES NOT EXIST
    RETURN INVALID CREDENTIALS
END IF

COMPARE PASSWORD WITH PASSWORD HASH

IF PASSWORD IS INCORRECT
    RETURN INVALID CREDENTIALS
END IF

CREATE AUTHENTICATED SESSION

RETURN SUCCESS

END
```

### Step 4.3 — Account Management

- View account information.
- Update profile.
- Sign out.
- View order history.

**Phase 4 deliverable:** Customers can securely register, log in and manage their accounts.

---

# PHASE 5 — SHOPPING CART

**Objective:** Allow customers to select products and prepare purchases.

### Step 5.1 — Cart Functionality

A cart item should contain:

- Product ID
- Selected size
- Selected color
- Quantity
- Price snapshot

### Step 5.2 — Cart Operations

| Operation | Description |
|---|---|
| Add | Add a shoe to the cart |
| Read | Retrieve cart contents |
| Update | Change quantity |
| Remove | Remove an item |
| Clear | Empty the cart |
| Calculate | Calculate subtotal |

### Add to cart algorithm

```text
START

CUSTOMER SELECTS A SHOE

SELECT COLOR

SELECT SIZE

SELECT QUANTITY

CHECK PRODUCT AVAILABILITY

CHECK SIZE/COLOR STOCK

IF INSUFFICIENT STOCK
    RETURN ERROR
END IF

CHECK WHETHER ITEM ALREADY EXISTS IN CART

IF ITEM EXISTS
    UPDATE QUANTITY
ELSE
    ADD NEW CART ITEM
END IF

SAVE CART

RETURN UPDATED CART

END
```

**Phase 5 deliverable:** Customers can build and manage shopping carts.

---

# PHASE 6 — CHECKOUT AND ORDERS

**Objective:** Convert shopping carts into actual customer orders.

### Step 6.1 — Checkout

Display:

- Selected products.
- Sizes and colors.
- Quantities.
- Individual prices.
- Subtotal.
- Delivery fee.
- Final total.
- Delivery information.

### Step 6.2 — Order Model

An order should contain:

- Customer ID.
- Ordered products.
- Product name snapshots.
- Selected sizes and colors.
- Quantities.
- Price snapshots.
- Delivery address.
- Total amount.
- Payment status.
- Order status.
- Creation timestamp.

### Step 6.3 — Order Creation Algorithm

```text
START

CUSTOMER PROCEEDS TO CHECKOUT

VERIFY CUSTOMER SESSION

RETRIEVE CART

VALIDATE CART ITEMS

CHECK CURRENT PRODUCT PRICES

CHECK INVENTORY

CALCULATE ORDER TOTAL

COLLECT DELIVERY INFORMATION

CREATE PENDING ORDER

RESERVE OR UPDATE INVENTORY
USING A SAFE DATABASE TRANSACTION

INITIATE PAYMENT

VERIFY PAYMENT RESULT THROUGH
A TRUSTED PAYMENT CALLBACK

IF PAYMENT IS SUCCESSFUL
    MARK ORDER AS PAID
    CONFIRM ORDER
ELSE
    KEEP ORDER PENDING OR MARK FAILED
    HANDLE INVENTORY RELEASE
END IF

RETURN ORDER DETAILS

END
```

Inventory updates and payment processing must be designed to prevent duplicate orders, overselling and false payment confirmations.

### Step 6.4 — Payment Integration

Investigate a payment provider that supports the intended market, including M-Pesa if we are targeting Kenyan customers.

**Phase 6 deliverable:** Customers can place orders and complete payments through a verified payment workflow.

---

# PHASE 7 — ORDER MANAGEMENT

**Objective:** Give administrators the ability to manage customer purchases.

Administrator functionality:

- View all orders.
- View individual order details.
- Identify paid and unpaid orders.
- Process orders.
- Update delivery status.
- Cancel eligible orders.
- Track completed orders.

Proposed order statuses:

```text
PENDING
PAID
PROCESSING
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

---

# PHASE 8 — TESTING AND DEPLOYMENT

### Testing

Test the following:

- MongoDB connectivity.
- Product creation.
- Product retrieval.
- Product updates.
- Product validation.
- Admin authentication.
- Customer registration.
- Customer login.
- Cart operations.
- Stock management.
- Order creation.
- Payment verification.
- API authorization.

### Deployment

1. Push the project to GitHub.
2. Create a production MongoDB Atlas database.
3. Deploy Next.js to Vercel.
4. Configure environment variables.
5. Configure production image hosting.
6. Configure payment callbacks.
7. Test all production features.

---

# 6. Proposed Next.js Folder Architecture

```text
nike-store/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── (store)/
│   │   │   ├── page.tsx
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   └── checkout/
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   │
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   └── orders/
│   │   │
│   │   ├── api/
│   │   │   ├── products/
│   │   │   ├── auth/
│   │   │   ├── cart/
│   │   │   ├── orders/
│   │   │   └── reviews/
│   │   │
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── admin/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── mongodb.ts
│   │   ├── auth.ts
│   │   └── validations/
│   │
│   ├── models/
│   │   ├── Product.ts
│   │   ├── User.ts
│   │   ├── Cart.ts
│   │   ├── Order.ts
│   │   └── Review.ts
│   │
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── auth.service.ts
│   │   ├── cart.service.ts
│   │   └── order.service.ts
│   │
│   ├── types/
│   ├── hooks/
│   ├── context/
│   └── middleware.ts
│
├── .env.local
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

# 7. Development Rules

To keep the project maintainable, we will follow these rules:

1. Database operations must be handled on the server.
2. API routes must validate incoming requests.
3. Business logic must be separated into services.
4. Database schemas must be defined using Mongoose.
5. Sensitive credentials must be stored in environment variables.
6. Admin endpoints must enforce administrator authorization.
7. Customer endpoints must verify the authenticated user