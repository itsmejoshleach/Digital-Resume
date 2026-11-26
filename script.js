// ---------- Projects data ----------
// Add, remove or edit entries here; cards are built automatically.
// 'link' is optional - leave it as '' to hide the button.
const projects = [
    {
        name: "crowdLight",
        description: "Turns phone screens into DMXable RGB fixtures.",
        tags: ["JavaScript", "DMX", "Art-Net"],
        link: "https://github.com/itsmejoshleach/CrowdLight"
    },
    {
        name: "EasyJobToolSuite & BarcodeManager",
        description: "Internal app for work that creates barcodes and items for our rental system.",
        tags: ["Internal tool"],
        link: "https://github.com/itsmejoshleach/Easyjob-Tool-Suite"
    },
    {
        name: "UnifiDeviceRebooter",
        description: "Remotely manages Unifi equipment.",
        tags: [],
        link: "https://github.com/itsmejoshleach/UnifiDeviceRebooter"
    },
    {
        name: "Switch-Forge",
        description: "Automatic switch configuration.",
        tags: ["Python", "Flask", "Cisco"],
        link: ""
    }
];

// ---------- Gallery data ----------
// 'caption' sits under the photo. 'description' is the text shown in the popup
// when the photo is clicked - write a little about what you were doing there.
const gallery = [
    {
        src: "gallery/Rope_Access_Training.jpg",
        caption: "Rope Access Training",
        description: "I Help Instruct At RATWORK IRATA Training days, helping show people the ropes (literally). See Their website for more information."
    },
    {
        src: "gallery/Event_Rigging.jpg",
        caption: "Event Rigging - Coldplay 2025",
        description: "From Rigging points, to hanging lighting, Coldplay events were always a good laugh and fun to rig up."
    },
    {
        src: "gallery/BAFTAs_2026_01.jpg",
        caption: "BAFTAs 2026 - Rigging",
        description: "I was part of Creative Technology (CT)'s team; involved in the rigging setup for the BAFTAs in 2026. I was focussing on the on stage LED structure."
    },
    {
        src: "gallery/BAFTAs_2026_02.jpg",
        caption: "BAFTAs 2026 - Show",
        description: "BAFTA Film Awards 2026"
    },
    {
        src: "gallery/Lighting_Technician.jpg",
        caption: "Lighting Technician",
        description: "In true panto style - the camera was having an 'It's Behind You' moment while I programmed the show of Cinderella."
    },
    {
        src: "gallery/Reading_Group_Photo.jpg",
        caption: "Reading 2026",
        description: "Reading Festival 2026 - LED Team."
    },
    {
        src: "gallery/Labrynth_In_Greenwich_2026.jpg",
        caption: "Labrynth In Greenwich 2026",
        description: "I was part of the CT team, rigging LED for the Labrynth Event in Greenwich."
    },
    {
        src: "gallery/StMarysChurch_HogRoast.jpg",
        caption: "St Mary's Church Hog Roast",
        description: "I lit the hog roast at St Mary's Church. It was a lovely evening to raise money for the repairs on the church building."
    },
    {
        src: "gallery/StMarysSchoolShow2026-Mirrorballzz.jpg",
        caption: "Mirrorballzz",
        description: "We go back every year and help with the local primary school end of year productions - but an ongoing theme is MIRRORBALLZZ."
    },
    {
        src: "gallery/StMarysSchoolShow2026-Lighting.jpg",
        caption: "Lighting for St Mary's School Show",
        description: "Back at the local primary school, this itme doing lighting for their end of year production."
    },
    {
        src: "gallery/Switzerland.jpg",
        caption: "Hiking In Switzerland",
        description: "Big mountain thing - nice view."
    }
];

// ---------- Popup (shared by certificates and gallery) ----------
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalFoot = document.getElementById('modal-foot');
let lastFocused = null;

function openModal(title, bodyNodes, footNodes) {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.replaceChildren(...bodyNodes);
    modalFoot.replaceChildren(...footNodes);
    modal.showModal();
}

function closeModal() {
    modal.close();
}

// Empty the popup on close (stops the PDF loading in the background) and restore focus
modal.addEventListener('close', () => {
    modalBody.replaceChildren();
    modalFoot.replaceChildren();
    if (lastFocused) lastFocused.focus();
});
document.getElementById('modal-close').addEventListener('click', closeModal);
// Clicking the dark backdrop (outside the popup box) closes it
modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
});

// ---------- Certificate popups ----------
document.querySelectorAll('.cert-btn').forEach(button => {
    button.addEventListener('click', () => {
        const file = button.dataset.file;

        const frame = document.createElement('iframe');
        frame.src = file;
        frame.title = button.dataset.title;

        const download = document.createElement('a');
        download.href = file;
        download.download = '';
        download.textContent = "Download PDF";

        openModal(button.dataset.title, [frame], [download]);
    });
});

// ---------- Tab switching ----------
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

function showTab(tab) {
    // Ignore unknown hashes so a bad URL never blanks the page
    if (!document.getElementById(tab)) return;

    tabButtons.forEach(btn => {
        const active = btn.dataset.tab === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
    });
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tab);
    });
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tab = button.dataset.tab;
        showTab(tab);
        // Keep the tab in the URL so it can be linked to
        history.replaceState(null, '', '#' + tab);
    });
});

// Open the tab named in the URL hash, if any
if (location.hash) showTab(location.hash.slice(1));

// ---------- Theme toggle ----------
const root = document.documentElement;

document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
        localStorage.setItem('theme', next);
    } catch (e) {
        // Storage can be blocked (private mode); the theme just won't persist
    }
});

// ---------- PDF download ----------
// Uses the browser's "Save as PDF" with the print stylesheet in style.css.
// To serve a pre-made file instead, replace this handler with a link to it.
document.getElementById('print-cv').addEventListener('click', () => window.print());

// ---------- Render projects ----------
const projectGrid = document.getElementById('project-grid');

projects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const title = document.createElement('h3');
    title.textContent = project.name;

    const desc = document.createElement('p');
    desc.textContent = project.description;

    const tags = document.createElement('ul');
    tags.className = 'chip-list tags';
    project.tags.forEach(tag => {
        const li = document.createElement('li');
        li.textContent = tag;
        tags.appendChild(li);
    });

    card.append(title, desc, tags);

    if (project.link) {
        const link = document.createElement('a');
        link.href = project.link;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = "View project ->";
        card.appendChild(link);
    }

    projectGrid.appendChild(card);
});

// ---------- Render gallery ----------
const galleryGrid = document.getElementById('gallery-grid');

gallery.forEach(item => {
    // A button so keyboard users can open it too
    const figure = document.createElement('button');
    figure.type = 'button';
    figure.className = 'photo';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption;
    img.loading = 'lazy';

    const caption = document.createElement('span');
    caption.className = 'caption';
    caption.textContent = item.caption;

    figure.append(img, caption);

    figure.addEventListener('click', () => {
        const full = document.createElement('img');
        full.src = item.src;
        full.alt = item.caption;

        const nodes = [full];
        if (item.description) {
            const text = document.createElement('p');
            text.textContent = item.description;
            nodes.push(text);
        }
        openModal(item.caption, nodes, []);
    });

    galleryGrid.appendChild(figure);
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
