# Style Genie – AI Virtual Try-On & Fashion Recommendation System

### Your Body. Your Style. Your Personal AI Stylist.

Style Genie is an AI-assisted fashion platform designed to personalize the online shopping experience through body shape analysis, fashion recommendations, virtual try-on, and interactive styling assistance.

The platform helps users discover clothing that complements their body shape, personal preferences, and lifestyle while providing an interactive e-commerce experience.

## Problem Statement

Traditional online shopping platforms provide generic product recommendations without considering individual body shapes and styling requirements.

Customers often face difficulties in:

- Selecting outfits suitable for their body shape.
- Visualizing clothing before purchasing.
- Finding personalized fashion recommendations.
- Making confident online shopping decisions.

Style Genie aims to address these challenges through intelligent fashion recommendations and virtual styling assistance.

## Key Features

### Personalized Fashion Recommendations

- Body shape-based clothing recommendations.
- Occasion-based outfit suggestions.
- Personalized styling guidance.
- Product recommendations based on colour and fashion preferences.
- Explanations of why particular outfits complement a body shape.

### Body Shape Analysis

The recommendation system considers different body shapes, including:

- Hourglass
- Pear
- Rectangle

Users can receive clothing suggestions based on their body measurements and proportions.

### Virtual Try-On

- Interactive virtual try-on interface.
- Digital outfit visualization.
- Clothing preview before making purchase decisions.
- Improved personalized shopping experience.

### AI Fashion Chatbot

An interactive fashion assistant integrated using Botpress, designed to help users with:

- Outfit recommendations.
- Fashion-related queries.
- Body shape-based styling advice.
- Product discovery.
- Personalized fashion guidance.

### E-Commerce Experience

- Modern and luxurious user interface.
- Product catalogue with clothing images.
- Product search functionality.
- Shopping cart.
- Product categories.
- Product pricing and descriptions.
- Personalized product suggestions.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Recommendation Engine | Rule-based recommendation system |
| Body Shape Analysis | Measurement-based classification |
| Chatbot | Botpress |
| Virtual Try-On | Digital outfit visualization |
| Product Data | Structured product catalogue |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

## System Architecture

```text
                  User
                    |
          Style Genie Interface
                    |
       +------------+-------------+
       |            |             |
   Body Shape    Virtual       Fashion
    Analysis      Try-On       Chatbot
       |            |             |
 Recommendation   Outfit       Botpress
     Engine       Preview      Assistant
       |
 Product Catalogue
       |
 Personalized Recommendations
       |
 Shopping Cart
```

## Recommendation System

Style Genie uses a rule-based recommendation approach to match users with suitable fashion products.

The recommendation engine considers:

- Body shape
- Clothing category
- Occasion
- Fashion style
- Colour preferences
- Product attributes

### Recommendation Workflow

1. The user provides body measurements or selects a body shape.
2. The system identifies the relevant body shape category.
3. User preferences are collected.
4. Product attributes are matched against user requirements.
5. Suitable fashion products are recommended.
6. The system provides styling explanations for recommended outfits.

### Example Recommendations

| Body Shape | Recommended Clothing |
|---|---|
| Hourglass | Wrap dresses, fitted tops, high-waisted bottoms |
| Pear | A-line skirts, structured tops, V-neck tops |
| Rectangle | Belted dresses, layered outfits, waist-defining clothing |

The recommendations are intended as flexible styling guidance rather than strict fashion rules.

## Product Dataset

The project uses a structured fashion product catalogue containing attributes such as:

- Product ID
- Product name
- Category
- Price
- Colour
- Occasion
- Fashion style
- Compatible body shapes
- Product images
- Recommendation explanations

This structured data enables personalized product filtering and recommendation generation.

## How It Works

1. Open the Style Genie website.
2. Enter body measurements or select a body shape.
3. Choose fashion preferences.
4. Explore personalized recommendations.
5. Preview outfits using the virtual try-on interface.
6. Interact with the fashion chatbot.
7. Search for products and add preferred items to the shopping cart.

## Installation and Setup

### Prerequisites

- Visual Studio Code
- Modern web browser
- Git
- Internet connection for externally hosted services

### Step 1: Clone the Repository

Clone the Style Genie repository using its GitHub repository URL.

### Step 2: Open the Project

Open the downloaded project folder in Visual Studio Code.

### Step 3: Run the Application

For a static frontend version, open the main HTML file using the Live Server extension in VS Code.

### Step 4: Configure Botpress

Configure the Botpress chatbot integration with the appropriate webchat configuration.

Do not expose private API keys or authentication credentials in the public repository.

## Project Highlights

- Personalized recommendation logic.
- Integration of fashion and technology.
- Interactive user experience.
- Body shape-based product classification.
- Conversational AI integration.
- E-commerce interface development.
- Modular application design.
- Real-world problem-solving approach.

## Future Enhancements

- Deep learning-based virtual try-on.
- Computer vision-based body measurement estimation.
- FashionCLIP-based product similarity.
- K-Nearest Neighbors-based fashion recommendations.
- Hugging Face model integration.
- Automatic body shape detection using uploaded images.
- User authentication and personalized profiles.
- Database integration.
- Wishlist and order management.
- Secure payment gateway integration.
- Cloud deployment.
- Advanced AI-powered personal styling assistant.

## Potential Applications

- Online fashion retail platforms.
- Personalized shopping applications.
- AI-powered fashion consultation.
- Virtual fitting rooms.
- Digital fashion marketplaces.
- Fashion recommendation services.

## Project Status

**MVP – Active Development**

Style Genie demonstrates the integration of personalized fashion recommendations, virtual styling interfaces, conversational AI, and e-commerce functionality.

Advanced machine learning and computer vision capabilities are planned for future development.



## Acknowledgements

This project was developed to explore the practical applications of artificial intelligence, recommendation systems, web development, and conversational AI in the fashion industry.

---

**Style Genie — Discover Your Style, Powered by Intelligence.**
