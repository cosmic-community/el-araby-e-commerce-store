# El Araby E-Commerce Store

![App Preview](https://imgix.cosmicjs.com/efb81e40-b2ae-11f0-a900-b7bbcbe531cb-photo-1441986300917-64674bd600d8-1761512482581.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern e-commerce platform built with Next.js 15 and Cosmic CMS, featuring products, collections, and customer reviews.

## Features

- 🛍️ **Product Catalog** - Browse all available products with detailed information
- 📦 **Collections** - Filter products by collection (New Arrivals, Summer Essentials)
- ⭐ **Customer Reviews** - Display verified customer reviews with star ratings
- 🖼️ **Image Galleries** - Multiple product images with imgix optimization
- 📱 **Responsive Design** - Mobile-first design that works on all devices
- 🔒 **Type-Safe** - Full TypeScript implementation with strict typing
- ⚡ **Fast Performance** - Next.js 15 App Router with server-side rendering

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68fe8bd592c9229c30fe78a4&clone_repository=68fe8cf392c9229c30fe78c0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Design a content model for an e-commerce store with products, collections, and customer reviews"

### Code Generation Prompt

> "Based on the content model I created for "Design a content model for an e-commerce store with products, collections, and customer reviews", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic CMS** - Headless CMS for content management
- **Imgix** - Image optimization and delivery

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your bucket slug and API keys

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Products with Collections

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const products = response.objects
```

### Fetching Product Reviews

```typescript
const response = await cosmic.objects
  .find({ 
    type: 'reviews',
    'metadata.product': productId 
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)

const reviews = response.objects
```

### Filtering Products by Collection

```typescript
const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const products = response.objects.filter(product =>
  product.metadata.collections?.some(c => c.slug === collectionSlug)
)
```

## Cosmic CMS Integration

This application integrates with your Cosmic bucket to display:

- **Products** - Product catalog with name, description, price, images, and stock status
- **Collections** - Product collections for organizing and filtering
- **Reviews** - Customer reviews with ratings and verified purchase indicators

All content is fetched server-side for optimal performance and SEO.

## Deployment Options

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the "Deploy" button above
2. Connect your GitHub repository
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the "Deploy to Netlify" button
2. Connect your repository
3. Add environment variables in Netlify dashboard
4. Deploy!

## Environment Variables

Set these in your hosting platform:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key
- `COSMIC_WRITE_KEY` - Your Cosmic write key (for mutations)

<!-- README_END -->