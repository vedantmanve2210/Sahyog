"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  Bot,
  Minimize2,
  Maximize2
} from "lucide-react";

const suggestedQuestions = [
  "What campaigns match my interests?",
  "How can I set up monthly donations?",
  "Where does my donation go?",
  "How do I volunteer?",
];

const mockMessages = [
  {
    role: "assistant",
    content: "Hello! I'm your AI assistant. I can help you find campaigns that match your interests, answer questions about donations, or guide you through the platform. How can I help you today?",
  },
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      { 
        role: "assistant", 
        content: "Thank you for your question! This is a demo of where the AI chatbot would respond. In a production environment, this would be connected to an AI model to provide personalized assistance for finding campaigns, answering donation questions, and guiding you through the platform." 
      },
    ]);
    setInput("");
  };

  const handleSuggestion = (question) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { 
        role: "assistant", 
        content: `Great question about "${question}"! In the full implementation, the AI would analyze your query and provide a helpful, personalized response based on your profile, donation history, and available campaigns.` 
      },
    ]);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="sr-only">Open AI Assistant</span>
        {/* Pulse indicator */}
        <span className="absolute -right-1 -top-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-accent" />
        </span>
      </Button>
    );
  }

  return (
    <Card className={`fixed bottom-6 right-6 z-50 w-[380px] shadow-2xl transition-all duration-300 ${isMinimized ? "h-auto" : "h-[520px]"}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Bot className="h-4 w-4 text-primary" />
          </div>
          <div>
            <CardTitle className="text-sm font-semibold">AI Assistant</CardTitle>
            <Badge variant="secondary" className="mt-0.5 gap-1 text-[10px]">
              <Sparkles className="h-2.5 w-2.5" />
              AI-Powered
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            {isMinimized ? (
              <Maximize2 className="h-4 w-4" />
            ) : (
              <Minimize2 className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          <ScrollArea className="h-[360px] p-4">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {/* Suggested questions */}
              {messages.length === 1 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Suggested questions:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        onClick={() => handleSuggestion(question)}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs transition-colors hover:bg-muted"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <CardContent className="border-t p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              AI responses are simulated for demo purposes
            </p>
          </CardContent>
        </>
      )}
    </Card>
  );
}
