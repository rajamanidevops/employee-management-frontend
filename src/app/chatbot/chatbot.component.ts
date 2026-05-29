import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewChecked,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, UserRole } from '../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit, AfterViewChecked {

  userInput = '';
  role: UserRole = 'USER';
  module = 'profile';
  isChatOpen = false;

  userName = '';
  userInitials = '';

  isSending = false;

  @ViewChild('chatBody') chatBody!: ElementRef<HTMLDivElement>;

  constructor(public chatbotService: ChatbotService) {}

 ngOnInit(): void {
  const storedRole = localStorage.getItem('role');
  this.role = storedRole === 'ADMIN' ? 'ADMIN' : 'USER';

  this.userName = localStorage.getItem('username') || 'Employee';
  this.userInitials = this.userName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  // ✅ Show greeting only once
  if (this.chatbotService.getMessages(this.role).length === 0) {
    const greeting =
      this.role === 'ADMIN'
        ? 'Hello Admin! How can I help you today?'
        : 'Hello! 👋 I am your Employee Assistant. How can I help you today?';
    this.chatbotService.addBotMessage(greeting, this.role);
  }

  // 🔥 NEW: check backend health automatically
  this.chatbotService.checkHealth().subscribe({
    next: () => {
      this.chatbotService.addBotMessage(
        '✅ Backend is running. You can start using the app!',
        this.role
      );
    },
    error: () => {
      this.chatbotService.addBotMessage(
        '❌ Backend / DB is not reachable\n\n✔ Start Spring Boot\n✔ Check MySQL\n✔ Check port 8081',
        this.role
      );
    }
  });
}

  toggleChat() {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage() {
    if (!this.userInput.trim() || this.isSending) return;

    this.isSending = true;

    // ✅ Send the exact message to backend
    this.chatbotService.sendMessage(
      this.userInput,
      this.role,
      this.module,
      () => this.isSending = false
    );

    this.userInput = '';
  }

  sendQuick(text: string) {
    if (this.isSending) return;
    this.userInput = text;
    this.sendMessage();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom() {
    if (!this.chatBody) return;
    setTimeout(() => {
      this.chatBody.nativeElement.scroll({
        top: this.chatBody.nativeElement.scrollHeight,
        behavior: 'smooth'
      });
    }, 50);
  }
}