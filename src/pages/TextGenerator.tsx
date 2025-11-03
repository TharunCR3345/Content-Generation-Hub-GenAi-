import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, ArrowLeft, Image as ImageIcon, Upload, Download, Presentation } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const TextGenerator = () => {
  const [textPrompt, setTextPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageExplanation, setImageExplanation] = useState<string | null>(null);
  const [slideText, setSlideText] = useState("");
  const [generatedSlides, setGeneratedSlides] = useState<string[]>([]);
  const [isGeneratingSlides, setIsGeneratingSlides] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextToImage = async () => {
    if (!textPrompt.trim()) {
      toast.error("Please enter a text prompt");
      return;
    }

    setIsGenerating(true);
    setGeneratedImage(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-image', {
        body: { prompt: textPrompt },
      });

      if (error) throw error;

      if (data?.imageUrl) {
        setGeneratedImage(data.imageUrl);
        toast.success("Image generated successfully!");
      }
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error((error as Error).message || "Failed to generate image");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result as string);
      setImageExplanation(null);
    };
    reader.readAsDataURL(file);
  };

  const handleImageToText = async () => {
    if (!uploadedImage) {
      toast.error("Please upload an image first");
      return;
    }

    setIsGenerating(true);
    setImageExplanation(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('explain-image', {
        body: { imageData: uploadedImage },
      });

      if (error) throw error;

      if (data?.explanation) {
        setImageExplanation(data.explanation);
        toast.success("Image analyzed successfully!");
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      toast.error((error as Error).message || "Failed to analyze image");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'generated-image.png';
    link.click();
  };

  const handleGenerateSlides = async () => {
    if (!slideText.trim()) {
      toast.error("Please enter text to generate slides");
      return;
    }

    setIsGeneratingSlides(true);
    setGeneratedSlides([]);

    try {
      // First, break down the text into key points using AI
      const { data: analysisData, error: analysisError } = await supabase.functions.invoke('analyze-text-for-slides', {
        body: { text: slideText },
      });

      if (analysisError) throw analysisError;

      const slides = analysisData.slides || [];
      toast.success(`Generating ${slides.length} slides...`);

      // Generate an image for each slide
      const slideImages: string[] = [];
      for (let i = 0; i < slides.length; i++) {
        const { data, error } = await supabase.functions.invoke('generate-image', {
          body: { prompt: slides[i] }
        });

        if (error) {
          console.error(`Error generating slide ${i + 1}:`, error);
          toast.error(`Failed to generate slide ${i + 1}`);
          continue;
        }

        if (data.imageUrl) {
          slideImages.push(data.imageUrl);
        }
      }

      setGeneratedSlides(slideImages);
      toast.success(`Generated ${slideImages.length} slides successfully!`);
    } catch (error) {
      console.error("Error generating slides:", error);
      toast.error((error as Error).message || "Failed to generate slides");
    } finally {
      setIsGeneratingSlides(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-2 animate-fade-up">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              EduVisionAI
            </h1>
            <p className="text-muted-foreground">
              Generative Study Assistant - Text to Image & Image to Text
            </p>
          </div>

          <Tabs defaultValue="text-to-image" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-card backdrop-blur-sm">
              <TabsTrigger value="text-to-image" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Text → Image
              </TabsTrigger>
              <TabsTrigger value="image-to-text" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Image → Text
              </TabsTrigger>
              <TabsTrigger value="text-to-slides" className="flex items-center gap-2">
                <Presentation className="h-4 w-4" />
                Text → Slides
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text-to-image" className="space-y-6">
              <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-fade-in">
                <CardHeader>
                  <CardTitle>Generate Educational Images</CardTitle>
                  <CardDescription>
                    Describe what you want to visualize and we'll create an educational image
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="e.g., 'Show me the water cycle with labels' or 'Create a diagram of the solar system'"
                    value={textPrompt}
                    onChange={(e) => setTextPrompt(e.target.value)}
                    className="min-h-[120px] bg-background/50 border-border/50 focus:border-primary"
                  />
                  <Button 
                    onClick={handleTextToImage} 
                    disabled={isGenerating}
                    className="w-full bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="mr-2 h-4 w-4" />
                        Generate Image
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {generatedImage && (
                <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-scale-in">
                  <CardHeader>
                    <CardTitle>Generated Image</CardTitle>
                    <CardDescription>Your AI-generated educational visual</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <img 
                      src={generatedImage} 
                      alt="Generated" 
                      className="w-full rounded-lg border border-border/30"
                    />
                    <Button onClick={downloadImage} variant="outline" className="w-full border-primary/30 hover:bg-primary/5">
                      <Download className="mr-2 h-4 w-4" />
                      Download Image
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="image-to-text" className="space-y-6">
              <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-fade-in">
                <CardHeader>
                  <CardTitle>Explain Images</CardTitle>
                  <CardDescription>
                    Upload an image and get a detailed, student-friendly explanation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col items-center gap-4">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="w-full border-primary/30 hover:bg-primary/5"
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Image
                    </Button>
                    
                    {uploadedImage && (
                      <div className="w-full space-y-4">
                        <img 
                          src={uploadedImage} 
                          alt="Uploaded" 
                          className="w-full max-h-[400px] object-contain rounded-lg border border-border/30"
                        />
                        <Button 
                          onClick={handleImageToText} 
                          disabled={isGenerating}
                          className="w-full bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
                        >
                          {isGenerating ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            'Explain This Image'
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {imageExplanation && (
                <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-scale-in">
                  <CardHeader>
                    <CardTitle>Image Explanation</CardTitle>
                    <CardDescription>AI-generated explanation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none whitespace-pre-wrap text-foreground bg-background/50 p-4 rounded-lg border border-border/30">
                      {imageExplanation}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="text-to-slides" className="space-y-6">
              <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-fade-in">
                <CardHeader>
                  <CardTitle>Generate Educational Slides</CardTitle>
                  <CardDescription>
                    Enter your educational content and we'll create slide-by-slide visual explanations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Paste or type your educational content here. The AI will break it down into key points and create a visual slide for each point..."
                    value={slideText}
                    onChange={(e) => setSlideText(e.target.value)}
                    className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary"
                  />
                  <Button 
                    onClick={handleGenerateSlides} 
                    disabled={isGeneratingSlides}
                    className="w-full bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
                  >
                    {isGeneratingSlides ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating Slides...
                      </>
                    ) : (
                      <>
                        <Presentation className="mr-2 h-4 w-4" />
                        Generate Slide-by-Slide Images
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {generatedSlides.length > 0 && (
                <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-scale-in">
                  <CardHeader>
                    <CardTitle>Generated Slides ({generatedSlides.length})</CardTitle>
                    <CardDescription>AI-generated visual explanations for each key point</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {generatedSlides.map((slideUrl, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">Slide {index + 1}</h3>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = slideUrl;
                              link.download = `slide-${index + 1}.png`;
                              link.click();
                            }}
                            className="border-primary/30 hover:bg-primary/5"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                        <img 
                          src={slideUrl} 
                          alt={`Slide ${index + 1}`} 
                          className="w-full rounded-lg border border-border/30"
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>

          <Card className="bg-gradient-card backdrop-blur-sm border-border/50 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="text-primary">💡 Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• <strong>Text → Image:</strong> Be specific in your descriptions for better results</p>
              <p>• <strong>Image → Text:</strong> Upload clear, well-lit images for accurate explanations</p>
              <p>• <strong>Text → Slides:</strong> Provide well-structured content with clear key points</p>
              <p>• All generations are powered by advanced AI models for educational accuracy</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TextGenerator;
