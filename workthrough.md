Personal Website Walkthrough
I have successfully created the codebase for your personal website with the following features:

Hero Section: Animated introduction with a scroll indicator.
Timeline: Vertical flowing timeline with expandable details.
Knowledge Graph: Interactive force-directed graph for your papers and keywords.
Contact: Stylish links to your profiles.
How to Run
WARNING

The automated npm install failed due to system permission issues. You need to run the installation manually.

Open your terminal in the project directory: c:/Users/12135/Desktop/website
Run the following command to install dependencies:
npm install
TIP

If you encounter dependency conflicts, try running: npm install --legacy-peer-deps

[!WARNING] If you see EPERM: operation not permitted, try running the terminal as Administrator or run npm cache clean --force.

Start the development server:
npm run dev
Open the link shown in the terminal (usually http://localhost:5173) to view your cool website!
Customization
Timeline Data: Edit 
src/data/timelineData.ts
 to add your real events.
Papers Data: Edit 
src/data/papersData.ts
 to add your papers and connections.
Images: Replace the placeholder URLs in the data files with your own images.