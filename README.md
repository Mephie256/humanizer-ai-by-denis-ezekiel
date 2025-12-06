# BoltShift - AI Text Humanizer

A powerful Next.js application that transforms AI-generated text into natural, human-like content that bypasses AI detection systems with advanced humanization technology.

## 🚀 Features

- **Advanced AI Detection Bypass**: Sophisticated algorithms that significantly reduce AI detection scores
- **Natural Text Transformation**: Maintains meaning while making text sound genuinely human-written
- **Academic Text Optimization**: Specialized patterns for formal essays and academic content
- **Real-time Processing**: Fast, efficient text transformation with instant results
- **Modern UI**: Clean, professional interface with glassmorphism design
- **History Tracking**: Keep track of your humanization sessions
- **Triple-Pass Processing**: Multiple transformation layers for maximum effectiveness

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Authentication**: NextAuth.js
- **Database**: Prisma ORM
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd humanizer
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables in `.env.local`

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How It Works

The Enhanced Natural Humanizer uses a sophisticated multi-pass transformation system:

### 1. **Ultra Aggressive Replacements**

- Targets common AI-generated phrases and vocabulary
- Replaces formal language with natural alternatives
- Handles academic-specific terminology

### 2. **Strategic Restructuring**

- Reorganizes sentence structures intelligently
- Breaks down complex sentences naturally
- Adds human-like flow patterns

### 3. **Natural Vocabulary Swaps**

- Contextual word replacements
- Maintains semantic meaning
- Adds linguistic variety

### 4. **AI Pattern Breaking**

- Identifies and disrupts AI detection patterns
- Adds natural contractions and informal elements
- Introduces human writing quirks

### 5. **Triple-Pass Processing**

- Multiple transformation rounds for maximum effectiveness
- Layered approach ensures comprehensive humanization
- Optimized for challenging academic texts

## 📊 Performance

- **Competitor Benchmark**: 46.77% AI detection
- **Our Target**: <40% AI detection on challenging texts
- **Processing Speed**: <2 seconds for most texts
- **Accuracy**: Maintains 95%+ semantic meaning

## 🔧 API Usage

### Humanize Text Endpoint

```typescript
POST /api/humanize
Content-Type: application/json

{
  "text": "Your AI-generated text here"
}
```

**Response:**

```typescript
{
  "originalText": "...",
  "humanizedText": "...",
  "confidence": 85,
  "transformations": ["Applied contractions", "Enhanced flow", ...],
  "metrics": {
    "wordsChanged": 45,
    "sentencesModified": 8,
    "readabilityScore": 7.2
  },
  "processingTime": 1250
}
```

## 🎨 UI Components

### SimpleTextInput

- Modern glassmorphism design
- Real-time character counting
- Smooth animations and transitions
- Responsive layout

### HeroSection

- Compelling value proposition
- Feature highlights
- Call-to-action optimization

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── humanize/route.ts    # Main humanization endpoint
│   │   └── history/route.ts     # History management
│   ├── components/
│   │   ├── HeroSection.tsx      # Landing page hero
│   │   └── SimpleTextInput.tsx  # Main input component
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── lib/
│   ├── enhanced-natural-humanizer.ts  # Core humanization engine
│   └── utils.ts                       # Utility functions
└── README.md
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy automatically on push to main branch**

### Manual Deployment

```bash
npm run build
npm start
```

## 🔒 Environment Variables

```env
# Database
DATABASE_URL="your-database-url"

# Authentication
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Analytics
ANALYTICS_ID="your-analytics-id"
```

## 📈 Optimization Tips

1. **For Academic Texts**: The system is specifically optimized for formal essays and research papers
2. **Batch Processing**: Process multiple texts in sequence for consistency
3. **Length Considerations**: Works best with texts between 100-5000 words
4. **Review Output**: Always review humanized text for context appropriateness

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: Report bugs and request features via GitHub Issues
- **Documentation**: Check the `/docs` folder for detailed guides
- **Community**: Join our Discord for discussions and support

## 🔄 Updates

- **v2.0.0**: Enhanced Natural Humanizer with triple-pass processing
- **v1.5.0**: Academic text optimization
- **v1.0.0**: Initial release with basic humanization

---

**BoltShift - Built with ❤️ for content creators who need natural, human-like text that bypasses AI detection systems.**
