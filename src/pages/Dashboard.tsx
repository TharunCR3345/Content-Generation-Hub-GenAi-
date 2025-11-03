import { GeneratorCard } from "@/components/GeneratorCard";
import { FileText, Image, Mic } from "lucide-react";

const Dashboard = () => {
  const generators = [
    {
      title: "Text Generator",
      description: "Generate or transform text into images, audio, or video",
      icon: FileText,
      gradient: "bg-gradient-to-br from-purple-500/20 to-blue-500/20",
      route: "/text-generator"
    },
    {
      title: "Image Generator",
      description: "Create images from text or enhance existing visuals",
      icon: Image,
      gradient: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20",
      route: "/image-generator"
    },
    {
      title: "Audio Generator",
      description: "Generate voice or transcribe audio content",
      icon: Mic,
      gradient: "bg-gradient-to-br from-cyan-500/20 to-green-500/20",
      route: "/audio-generator"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12 space-y-4 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Content Generation Hub
          </h1>
          <p className="text-xl text-muted-foreground">
            Choose a generator to start creating AI-powered content
          </p>
        </div>

        {/* Generator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          {generators.map((generator) => (
            <GeneratorCard key={generator.title} {...generator} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
