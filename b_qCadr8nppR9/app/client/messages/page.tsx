'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Send, 
  Paperclip, 
  MoreVertical,
  Phone,
  Video,
  Image as ImageIcon,
  File,
  Smile,
  Check,
  CheckCheck,
  Circle,
  Loader2
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Textarea } from '@/components/ui/textarea'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const mockConversations = [
  {
    id: '1',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Product Designer',
    lastMessage: 'I\'ve uploaded the latest mockups for your review.',
    timestamp: '2 min ago',
    unread: 2,
    online: true,
    project: 'E-Commerce Platform',
  },
  {
    id: '2',
    name: 'Maya Johnson',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    role: 'Full-Stack Developer',
    lastMessage: 'The API integration is complete. Ready for testing.',
    timestamp: '1 hour ago',
    unread: 0,
    online: true,
    project: 'Mobile App',
  },
  {
    id: '3',
    name: 'Jordan Lee',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Backend Developer',
    lastMessage: 'Let me know if you need any changes to the database schema.',
    timestamp: 'Yesterday',
    unread: 0,
    online: false,
    project: 'API Integration',
  },
  {
    id: '4',
    name: 'Sam Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'UI Designer',
    lastMessage: 'Thanks for the feedback! I\'ll make those adjustments.',
    timestamp: '2 days ago',
    unread: 0,
    online: false,
    project: 'Brand Identity',
  },
]

const mockMessages = [
  {
    id: '1',
    senderId: 'other',
    content: 'Hi! I\'ve started working on the homepage design. Here\'s my initial concept.',
    timestamp: '10:30 AM',
    status: 'read',
  },
  {
    id: '2',
    senderId: 'other',
    content: 'I focused on creating a clean, modern look that aligns with your brand guidelines.',
    timestamp: '10:31 AM',
    status: 'read',
    attachment: { type: 'image', name: 'homepage-v1.png' },
  },
  {
    id: '3',
    senderId: 'me',
    content: 'This looks great! I love the hero section. Can we make the CTA button more prominent?',
    timestamp: '10:45 AM',
    status: 'read',
  },
  {
    id: '4',
    senderId: 'other',
    content: 'Absolutely! I\'ll increase the size and add a subtle animation to draw more attention.',
    timestamp: '10:48 AM',
    status: 'read',
  },
  {
    id: '5',
    senderId: 'me',
    content: 'Perfect. Also, can we explore a darker color scheme option?',
    timestamp: '11:00 AM',
    status: 'read',
  },
  {
    id: '6',
    senderId: 'other',
    content: 'Sure! I\'ve uploaded the latest mockups for your review.',
    timestamp: '2:30 PM',
    status: 'delivered',
    attachment: { type: 'file', name: 'mockups-v2.zip' },
  },
]

export default function ClientMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [messageInput, setMessageInput] = useState('')
  const [messages, setMessages] = useState(mockMessages)
  const [isSending, setIsSending] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!messageInput.trim()) return
    
    setIsSending(true)
    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'me',
      content: messageInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'delivered' as const,
    }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setMessages(prev => [...prev, newMessage])
    setMessageInput('')
    setIsSending(false)
    
    // Simulate response after a short delay
    setTimeout(() => {
      const responseMessage = {
        id: `msg-${Date.now() + 1}`,
        senderId: 'other',
        content: 'Thanks for your message! I\'ll get back to you shortly.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered' as const,
      }
      setMessages(prev => [...prev, responseMessage])
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const filteredConversations = mockConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.project.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader 
        title="Messages" 
        subtitle="Communicate with your team"
        userRole="client"
      />

      <main className="flex-1 overflow-hidden">
        <div className="h-full flex">
          {/* Conversations List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 border-r flex flex-col bg-card"
          >
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-2">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={cn(
                      'w-full p-3 rounded-lg text-left transition-colors mb-1',
                      selectedConversation.id === conv.id
                        ? 'bg-primary/10'
                        : 'hover:bg-muted/50'
                    )}
                  >
                    <div className="flex gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conv.avatar} />
                          <AvatarFallback>{conv.name[0]}</AvatarFallback>
                        </Avatar>
                        {conv.online && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm truncate">{conv.name}</p>
                          <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{conv.project}</p>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                          {conv.lastMessage}
                        </p>
                      </div>
                      {conv.unread > 0 && (
                        <Badge className="h-5 min-w-5 p-0 flex items-center justify-center text-xs">
                          {conv.unread}
                        </Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </motion.div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="h-16 border-b flex items-center justify-between px-6 bg-card">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.avatar} />
                    <AvatarFallback>{selectedConversation.name[0]}</AvatarFallback>
                  </Avatar>
                  {selectedConversation.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{selectedConversation.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedConversation.online ? 'Online' : 'Offline'} • {selectedConversation.project}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toast.info('Profile view coming soon')}>View Profile</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info('Project view coming soon')}>View Project</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.success('Notifications muted')}>Mute Notifications</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive" onClick={() => toast.success('User blocked')}>Block User</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6" ref={scrollRef}>
              <div className="space-y-4 max-w-3xl mx-auto">
                <AnimatePresence mode="popLayout">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      'flex',
                      message.senderId === 'me' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-md px-4 py-2 rounded-2xl',
                        message.senderId === 'me'
                          ? 'bg-primary text-primary-foreground rounded-br-md'
                          : 'bg-muted rounded-bl-md'
                      )}
                    >
                      <p className="text-sm">{message.content}</p>
                      {message.attachment && (
                        <div className={cn(
                          'mt-2 p-2 rounded-lg flex items-center gap-2',
                          message.senderId === 'me' ? 'bg-white/10' : 'bg-background'
                        )}>
                          {message.attachment.type === 'image' ? (
                            <ImageIcon className="h-4 w-4" />
                          ) : (
                            <File className="h-4 w-4" />
                          )}
                          <span className="text-xs truncate">{message.attachment.name}</span>
                        </div>
                      )}
                      <div className={cn(
                        'flex items-center gap-1 mt-1',
                        message.senderId === 'me' ? 'justify-end' : 'justify-start'
                      )}>
                        <span className="text-xs opacity-70">{message.timestamp}</span>
                        {message.senderId === 'me' && (
                          message.status === 'read' ? (
                            <CheckCheck className="h-3 w-3" />
                          ) : (
                            <Check className="h-3 w-3" />
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t bg-card">
              <div className="flex items-end gap-2 max-w-3xl mx-auto">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1 relative">
                  <Textarea
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="min-h-[44px] max-h-32 resize-none pr-10"
                    rows={1}
                  />
                  <Button variant="ghost" size="icon" className="absolute right-1 bottom-1">
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
                <Button 
                  size="icon" 
                  className="shrink-0"
                  onClick={handleSendMessage}
                  disabled={isSending || !messageInput.trim()}
                >
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
