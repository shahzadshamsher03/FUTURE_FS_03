# MediCare Clinic Website

A professional, modern, and fully responsive website for a local clinic/medical shop built with React and Vite.

## Features

- **Public Contact Form**: Patients can submit appointment requests and inquiries.
- **Hero Section**: Welcoming banner with call-to-action buttons and clinic statistics.
- **Doctor Profile**: Detailed about section with experience badge and credentials.
- **Services Grid**: 8 medical service cards with hover effects and descriptions.
- **Image Gallery**: Clinic photos with lightbox functionality for enlarged viewing.
- **Testimonials Carousel**: Auto-rotating patient reviews to build trust.
- **FAQ Accordion**: Frequently asked questions with expandable answers.
- **Contact Section**: Appointment form with embedded Google Maps.
- **Floating Buttons**: WhatsApp and Call buttons for instant contact.
- **Responsive Design**: Optimized for mobile, tablet, and desktop.

## Tech Stack

- **Frontend**: React.js, Vite, Custom CSS, Lucide Icons.
- **Styling**: CSS Variables, Flexbox, CSS Grid.
- **Fonts**: Inter, Poppins (Google Fonts).

## Setup Instructions

### 1. Prerequisites

- Node.js installed.

### 2. Installation

Open terminal and go to project root.

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The web preview will start on port 5000.

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── index.html              # Entry HTML file
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies and scripts
├── README.md               # This file
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main application component
    ├── App.css             # All styles
    └── components/
        ├── Header.jsx          # Sticky navigation header
        ├── Hero.jsx            # Hero section with CTA
        ├── About.jsx           # Doctor/clinic info
        ├── Services.jsx        # Medical services grid
        ├── Gallery.jsx         # Clinic gallery with lightbox
        ├── Testimonials.jsx    # Patient reviews carousel
        ├── FAQ.jsx             # Accordion FAQ section
        ├── Contact.jsx         # Contact form and map
        ├── Footer.jsx          # Site footer
        └── FloatingButtons.jsx # WhatsApp/Call buttons
```

## Color Scheme

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary | `#00B894` | Buttons, accents, icons |
| Secondary | `#1ABC9C` | Gradients, hover states |
| Background | `#F9F9F9` | Page background |
| Text | `#333333` | Body text |
| Border | `#E0E0E0` | Card borders, dividers |


## Development

- Frontend runs on port 5000.
