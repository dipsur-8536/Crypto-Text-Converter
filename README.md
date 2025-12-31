# Crypto Converter 🔐

A modern, responsive web application for encrypting and decrypting text using Base64 encoding.

## 🛠️ Tech Stack

- **[React](https://react.dev/)**: Core component library for functionality.
- **[Vite](https://vitejs.dev/)**: Fast build tool and development server.
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework for styling (using v4).
- **[Framer Motion](https://www.framer.com/motion/)**: Library for smooth animations and transitions.
- **[Lucide React](https://lucide.dev/)**: Beautiful, consistent icons.
- **[React Hot Toast](https://react-hot-toast.com/)**: Elegant notifications for user feedback.

## ⚙️ How It Works

This application serves as a text converter using **Base64 Encoding**.

### Encryption Process

The app uses the JavaScript native function `btoa()` (Binary to ASCII).

- It takes your plain text string.
- Converts it into a string of ASCII characters (A-Z, a-z, 0-9, +, /).
- **Note**: This is technically _encoding_, not cryptographic _encryption_. While it makes text unreadable to the human eye, it can be easily decoded by anyone. It is suitable for simple obfuscation but **not** for securing sensitive data like passwords.

### Decryption Process

The app uses the method `atob()` (ASCII to Binary).

- It takes the Base64 encoded string.
- Decodes it back to the original plain text.

## ✨ Features

- **Modern Glassmorphism UI**: Sleek, dark-themed responsive design.
- **Smooth Animations**: Seamless tab switching and interaction effects.
- **Clipboard Integration**: One-click copy functionality.
- **Responsive Handling**: Works perfectly on mobile and desktop devices.
