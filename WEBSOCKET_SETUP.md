# WebSocket Setup for Tickets

This document explains how the WebSocket functionality has been implemented for real-time ticket updates.

## Environment Configuration

### Development
Create a `.env.development.local` file with:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_WS_BASE_URL=ws://localhost:8000
VITE_API_TIMEOUT=10000
```

### Production
Create a `.env.production` file with:
```env
VITE_API_BASE_URL=https://your-production-api.com
VITE_WS_BASE_URL=wss://your-production-api.com
VITE_API_TIMEOUT=10000
```

## WebSocket Implementation

### 1. WebSocket Composable (`src/composables/useWebSocket.ts`)
- Manages WebSocket connections with automatic reconnection
- Handles authentication tokens
- Provides connection status and error handling
- Auto-cleanup on component unmount

### 2. API Configuration (`src/config/api.ts`)
- Added WebSocket base URL configuration
- Added WebSocket endpoints configuration
- Environment-based URL management

### 3. TicketsView Integration
- Real-time ticket updates via WebSocket
- Connection status indicator in the UI
- Automatic data refresh on WebSocket messages
- Handles different message types:
  - `tickets_list`: Complete ticket list update
  - `ticket_update`: Individual ticket update
  - `ticket_created`: New ticket notification
  - `ticket_assigned`: Ticket assignment notification

## WebSocket Message Types

The backend should send messages in the following format:

```typescript
interface WebSocketMessage {
  type: string
  data?: any
  message?: string
  tickets?: any[]
}
```

### Supported Message Types:
- `tickets_list`: Updates the entire ticket list
- `ticket_update`: Refreshes the ticket list for individual updates
- `ticket_created`: Refreshes the ticket list when new tickets are created
- `ticket_assigned`: Refreshes the ticket list when tickets are assigned

## Usage

The WebSocket connection is automatically established when the TicketsView component mounts and disconnected when it unmounts. The connection status is displayed in the UI with visual indicators:

- 🟢 **Connected**: WebSocket is active and receiving messages
- 🟡 **Connecting**: WebSocket is attempting to connect
- 🔴 **Disconnected**: WebSocket is not connected

## Backend Requirements

The backend should implement a WebSocket endpoint at `/ws/tickets/` that:
1. Accepts authentication tokens via query parameter
2. Sends real-time updates for ticket changes
3. Handles connection management and cleanup
4. Sends messages in the expected format

Example backend WebSocket URL:
```
ws://localhost:8000/ws/tickets/?token=your_auth_token
```

## Error Handling

- Automatic reconnection on connection loss
- Error logging for debugging
- Graceful fallback to regular API calls if WebSocket fails
- Connection status monitoring
