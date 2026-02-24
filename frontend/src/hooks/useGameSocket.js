import { useRef, useCallback, useEffect } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client/dist/sockjs';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws';

export default function useGameSocket({
  onRoomCreated,
  onRoomJoined,
  onGameState,
  onError,
  onDisconnected,
}) {
  const clientRef = useRef(null);
  const connectedRef = useRef(false);
  const subscriptionsRef = useRef([]);

  const connect = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (connectedRef.current) {
        resolve();
        return;
      }

      const client = new Client({
        webSocketFactory: () => new SockJS(WS_URL),
        reconnectDelay: 5000,
        heartbeatIncoming: 10000,
        heartbeatOutgoing: 10000,
        debug: (str) => {
          if (import.meta.env.DEV) console.log('[STOMP]', str);
        },
        onConnect: () => {
          connectedRef.current = true;

          const subs = [
            client.subscribe('/user/queue/room-created', (msg) => {
              const data = JSON.parse(msg.body);
              onRoomCreated?.(data);
            }),
            client.subscribe('/user/queue/room-joined', (msg) => {
              const data = JSON.parse(msg.body);
              onRoomJoined?.(data);
            }),
            client.subscribe('/user/queue/game-state', (msg) => {
              const data = JSON.parse(msg.body);
              onGameState?.(data);
            }),
            client.subscribe('/user/queue/error', (msg) => {
              const data = JSON.parse(msg.body);
              onError?.(data);
            }),
            client.subscribe('/user/queue/player-disconnected', (msg) => {
              const data = JSON.parse(msg.body);
              onDisconnected?.(data);
            }),
          ];

          subscriptionsRef.current = subs;
          resolve();
        },
        onStompError: (frame) => {
          console.error('[STOMP Error]', frame);
          reject(new Error(frame.headers?.message || 'Connection failed'));
        },
        onWebSocketClose: () => {
          connectedRef.current = false;
        },
      });

      clientRef.current = client;
      client.activate();
    });
  }, [onRoomCreated, onRoomJoined, onGameState, onError, onDisconnected]);

  const disconnect = useCallback(() => {
    subscriptionsRef.current.forEach(sub => sub.unsubscribe());
    subscriptionsRef.current = [];
    if (clientRef.current) {
      clientRef.current.deactivate();
      clientRef.current = null;
    }
    connectedRef.current = false;
  }, []);

  const createRoom = useCallback((playerName) => {
    if (!clientRef.current || !connectedRef.current) return;
    clientRef.current.publish({
      destination: '/app/create-room',
      body: JSON.stringify({ playerName }),
    });
  }, []);

  const joinRoom = useCallback((roomId, playerName) => {
    if (!clientRef.current || !connectedRef.current) return;
    clientRef.current.publish({
      destination: '/app/join-room',
      body: JSON.stringify({ roomId, playerName }),
    });
  }, []);

  const sendAction = useCallback((roomId, action, amount) => {
    if (!clientRef.current || !connectedRef.current) return;
    clientRef.current.publish({
      destination: '/app/game-action',
      body: JSON.stringify({ roomId, action, amount }),
    });
  }, []);

  useEffect(() => {
    return () => disconnect();
  }, [disconnect]);

  return { connect, disconnect, createRoom, joinRoom, sendAction };
}
