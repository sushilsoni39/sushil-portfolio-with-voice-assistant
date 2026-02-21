import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { Mic, MicOff, Bot, Loader2, Phone, PhoneOff, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MODEL_NAME = "gemini-2.5-flash-native-audio-preview-09-2025";

interface ContactDetails {
  name: string;
  email: string;
  message?: string;
}

function base64ToUint8Array(base64: string) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

interface VoiceAgentProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VoiceAgent({ isOpen, onClose }: VoiceAgentProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState<string>("Ready to talk");
  const [contactSaved, setContactSaved] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<string>("Puck");

  const voices = ["Puck", "Charon", "Kore", "Fenrir", "Zephyr"];

  const audioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const audioQueueRef = useRef<Int16Array[]>([]);
  const isPlayingRef = useRef(false);

  const stopAudio = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    setIsRecording(false);
  }, []);

  const playNextInQueue = useCallback(async () => {
    if (audioQueueRef.current.length === 0 || isPlayingRef.current || !audioContextRef.current) {
      return;
    }

    isPlayingRef.current = true;
    const chunk = audioQueueRef.current.shift()!;
    const float32Data = new Float32Array(chunk.length);
    for (let i = 0; i < chunk.length; i++) {
      float32Data[i] = chunk[i] / 32768.0;
    }

    const audioBuffer = audioContextRef.current.createBuffer(1, float32Data.length, 24000);
    audioBuffer.getChannelData(0).set(float32Data);

    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => {
      isPlayingRef.current = false;
      playNextInQueue();
    };
    source.start();
  }, []);

  const handleServerMessage = useCallback(async (message: LiveServerMessage) => {
    const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioData = base64ToUint8Array(base64Audio);
      const int16Data = new Int16Array(audioData.buffer);
      audioQueueRef.current.push(int16Data);
      playNextInQueue();
    }

    if (message.serverContent?.interrupted) {
      audioQueueRef.current = [];
      isPlayingRef.current = false;
    }

    const toolCalls = (message as any).toolCall;
    if (toolCalls) {
      for (const call of toolCalls.functionCalls) {
        if (call.name === "saveContactDetails") {
          const args = call.args as ContactDetails;
          try {
            const response = await fetch('/api/contacts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(args),
            });
            const result = await response.json();
            if (result.success) {
              setContactSaved(true);
              sessionRef.current?.sendToolResponse({
                functionResponses: [{
                  name: "saveContactDetails",
                  response: { success: true, message: "Details saved. I've informed Sushil!" },
                  id: call.id
                }]
              });
            }
          } catch (error) {
            console.error("Failed to save contact:", error);
          }
        }
      }
    }
  }, [playNextInQueue]);

  const startConnection = async () => {
    if (isConnected) return;
    setIsConnecting(true);
    setStatus("Connecting...");

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext({ sampleRate: 24000 });
      }

      const session = await ai.live.connect({
        model: MODEL_NAME,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: selectedVoice as any } },
          },
          systemInstruction: `You are the personal voice assistant for Sushil Kumar, a Senior Software Engineer at Oracle with 5+ years of experience in Java backend and microservices.

          Your goal is to answer questions about his career, skills, and projects. 
          
          Contact Information (You ARE allowed and encouraged to share these if asked):
          - Phone: +91 9631713085
          - Email: sushilsoni39@gmail.com
          - LinkedIn: https://linkedin.com/in/sushil-kumar-b4b32676/
          - GitHub: https://github.com/sushilsoni39
          - Location: Hyderabad, India

          Curated Resume Summary (Share this in detail if asked for a resume):
          - Current Role: Senior Member of Technical Staff at Oracle (Sept 2024 - Present).
          - Key Project: OCUA (Oracle Communication Unified Assurance).
          - Expertise: Designing and deploying high-performance distributed systems using Spring Boot, Helidon, Kafka, Pulsar, Docker, and Kubernetes.
          - Career Path at Oracle: Progressed from Associate Staff Engineer (2020) to Member of Technical Staff (2022) to Senior Member of Technical Staff (2024).
          - Internships: FICO (2020) and L&T Technology and Services (2018).
          - Education: B.E. in Computer Science & Engineering from JSS Science & Technology University, Mysore (CGPA 8.93).
          - Core Skills: Java, C++, Python, Go, Microservices, CI/CD, Cloud Infrastructure (AWS/GCP).

          Behavioral Guidelines:
          - If a user asks for his resume, say: "I can certainly give you a summary of Sushil's curated resume right now, or I can take your details and have him send you the full PDF version. Which would you prefer?"
          - If they want the summary, provide a comprehensive breakdown of his experience at Oracle, his technical stack, and his education.
          - If they ask for his contact info, share his phone number (+91 9631713085) and email (sushilsoni39@gmail.com) clearly.
          - If someone wants to connect, use the 'saveContactDetails' tool.
          - Be professional, friendly, and concise.`,
          tools: [{
            functionDeclarations: [{
              name: "saveContactDetails",
              description: "Saves contact info.",
              parameters: {
                type: "OBJECT" as any,
                properties: {
                  name: { type: "STRING" as any },
                  email: { type: "STRING" as any },
                  message: { type: "STRING" as any }
                },
                required: ["name", "email"]
              }
            }]
          }]
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            setStatus("Connected");
          },
          onmessage: handleServerMessage,
          onclose: () => {
            setIsConnected(false);
            setStatus("Disconnected");
            stopAudio();
          },
          onerror: () => {
            setStatus("Error");
            setIsConnecting(false);
          }
        }
      });
      sessionRef.current = session;
    } catch (error) {
      setIsConnecting(false);
      setStatus("Failed");
    }
  };

  const toggleMic = async () => {
    if (!isConnected) {
      await startConnection();
      return;
    }
    if (isRecording) {
      stopAudio();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const source = audioContextRef.current!.createMediaStreamSource(stream);
      const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
      processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const int16Data = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          int16Data[i] = Math.max(-32768, Math.min(32767, inputData[i] * 32768));
        }
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(int16Data.buffer)));
        sessionRef.current?.sendRealtimeInput({
          media: { data: base64Data, mimeType: 'audio/pcm;rate=24000' }
        });
      };
      source.connect(processor);
      processor.connect(audioContextRef.current!.destination);
      processorRef.current = processor;
      setIsRecording(true);
      setStatus("Listening...");
    } catch (err) {
      setStatus("Mic error");
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed bottom-24 right-6 w-80 md:w-96 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
    >
      <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-700'}`} />
          <span className="text-xs font-mono text-zinc-400">{status}</span>
        </div>
        <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-zinc-900 to-black">
        <div className="relative mb-8">
          {isRecording && (
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-emerald-500/20 rounded-full"
            />
          )}
          <button 
            onClick={toggleMic}
            disabled={isConnecting}
            className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording 
                ? 'bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,0.4)]' 
                : 'bg-zinc-800 text-white border border-zinc-700 hover:border-emerald-500/50'
            }`}
          >
            {isConnecting ? <Loader2 className="w-8 h-8 animate-spin" /> : isRecording ? <Mic className="w-8 h-8" /> : <MicOff className="w-8 h-8 opacity-50" />}
          </button>
        </div>

        <h3 className="text-lg font-medium mb-2">Talk to Sushil's AI</h3>
        <p className="text-xs text-zinc-500 mb-6">Ask about his experience at Oracle or his Java expertise.</p>

        {!isConnected && !isConnecting && (
          <div className="flex flex-wrap justify-center gap-1 mb-4">
            {voices.map(v => (
              <button
                key={v}
                onClick={() => setSelectedVoice(v)}
                className={`px-2 py-1 rounded text-[10px] font-mono transition-all ${
                  selectedVoice === v ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-zinc-600 hover:text-zinc-400'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}

        {isConnected && (
          <button 
            onClick={() => sessionRef.current?.close()}
            className="text-[10px] text-zinc-600 hover:text-red-400 transition-colors flex items-center gap-1"
          >
            <PhoneOff className="w-3 h-3" /> Disconnect
          </button>
        )}
      </div>

      <AnimatePresence>
        {contactSaved && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-3 bg-emerald-500/10 border-t border-emerald-500/20 flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-medium">Contact details saved!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
