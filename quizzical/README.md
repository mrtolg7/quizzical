# Quizzical - Quiz Application

A modern React-based quiz application built with Vite that fetches trivia questions from the Open Trivia Database API.

## Overview

Quizzical is an interactive quiz game where users can test their knowledge with randomly shuffled trivia questions and answers. The application provides immediate feedback on correct and incorrect answers.

## Features

- **Dynamic Quiz Questions**: Fetches 5 random trivia questions from the Open Trivia Database API
- **Shuffled Answers**: Answer options are randomly shuffled for each question
- **Interactive UI**: Responsive design with a clean and modern interface
- **Real-time Feedback**: Shows correct/incorrect answers with visual indicators
- **Score Tracking**: Keeps track of user's score throughout the quiz
- **Answer Selection**: Users can select their answers before viewing results

## Technology Stack

- **React** 19.2.0 - UI library
- **Vite** 7.2.4 - Build tool and dev server
- **he** - HTML entity decoder for proper question and answer rendering
- **ESLint** - Code quality and linting
- **JavaScript** - Modern ES6+ syntax

## Project Structure

```
├── src/
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── components/
│   ├── Start.jsx            # Start screen component
│   └── Questions.jsx        # Quiz questions component
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── package.json             # Project dependencies and scripts
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd quizzical
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Check code quality and style:

```bash
npm run lint
```

## How It Works

1. **Start Screen**: Users see the Quizzical welcome screen with a "Start quiz" button
2. **Loading Questions**: Upon clicking start, the app fetches 5 random trivia questions from the API
3. **Answer Selection**: Users click on their chosen answer for each question
4. **Results**: After answering all questions, users see their final score with correct/incorrect answers highlighted
5. **Restart**: Users can start a new quiz by clicking the restart button

## API Integration

The application uses the [Open Trivia Database API](https://opentdb.com/) to fetch trivia questions:
- Endpoint: `https://opentdb.com/api.php?amount=5`
- Returns: 5 random trivia questions with difficulty levels and categories

## Components

### Start Component
- Displays the welcome screen
- Contains the "Start quiz" button to begin the quiz

### Questions Component
- Displays individual quiz questions
- Shows shuffled answer options
- Handles answer selection and display
- Shows visual feedback (correct/incorrect) when results are displayed
- Decodes HTML entities for proper text rendering

### App Component
- Manages application state (questions, score, results visibility)
- Handles API calls to fetch questions
- Manages game flow and state transitions

## Future Enhancements

- [ ] Add difficulty level selection
- [ ] Implement quiz categories selection
- [ ] Add timer for each question
- [ ] Create leaderboard/statistics
- [ ] Add localStorage to persist scores
- [ ] Implement keyboard navigation
- [ ] Add sound effects and animations
- [ ] Support for multiple languages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The application uses Vite's Hot Module Replacement (HMR) for a smooth development experience
- ESLint is configured to maintain code quality standards
- React Compiler is not enabled to avoid impact on development performance

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Contact & Support

For issues, questions, or suggestions, please open an issue on the repository.

---

**Happy Quizzing!** 🎯
