import { MarketTicker } from '../types';

type MessageHandler = (data: any) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string = 'ws://localhost:8000/ws/market';
  private listeners: MessageHandler[] = [];
  private isConnected: boolean = false;
  private reconnectInterval: number = 5000;

  constructor() {
    // Auto-connect on init
    this.connect();
  }

  connect() {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('[WS] Connected to Market Data Feed');
        this.isConnected = true;
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.notifyListeners(data);
        } catch (e) {
          console.error('[WS] Parse error', e);
        }
      };

      this.ws.onclose = () => {
        console.log('[WS] Disconnected. Reconnecting in 5s...');
        this.isConnected = false;
        setTimeout(() => this.connect(), this.reconnectInterval);
      };

      this.ws.onerror = (err) => {
        // Silent error as we expect this to fail in preview mode
        this.isConnected = false;
      };

    } catch (e) {
      console.log('[WS] Connection failed, using simulation mode.');
    }
  }

  subscribe(callback: MessageHandler) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private notifyListeners(data: any) {
    this.listeners.forEach(cb => cb(data));
  }

  getStatus() {
    return this.isConnected ? 'LIVE' : 'SIMULATION';
  }
}

export const wsService = new WebSocketService();