import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { ChatMessage } from '../models/chat-message.model';

export type UserRole = 'USER' | 'ADMIN';

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {

  private readonly askUrl = 'http://localhost:8081/api/chatbot/ask';
  private readonly healthUrl = 'http://localhost:8081/api/chatbot/ask/health';

  private chatMap: Record<UserRole, BehaviorSubject<ChatMessage[]>> = {
    USER: new BehaviorSubject<ChatMessage[]>([]),
    ADMIN: new BehaviorSubject<ChatMessage[]>([])
  };

  constructor(private http: HttpClient) {}

  // ================= MESSAGES =================

  getMessages(role: UserRole): ChatMessage[] {
    return this.chatMap[role].value;
  }

  getMessagesObservable(role: UserRole) {
    return this.chatMap[role].asObservable();
  }

  addBotMessage(text: string, role: UserRole) {
    const messages = [...this.chatMap[role].value];
    messages.push({
      sender: 'BOT',
      text,
      time: new Date()
    });
    this.chatMap[role].next(messages);
  }

  // ================= SEND MESSAGE =================

  sendMessage(
    question: string,
    role: UserRole,
    module: string,      // keep param (UI uses it)
    onDone?: () => void
  ) {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;

    const messages = [...this.chatMap[role].value];

    // USER message
    messages.push({
      sender: 'USER',
      text: cleanQuestion,
      time: new Date()
    });

    // BOT placeholder
    const botMessage: ChatMessage = {
      sender: 'BOT',
      text: 'Typing...',
      time: new Date()
    };
    messages.push(botMessage);
    this.chatMap[role].next(messages);

    // ✅ BACKEND PAYLOAD (EXACT MATCH)
    const payload = {
      question: cleanQuestion,
      role: role, // ✅ MUST BE ADMIN / USER
      email: localStorage.getItem('email') || ''
    };

    this.http.post<{ answer: string }>(this.askUrl, payload).subscribe({
      next: res => {
        botMessage.text = res?.answer || 'Sorry, I could not understand.';
        this.chatMap[role].next([...messages]);
        onDone?.();
      },
      error: err => {
        console.error('Chatbot error:', err);
        botMessage.text = '⚠️ Chatbot service error';
        this.chatMap[role].next([...messages]);
        onDone?.();
      }
    });
  }

  // ================= HEALTH CHECK =================

  checkHealth() {
    return this.http.get(this.healthUrl, {
      responseType: 'text'   // ✅ IMPORTANT
    });
  }

  clearChat(role: UserRole) {
    this.chatMap[role].next([]);
  }
}