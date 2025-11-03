# Content Generation Hub - GenAI

An AI-powered content generation platform that enables cross-modal content creation including text-to-image, image-to-text, text-to-audio, speech-to-text, and slide generation capabilities.

## 🚀 Features

- **Text-to-Image Generation**: Create images from text descriptions using advanced AI
- **Image-to-Text Analysis**: Extract detailed explanations from uploaded images
- **Text-to-Audio Synthesis**: Convert text to natural speech using browser TTS
- **Speech-to-Text Transcription**: Transcribe audio files to text
- **Slide Generation**: Create presentation slides from text content
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: Shadcn/ui, Tailwind CSS, Radix UI
- **Backend**: Supabase Edge Functions (Deno)
- **State Management**: TanStack Query
- **Styling**: Tailwind CSS with custom animations
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/TharunCR3345/Content-Generation-Hub-GenAi-.git
cd Content-Generation-Hub-GenAi-
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp env.txt .env
# Edit .env with your Supabase and API keys
```

4. **Start the development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:8081`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
LOVABLE_API_KEY=your_ai_api_key
```

### Supabase Setup

1. Create a new Supabase project
2. Copy the project URL and anon key to your `.env` file
3. Deploy the Edge Functions from the `supabase/functions` directory
4. Run the migrations in `supabase/migrations`

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Vercel/Netlify

1. Connect your GitHub repository
2. Set the build command to `npm run build`
3. Set the output directory to `dist`
4. Add your environment variables in the deployment settings

## 📱 Usage

1. **Navigate to the homepage** to see available AI tools
2. **Text Generation**: Use the Text Generator page for image and slide creation
3. **Audio Generation**: Use the Audio Generator page for speech synthesis and transcription
4. **Upload files** for image analysis or audio transcription
5. **Download results** - generated images, audio files, and slides

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Developed by Tharun C R**

- GitHub: [@TharunCR3345](https://github.com/TharunCR3345)
- LinkedIn: [Tharun C R](https://linkedin.com/in/tharun-c-r)

---

*Built with ❤️ using modern web technologies*
