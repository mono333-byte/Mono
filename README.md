# Monolith Portal

A comprehensive React application featuring tiered membership, credit underwriting, corporate housing bookings, and an AI command center with pitch scripts.

## Features

- **Tiered Membership System**: Platinum, Gold, and Silver membership tiers with varying benefits
- **Credit Underwriting**: Advanced credit scoring and analysis (740+ FICO)
- **Corporate Housing Bookings**: Browse and book premium corporate housing
- **AI Command Center**: AI-powered analytics and operations dashboard
- **Pitch Scripts Library**: Pre-built sales pitch templates
- **Member Directory**: Search and manage community members

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + PostCSS
- **Backend**: Firebase (Auth, Firestore, Realtime Database, Storage)
- **Icons**: Lucide React
- **Deployment**: Vercel / Netlify / Firebase Hosting

## Project Structure

```
monolith-portal/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── MembershipGateway.jsx      # Authentication & login
│   │   ├── PlatformHub.jsx             # Main dashboard
│   │   ├── BookingCreditHub.jsx        # Booking & credit analysis
│   │   ├── AICommandCenter.jsx         # AI operations center
│   │   ├── PitchScripts.jsx            # Sales pitch templates
│   │   └── MemberDirectory.jsx         # Member search & browse
│   ├── services/
│   │   └── firebase.js                 # Firebase configuration
│   ├── App.jsx                         # Main app component
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Global styles
├── .env.example                        # Environment variables template
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── index.html
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:

```bash
git clone https://github.com/mono333-byte/Mono.git
cd Mono
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your Firebase credentials.

4. Start the development server:

```bash
npm run dev
```

The app will open at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Create a Realtime Database
5. Set up Cloud Storage
6. Copy your Firebase config to `.env.local`

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

## Component Overview

### MembershipGateway
Authentication and login interface with email/password support.

### PlatformHub
Main dashboard with navigation to all major features.

### BookingCreditHub
Corporate housing booking system and credit underwriting tools.

### AICommandCenter
AI-powered chat interface for operations and analytics.

### PitchScripts
Library of sales pitch templates organized by category.

### MemberDirectory
Searchable directory of community members with contact information.

## Future Enhancements

- [ ] Advanced payment processing integration
- [ ] Real-time notifications
- [ ] Email notifications
- [ ] SMS communications
- [ ] Advanced analytics dashboard
- [ ] Mobile app version
- [ ] API documentation
- [ ] Unit and integration tests

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For support, email support@monolith.local or open an issue on GitHub.
