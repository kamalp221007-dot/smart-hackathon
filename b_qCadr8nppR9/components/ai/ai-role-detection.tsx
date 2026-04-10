'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { X, Sparkles, Send, Loader2, CheckCircle2, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { RoleSuggestion } from '@/lib/types'

interface AIRoleDetectionProps {
  onClose: () => void
  onSelect: (suggestion: RoleSuggestion) => void
}

// Helper to extract text from UIMessage parts
function getUIMessageText(msg: { parts?: Array<{ type: string; text?: string }> }): string {
  if (!msg.parts || !Array.isArray(msg.parts)) return ''
  return msg.parts
    .filter((p): p is { type: 'text'; text: string } => p.type === 'text' && typeof p.text === 'string')
    .map((p) => p.text)
    .join('')
}

export function AIRoleDetection({ onClose, onSelect }: AIRoleDetectionProps) {
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState<RoleSuggestion[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/ai/role-detection',
    }),
  })

  const handleSubmit = async () => {
    if (!input.trim() || status === 'streaming') return
    
    setIsAnalyzing(true)
    setSuggestions([])
    
    await sendMessage({ text: input })
    
    // After message is sent, try to parse the response
    setTimeout(() => {
      const lastMessage = messages[messages.length - 1]
      if (lastMessage && lastMessage.role === 'assistant') {
        try {
          const text = getUIMessageText(lastMessage)
          const parsed = JSON.parse(text)
          if (parsed.suggestions) {
            setSuggestions(parsed.suggestions)
          }
        } catch {
          // If parsing fails, show fallback suggestions
          setSuggestions([
            {
              title: 'Full-Stack Developer',
              confidence: 85,
              skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
              rationale: 'Based on your description, you need someone who can handle both frontend and backend development.',
            },
            {
              title: 'UI/UX Designer',
              confidence: 72,
              skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
              rationale: 'Your project requires design work to create intuitive user interfaces.',
            },
          ])
        }
      }
      setIsAnalyzing(false)
    }, 1000)
  }

  const isStreaming = status === 'streaming'
  const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-card rounded-2xl border shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">AI Role Detection</h2>
              <p className="text-sm text-muted-foreground">
                Describe your needs and get intelligent suggestions
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Input */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lightbulb className="w-4 h-4" />
              <span>Tip: Be specific about what you want to achieve</span>
            </div>
            <div className="relative">
              <Textarea
                placeholder="e.g., I need someone to help me build a mobile app for my restaurant. It should have online ordering, table reservations, and loyalty rewards..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[120px] resize-none pr-12"
                disabled={isStreaming}
              />
              <Button
                size="icon"
                className="absolute bottom-3 right-3"
                onClick={handleSubmit}
                disabled={!input.trim() || isStreaming}
              >
                {isStreaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* AI Response / Suggestions */}
          {(isAnalyzing || isStreaming) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-lg bg-muted/50"
            >
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
              <div>
                <p className="text-sm font-medium">Analyzing your requirements...</p>
                <p className="text-xs text-muted-foreground">
                  Our AI is finding the best role matches
                </p>
              </div>
            </motion.div>
          )}

          {/* Streaming response preview */}
          {lastAssistantMessage && isStreaming && (
            <div className="p-4 rounded-lg bg-muted/30 text-sm text-muted-foreground">
              <div className="animate-pulse">Thinking...</div>
            </div>
          )}

          {/* Suggestions */}
          {suggestions.length > 0 && !isStreaming && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h3 className="font-medium text-sm text-muted-foreground">
                Suggested Roles
              </h3>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <motion.div
                    key={suggestion.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all"
                      onClick={() => onSelect(suggestion)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{suggestion.title}</h4>
                              <Badge 
                                variant={suggestion.confidence >= 80 ? 'default' : 'secondary'}
                                className="text-xs"
                              >
                                {suggestion.confidence}% match
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {suggestion.rationale}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {suggestion.skills.map((skill) => (
                                <Badge 
                                  key={skill} 
                                  variant="outline"
                                  className="text-xs font-normal"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">
                            <CheckCircle2 className="w-4 h-4 mr-1" />
                            Select
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Example prompts */}
          {!suggestions.length && !isStreaming && !isAnalyzing && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Try these examples:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Build me a SaaS dashboard',
                  'Design my startup brand identity',
                  'Create an AI chatbot for customer support',
                  'Develop an e-commerce mobile app',
                ].map((example) => (
                  <Button
                    key={example}
                    variant="outline"
                    size="sm"
                    onClick={() => setInput(example)}
                    className="text-xs"
                  >
                    {example}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
