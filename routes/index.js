const express = require('express');
const router = express.Router();

// Sample messages array
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

// Index route - display all messages
router.get('/', (req, res) => {
  res.render('index', { 
    title: 'Mini Messageboard', 
    messages: messages 
  });
});

// New message form route
router.get('/new', (req, res) => {
  res.render('form', { 
    title: 'New Message' 
  });
});

// Handle form submission
router.post('/new', (req, res) => {
  const { messageText, messageUser } = req.body;
  
  // Add new message to the array
  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date()
  });

  // Redirect back to index page
  res.redirect('/');
});

// Individual message route
router.get('/message/:id', (req, res) => {
  const messageId = parseInt(req.params.id);
  const message = messages[messageId];
  
  if (message) {
    res.render('message', {
      title: 'Message Details',
      message: message,
      messageId: messageId
    });
  } else {
    res.status(404).render('error', {
      title: 'Message Not Found',
      error: 'The message you are looking for does not exist.'
    });
  }
});

module.exports = router;