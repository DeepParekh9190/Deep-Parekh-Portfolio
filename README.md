# Deep Parekh - Frontend Developer Portfolio

A responsive portfolio website built using React, Vite, Tailwind CSS, and Framer Motion. This site showcases my frontend development projects, technical certifications, and capabilities.

## Technical Stack

*   **Frontend Library:** React 18
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS (Vanilla CSS for custom layout elements)
*   **Animations:** Framer Motion
*   **Icons:** Lucide React

## Key Features

*   **Responsive Layout:** Fully compatible across mobile, tablet, and desktop screens.
*   **Interactive Modals:** Detailed views for projects and writing with smooth transitions.
*   **Dynamic IST Clock:** Real-time clock displaying local Indian Standard Time (IST) in the footer.
*   **Custom Magnetic Cursor:** Interactive spring physics cursor that follows the user's pointer.
*   **Direct CV Download:** Fast access to my latest professional resume.

## Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Ensure you have Node.js and npm installed on your system.

### Local Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/DeepParekh9190/Deep-Parekh-Portfolio.git
   ```

2. Navigate into the project directory:
   ```bash
   cd Deep-Parekh-Portfolio
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to `http://localhost:5173`.

### Production Build

To build the static assets for production deployment:
```bash
npm run build
```
The compiled assets will be output to the `dist` folder.

## Deployment Config

This project includes a `vercel.json` file to handle frontend client-side routing rewrites when deployed to Vercel, ensuring that direct links to routes do not return 404 errors.
