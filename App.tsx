import React, { useState, useRef, useEffect } from 'react';
import { Message, SendingState, TestCase } from './types';
import { ChatMessage } from './components/ChatMessage';
import { Sidebar } from './components/Sidebar';
import { sendMessageToGemini } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "**Halo! Saya AxleMid AI.**\n\nSaya adalah asisten cerdas yang siap membantu Anda.\n\n🛠️ **Mode Mekanik:** Saya ahli dalam diagnosa sasis kendaraan.\n🌍 **Mode Umum:** Tanyakan apa saja! Saya bisa mencari informasi terkini dari Google.\n\nKetik masalah Anda, gunakan suara, atau upload foto untuk memulai.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<SendingState>(SendingState.IDLE);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // File Upload State
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string } | null>(null);
  
  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Setup Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'id-ID';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev ? prev + ' ' + transcript : transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Browser tidak mendukung pengenalan suara.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Strip the data URL prefix to get raw base64
        const base64Data = base64String.split(',')[1];
        
        setSelectedImage({
          data: base64Data,
          mimeType: file.type
        });
      };
      
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSend = async () => {
    if ((!inputText.trim() && !selectedImage) || status === SendingState.LOADING) return;

    const currentImage = selectedImage; // Capture current state
    const currentText = inputText;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: currentText || (currentImage ? "[Mengirim Foto]" : ""),
      timestamp: new Date(),
      attachment: currentImage || undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setStatus(SendingState.LOADING);

    try {
      // Send text + image to Gemini
      const responseText = await sendMessageToGemini(currentText, currentImage || undefined);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setStatus(SendingState.IDLE);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "**Error:** Maaf, terjadi kesalahan koneksi atau sistem sedang sibuk. Mohon coba lagi.",
        timestamp: new Date()
      }]);
      setStatus(SendingState.ERROR);
    }
  };

  const handleTestCaseSelect = (testCase: TestCase) => {
    const text = `${testCase.vehicle}: ${testCase.description}`;
    setInputText(text);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 overflow-hidden">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        onSelectCase={handleTestCaseSelect} 
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full w-full relative">
        
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-slate-500 hover:text-blue-600 p-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-blue-200 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-slate-800 leading-tight">AxleMid AI</h1>
                <p className="text-xs md:text-sm text-slate-500 font-medium">Asisten Diagnostik & Umum (Google Search)</p>
              </div>
            </div>
          </div>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-4 py-6 md:px-10 md:py-8 bg-slate-50 relative">
           {/* Background Decoration */}
           <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-96 w-96" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
             </svg>
           </div>
           
           <div className="max-w-4xl mx-auto z-10 relative">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {status === SendingState.LOADING && (
              <div className="flex justify-start mb-6 w-full">
                <div className="max-w-[75%] rounded-2xl rounded-bl-none px-5 py-4 bg-white border border-slate-200 shadow-sm flex items-center gap-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="text-sm text-slate-500 font-medium">AxleMid AI sedang berpikir...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            
            {/* Image Preview */}
            {selectedImage && (
              <div className="mb-3 relative inline-block">
                <img 
                  src={`data:${selectedImage.mimeType};base64,${selectedImage.data}`} 
                  alt="Preview" 
                  className="h-20 w-auto rounded-lg border border-slate-300 shadow-sm" 
                />
                <button 
                  onClick={clearImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            )}

            <div className="relative flex gap-2">
              
              {/* File Input */}
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center p-3 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-xl border border-slate-200 transition-colors"
                title="Upload Gambar"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                 </svg>
              </button>

              {/* Text Input */}
              <input
                ref={inputRef}
                type="text"
                className="flex-1 border border-slate-300 rounded-xl px-4 py-3 md:py-4 pr-12 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400 shadow-sm transition-all"
                placeholder="Ketik, gunakan suara, atau upload foto..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={status === SendingState.LOADING}
              />

              {/* Voice Input Button */}
              <button
                onClick={toggleListening}
                className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                  isListening 
                    ? 'bg-red-50 border-red-200 text-red-600 animate-pulse' 
                    : 'text-slate-400 hover:text-blue-600 hover:bg-slate-50 border-slate-200'
                }`}
                title="Tekan untuk bicara"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>

              {/* Send Button */}
              <button
                onClick={handleSend}
                disabled={status === SendingState.LOADING || (!inputText.trim() && !selectedImage)}
                className={`rounded-lg md:rounded-xl px-4 md:px-6 flex items-center justify-center transition-all ${
                  status === SendingState.LOADING || (!inputText.trim() && !selectedImage)
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed md:bg-slate-200'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
                <span className="hidden md:inline font-bold">Kirim</span>
              </button>
            </div>
            
            <div className="text-center mt-2 text-[10px] text-slate-400">
               Didukung oleh Google Gemini AI • AxleMid AI Hybrid System
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;