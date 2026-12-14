# BookIt Mobile

BookIt is a mobile app for booking barber and salon appointments. It is built with React Native and Expo.

## Project Goal

Customers will be able to choose a service and book an appointment. Shop owners will be able to manage their shop information, services, and opening hours.

## Current Work

We are moving our React website screens to React Native:

- Shop Setup: enter a shop name, address, business type, and number of chairs.
- Enter Code: enter a six-digit verification code.
- Navigation between the two screens.

These screens are still in development. SMS verification and backend integration are not complete.

## Technologies

- React Native
- Expo
- Expo Router
- JavaScript and TypeScript

## Project Structure

- `src/app/index.tsx` — home screen and screen selection
- `src/app/_layout.tsx` — app layout and navigation configuration
- `src/components/ShopSetup.jsx` — shop setup screen
- `src/components/EnterCode.jsx` — verification code screen
- `assets/` — images and other app assets

## Run Locally

Open a terminal inside the project folder.

Install dependencies:

    npm install

Start Expo:

    npx expo start

Scan the QR code with Expo Go on your phone.
Keep your computer and phone connected to the same Wi-Fi network.

## Backend

The API and database code are maintained separately in the BookIt-Backend repository.

This repository contains the mobile frontend.

## Team

Developed by the BookIt team as a student project.