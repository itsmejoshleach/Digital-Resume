# Josh Leach - Digital Resume

This is a fully responsive digital resume built using HTML, CSS, and JavaScript. It showcases professional experience, skills, qualifications, and a gallery of work, providing a modern and interactive online CV.

## Features

- Responsive Layout: Adapts to different screen sizes for mobile and desktop viewing.

- Tabbed Navigation: Switch easily between CV, Qualifications, and Showreel/Gallery sections.

- Tooltip Support: Hover over key phrases for additional context and explanations.

- Gallery Grid: Automatically displays images in a responsive grid layout.

- Video Support: Embed showreel or other media using a responsive iframe container.

- Downloadable Certificates: Easily link to professional qualifications and certificates for download.

## Project Structure
digital-resume/
│
├─ index.html          # Main HTML file containing all tabs and content
├─ style.css           # Internal CSS (can be moved externally)
├─ script.js           # Tab switching logic (currently inline in HTML)
├─ gallery/
│   ├─ Rope_Access_Training.jpg
│   ├─ Event_Rigging.jpg
│   ├─ BAFTAs_2026_01.jpg
│   ├─ BAFTAs_2026_02.jpg
│   ├─ Lighting_Technician.jpg
│   └─ Switzerland.jpg
├─ certificates/
│   ├─ forklift_d1.pdf
│   ├─ forklift_b1.pdf
│   ├─ irata_lvl_1.pdf
│   └─ Dante_Level_3_-_3rd_Edition.pdf
└─ README.md

## How to Use

Open locally:
Open index.html in any modern web browser.

## Navigation:

Click on the tabs at the top (CV, Qualifications, Showreel & Gallery) to switch between sections.

Hover over phrases with tooltips to get additional explanations.

## Gallery:

Add images to the gallery folder and they will display automatically in the grid.

## Certificates:

Place PDF certificates in the certificates folder.

Link to them using <a href="certificates/filename.pdf" download> in the Qualifications tab.

## Customization

Styling: Modify the <style> section in index.html or move to a separate style.css file.

Tabs: Add/remove tabs by updating .tabs buttons and corresponding div.tab-content sections.

Tooltip: Wrap text in <span class="tooltip">...</span> with nested <span class="tooltiptext">...</span> for hover hints.

## Dependencies

Pure HTML, CSS, and vanilla JavaScript – no external frameworks required.

## License

See License File for more details.