News App
A modern, responsive news application built with React and Material-UI that fetches and displays news articles from NewsAPI.
Features

Category Filtering: Browse news by categories (General, Business, Entertainment, Health, Science, Sports, Technology)
Search Functionality: Search for specific news articles with debounced input
Pagination: Navigate through articles with Previous/Next buttons (6 articles per page)
Caching: Implements 10-minute cache to reduce API calls
Loading States: Skeleton loading animations for better UX
Responsive Design: Works seamlessly on desktop and mobile devices
Error Handling: Graceful error messages when articles can't be fetched


🔗 **[Live Demo](https://m-news-app.netlify.app/)**


Tech Stack

React (with Hooks: useState, useEffect, useCallback, useMemo)
Material-UI (MUI) - UI component library
NewsAPI - News data source
Vite - Build tool

Prerequisites
Before running this project, you need:

Node.js (v14 or higher)
npm or yarn
NewsAPI Key (get one free at newsapi.org)

Installation

Clone the repository:

bashgit clone <your-repo-url>
cd news-app

Install dependencies:

bashnpm install

Create a .env file in the root directory:

envVITE_NEWS_API_KEY=your_api_key_here

Start the development server:

bashnpm run dev
Project Structure
src/
├── components/
│ ├── NewsHeader.jsx # App bar with search and category selector
│ ├── NewsFeed.jsx # Main feed container
│ ├── NewsCards.jsx # Individual article cards
│ ├── LoadingArticle.jsx # Skeleton loading component
│ └── StyledCard.jsx # Styled Card wrapper
├── App.jsx # Main application component
├── App.css # Application styles
└── main.jsx # Entry point
Components Overview
App.jsx
Main application component that manages:

State for articles, pagination, search query, and category
API calls to NewsAPI
Caching logic
Pagination logic

NewsHeader.jsx
Navigation bar featuring:

App title
Category dropdown selector
Search input with debouncing (500ms delay)

NewsFeed.jsx
Displays:

Loading skeletons during data fetch
Total article count
Grid of article cards
"No articles found" message when applicable

NewsCards.jsx
Renders individual article cards with:

Author name
Article title
Source name
Description
"Read More" link to original article

LoadingArticle.jsx
Skeleton placeholder shown during loading state
Key Features Implementation
Caching
The app caches API responses for 10 minutes to minimize redundant API calls:
javascriptcache[cacheKey] = { data: allArticles, timestamp: now };
Debounced Search
Search input waits 500ms after user stops typing before triggering API call
Pagination
Displays 6 articles per page with Previous/Next navigation
Abort Controller
Implements request cancellation when component unmounts or dependencies change
API Integration
The app uses NewsAPI's top-headlines endpoint:
https://newsapi.org/v2/top-headlines?country=us&category={category}&apiKey={key}
With optional search query parameter:
&q={searchTerm}
Available Scripts

npm run dev - Start development server
npm run build - Build for production
npm run preview - Preview production build

Environment Variables
VariableDescriptionVITE_NEWS_API_KEYYour NewsAPI key (required)
Browser Support

Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

Limitations

NewsAPI free tier limits: 100 requests per day
Only shows US news articles
Maximum 100 articles per request from NewsAPI

Future Enhancements

Add country selection
Implement favorites/bookmarks
Add dark mode toggle
Include article images
Add date filtering
Implement infinite scroll

License
This project is open source and available under the MIT License.
Acknowledgments

News data provided by NewsAPI
UI components from Material-UI

Contact
For questions or feedback, please open an issue in the repository.
