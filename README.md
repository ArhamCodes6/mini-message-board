# Mini Messageboard

A simple messageboard application built with Express.js and EJS templating engine. Users can post messages and view all messages in a clean, responsive interface.

## Features

- ✍️ Post new messages with your name
- 📝 View all messages on the homepage
- 👀 View individual message details
- 📱 Responsive design for mobile and desktop
- 🎨 Modern, clean user interface
- ⚡ Fast and lightweight

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **EJS** - Templating engine
- **CSS3** - Styling with modern flexbox/grid layouts
- **HTML5** - Semantic markup

## Project Structure

```
mini-messageboard/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── routes/
│   └── index.js          # Route handlers
├── views/
│   ├── index.ejs         # Homepage template
│   ├── form.ejs          # New message form
│   ├── message.ejs       # Individual message view
│   └── error.ejs         # Error page template
├── public/
│   └── stylesheets/
│       └── style.css     # Application styles
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd mini-messageboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Usage

### Viewing Messages
- Visit the homepage to see all posted messages
- Each message shows the author, content, and timestamp
- Click "Open Message" to view full message details

### Posting Messages
- Click the "New Message" button or visit `/new`
- Fill in your name and message content
- Click "Post Message" to submit

### Routes

- `GET /` - Homepage displaying all messages
- `GET /new` - New message form
- `POST /new` - Handle form submission
- `GET /message/:id` - View individual message details

## Features in Detail

### Message Display
- Messages are displayed in chronological order
- Each message card shows author, content preview, and timestamp
- Hover effects and smooth transitions for better UX

### Form Validation
- Required fields for name and message
- Character limit (500 characters for messages, 50 for names)
- Real-time character counter

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons and navigation

### Message Details
- Individual page for each message
- Full message content display
- Time ago calculation
- Breadcrumb navigation

## Development

### Adding New Features

1. **New Routes**: Add routes in `routes/index.js`
2. **New Templates**: Create EJS files in the `views/` directory
3. **Styling**: Update `public/stylesheets/style.css`
4. **Static Assets**: Add to `public/` directory

### Environment Variables

Create a `.env` file for configuration:
```env
PORT=3000
NODE_ENV=development
```

## Deployment

### Prerequisites for Deployment
- Node.js runtime on the server
- Process manager (PM2 recommended for production)

### Environment Setup
```bash
# Production dependencies only
npm install --production

# Set environment
export NODE_ENV=production

# Start the application
npm start
```

### Popular Deployment Platforms
- **Heroku**: Deploy with git push
- **Railway**: Connect GitHub repository
- **Vercel**: Serverless deployment
- **DigitalOcean**: Traditional VPS hosting

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Built as part of The Odin Project curriculum - Express.js lessons.

## Acknowledgments

- The Odin Project for the excellent curriculum
- Express.js team for the fantastic web framework
- EJS team for the templating engine