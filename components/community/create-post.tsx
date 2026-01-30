"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ImageIcon, Link2, Smile, Sparkles, Send } from "lucide-react";

export function CreatePost() {
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePost = () => {
    if (content.trim()) {
      toast.success("Post shared!", {
        description: "Your story has been shared with the community.",
      });
      setContent("");
      setIsExpanded(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary">SM</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Share your impact story, ask questions, or connect with the community..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              className={`resize-none border-0 bg-muted/50 focus-visible:ring-1 ${
                isExpanded ? "min-h-[100px]" : "min-h-[44px]"
              }`}
            />

            {isExpanded && (
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <ImageIcon className="h-4 w-4" />
                    <span className="sr-only">Add image</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Link2 className="h-4 w-4" />
                    <span className="sr-only">Add link</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Smile className="h-4 w-4" />
                    <span className="sr-only">Add emoji</span>
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <Sparkles className="h-3 w-3" />
                    AI Writing Help
                  </Badge>
                  <Button
                    size="sm"
                    disabled={!content.trim()}
                    onClick={handlePost}
                    className="gap-1"
                  >
                    <Send className="h-4 w-4" />
                    Post
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
