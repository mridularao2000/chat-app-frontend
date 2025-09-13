// ChatPage.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  AppBar,
  Toolbar,
  List,
  ListItem,
  ListItemText,
  TextField,
  IconButton,
  Avatar,
  Stack,
  Paper,
  Divider,
} from '@mui/material';
// import SendIcon from '@mui/icons-material/Send';

const dummyChannels = ['general', 'random', 'tech'];
const dummyMessages = [
  { id: 1, user: 'Alice', text: 'Hey there!', avatar: '', time: '10:00 AM' },
  { id: 2, user: 'Bob', text: 'Hello!', avatar: '', time: '10:01 AM' },
];

const ChatPage = () => {
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [messages, setMessages] = useState(dummyMessages);
  const [messageInput, setMessageInput] = useState('');
  const { userData } = AppConte

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: 'You',
      text: messageInput,
      avatar: '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  return (
    <Box display="flex" height="100vh">
      {/* Sidebar */}
      <Box width={250} bgcolor="grey.100" p={2} borderRight="1px solid #ddd">
        <Typography variant="h6" mb={2}>Channels</Typography>
        <List>
          {dummyChannels.map(channel => (
            <ListItem
              button
              key={channel}
              selected={channel === selectedChannel}
              onClick={() => setSelectedChannel(channel)}
            >
              <ListItemText primary={`# ${channel}`} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Main Chat Area */}
      <Box flex={1} display="flex" flexDirection="column">
        {/* AppBar */}
        <AppBar position="static" elevation={0}>
          <Toolbar>
            <Typography variant="h6">#{selectedChannel}</Typography>
          </Toolbar>
        </AppBar>

        {/* Message list */}
        <Box flex={1} p={2} overflow="auto">
          <Stack spacing={2}>
            {messages.map((msg) => (
              <Box key={msg.id} display="flex" alignItems="flex-start" gap={2}>
                <Avatar>{msg.user[0]}</Avatar>
                <Paper sx={{ p: 1.5, bgcolor: 'grey.100', maxWidth: '80%' }}>
                  <Typography variant="subtitle2">{msg.user}</Typography>
                  <Typography variant="body2">{msg.text}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {msg.time}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Stack>
        </Box>

        <Divider />

        {/* Message Input */}
        <Box
          component="form"
          onSubmit={handleSendMessage}
          display="flex"
          alignItems="center"
          p={2}
        >
          <TextField
            fullWidth
            placeholder={`Message #${selectedChannel}`}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            size="small"
          />
          <IconButton type="submit" sx={{ ml: 1 }} color="primary">
            {/* <SendIcon /> */}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default ChatPage;