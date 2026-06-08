# RESTful API - Products Management

A comprehensive RESTful API built with **Node.js**, **Express**, and **MongoDB** for managing products with full CRUD operations, validation, error handling, and logging.

## Features

✅ Complete CRUD operations (Create, Read, Update, Delete)
✅ GET all products with filtering (by category, price range, status)
✅ GET single product by ID
✅ POST to create new products
✅ PUT for full product updates
✅ PATCH for partial product updates
✅ DELETE products
✅ Mongoose schema validation with meaningful error messages
✅ Comprehensive error handling
✅ Request/response logging with timestamps
✅ MongoDB integration with Mongoose ORM
✅ Environment-based configuration
✅ Postman collection included

## Project Structure

```
RESTFUL API/
├── config/
│   └── config.js                 # Configuration management
├── controllers/
│   └── productController.js      # Product business logic
├── models/
│   └── Product.js               # Mongoose schema & model
├── routes/
│   └── products.js              # API endpoints
├── middleware/
│   └── errorHandler.js          # Error handling & async wrapper
├── utils/
│   └── logger.js                # Logging utility
├── server.js                    # Main application file
├── package.json                 # Dependencies
├── .env.example                 # Environment variables template
├── Postman_Collection.json      # Postman API requests
└── README.md                    # Documentation
```

## Requirements

- **Node.js** (v14 or higher)
- **MongoDB** (local instance or MongoDB Atlas)
- **npm** or **yarn**

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "RESTFUL API"
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/restful_api
LOG_LEVEL=debug
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restful_api?retryWrites=true&w=majority
```

4. **Ensure MongoDB is running**
- For local MongoDB: `mongod`
- For MongoDB Atlas: Connection string should be configured in `.env`

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will start on `http://localhost:5000` (or your configured PORT)

## API Endpoints

### Health Check
- **GET** `/api/health` - Check server status

### Products

#### Get All Products
```
GET /api/products
```

**Query Parameters:**
- `category` - Filter by category (Electronics, Clothing, Books, Home, Sports, Other)
- `minPrice` - Filter by minimum price
- `maxPrice` - Filter by maximum price
- `isActive` - Filter by status (true/false)

**Example:**
```
GET /api/products?category=Electronics&minPrice=10&maxPrice=500
```

#### Get Single Product
```
GET /api/products/:id
```

**Example:**
```
GET /api/products/507f1f77bcf86cd799439011
```

#### Create Product
```
POST /api/products
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description (minimum 10 characters)",
  "price": 99.99,
  "stock": 10,
  "category": "Electronics",
  "isActive": true
}
```

#### Full Update Product (PUT)
```
PUT /api/products/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description",
  "price": 129.99,
  "stock": 15,
  "category": "Electronics",
  "isActive": true
}
```

#### Partial Update Product (PATCH)
```
PATCH /api/products/:id
Content-Type: application/json

{
  "price": 89.99,
  "stock": 20
}
```

#### Delete Product
```
DELETE /api/products/:id
```

## Response Format

### Success Response
```json
{
  "status": "success",
  "message": "Operation successful",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wireless Headphones",
    "description": "High-quality headphones",
    "price": 99.99,
    "stock": 50,
    "category": "Electronics",
    "isActive": true,
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description",
  "errors": ["Field specific errors if applicable"]
}
```

## Validation Rules

| Field | Type | Rules |
|-------|------|-------|
| name | String | Required, 3-100 characters |
| description | String | Required, 10-1000 characters |
| price | Number | Required, minimum 0 |
| stock | Number | Required, minimum 0 |
| category | String | Required, enum: Electronics, Clothing, Books, Home, Sports, Other |
| isActive | Boolean | Optional, default: true |

## Error Handling

The API includes comprehensive error handling for:
- ✅ Missing required fields
- ✅ Invalid data types
- ✅ Out of range values
- ✅ Duplicate entries
- ✅ Invalid MongoDB IDs
- ✅ Not found errors (404)
- ✅ Unhandled rejections

## Logging

All requests and errors are logged with timestamps:
```
[2024-01-01T12:00:00.000Z] INFO: Connected to MongoDB successfully
[2024-01-01T12:00:01.000Z] DEBUG: GET /api/products
[2024-01-01T12:00:02.000Z] INFO: Retrieved 5 products
[2024-01-01T12:01:00.000Z] ERROR: Product not found
```

## Using Postman Collection

1. **Import the collection:**
   - Open Postman
   - Click "Import"
   - Select `Postman_Collection.json`
   - Collection will be imported with all sample requests

2. **Set environment variable:**
   - In Postman, create a variable `product_id` with a valid MongoDB product ID
   - Or replace `{{product_id}}` manually in each request

3. **Test endpoints:**
   - Start with "Health Check"
   - Create a product
   - Copy the returned ID to `product_id` variable
   - Test other endpoints

## Example Workflow

```bash
# 1. Start server
npm run dev

# 2. In another terminal, test health check
curl http://localhost:5000/api/health

# 3. Create a product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop for professionals",
    "price": 1299.99,
    "stock": 10,
    "category": "Electronics"
  }'

# 4. Get all products
curl http://localhost:5000/api/products

# 5. Get filtered products
curl "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=2000"

# 6. Get single product (replace ID)
curl http://localhost:5000/api/products/507f1f77bcf86cd799439011

# 7. Update product
curl -X PUT http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Laptop",
    "description": "Updated description",
    "price": 1199.99,
    "stock": 8,
    "category": "Electronics"
  }'

# 8. Partial update
curl -X PATCH http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"price": 999.99}'

# 9. Delete product
curl -X DELETE http://localhost:5000/api/products/507f1f77bcf86cd799439011
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/restful_api

# Optional MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restful_api?retryWrites=true&w=majority

# Logging
LOG_LEVEL=debug
```

## Development

### Add More Resources

To add another resource (e.g., Tasks, Users):

1. **Create model:** `models/Task.js`
2. **Create controller:** `controllers/taskController.js`
3. **Create routes:** `routes/tasks.js`
4. **Add to server.js:**
   ```javascript
   const taskRoutes = require('./routes/tasks');
   app.use('/api/tasks', taskRoutes);
   ```

### Add Middleware

Add authentication or validation middleware in `middleware/` directory and use in routes.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or Atlas connection string is correct
- Check `MONGODB_URI` in `.env`

### Port Already in Use
- Change `PORT` in `.env` or kill the process using port 5000

### Module Not Found
- Run `npm install` to ensure all dependencies are installed

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **morgan** - HTTP request logger
- **nodemon** - Auto-restart development server

## License

MIT License - Feel free to use this project as a template

## Next Steps

- Add authentication/authorization (JWT)
- Add request validation middleware
- Add pagination to list endpoints
- Add API documentation (Swagger)
- Add unit and integration tests
- Deploy to cloud (Heroku, AWS, etc.)
