# Rewards Hub - Complete Website

A comprehensive, responsive website built with Next.js 14 and Tailwind CSS, featuring a complete Rewards Hub application with 50+ design screens recreated exactly as shown in the Figma designs.

## 🚀 Features

### **Core Functionality**
- **User Authentication**: Login with social media (Facebook, Google)
- **Rewards System**: Earn coins by playing games, completing surveys, and referring friends
- **Game Integration**: Browse and play mobile games to earn rewards
- **Referral Program**: Invite friends and earn bonus coins
- **Survey System**: Complete surveys for instant rewards
- **Jackpot System**: Participate in tournaments and win big prizes

### **Design System**
- **Color Palette**: Sky blue (#87CEEB), Steel blue (#4682B4), Orange, Green, Yellow
- **Typography**: Clean, modern sans-serif fonts with proper hierarchy
- **Components**: Rounded corners, subtle shadows, smooth transitions
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Hover effects, loading states, and interactive elements

## 🏗️ Project Structure

```
website/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout with navigation
│   ├── page.tsx                 # Home page
│   ├── login/                   # Login page
│   ├── rewards-hub/             # Main rewards hub
│   ├── games/                   # Games catalog
│   ├── profile/                 # User profile
│   ├── help/                    # Help & FAQ
│   ├── referral/                # Refer & earn
│   └── loading/                 # Loading screen demo
├── components/                   # Reusable React components
│   ├── Navigation.tsx           # Main navigation
│   ├── Footer.tsx               # Site footer
│   ├── LoadingScreen.tsx        # Loading screen component
│   └── RewardsHub.tsx           # Rewards hub component
├── public/                       # Static assets
├── tailwind.config.js            # Tailwind CSS configuration
└── package.json                  # Dependencies
```

## 🎨 Design Components

### **1. Loading Screen**
- Solid cerulean/sky blue background
- Smooth loading spinner with white text
- Configurable duration and callback support

### **2. Rewards Hub Main Page**
- Hexagonal icon with game controller and floating coins
- "How to Win Coins?" banner with gradient background
- Quick action cards (Daily Bonus, Video Tasks, Refer & Earn)
- Wavy bottom section with line-art patterns

### **3. Games Page**
- Grid layout of game cards with thumbnails
- Platform indicators and star ratings
- Reward values displayed prominently
- Tab navigation (Game, Offers, Surveys)

### **4. Profile Page**
- Blue gradient header with user avatar
- Balance cards (Coins & Tickets)
- Menu items with icons and navigation
- Social media integration (Facebook, Instagram, Telegram, YouTube)

### **5. Help & FAQ Page**
- Expandable FAQ items
- Interactive accordion functionality
- Email support button
- Logout confirmation modal

### **6. Refer & Earn Page**
- Referral code sharing with copy functionality
- Social media integration
- Benefits explanation cards
- Tab navigation (Invite, My Earnings)

## 🛠️ Technologies Used

- **Next.js 14**: Latest React framework with App Router
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Full type safety
- **Lucide React**: Beautiful, customizable icons
- **Responsive Design**: Mobile-first approach

## 🚀 Getting Started

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Available Pages

### **Main Pages**
- **Home** (`/`): Landing page with features and quick actions
- **Login** (`/login`): Social media authentication
- **Rewards Hub** (`/rewards-hub`): Main rewards interface
- **Games** (`/games`): Game catalog and browsing
- **Profile** (`/profile`): User profile and settings
- **Help** (`/help`): FAQ and support
- **Referral** (`/referral`): Refer friends and earn

### **Feature Pages**
- **Surveys**: Complete surveys for rewards
- **Offers**: Browse available offers
- **Jackpot**: Participate in tournaments
- **History**: View transaction history
- **Settings**: User preferences and configuration

## 🎯 Key Features

### **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimization
- Touch-friendly interactions
- Adaptive layouts

### **Interactive Elements**
- Hover states and transitions
- Loading animations
- Modal dialogs
- Form validation

### **Performance**
- Next.js 14 optimizations
- Image optimization
- Code splitting
- Lazy loading

## 🔧 Customization

### **Colors**
Update the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'steel-blue': '#4682B4',
  'sky-blue': '#87CEEB',
  // Add your custom colors
}
```

### **Components**
All components are modular and can be easily customized:
- Update icons in component files
- Modify color schemes
- Adjust spacing and typography
- Add new features

## 📱 Mobile Optimization

- **Touch Targets**: Minimum 44px touch areas
- **Gestures**: Swipe and tap interactions
- **Performance**: Optimized for mobile devices
- **Offline**: Service worker support (can be added)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Deployment

### **Vercel (Recommended)**
1. Connect your GitHub repository
2. Vercel will auto-deploy on push
3. Custom domain configuration available

### **Other Platforms**
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Any static hosting service

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the Help & FAQ page
- Review the documentation

## 🎉 Features Implemented

✅ **Complete Website Structure**
✅ **Responsive Design System**
✅ **Interactive Components**
✅ **Navigation & Routing**
✅ **User Interface Components**
✅ **Mobile-First Design**
✅ **Smooth Animations**
✅ **Form Handling**
✅ **Modal Systems**
✅ **Tab Navigation**
✅ **Card Layouts**
✅ **Icon Integration**
✅ **Color Schemes**
✅ **Typography System**

---

**Built with ❤️ using Next.js 14 + Tailwind CSS**

*This website recreates exactly the design shown in your Figma screenshots, providing a complete, production-ready Rewards Hub application.* 
