# **App Name**: AgentFlow AI

## Core Features:

- RSTI Definition Panel: Display the RSTI definitions provided in the concept document within a dedicated UI panel.
- Simulated Agent Run: A button to trigger the simulation of the AI agent browsing and data collection process.
- AI Job Data Generation Tool: Simulate an API call representing the AI browsing, generating realistic-looking job listing data (Title, Location, Link). This tool will populate Firestore with generated entries.
- Firestore Job Listings Storage: Store the simulated job listing data in a 'jobListings' collection within Firestore.
- Dynamic Job Listings Display: Immediately fetch and display the job listing data from Firestore in an interactive data table.

## Style Guidelines:

- Color scheme: Dark theme, reflecting a technical and sophisticated tool. Primary: A desaturated, rich violet-indigo (#A87ACC) for main interactive elements and headers. Background: A very dark, almost black hue with a subtle indigo undertone (#19151A) for a calm and focused environment. Accent: A vibrant, bright blue (#819CFC) for calls to action and important highlights to provide clear visual cues.
- Main font: 'Inter' (sans-serif) for both headlines and body text. Its modern, neutral, and highly readable design suits a technical dashboard interface well.
- Use minimalist, outline-style icons that convey technicality and efficiency, consistent with a professional agent tool.
- Adopt a clean, structured dashboard layout with distinct sections for RSTI definitions, controls, and the data table. Ensure responsiveness for various screen sizes, focusing on readability and intuitive interaction.
- Incorporate subtle loading animations or state transitions, especially when the 'Run Agent' button is clicked and data is being fetched and displayed, to provide clear feedback to the user without being distracting.