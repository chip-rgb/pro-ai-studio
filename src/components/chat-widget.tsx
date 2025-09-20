import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  error?: boolean;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hi! I'm your AiSolutions assistant. How can I help you with automation today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Generate session ID on component mount
  useEffect(() => {
    const generateSessionId = () => {
      const timestamp = Date.now();
      const randomString = Math.random().toString(36).substring(2, 15);
      return `session_${timestamp}_${randomString}`;
    };
    
    setSessionId(generateSessionId());
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Auto-focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getConversationContext = () => {
    // Get last 3 exchanges for context, exclude welcome message
    const recentMessages = messages.slice(-6).filter(msg => msg.id !== 'welcome');
    return recentMessages.map(msg => 
      `${msg.isBot ? 'Bot' : 'User'}: ${msg.text}`
    ).join('\n');
  };

  const handleSendMessage = async () => {
    if (!message.trim() || message.length > 500) return;

    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const userMessage: Message = {
      id: messageId,
      text: message.trim(),
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = message.trim();
    setMessage("");
    setIsTyping(true);

    try {
      // Production n8n webhook URL
      const webhookUrl = 'https://n8n-ffnv.onrender.com/webhook/chatbot';
      
      const requestBody = {
        message: currentMessage,
        sessionId: sessionId,
        context: getConversationContext(),
        timestamp: new Date().toISOString()
      };

      console.log('Sending request:', requestBody);

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Response data:', data);
      
      if (data.success && data.response) {
        const botResponse: Message = {
          id: `bot_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
          text: data.response,
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error(data.error || 'Invalid response format');
      }

    } catch (error) {
      console.error('Chat error:', error);
      
      // Determine specific error message
      let errorMessage = "Sorry, I'm having trouble connecting. Please try again or contact us directly.";
      
      if (error instanceof Error) {
        if (error.message.includes('400')) {
          errorMessage = "There was an issue with the request. Please try again.";
        } else if (error.message.includes('CORS')) {
          errorMessage = "Connection blocked by security policy. Please contact support.";
        } else if (error.message.includes('fetch')) {
          errorMessage = "Unable to connect to chat service. Please check your connection.";
        }
      }
      
      // Add error message to chat
      const errorMessageObj: Message = {
        id: `error_${Date.now()}`,
        text: errorMessage,
        isBot: true,
        timestamp: new Date(),
        error: true
      };
      setMessages(prev => [...prev, errorMessageObj]);

      toast({
        title: "Connection Error",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-15 h-15 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          size="icon"
          aria-label="Open chat assistant"
        >
          <MessageCircle className="w-7 h-7" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`bg-card/90 backdrop-blur-md border border-border/50 rounded-xl shadow-2xl transition-all duration-300 ${
        isMinimized ? 'h-14' : 'h-[500px] w-[350px] md:w-80'
      } ${window.innerWidth < 768 ? 'fixed inset-4 w-auto h-auto' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-t-xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-base">AiSolutions Assistant</h3>
              <p className="text-xs opacity-90">Online • Powered by AI</p>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20 transition-colors"
              onClick={() => setIsMinimized(!isMinimized)}
              aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20 transition-colors"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[380px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm shadow-sm transition-all duration-200 ${
                      msg.error
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : msg.isBot
                        ? 'bg-gray-100 text-gray-800 rounded-bl-md'
                        : 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-br-md'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <p className={`text-xs mt-1 opacity-70 ${msg.isBot ? 'text-gray-500' : 'text-white/70'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-xs text-gray-500">Assistant is typing...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/20 bg-card/50 rounded-b-xl">
              <div className="flex space-x-3">
                <Input
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message... (max 500 chars)"
                  className="flex-1 text-sm border-border/30 focus:border-purple-500 transition-colors"
                  maxLength={500}
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!message.trim() || isTyping || message.length > 500}
                  size="icon"
                  className="bg-gradient-to-br from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-md"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-muted-foreground">
                  Powered by AI • Secure & Private
                </p>
                <p className="text-xs text-muted-foreground">
                  {message.length}/500
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ChatWidget;
