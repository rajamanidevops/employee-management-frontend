export interface ChatMessage {
  sender: 'USER' | 'BOT';
  text: string;
  time: Date;   // ✅ ADD THIS
}