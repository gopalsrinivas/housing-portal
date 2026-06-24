# Housing Portal

A modern Property Value Estimation Portal built using Next.js and TypeScript.

---

# Overview

Housing Portal is a responsive web application that allows users to estimate property values, visualize prediction trends, compare multiple predictions, and analyze model statistics through an intuitive user interface.

---

# Technologies Used

* Next.js 15
* React
* TypeScript
* Tailwind CSS
* React Hook Form
* Recharts
* React Hot Toast

---

# Features

## Navigation & Layout

* Shared Layout
* Navigation Bar
* Responsive Design
* App Router Based Navigation

---

## Property Value Estimator

### Property Input Form

Users can enter:

* Square Footage
* Bedrooms
* Bathrooms
* Year Built
* Lot Size
* Distance To City Center
* School Rating

### Validation

* Client-side Validation
* Required Field Validation
* User-Friendly Error Messages

### Prediction Results

* Estimated Property Price Display
* Loading State
* Error Handling
* Success Notifications

---

## Prediction Analytics

### Prediction History

* History Table
* Sort by Highest Price
* Sort by Lowest Price

### Summary Statistics

* Total Predictions
* Highest Price
* Lowest Price
* Average Price

### Data Visualization

* Bar Chart Visualization
* Property Comparison Table

### Export

* Export Prediction History to CSV

---

## Analytics Dashboard

Displays:

* R² Score
* Mean Squared Error (MSE)
* Feature Count
* Model Intercept
* Feature Coefficients

---

## User Experience Features

* Responsive UI
* Loading Screen
* Error Boundary
* Toast Notifications
* Reusable Components
* Custom React Hooks

---

# Project Structure

```text
housing-portal/
│
├── app/
│   ├── analytics/
│   ├── property-estimator/
│   ├── layout.tsx
│   ├── loading.tsx
│   └── error.tsx
│
├── components/
│
├── hooks/
│
├── services/
│
├── public/
│
└── README.md
```

---

# Installation

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Application URL:

```text
http://localhost:3000
```

---

# Available Pages

## Home

```text
/
```

## Property Estimator

```text
/property-estimator
```

## Analytics Dashboard

```text
/analytics
```

---

# Highlights

* Modern Next.js Architecture
* App Router Implementation
* Reusable Component Design
* Responsive Tailwind UI
* Custom Hook Based State Management
* Interactive Charts & Tables
* CSV Export Support
* Clean and Maintainable Code Structure

---

# Author

Gopala Srinivas
