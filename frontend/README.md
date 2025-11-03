# Inventory Management Frontend

Modern, responsive React frontend for the Inventory Management application. Built with React 18, Vite, TailwindCSS, and React Router.

## Features

- 🔐 **Authentication** - Login/register flows with JWT token storage
- 📦 **Product Management** - List, view, create, and update products
- 📊 **Quantity Updates** - Real-time inventory quantity management
- 🎨 **Modern UI** - TailwindCSS styling with responsive design
- ⚡ **Fast Development** - Vite dev server with HMR
- 🔄 **API Integration** - Axios client with auth interceptor

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Java JDK 17+ (for backend)

### Installation

```powershell
# Install dependencies
cd frontend
npm install
```

### Development

1. **Start the backend** (in repository root):

   ```powershell
   # Ensure Java is installed: java -version
   mvn spring-boot:run
   ```

   Backend will run on http://localhost:8080

2. **Start the frontend** (in `frontend/` directory):

   ```powershell
   npm run dev
   ```

   Frontend will run on http://localhost:5173

3. Open http://localhost:5173 in your browser

### Production Build

```powershell
npm run build
npm run preview  # Preview production build
```

## Project Structure

```
frontend/
├── src/
│   ├── pages/           # Page components
│   │   ├── Login.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── ProductForm.jsx
│   ├── services/        # API client
│   │   └── api.js
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── vite.config.js       # Vite config with proxy
└── package.json
```

## API Endpoints

The frontend proxies these endpoints to the backend:

- `POST /login` - User authentication
- `POST /register` - User registration
- `GET /products` - List all products
- `POST /products` - Create product
- `PUT /products/:id/quantity` - Update product quantity

## Configuration

### Vite Proxy

The dev server proxies API requests to the backend (see `vite.config.js`):

```javascript
server: {
  proxy: {
    '/products': 'http://localhost:8080',
    '/login': 'http://localhost:8080',
    '/register': 'http://localhost:8080',
  }
}
```

Change the target if your backend runs on a different port.

## Contributing

### Code Style

- Use functional React components with hooks
- Follow existing file structure conventions
- Add defensive error handling for API calls
- Keep components focused and composable

### Pull Requests

1. Create a feature branch from `main`
2. Make your changes with clear commit messages
3. Run `npm run build` to ensure it compiles
4. Test your changes locally with the backend running
5. Open a PR with a clear description

### Known Issues

- Backend must be running for API calls to work (Java required)
- Authentication uses localStorage (not httpOnly cookies yet)
- Product edit only supports quantity updates (backend limitation)

## License

See repository root LICENSE file.
