# LivinCraft Interior Marketplace

A modern, scalable e-commerce marketplace for LivinCraft Interior specializing in modular interior products. Built with Next.js 14, TypeScript, Tailwind CSS, and Prisma ORM.

## 🚀 Features

### Core E-commerce Features

- **Product Catalog**: Browse products by categories with advanced filtering
- **Product Details**: Detailed product pages with image galleries and specifications
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout Process**: Multi-step checkout with shipping and payment
- **Order Management**: Complete order tracking and history
- **User Authentication**: Secure login/signup with NextAuth.js

### Product Categories

- TV Units
- Wardrobes
- Kitchen Modules
- Bathroom Vanities
- Study Tables
- Dining Sets
- Storage Solutions
- Custom Modules

### User Features

- User registration and authentication
- Order history and tracking
- Wishlist functionality
- Address management
- Profile management

### Admin Features

- Product management
- Order management
- User management
- Analytics dashboard

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Payment**: Stripe (ready for integration)
- **Image Storage**: Cloudinary (ready for integration)
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── category/          # Product categories
│   ├── product/           # Product details
│   ├── account/           # User account pages
│   └── order-confirmation/ # Order confirmation
├── components/            # React components
│   ├── layout/           # Layout components
│   ├── home/             # Homepage components
│   └── cart/             # Cart components
├── lib/                  # Utility functions
├── store/                # Zustand stores
└── prisma/               # Database schema
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd livincraft-marketplace
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Update the following variables in `.env.local`:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/livincraft_marketplace"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
   STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
   CLOUDINARY_URL="cloudinary://api_key:api_secret@cloud_name"
   ```

4. **Set up the database**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄 Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users**: Customer and admin accounts
- **Categories**: Product categories with hierarchy
- **Products**: Product information with variants
- **Orders**: Order management with status tracking
- **Cart Items**: Shopping cart functionality
- **Reviews**: Product reviews and ratings
- **Shipping Addresses**: User address management

## 🔐 Authentication

The application uses NextAuth.js for authentication with:

- Email/password authentication
- Social login (Google, Facebook) - ready for integration
- Session management
- Protected routes
- Role-based access control

## 🛒 Shopping Cart & Checkout

### Cart Features

- Add/remove items
- Quantity management
- Persistent cart storage
- Real-time price calculations

### Checkout Process

1. **Shipping Information**: Address and delivery details
2. **Order Review**: Final order confirmation
3. **Payment**: Stripe integration (ready)
4. **Order Confirmation**: Success page with order details

## 📱 Responsive Design

The application is fully responsive with:

- Mobile-first design approach
- Touch-friendly interface
- Optimized checkout flow for mobile
- Responsive navigation and layouts

## 🎨 UI/UX Features

- Modern, clean design with Tailwind CSS
- Consistent color scheme and typography
- Loading states and animations
- Error handling and validation
- Accessibility considerations

## 🔧 API Routes

The application includes comprehensive API routes:

- `/api/auth/*` - Authentication endpoints
- `/api/products/*` - Product management
- `/api/categories/*` - Category management
- `/api/orders/*` - Order management
- `/api/cart/*` - Cart operations

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- AWS
- Google Cloud Platform
- DigitalOcean
- Railway

## 📈 Performance Optimizations

- Server-side rendering (SSR)
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Database query optimization
- Caching strategies

## 🔒 Security Features

- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF tokens
- Secure authentication
- Environment variable protection

## 🧪 Testing

The application is ready for testing with:

- Unit tests (Jest)
- Integration tests
- E2E tests (Playwright)
- API testing

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Email: support@livincraft.com
- Phone: +91 98765 43210
- Documentation: [Link to docs]

## 🔮 Future Enhancements

- Advanced search with filters
- Product recommendations
- Multi-language support
- Mobile app
- Advanced analytics
- Inventory management
- Multi-vendor support
- Advanced payment options (EMI, wallets)

---

Built with ❤️ for LivinCraft Interior
