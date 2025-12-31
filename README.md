# 🍔 FoodHub

A full-stack social media platform for restaurant discovery, featuring an Instagram Reels-style video feed where users can explore food content, interact with posts, and connect with restaurant partners.

## 📋 Overview

FoodHub is a modern web application that bridges the gap between food enthusiasts and restaurants. Users can scroll through engaging video content showcasing different dishes, save their favorites, and visit restaurant profiles—all through an intuitive, mobile-first interface.

## ✨ Features

### For Users
- 📱 **Instagram Reels-Style Feed** - Vertical scrolling video interface with autoplay
- ❤️ **Social Interactions** - Like and save favorite food videos
- 🔖 **Saved Collection** - Personalized saved food items gallery
- 🏪 **Restaurant Discovery** - Direct navigation to food partner profiles
- 🔐 **Secure Authentication** - User registration and login with JWT tokens

### For Food Partners (Restaurants)
- 📹 **Video Upload** - Upload promotional food videos with descriptions
- 👨‍🍳 **Partner Profiles** - Dedicated profile pages for restaurant visibility
- 📊 **Engagement Metrics** - Track likes and saves on uploaded content
- 🔒 **Partner Authentication** - Separate login system for restaurant owners

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI framework
- **React Router v7** - Client-side routing
- **Vite v7** - Fast build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Custom responsive styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js v5** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose v8** - ODM for MongoDB

### Authentication & Security
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcrypt** - Password hashing
- **Cookie-parser** - Session management

### File Management
- **ImageKit** - CDN for video storage and delivery
- **Multer** - File upload handling
- **UUID** - Unique file naming



## 🚀 Getting Started
## 📡 API Endpoints

### Authentication
- `POST /api/auth/user/register` - Register new user
- `POST /api/auth/user/login` - User login
- `POST /api/auth/user/logout` - User logout
- `POST /api/auth/food-partner/register` - Register food partner
- `POST /api/auth/food-partner/login` - Food partner login
- `POST /api/auth/food-partner/logout` - Food partner logout

### Food Content
- `GET /api/food` - Get all food items (Protected)
- `POST /api/food` - Create new food item (Partner only)
- `POST /api/food/like` - Like/unlike food item (User only)
- `POST /api/food/save` - Save/unsave food item (User only)
- `GET /api/food/saved` - Get user's saved items (User only)

### Food Partners
- `GET /api/food-partner/:id` - Get food partner profile
- `GET /api/food-partner/:id/foods` - Get all foods by partner

## 🔐 Authentication Flow

1. Users/Partners register with credentials
2. Passwords are hashed using bcrypt (10 salt rounds)
3. JWT token generated upon successful login
4. Token stored in HTTP-only cookies
5. Protected routes validate token via middleware
6. Separate authentication for users and food partners

## 🎨 Key Features Breakdown

### Video Feed
- Vertical scrolling similar to Instagram Reels
- Auto-play videos on scroll
- Tap to pause/play functionality
- Real-time like and save counters

### Social Interactions
- **Like System**: Toggle likes with instant UI feedback
- **Save System**: Bookmark favorite food videos
- **Visit Store**: Navigate to restaurant partner profiles

### Content Management
- Food partners can upload videos with descriptions
- Video files stored in ImageKit CDN
- Automatic video optimization and delivery

## 🗄️ Database Schema

### User
- fullName, email, password (hashed)
- Timestamps

### Food Partner
- name, email, password (hashed)

### Food
- name, description, video (URL)
- foodPartner (reference)
- likeCount, saveCount

### Likes
- user (reference)
- food (reference)

### Saves
- user (reference)
- food (reference)

## 🔄 State Management

- React Hooks (useState, useEffect) for local state
- Cookie-based session management
- Real-time data fetching with fetch API

## 🎯 Future Enhancements

- [ ] Comment system for food videos
- [ ] User profiles and following system
- [ ] Search and filter functionality
- [ ] Location-based restaurant discovery
- [ ] Push notifications for new content
- [ ] Analytics dashboard for food partners
- [ ] Dark mode support
- [ ] Mobile app development


