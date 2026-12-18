# 🎵 SongGift - Personalized Song Gift Platform

A zero-cost proof-of-concept platform for creating personalized song gifts. This prototype demonstrates the complete order-to-delivery workflow with human review steps, built with Next.js and designed to integrate with Supabase.

## 📋 Project Overview

SongGift allows customers to order personalized songs for their loved ones. The platform manages the entire process from order submission through staff review, lyrics creation, audio attachment, and final delivery.

**Current Status:** Prototype/MVP - Free Demo Version

## ✨ Features.

### Customer Features
- 🎁 **Order Form**: Submit personalized song requests with recipient details, occasion, genre, and story
- 📊 **Order Tracking**: Monitor order progress through private token-based links
- 🎧 **Delivery Page**: View lyrics and play/download the final song
- 📧 **Email Notifications**: Receive status updates via email

### Staff Features (Planned)
- 📝 **Admin Dashboard**: Manage all orders in one place
- ✍️ **Lyrics Editor**: Write, edit, and approve song lyrics
- 🎵 **Audio Upload**: Attach audio files to completed orders
- 🚀 **Delivery Control**: Mark orders as delivered and notify customers
- 📈 **Status Tracking**: Monitor order progression through workflow states

### Order Workflow States
1. **New** → Order received
2. **Lyrics Review** → Team writing/editing lyrics
3. **Song Review** → Audio being prepared
4. **Delivered** → Song ready for customer
5. **Failed** → Issue occurred (with error details)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (planned)
- **Hosting**: Vercel/Netlify Free Tier

### Design Principles
- 🎨 **Color Scheme**:
  - Primary: Purple (#9333EA) for main actions and branding
  - Accent: Golden (#C68E17) for form inputs and highlights
  - Success: Green for completed states
  - Warning: Yellow for pending states
- 📱 **Mobile-First**: Responsive design for all screen sizes
- 🌙 **Dark Mode**: Full dark mode support
- ♿ **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd song-gift
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install required packages**
   ```bash
   npm install lucide-react
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
song-gift/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout with metadata
│   │   ├── page.js             # Homepage - Order form
│   │   ├── globals.css         # Global styles
│   │   ├── status/
│   │   │   └── [token]/        # Order status page (planned)
│   │   ├── delivery/
│   │   │   └── [token]/        # Delivery page (planned)
│   │   └── admin/
│   │       ├── login/          # Admin login (planned)
│   │       └── dashboard/      # Admin dashboard (planned)
│   └── components/             # Reusable components (planned)
├── public/                     # Static assets
├── FRONTEND_DESIGN.md          # Frontend architecture document
├── AGENTS.md                   # Next.js agent rules
└── README.md                   # This file
```

## 🎯 Current Implementation

### ✅ Completed
- [x] Order form with all required fields
- [x] Form validation
- [x] Success confirmation screen
- [x] Responsive design
- [x] Dark mode support
- [x] Lucide React icons integration
- [x] Custom color scheme (Purple & Golden)
- [x] Loading states and animations
- [x] Future phase indicators

### 🔄 In Progress
- [ ] Supabase integration
- [ ] Database schema implementation
- [ ] Status tracking page
- [ ] Delivery page
- [ ] Admin dashboard
- [ ] Staff authentication

### 🔮 Future Phases (Deferred)
- [ ] AI-powered lyrics generation
- [ ] ElevenLabs song generation
- [ ] Payment integration (Paystack)
- [ ] Video creation
- [ ] Customer accounts
- [ ] Refund system
- [ ] Analytics dashboard

## 🎨 Component Details

### Order Form Fields
1. **Recipient Name** - Who the song is for
2. **Occasion** - Birthday, Anniversary, Wedding, etc.
3. **Genre** - Pop, Rock, R&B, Hip Hop, Country, etc.
4. **Story** - Personal details and memories to include
5. **Email** - Customer contact for status updates

### UI Components Used
- Form inputs with golden borders (#C68E17)
- Purple-bordered main container (#9333EA)
- Transparent button with golden border and purple text
- Hover effects with color transitions
- Animated loading spinner
- Success confirmation modal
- Future phase badges

## 🗄️ Database Schema (Planned)

### Tables
- **orders**: Main order information
- **lyrics_versions**: Version control for lyrics
- **audio_files**: Audio file storage references
- **status_history**: Order status change log

### Storage
- **audio_bucket**: Private bucket for audio files with expiring links

### Access Control
- Public can create orders and view their own via token
- Staff can view and edit all orders
- RLS (Row Level Security) policies enforced

## 🔐 Security Features (Planned)
- Token-based order access
- Supabase Row Level Security
- Private audio file storage with expiring links
- Staff authentication
- No secrets in frontend code
- Status transition validation
- Audit logging for all changes

## 🌐 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Environment Variables (Future)
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 📝 Development Notes

### Code Style
- JavaScript (no TypeScript as per requirements)
- Functional components with hooks
- Client-side components marked with 'use client'
- Tailwind CSS for styling
- Inline styles for custom colors

### Best Practices
- Form validation on submit
- Error handling with user-friendly messages
- Loading states for async operations
- Accessible form labels and inputs
- SEO-optimized metadata

## 🤝 Contributing

This is a prototype project. For production deployment:
1. Set up Supabase backend
2. Implement authentication
3. Add payment processing
4. Integrate song generation APIs
5. Add proper error monitoring
6. Set up analytics

## 📄 License

[Specify your license here]

## 👥 Team

Built for OFC (Owner/Founder/Client)

## 📞 Support

For questions or issues, contact [your-email@example.com]

## 🎉 Acknowledgments

- Next.js for the amazing framework
- Tailwind CSS for utility-first styling
- Lucide React for beautiful icons
- Supabase for backend infrastructure (planned)

---

**Note**: This is a proof-of-concept prototype. Payment processing, AI features, and production-grade security should be implemented before launching to real customers.
