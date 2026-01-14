<div align="center">

# 🍳 SmartChef AI - Zero Waste Recipe Generator

<img src="https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
<img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
<img src="https://img.shields.io/badge/Google_Gemini-2.0-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini"/>
<img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License"/>

**Transform your fridge chaos into delicious Indian meals with AI-powered ingredient recognition and recipe generation.**

[Features](#-features) • [Demo](#-demo) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [Contributing](#-contributing)

---

<img src="https://user-images.githubusercontent.com/placeholder/smartchef-hero.gif" alt="SmartChef AI Demo" width="600">

</div>

---

## 🌟 Features

### 🔍 **AI-Powered Ingredient Recognition**
- **Gemini 2.0 Vision** analyzes your fridge/kitchen photos
- Detects ingredient freshness (Fresh, Use Soon, Spoiling)
- Identifies Indian pantry staples and spices
- Provides quantity estimates for accurate recipe matching

### 👨‍🍳 **Personalized Chef Personas**
Choose your cooking companion:
| Persona | Description |
|---------|-------------|
| 🧑‍🍳 **Professional** | Precise, technical Gordon Ramsay-style instructions |
| 👵 **Desi Dadi** | Warm, traditional Hinglish instructions with love |
| 🎓 **Hostel Bro** | Quick, jugaad-style recipes for busy students |
| 🗺️ **Regional Expert** | Authentic regional Indian cuisine (Chettinad, Bengali, etc.) |
| 💰 **Budget Cook** | Maximize value with zero-waste techniques |
| 🌿 **Ayurvedic Healer** | Focus on medicinal properties and gut health |

### 🏥 **Health-Conscious Filters**
- Diabetic Friendly
- Heart Healthy (Low Oil)
- High Protein
- Vegan
- Jain (No Onion/Garlic)

### 🎨 **AI Food Stylist** *(NEW!)*
- Edit recipe images with AI prompts
- Add garnishes, adjust lighting, apply filters
- Quick presets: "Make it spicier", "Add steam", "Vintage look"
- Powered by **Gemini 2.0 Flash Image Generation**

### 🌱 **Sustainability Tracking**
- **Green Score Dashboard** - Track your food waste reduction
- Waste saved (grams) per recipe
- Money saved (₹) calculations
- Donation integration with local NGOs (Feeding India/Robin Hood Army)

### 🔥 **Immersive Cooking Mode**
- Step-by-step guided instructions
- Voice-ready instruction formatting
- Music playlist suggestions matching cooking vibe
- Celebration confetti on recipe completion!

---

## 🎯 Demo

### Scanning Ingredients
```
📷 Take a photo → 🤖 AI analyzes → ✅ Edit ingredients → 🍽️ Get recipes!
```

### Recipe Generation Flow
```mermaid
graph LR
    A[📷 Capture Image] --> B[🔍 Gemini Vision Analysis]
    B --> C[✏️ Edit Ingredients]
    C --> D[🔧 Apply Filters & Persona]
    D --> E[🧠 Gemini Reasoning + Search]
    E --> F[🍽️ 5 Personalized Recipes]
    F --> G[👨‍🍳 Cooking Mode]
    G --> H[🎉 Track Savings!]
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind-inspired CSS, Framer Motion |
| **Icons** | Lucide React |
| **AI/ML** | Google Gemini 2.0 Flash, Gemini Vision |
| **Image Generation** | Gemini 2.0 Flash Image Generation |
| **Search Grounding** | Google Search API (for real-time pricing) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Google Cloud API Key with Gemini access

### Installation

```bash
# Clone the repository
git clone https://github.com/motalib-code/HACKFEST-BBSR.git
cd HACKFEST-BBSR

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your API_KEY to .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
API_KEY=your_google_gemini_api_key_here
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
smartchef-ai/
├── components/
│   ├── CameraInput.tsx      # Camera capture component
│   ├── Confetti.tsx         # Celebration animation
│   ├── CookingMode.tsx      # Step-by-step cooking guide
│   ├── GreenScore.tsx       # Sustainability dashboard
│   ├── IngredientEditor.tsx # Edit detected ingredients
│   ├── LanguageSelector.tsx # Multi-language support
│   ├── RecipeCard.tsx       # Recipe display with AI styling
│   ├── RecipeList.tsx       # Recipe gallery
│   ├── RecipeSwipe.tsx      # Swipe navigation
│   └── ScanningOverlay.tsx  # JARVIS-style scanning animation
├── contexts/
│   └── LanguageContext.tsx  # i18n context provider
├── services/
│   └── geminiService.ts     # Gemini AI integration
├── App.tsx                  # Main application
├── types.ts                 # TypeScript interfaces
├── index.html               # HTML entry point
└── vite.config.ts           # Vite configuration
```

---

## 🏗️ Architecture

### AI Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                      SmartChef AI Pipeline                   │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  📷 Image Input                                              │
│       │                                                      │
│       ▼                                                      │
│  ┌─────────────────┐                                         │
│  │ Gemini 2.0      │ ──→ Ingredient Detection                │
│  │ Vision Model    │ ──→ Freshness Analysis                  │
│  │                 │ ──→ Quantity Estimation                 │
│  └─────────────────┘                                         │
│       │                                                      │
│       ▼                                                      │
│  ┌─────────────────┐     ┌──────────────────┐               │
│  │ Health Filter   │ ──→ │ Chef Persona     │               │
│  │ Selection       │     │ Configuration    │               │
│  └─────────────────┘     └──────────────────┘               │
│       │                         │                            │
│       └──────────┬──────────────┘                            │
│                  ▼                                           │
│  ┌─────────────────────────────────────┐                     │
│  │ Gemini 2.0 Flash + Google Search    │                     │
│  │ ────────────────────────────────────│                     │
│  │ • Recipe Generation                 │                     │
│  │ • Real-time Pricing (₹)             │                     │
│  │ • Nutrition Calculations            │                     │
│  │ • Regional Authenticity             │                     │
│  └─────────────────────────────────────┘                     │
│       │                                                      │
│       ▼                                                      │
│  🍽️ 5 Personalized Recipes with:                             │
│     • Detailed step-by-step instructions                     │
│     • Waste saved & money saved metrics                      │
│     • Music playlist suggestions                             │
│     • Leftover tips                                          │
│     • AI-generated food images                               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 UI/UX Highlights

- **Glassmorphism Design** - Modern frosted glass effects
- **Ambient Background Animations** - Floating gradient blobs
- **JARVIS-style Scanning** - Futuristic ingredient detection overlay
- **Micro-interactions** - Smooth hover effects, button animations
- **Dark Mode First** - Easy on the eyes, especially in kitchen lighting
- **Mobile Responsive** - Works perfectly on phones for kitchen use

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Contribution Ideas
- [ ] Add more regional Indian recipes
- [ ] Implement voice control for cooking mode
- [ ] Add nutritional breakdown charts
- [ ] Create shopping list generator for missing ingredients
- [ ] Integrate with smart home devices (control stove timer, etc.)

---

## 📊 Impact Metrics

| Metric | Goal |
|--------|------|
| 🍃 Food Waste Reduction | 50% less household food waste |
| 💰 Money Saved | ₹500+ per household/month |
| 🍽️ Recipes Cooked | Track personal cooking journey |
| 🤝 Donations Made | Connect surplus food with NGOs |

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- **Google Gemini AI** - For providing cutting-edge AI capabilities
- **GDG BBSR** - For the amazing hackathon opportunity
- **Indian Culinary Heritage** - Inspiration for authentic recipes
- **Zero Waste Movement** - For driving sustainable cooking practices

---

<div align="center">

### Made with ❤️ for HACKFEST BBSR 2026

**Reducing Food Waste, One Recipe at a Time** 🌍

[⬆ Back to Top](#-smartchef-ai---zero-waste-recipe-generator)

</div>
