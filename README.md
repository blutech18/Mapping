# Cemetery Mapping System

A comprehensive web application for mapping and managing cemetery plots. Built with modern web technologies including React, Vite, Supabase, and Leaflet.

## Technologies Used

- **Frontend Framework:** React 18, Vite
- **Styling:** Tailwind CSS
- **Database & Authentication:** Supabase
- **Interactive Maps:** Leaflet, React Leaflet
- **Routing:** React Router DOM
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js (version 16 or higher recommended)
- npm or yarn
- A Supabase project set up for the database and authentication

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/cristanjdev/Mapping.git
   cd Mapping
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```sh
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Scripts

- `npm run dev`: Starts the Vite development server
- `npm run build`: Builds the app for production
- `npm run preview`: Previews the production build locally
- `npm run lint`: Runs ESLint to find issues in your code
