type FireworkTriggerMessage = {
  type: 'firework.trigger';
  data: {
    fireworkId: string;
  };
};

function getDefaultWsUrl(): string {
  if (typeof window === 'undefined') return 'ws://localhost:3001/ws';

  const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
  return `${protocol}://${window.location.host}/ws`;
}

let ws: WebSocket | null = null;
let queue: string[] = [];

function getWsUrl(): string {
  return import.meta.env.VITE_WS_URL || getDefaultWsUrl();
}

function ensureWebSocket(): WebSocket {
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    return ws;
  }

  ws = new WebSocket(getWsUrl());

  ws.addEventListener('open', () => {
    const pending = queue;
    queue = [];
    for (const message of pending) {
      ws?.send(message);
    }
  });

  ws.addEventListener('close', () => {
    ws = null;
  });

  ws.addEventListener('error', () => {
    // 静默失败：不影响用户体验（本项目只负责发送）
  });

  return ws;
}

export function publishFireworkTrigger(fireworkId: string) {
  const trimmed = String(fireworkId).trim();
  if (!trimmed) return;

  const message: FireworkTriggerMessage = {
    type: 'firework.trigger',
    data: { fireworkId: trimmed }
  };

  const serialized = JSON.stringify(message);

  const socket = ensureWebSocket();
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(serialized);
    return;
  }

  queue.push(serialized);
}
