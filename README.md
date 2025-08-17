<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Verdant Structural - React Website

This is a React-based website for Verdant Structural, featuring a built-in CMS for content management.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```
   npm install
   ```

2. Set the `GEMINI_API_KEY` in `.env.local` file (create if it doesn't exist):
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
   Note: The app can run without this key as a static demo.

3. Run the app in development mode:
   ```
   npm run dev
   ```

4. Build for production:
   ```
   npm run build
   ```

## Deploy to Render

This project is configured for easy deployment on Render as a static site.

### Automatic Deployment

1. Create a new Static Site on Render
2. Connect your repository
3. Use the following settings:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`

### Manual Deployment

1. Build the project locally:
   ```
   npm run build
   ```

2. Upload the contents of the `dist` directory to Render

### Environment Variables

If you need to use the Gemini API functionality in production:

1. Add the `GEMINI_API_KEY` environment variable in your Render dashboard
2. Redeploy the site

## Features

- Responsive design
- Built-in CMS for content management
- Local storage for saving content changes
- Modular component structure
