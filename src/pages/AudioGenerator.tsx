import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mic, Volume2, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const AudioGenerator = () => {
  const [textPrompt, setTextPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState("");
  const [isTranscribing, setIsTranscribing] = useState(false);

  const handleTextToSpeech = () => {
    if (!textPrompt.trim()) {
      toast.error("Please enter text to convert to speech");
      return;
    }

    setIsGenerating(true);
    toast.info("Generating speech...");

    try {
      // Use browser's built-in Speech Synthesis API (completely free)
      const utterance = new SpeechSynthesisUtterance(textPrompt);
      
      // Configure speech
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onend = () => {
        setIsGenerating(false);
        toast.success("Speech completed!");
      };

      utterance.onerror = () => {
        setIsGenerating(false);
        toast.error("Failed to generate speech");
      };

      // Speak the text
      window.speechSynthesis.speak(utterance);

    } catch (error) {
      console.error('Error generating speech:', error);
      toast.error("Failed to generate speech. Please try again.");
      setIsGenerating(false);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioFile(file);
      setTranscription("");
    }
  };

  const handleSpeechToText = async () => {
    if (!audioFile) {
      toast.error("Please upload an audio file");
      return;
    }

    setIsTranscribing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioFile);
      
      reader.onload = async () => {
        const base64Audio = reader.result?.toString().split(',')[1];
        
        const { data, error } = await supabase.functions.invoke('speech-to-text', {
          body: { audio: base64Audio },
        });

        if (error) throw error;

        setTranscription(data.text);
        toast.success("Audio transcribed successfully!");
      };
    } catch (error) {
      console.error("Error transcribing audio:", error);
      toast.error((error as Error).message || "Failed to transcribe audio");
    } finally {
      setIsTranscribing(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-16">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-12 space-y-4 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Audio Generator
          </h1>
          <p className="text-xl text-muted-foreground">
            Convert text to speech or transcribe audio to text
          </p>
        </div>

        <Tabs defaultValue="text-to-speech" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="text-to-speech" className="gap-2">
              <Volume2 className="w-4 h-4" />
              Text → Speech
            </TabsTrigger>
            <TabsTrigger value="speech-to-text" className="gap-2">
              <Mic className="w-4 h-4" />
              Speech → Text
            </TabsTrigger>
          </TabsList>

          <TabsContent value="text-to-speech" className="space-y-6">
            <Card className="p-6 bg-gradient-card border-border/50">
              <h2 className="text-xl font-semibold mb-4">Enter Your Text</h2>
              <Textarea
                placeholder="Type the text you want to convert to speech..."
                className="min-h-[200px] mb-4"
                value={textPrompt}
                onChange={(e) => setTextPrompt(e.target.value)}
              />
              <Button
                onClick={handleTextToSpeech}
                disabled={isGenerating}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Audio...
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 mr-2" />
                    Generate Speech
                  </>
                )}
              </Button>
            </Card>

            {isGenerating && (
              <Card className="p-6 bg-gradient-card border-border/50 animate-fade-in">
                <p className="text-center text-muted-foreground">
                  🔊 Playing speech... (using browser's built-in text-to-speech)
                </p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="speech-to-text" className="space-y-6">
            <Card className="p-6 bg-gradient-card border-border/50">
              <h2 className="text-xl font-semibold mb-4">Upload Audio File</h2>
              <input
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="mb-4 block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
              {audioFile && (
                <p className="text-sm text-muted-foreground mb-4">
                  Selected: {audioFile.name}
                </p>
              )}
              <Button
                onClick={handleSpeechToText}
                disabled={isTranscribing || !audioFile}
                className="w-full"
              >
                {isTranscribing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Transcribing...
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 mr-2" />
                    Transcribe Audio
                  </>
                )}
              </Button>
            </Card>

            {transcription && (
              <Card className="p-6 bg-gradient-card border-border/50 animate-fade-in">
                <h2 className="text-xl font-semibold mb-4">Transcription</h2>
                <div className="bg-background/50 p-4 rounded-lg">
                  <p className="whitespace-pre-wrap">{transcription}</p>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AudioGenerator;
