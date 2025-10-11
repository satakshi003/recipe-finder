[README Recipe finder.md](https://github.com/user-attachments/files/22866320/README.Recipe.finder.md)
# 🍳 Interactive Recipe Finder

An interactive web application that helps users discover recipes based on the ingredients they already have.  
Built using **HTML**, **CSS**, and **JavaScript**, it integrates the **Spoonacular API** to fetch real-time recipe data.



## 🚀 Live Demo  
🔗 **Try it here:** [https://satakshi003.github.io/recipe-finder/](https://satakshi003.github.io/recipe-finder/)


## 🧠 Problem Statement  
Many users struggle to decide what to cook with the ingredients available at home.  
This project solves that problem by allowing users to input ingredients, fetch recipes instantly, and view complete cooking details.

## 🎯 Features  

- 🔍 **Ingredient-based Search:** Enter multiple ingredients and get relevant recipe suggestions.  
- 📸 **Dynamic Recipe Cards:** Displays images, titles, and “View Recipe” links.  
- ⚡ **API Integration:** Uses Spoonacular’s *Search by Ingredients* endpoint.  
- 📱 **Responsive Design:** Works smoothly on desktop, tablet, and mobile screens.  
- 💬 **User Feedback:** Popup alerts for empty input or errors.  
- 💾 **Loading State:** Animated loader while fetching data.  
- 🌐 **External Links:** “View Recipe” opens the full recipe on Spoonacular.

## 🧩 Tech Stack  

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure and layout of the web app |
| **CSS3** | Styling, animations, and responsive UI |
| **JavaScript (ES6)** | Logic, API calls, and DOM manipulation |
| **Spoonacular API** | Fetching real-time recipe data |
| **GitHub Pages** | Hosting the live project |

## 🧮 Algorithm & Workflow  

1. **Input Collection** :  User enters ingredients (e.g., `tomato, onion, chicken`).  
2. **Validation**: Checks for empty inputs and duplicates.  
3. **API Request** : Sends a request to the Spoonacular API using the provided ingredients.  
4. **Response Handling**: Displays fetched recipes dynamically as cards.  
5. **Error & Empty Handling**: Shows “No recipes found” or “Try again” messages if applicable.  


## 💻 File Structure  
```
recipe-finder/
│
├── index.html # Main HTML structure
├── style.css # All styling and animations
├── script.js # Core logic and API integration
└── README.md # Project documentation
```

## 🧪 Testing  

- ✅ Tested on Chrome, Edge, Firefox
- ✅ Verified responsiveness on mobile (iOS & Android)  
- ✅ Validated proper API response handling  
- ✅ Checked empty state and loading animations  

## 🚢 Deployment  

- Hosted on **GitHub Pages**  
- Deployment Steps:
  1. Push all files to GitHub repository.  
  2. Go to **Repository → Settings → Pages**.  
  3. Set **Branch:** `main` and **/ (root)**.  
  4. Save and access the deployed link.

## 🔮 Future Scope  

- 🍽️ Add filters for diet type (vegan, keto, etc.)  
- 🕓 Add cooking time and calorie information  
- 💾 Add favorite recipe saving using LocalStorage  
- 📱 Create a mobile app version using React Native or Flutter  

## 🧾 References  

- [Spoonacular API Documentation](https://spoonacular.com/food-api)  
- [MDN Web Docs – JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)  
- [CSS Gradient Generator](https://cssgradient.io/)  
- [Google Fonts – Poppins](https://fonts.google.com/specimen/Poppins)

## 👩‍💻 Author  

**Satakshi Subhasmita**  
Frontend Developer | Passionate about Web Design & Innovation  
📧 [GitHub Profile](https://github.com/satakshi003)

⭐ *If you found this project helpful, consider giving it a star on GitHub!* ⭐
