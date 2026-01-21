'use client';

import { useState, useEffect, type FC } from 'react';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wand2, PenSquare, SpellCheck, Star, Trash2, Loader2, Copy, Undo } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

type ActiveTab = 'generate' | 'rephrase' | 'check';

export const WritingAssistant: FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [savedOutputs, setSavedOutputs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('generate');
  const [history, setHistory] = useState<string[]>([]);
  const [tone, setTone] = useState('professional');
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedOutputs = localStorage.getItem('refinedtype_saved_outputs');
      if (storedOutputs) {
        setSavedOutputs(JSON.parse(storedOutputs));
      }
    } catch (error) {
      console.error("Failed to parse saved outputs from localStorage", error);
    }
  }, []);

  const handleTabChange = (value: string) => {
    setActiveTab(value as ActiveTab);
    setHistory([]);
  };

  const handleAiAction = async () => {
    setIsLoading(true);
    if (outputText) {
      setHistory(prev => [...prev, outputText]);
    }
    setOutputText('');
    try {
      const apiEndpoints: Record<ActiveTab, string> = {
        generate: '/api/generate',
        rephrase: '/api/rephrase',
        check: '/api/check',
      };
      
      const endpoint = apiEndpoints[activeTab];
      const body = activeTab === 'check' 
        ? { text: inputText }
        : activeTab === 'generate'
        ? { prompt: inputText, tone }
        : { text: inputText, tone };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      
      const result = await response.json();

      if (activeTab === 'check' && result.text.trim() === inputText.trim()) {
        toast({
          title: "No corrections needed.",
          description: "Your text appears to be grammatically correct.",
        });
        setOutputText('');
      } else {
        setOutputText(result.text);
      }

    } catch (error) {
      console.error(`Error with action '${activeTab}':`, error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Bosra couldn’t generate a response right now. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUndo = () => {
    if (history.length > 0) {
      const previousOutput = history[history.length - 1];
      setOutputText(previousOutput);
      setHistory(history.slice(0, -1));
    }
  };

  const handleSave = () => {
    if (outputText && !savedOutputs.includes(outputText)) {
      const newSavedOutputs = [outputText, ...savedOutputs];
      setSavedOutputs(newSavedOutputs);
      try {
        localStorage.setItem('refinedtype_saved_outputs', JSON.stringify(newSavedOutputs));
        toast({
            title: "Saved!",
            description: "The output has been saved.",
        });
      } catch (error) {
        console.error("Failed to save to localStorage", error);
      }
    }
  };

  const handleDeleteSaved = (indexToDelete: number) => {
    const newSavedOutputs = savedOutputs.filter((_, index) => index !== indexToDelete);
    setSavedOutputs(newSavedOutputs);
    try {
        localStorage.setItem('refinedtype_saved_outputs', JSON.stringify(newSavedOutputs));
    } catch (error) {
        console.error("Failed to update localStorage", error);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: "Copied!",
        description: "Text copied to clipboard.",
    });
  }

  const isCurrentOutputSaved = outputText && savedOutputs.includes(outputText);

  const placeholders: Record<ActiveTab, string> = {
    generate: "e.g., Write a short story about a robot who discovers music.",
    rephrase: "e.g., The decision was made to proceed with the project.",
    check: "e.g., I has a good day at school."
  };

  const buttonLabels: Record<ActiveTab, string> = {
    generate: "Generate",
    rephrase: "Rephrase",
    check: "Check"
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <Card className="overflow-hidden">
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
                <TabsList className="grid flex-grow sm:flex-grow-0 grid-cols-3">
                  <TabsTrigger value="generate" disabled={isLoading}><Wand2 className="h-4 w-4 mr-2" /> Generate</TabsTrigger>
                  <TabsTrigger value="rephrase" disabled={isLoading}><PenSquare className="h-4 w-4 mr-2" /> Rephrase</TabsTrigger>
                  <TabsTrigger value="check" disabled={isLoading}><SpellCheck className="h-4 w-4 mr-2" /> Check</TabsTrigger>
                </TabsList>

                {activeTab !== 'check' && (
                  <Select value={tone} onValueChange={setTone} disabled={isLoading}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div className="space-y-4">
                <Textarea
                  placeholder={placeholders[activeTab]}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[150px] md:min-h-[200px] text-base resize-none focus-visible:ring-primary"
                />
                <div className="flex justify-end">
                    <Button
                    onClick={handleAiAction}
                    disabled={isLoading || !inputText.trim()}
                    >
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Thinking...
                        </>
                    ) : (
                       buttonLabels[activeTab]
                    )}
                    </Button>
                </div>
              </div>
            </Tabs>
          </CardContent>
        </Card>

        {(isLoading || outputText) && (
            <Card className="transition-opacity duration-300 animate-in fade-in">
                <CardHeader>
                    <CardTitle>Output</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && !outputText ? (
                        <div className="space-y-2 p-4">
                            <div className="w-full h-4 bg-muted rounded animate-pulse"></div>
                            <div className="w-5/6 h-4 bg-muted rounded animate-pulse mt-2"></div>
                            <div className="w-3/4 h-4 bg-muted rounded animate-pulse mt-2"></div>
                        </div>
                    ) : (
                        outputText && (
                            <div className="relative group">
                                <p className="text-base leading-relaxed pr-20">{outputText}</p>
                                <div className="absolute top-0 right-0 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleUndo} disabled={history.length === 0}>
                                        <Undo className="w-4 h-4" />
                                        <span className="sr-only">Undo</span>
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopyToClipboard(outputText)}>
                                        <Copy className="w-4 h-4" />
                                        <span className="sr-only">Copy</span>
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSave} disabled={isCurrentOutputSaved}>
                                        <Star className={`w-4 h-4 transition-colors ${isCurrentOutputSaved ? 'text-yellow-400 fill-current' : 'text-muted-foreground'}`} />
                                        <span className="sr-only">Save</span>
                                    </Button>
                                </div>
                            </div>
                        )
                    )}
                </CardContent>
            </Card>
        )}
      </div>

      <div className="lg:sticky lg:top-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Star className="mr-2 h-5 w-5 text-yellow-400" />
              Saved Outputs
            </CardTitle>
            <CardDescription>Your favorite generations are stored here.</CardDescription>
          </CardHeader>
          <CardContent>
            {savedOutputs.length > 0 ? (
              <ul className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {savedOutputs.map((item, index) => (
                  <li key={index} className="p-4 bg-muted/50 rounded-lg flex justify-between items-start gap-2 group">
                    <p className="text-sm flex-1 pt-1">{item}</p>
                    <div className="flex flex-col items-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopyToClipboard(item)}>
                            <Copy className="w-4 h-4" />
                             <span className="sr-only">Copy saved item</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDeleteSaved(index)}>
                            <Trash2 className="w-4 h-4" />
                             <span className="sr-only">Delete saved item</span>
                        </Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                <p className="text-sm text-muted-foreground">No saved outputs yet.</p>
                <p className="text-xs text-muted-foreground mt-1">Click the star on an output to save it.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
