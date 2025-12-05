# Chat Message Integration Guide

## Overview
This guide explains how the ChatView.vue component integrates with the Django backend to save chat messages in the database.

## Setup Instructions

### 1. Environment Configuration

Create a `.env.local` file in the root of the Vue project with the following variables:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_TIMEOUT=10000
VITE_WS_BASE_URL=ws://localhost:8000
```

**For Production:**
```env
VITE_API_BASE_URL=https://your-api-domain.com
VITE_WS_BASE_URL=wss://your-api-domain.com
```

### 2. Django Backend Requirements

The backend must have:

- **Model**: `ChatMessage` with fields: `session`, `direction`, `message`, `sender`, `payload`, `provider_message_id`, `intent`, `entities`, `related_ticket`, `created_at`, `updated_at`
- **Serializer**: `ChatMessageSerializer` that handles the above fields
- **ViewSet**: `ChatMessageViewSet` registered at `/api/mensajes-chat/`
- **Model**: `ChatSession` with proper foreign key relationships
- **ViewSet**: `ChatSessionViewSet` registered at `/api/sesiones-chat/`
- **CORS**: Configured to allow requests from your Vue frontend

### 3. Chat Message Flow

#### When a user sends a message:

1. **Message Creation**: User types in the input field and presses Enter or clicks the send button
2. **Session Check**: ChatView verifies if a chat session exists for the current thread
3. **Session Creation** (if needed):
   - A new `ChatSession` is created with:
     - Platform: 1 (default, adjust if needed)
     - External Session ID: `thread_{threadId}`
     - Extra metadata: thread name and initials
4. **Message Saving**:
   - The message is sent to `/api/mensajes-chat/` endpoint
   - Direction: `out` (outgoing message)
   - Sender: `ME` (or current user identification)
5. **UI Update**: Message appears in the chat UI with timestamp
6. **Error Handling**: Any errors are displayed in an error message above the composer

### 4. API Endpoints Used

#### Create Chat Session
```
POST /api/sesiones-chat/
Body: {
  "platform": 1,
  "external_session_id": "thread_1",
  "extra": {
    "threadName": "Mary Schneider",
    "threadInitials": "MS"
  }
}
Response: ChatSession object with ID
```

#### Create Chat Message
```
POST /api/mensajes-chat/
Body: {
  "session": "session-uuid",
  "direction": "out",
  "message": "Hello, how are you?",
  "sender": "ME"
}
Response: ChatMessage object with ID and timestamps
```

### 5. Current Limitations

⚠️ **Important Notes**:

1. **Threading**: Each thread needs to be linked to a ChatSession
2. **User Association**: Messages are not yet linked to authenticated users (using generic "ME")
3. **Platform ID**: Currently hardcoded to 1 - adjust based on your ChatPlatform configuration
4. **Session Persistence**: Sessions are created on-demand; consider pre-creating them or using existing sessions

### 6. Future Enhancements

- [ ] Link messages to authenticated users
- [ ] Load existing message history for threads
- [ ] Implement real-time message updates via WebSocket
- [ ] Add message editing/deletion
- [ ] Add rich message support (images, attachments)
- [ ] Implement message search
- [ ] Add typing indicators

### 7. Database Migrations

Ensure you've run all migrations:

```bash
python manage.py migrate
```

### 8. Testing the Integration

1. **Start the backend**:
   ```bash
   python manage.py runserver
   ```

2. **Start the Vue frontend**:
   ```bash
   npm run dev
   ```

3. **Test sending a message**:
   - Navigate to ChatView
   - Select a thread
   - Type a message and press Enter or click Send
   - Check browser console for any errors
   - Verify the message appears in the chat
   - Check the database to confirm it was saved

4. **Check the database**:
   ```sql
   SELECT * FROM chat_message ORDER BY created_at DESC LIMIT 5;
   SELECT * FROM chat_session ORDER BY created_at DESC LIMIT 5;
   ```

### 9. Troubleshooting

#### Messages not saving?
- [ ] Check browser console for error messages
- [ ] Verify API_BASE_URL is correct in environment variables
- [ ] Ensure Django backend is running
- [ ] Check Django logs for API errors
- [ ] Verify authentication token is being sent

#### CORS errors?
- [ ] Check `CORS_ALLOWED_ORIGINS` in Django settings
- [ ] Verify the frontend URL matches exactly (including port)

#### Session not being created?
- [ ] Verify `ChatPlatform` with ID 1 exists in the database
- [ ] Check if the create endpoint is working via Postman/curl

#### Cannot see messages in DB?
- [ ] Confirm database migrations ran successfully
- [ ] Verify the correct database is being used
- [ ] Check if there are any database errors in Django logs

## File Changes Made

### Backend
- `tickets/serializers.py`: Updated `ChatMessageSerializer` to use `message` field instead of `text` and added `sender` field

### Frontend
- `src/services/chat-message.ts`: 
  - Updated endpoint from `/chat-messages` to `/mensajes-chat`
  - Updated interface to use `message` instead of `text`
  - Added `sender` field
  
- `src/services/chat-session.ts`:
  - Updated endpoint from `/chat-sessions` to `/sesiones-chat`

- `src/views/ChatView.vue`:
  - Imported chat services
  - Added loading and error state management
  - Updated `send()` function to save messages via API
  - Updated `selectThread()` to create chat sessions
  - Added UI feedback for loading and errors
  - Added disabled states during loading

## API Response Example

### Save Message Response
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "session": "550e8400-e29b-41d4-a716-446655440001",
  "session_platform": "WhatsApp",
  "direction": "out",
  "message": "Hello, how are you?",
  "payload": null,
  "provider_message_id": "",
  "intent": "",
  "entities": {},
  "related_ticket": null,
  "sender": "ME",
  "created_at": "2024-11-30T10:30:45.123Z",
  "updated_at": "2024-11-30T10:30:45.123Z"
}
```

