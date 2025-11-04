# Yantrik - Advanced Engineering Services Landing Page

A comprehensive, conversion-optimized landing page built with Next.js 14, Tailwind CSS, and MongoDB. Features advanced UI/UX design, detailed service information, and proven CRO strategies.

## 🚀 Enhanced Features

- **Advanced UI/UX**: Professional design with micro-interactions and smooth animations
- **CRO Optimized**: Multiple conversion points, social proof, and psychological triggers
- **Comprehensive Content**: Detailed service descriptions, process steps, case studies, and testimonials
- **Responsive Design**: Mobile-first approach with perfect cross-device compatibility
- **Performance Optimized**: Fast loading times and SEO-friendly structure
- **Interactive Elements**: Floating CTAs, animated components, and engaging user interactions
- **Trust Building**: Client testimonials, case studies, FAQ section, and social proof elements

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: MongoDB
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd yantrik-landing
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your MongoDB connection string:
```env
MONGODB_URI=mongodb://localhost:27017/yantrik
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄 Database Setup

The application uses MongoDB to store:
- Contact form submissions
- Newsletter subscriptions

Collections are created automatically when first used.

## 🎨 Customization

### Colors
Update the color scheme in `tailwind.config.js`:
```js
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  },
  accent: {
    400: '#34d399',
    500: '#10b981',
  }
}
```

### Content
- Update company information in components
- Modify services and industries in respective components
- Customize contact information in `Contact.tsx` and `Footer.tsx`

## 📱 Components

- **Header**: Sticky navigation with mobile menu and CTA
- **Hero**: Conversion-focused hero with multiple CTAs and trust indicators
- **Services**: Detailed service grid with pricing and timelines
- **ProcessSteps**: 5-step process visualization with deliverables
- **CaseStudies**: Interactive case studies with measurable results
- **Industries**: Industry showcase with project statistics
- **Testimonials**: Client testimonials carousel with ratings
- **FAQ**: Comprehensive FAQ section with smooth animations
- **Contact**: Advanced contact form with validation and multiple contact methods
- **Footer**: Comprehensive footer with newsletter signup
- **FloatingCTA**: Sticky floating help widget for instant support

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

### Other Platforms
Build the application:
```bash
npm run build
npm start
```

## 📊 Advanced CRO Features

- **Clear Value Propositions**: Compelling headlines and benefit-focused messaging
- **Multiple Conversion Points**: Strategic CTA placement throughout the user journey
- **Social Proof Elements**: Client testimonials, case studies, and trust indicators
- **Urgency & Scarcity**: Limited-time offers and response time guarantees
- **Risk Reduction**: Free consultations, money-back guarantees, and certifications
- **Mobile Optimization**: Touch-friendly design and mobile-first approach
- **Performance**: Sub-3-second loading times and Core Web Vitals optimization
- **Psychological Triggers**: Authority, reciprocity, and social validation
- **User Experience**: Intuitive navigation, clear information hierarchy, and smooth interactions
- **Trust Building**: Company credentials, industry certifications, and client logos

## 🔧 API Routes

- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get contact submissions (admin)
- `POST /api/newsletter` - Subscribe to newsletter

## 📄 License

This project is licensed under the MIT License.