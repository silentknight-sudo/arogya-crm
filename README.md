# ArogyaCRM

ArogyaCRM is a production-ready, end-to-end CRM web application customized for "Arogya Bio", an Ayurvedic wellness supplement company. It is built with a modern tech stack and designed to be scalable, secure, and ready for real business operations.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Cloud Functions, Storage)
- **Deployment**: Vercel & Firebase

## Core Features

- Role-Based Authentication & Access Control
- Lead, Contact, and Account Management
- Sales Pipeline & Deal Management
- Product, Inventory, and Order Management
- Marketing Automation with AI-powered content generation
- Customer Support & Post-Sales Ticketing
- Analytics & Dashboards

This application is designed to be a comprehensive, Zoho-level CRM tailored to the specific needs of the Ayurvedic wellness industry.

## Vercel Deployment

This application is configured for seamless deployment to [Vercel](https://vercel.com).

### Environment Variables

Before deploying, you need to set up your environment variables in your Vercel project.

1.  Go to your Project on Vercel.
2.  Navigate to the **Settings** tab and then select **Environment Variables**.
3.  Copy the variables from your local `.env` file and add them to Vercel. These will include your Firebase project keys and your Gemini API key.

Once the environment variables are set, Vercel will automatically build and deploy your application every time you push a commit to your connected Git repository.
