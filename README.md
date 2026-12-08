<img width="1279" height="719" alt="Weather-App" src="https://github.com/ayaz-abdullah/Weather-App/blob/main/Weather-App.png" />
# 🌤️ Weather App

A modern and responsive **Weather Application** built using **HTML, CSS, and JavaScript**.
This application allows users to search for any city and get real-time weather information using the **OpenWeather API**.

The project features a beautiful **glassmorphism design**, smooth animations, and a user-friendly interface that works across desktop and mobile devices.

---

## 🚀 Live Demo

🔗 **Live Website:**
*Add your deployed website link here*

Example:

```
https://your-weather-app.vercel.app
```

---

# ✨ Features

## 🌍 City Weather Search

* Search weather information by entering any city name.
* Supports cities from around the world.

## 🌡️ Real-Time Weather Information

The app displays:

* 📍 City name
* 🌎 Country
* 🌡️ Temperature in Celsius
* ☁️ Weather condition
* 💧 Humidity level

## 🎨 Modern UI Design

* Glassmorphism interface
* Dark midnight theme
* Neon gradient buttons
* Background glow effects
* Smooth hover animations
* Responsive layout

## ⚡ User Experience

* Input validation
* Error messages for invalid cities
* Fast API response
* Clean and simple interface

---

# 🛠️ Technologies Used

## Frontend

* HTML5
* CSS3
* JavaScript (ES6+)

## API

* OpenWeather API

---

# 📂 Project Structure

```
Weather-App/
│
├── index.html          # Main HTML structure
│
├── style.css           # Styling and animations
│
├── script.js           # Weather API functionality
│
├── config.js           # API key configuration
│
├── config.example.js   # Example API key file
│
├── .gitignore          # Ignored files
│
└── README.md           # Project documentation
```

---

# ⚙️ Installation & Setup

Follow these steps to run the project locally.

## 1. Clone the repository

```bash
git clone https://github.com/ayaz-abdullah/weather-app.git
```

---

## 2. Open the project folder

```bash
cd weather-app
```

---

## 3. Get OpenWeather API Key

1. Go to:

```
https://openweathermap.org/api
```

2. Create an account.
3. Generate your API key.

---

## 4. Configure API Key

Create a file named:

```
config.js
```

Add your API key:

```javascript
const apiKey = "YOUR_API_KEY_HERE";
```

Replace:

```
YOUR_API_KEY_HERE
```

with your actual OpenWeather API key.

Example:

```javascript
const apiKey = "abc123456789yourkey";
```

---

# 🔒 API Key Security

Never upload your real API key to GitHub.

Add `config.js` to `.gitignore`:

```
config.js
```

This prevents your API key from being exposed publicly.

For other developers, provide a sample file:

```
config.example.js
```

with:

```javascript
const apiKey = "YOUR_API_KEY_HERE";
```

---

# ▶️ Run the Application

Open:

```
index.html
```

in your browser.

For better development experience, use:

* VS Code Live Server
* Local development server

---

# 🔌 API Information

This project uses the OpenWeather Current Weather API.

API Endpoint:

```
https://api.openweathermap.org/data/2.5/weather
```

Request format:

```
?q={city}&appid={API_KEY}&units=metric
```

Example:

```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric
```

---

# 📸 Screenshot

*Add your screenshot here*

Example:

```markdown
![Weather App Screenshot](https://github.com/ayaz-abdullah/Weather-App/blob/main/Weather-App.png)
```

---

# 📱 Responsive Design

The application is optimized for:

✅ Desktop
✅ Laptop
✅ Tablet
✅ Mobile devices

The layout automatically adjusts to different screen sizes.

---

# 🧠 What I Learned

This project helped improve skills in:

* Fetching data from APIs
* Using JavaScript async/await
* Working with JSON data
* DOM manipulation
* Responsive CSS design
* Creating modern UI layouts

---

# 🚀 Future Improvements

Planned features:

* 🌦️ Weather icons
* 📍 Current location weather
* 📅 5-day forecast
* 🌙 Theme switcher
* 🌡️ Celsius/Fahrenheit conversion
* 🌈 Dynamic backgrounds based on weather
* 🌬️ Wind speed information
* ☁️ Cloud coverage details

---

# 🐛 Error Handling

The application handles:

* Empty search input
* Invalid city names
* API errors
* Network problems

Examples:

```
Please enter a city name
```

```
City not found
```

---

# 👨‍💻 Author

**Your Name**

GitHub:

```
https://github.com/ayaz-abdullah
```

Portfolio:

```
https://your-portfolio-link.com
```

---

# ⭐ Support

If you like this project:

* ⭐ Star this repository
* 🍴 Fork it
* 📢 Share it

---

# 📜 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project.
