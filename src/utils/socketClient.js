// src/utils/socketClient.js
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

let stompClient = null;

export const connectSocket = (onMessageReceived) => {
  const socket = new SockJS('http://localhost:8080/ws'); // ✅ Same as backend

  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,
    onConnect: () => {
      console.log('✅ STOMP Connected');

      // subscribe to private queue
      stompClient.subscribe('/user/queue/messages', (message) => {
        console.log('📩 Message received:', message.body);
        onMessageReceived(JSON.parse(message.body));
      });
    },
    onStompError: (frame) => {
      console.error('❌ STOMP error:', frame.headers['message']);
    }
  });

  stompClient.activate();
};

export const sendMessage = (message) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({
      destination: '/app/chat.send',
      body: JSON.stringify(message),
    });
  } else {
    console.warn('⚠️ Cannot send, STOMP not connected');
  }
};
