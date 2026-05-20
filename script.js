// 1. Library Content (Poems, Stories, and Drama with Local Image Paths)
const materials = [
    // POEMS - Folder: POEMCOVER
    { title: "Whispers of Narra", type: "poems", info: "Poetry Collection", link: "https://www.instagram.com/reel/DX1laCKRPxB/", image: "POEMCOVER/whispersofnarra.png" },
    { title: "The Ran of Escape", type: "poems", info: "Poetry Collection", link: "https://www.instagram.com/reel/DX1mwyqR92I/", image: "POEMCOVER/Theranofescape.png" },
    { title: "Safe to Rest", type: "poems", info: "Poetry Collection", link: "https://www.instagram.com/reel/DX283JFx5A1/?igsh=emZxczgzaWV1dHVj", image: "POEMCOVER/safetorest.png" },
    { title: "Paths to Serenity", type: "poems", info: "Poetry Collection", link: "https://www.instagram.com/reel/DX3v_w0RIdr/", image: "POEMCOVER/pathtoserenity.png" },
    { title: "Roots Run Deep", type: "poems", info: "Poetry Collection", link: "https://www.instagram.com/reel/DX3vrvBxaAH/", image: "POEMCOVER/rootsrundeep.png" },

    // SHORT STORIES - Folder: SHORTSTORIESCOVER
    { title: "Shadow", type: "stories", info: "Short Story", link: "https://www.facebook.com/share/v/1EST7Y6g9f/", image: "SHORTSTORIESCOVER/Shadow.png" },
    { title: "Guardians in the Acacia Tree", type: "stories", info: "Short Story", link: "https://www.facebook.com/share/v/1A1tAeUrPU/", image: "SHORTSTORIESCOVER/GuardiansinAcaciaTree.png" },
    { title: "The Lesson in Gold", type: "stories", info: "Short Story", link: "https://www.facebook.com/share/v/1C8ghBRfRR/", image: "SHORTSTORIESCOVER/Thelessoningold.png" },
    { title: "Between Beliefs", type: "stories", info: "Short Story", link: "https://www.facebook.com/story.php?story_fbid=122102862015301229&id=61589036876216&rdid=xmRNPf0ozTXpYSQC# ", image: "SHORTSTORIESCOVER/betweenbeliefs.png" },
    { title: "A Wife's Duty", type: "stories", info: "Short Story", link: "https://web.facebook.com/share/v/1NJAc9FMuf/", image: "SHORTSTORIESCOVER/Awife_sduty.png" },

    // DRAMA - Folder: MICRODRAMACOVER
    { title: "A Dinner Lost Forever", type: "drama", info: "Micro-Drama", link: "https://youtu.be/NCLtJjPoQFg?si=-VdxGuXIl5bBs6RY", image: "MICRODRAMACOVER/adinnerlostforever.png" },
    { title: "Back in 1979", type: "drama", info: "Micro-Drama", link: "https://youtu.be/yEDxVV-uo5M?si=v9zaX95y4bMnROR0", image: "MICRODRAMACOVER/backin1979.png" }
];

// 2. Specific Authors List
// 2. Specific Authors List
const authorsList = [
    { 
        id: 1, 
        title: "KYLA R. ROSELADA", 
        type: "author", 
        info: "BSEd - English 3", 
        image: "roselada.jpeg", 
        bio: `I am Kyla R. Roselada, a 3rd-year Bachelor of Secondary Education student, majoring in English, in Bicol University Polangui. I was born on July 13, 2005 in Bacolod, Libon, Albay, and I am currently 20 years old. My parents are Marlon and Melita Roselada who are both farmers. Their sacrifices in sustaining our family inspired me to dream big in life. I am their youngest offspring, a distant sibling to the five others, the reason why my childhood was filled with books and movies, which I often enjoy in solitude. <br><br>
              I am naturally drawn to the English language particularly with the way it elevates any narratives, rhythmic or colloquial. Literature, in this sense, is made more captivating, not only because it intricately captures human emotions and experiences, but also speaks the language of power. Like a traditional bookworm, I prefer spending hours in a library to find a piece that is worthy of reading, and it only takes me a single page to determine it. That is why when I get to flip its second page, I make sure I get to close the book, and witness the last term in the epilogue. Personally, I don’t take reading as a habit, ironically, I treat it as an escape from reality, while using it as a tool to uncover the nature of life, and this is a confusing fact that only few would understand. Soon after, what began as passive intake inspired me to construct my own version of the piece I would willingly spend the last paragraph and stanza with, so I started writing as well. <br><br>
              My life as a writer is not simply confined with the published works I read, it is shaped by the real experiences I witness. This consciousness continues to remind me how words and literature timelessly encapsulate fleeting moments, making it a permanent collection of events that one may opt to revisit. Considering this truth pushed me to recognize that literature should speak for culture, so that what is truly valuable will be allowed to embody a sense of enduring permanence in a world where seconds easily get forgotten. <br><br>
              Aside from reading and writing, I also have a fair share of experience when it comes to volunteer tutoring. These events made me realize that a child’s performance in school largely depends on how his or her foundational skills are nurtured or ignored. If we look closely, having people who would stay patient to teach a child the basics of reading is a privilege that not everyone can afford, and many learners lose their dreams because of it. This taught me that knowing how to read alone is not enough, I have to make use of the leeway to teach others how to read, and I will make that possible through literature.`
    },
    { 
        id: 2, 
        title: "CHARNIE S. SALINAS", 
        type: "author", 
        info: "BSEd - English 3", 
        image: "charnie.png", 
        bio: `My name is Charnie S. Salinas, a 21-year-old third-year student pursuing a Bachelor of Secondary Education major in English at Bicol University Polangui. I was born on October 2, 2004, in Pres. Carlos P. Garcia, Bohol, and was raised in Camalig, Albay. I am the second child and the only daughter of Ma. Charlyn S. Salinas and Wayne Ll. Salinas, and I have three brothers. My eldest brother graduated from Bicol University Polangui with a degree in Mechanical Technology, while my two younger brothers are currently studying at Camalig National High School. <br><br>
              As a child, I didn’t particularly enjoy reading. I often chose to play outside with my friends and cousins instead of reading books. Sometimes I would feel so frustrated that I would cry when my mother asked me to read. However, my viewpoint began to change once I started high school. I was introduced to a broader array of literary genres that went beyond just fables, epics, and legends. I discovered stories that delved into themes of society, history, culture, and love, which ignited my growing passion for literature. <br><br>
              Out of everything, tales about love intrigued me the most. This fascination prompted me to delve into various reading platforms, including the Wattpad mobile app, where I found countless stories that deepened my love for reading. As I engaged with these works, I also became interested in writing, prompting me to create my own stories, poems, and songs. <br><br>
              Over time, reading became a source of comfort, especially during moments of sadness or solitude. Writing, on the other hand, became a meaningful outlet for expressing my thoughts and emotions. My experience shows how my initial hesitance towards reading blossomed into a true passion for literature. <br><br>
              What I value most about reading literature is that it goes beyond mere pastime or entertainment. It allows me to gain insights into diverse cultures, beliefs, and perspectives. More importantly, it broadens my understanding of the world and deepens my appreciation for the complexities of human experiences.` 
    },
    { 
        id: 3, 
        title: "KAYLA MAE P. OCBIAN", 
        type: "author", 
        info: "BSEd - English 3", 
        image: "ocbian.jpg", 
        bio: `My name is Kayla Mae P. Ocbian, and I am currently a third-year student at Bicol University Polangui, pursuing a Bachelor of Secondary Education with a major in English. I am 20 years old, born on August 30, 2005. I am the youngest of six siblings; I have two brothers and three sisters. I reside in Sitio Dalogo, Barangay Gamot, Polangui, Albay. <br><br>
              During my elementary years, I was an active participant in almost every school event. I enjoyed performing in school programs, taking on leadership roles, expressing my creativity through writing, and I was also included on the honor list. Additionally, I joined various school sports, which taught me the value of teamwork and discipline. Looking back, I am grateful for these experiences, as they helped shape my character and developed important life skills that continue to influence me today. <br><br>
              My writing journey began in elementary school when I participated as a feature writer and had the opportunity to represent my school in competitions, where I surprisingly won without expecting it. However, when I entered high school, I experienced a period of self-doubt and temporarily lost my motivation to write. I decided to take a break, but my passion for writing eventually brought me back in senior high school. Since then, I have continued to develop my skills. Each opportunity to write has been a valuable learning experience, inspiring me to grow both personally and creatively. <br><br>
              Beyond writing features, I enjoy crafting stories and poems whenever inspiration strikes. I believe that my reading habits, especially on Wattpad, have greatly influenced my writing. Wattpad stories have allowed me to escape reality and experience a wide array of emotions, from joy to sadness and everything in between. Reading diverse genres has broadened my understanding of the world and helped me see life from different perspectives. Many stories resonate with me, and I often find myself relating to the characters and themes, which motivates me to create my own stories.` 
    }
];

let currentFilter = 'all';

// Main display function
function displayMaterials(data, isAuthorsView = false) {
    const grid = document.getElementById('resourceGrid');
    if (!grid) return;
    grid.innerHTML = '';

    if (data.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #eee; padding: 40px;">No materials found.</p>';
        return;
    }

    data.forEach(item => {
        const action = isAuthorsView 
            ? `onclick="viewAuthorProfile(${item.id})"` 
            : `onclick="window.open('${item.link}', '_blank')"`;
        
        const btnText = isAuthorsView ? 'View Profile' : 'Watch Now';

        grid.innerHTML += `
            <div class="card" ${action} style="cursor:pointer">
                <div class="card-image">
                    <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300x180?text=Image+Not+Found'">
                </div>
                <div class="card-content">
                    <span class="badge ${item.type}">${item.type}</span>
                    <h3>${item.title}</h3>
                    <p style="color: #bbb; font-size: 14px; margin-top: 5px;">${item.info}</p>
                    <button class="view-btn">${btnText}</button>
                </div>
            </div>`;
    });
}

// NAVIGATION: Show Home
function showHome() {
    scrollToTop();
    document.getElementById('heroSection').style.display = 'flex';
    document.getElementById('filterContainer').style.display = 'flex';
    document.getElementById('backBtn').style.display = 'none';
    filterResources('all');
}

// NAVIGATION: Show Authors Page
function showAuthorsPage() {
    scrollToTop();
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('filterContainer').style.display = 'none';
    document.getElementById('backBtn').style.display = 'block';
    displayMaterials(authorsList, true);
}

// NAVIGATION: Show About Page
function showAboutPage() {
    scrollToTop();
    const grid = document.getElementById('resourceGrid');
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('filterContainer').style.display = 'none';
    document.getElementById('backBtn').style.display = 'block';

    grid.innerHTML = `
        <div class="about-container" style="grid-column: 1/-1; background: #1e1e1e; padding: 40px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); border-top: 6px solid #d4ef10; color: #eee;">
    <h1 style="color: #ffffff; margin-bottom: 20px;">About Lit Connects</h1>
    
    <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 20px; text-align: justify;">
        <strong>Lit Connects</strong> is a dedicated digital portal designed to improve the reading comprehension of Grade-7 learners. It incorporates relevant literary materials reflecting the historical and sociocultural contexts of the five upland barangays in Polangui, fostering deeper cultural connections. Its development is guided by the English 7 learning competencies in literary analysis across prose, poetry, and drama as outlined in the MATATAG curriculum, ensuring alignment with national educational standards. 
    </p>

    <h3 style="color: #ffffff; margin-top: 30px;">Our Vision</h3>
    
    <p style="font-size: 1rem; color: #bbb; line-height: 1.6; text-align: justify;">
        LIT Connects aspires to be a transformative digital platform that ignites a passion for literature among Grade-7 learners, foster cultural pride, and bridge connections to their local heritage. We envision a future where every student can effortlessly access meaningful literary materials, develop deep comprehension, and engage actively with literature—empowering them to become lifelong learners and culturally aware individuals.
    </p>

    <div style="margin-top: 40px; padding: 20px; background: #2a2a2a; border-radius: 10px;">
        <h4 style="color: #d4ef10;">Project Status</h4>
        <p style="font-size: 0.9rem; color: #888;">Current Year: 2026 | Location: Polangui, Albay</p>
    </div>
</div>`;
}

// NAVIGATION: Author Profile
function viewAuthorProfile(id) {
    scrollToTop();
    const author = authorsList.find(a => a.id === id);
    const grid = document.getElementById('resourceGrid');
    
 grid.innerHTML = `
        <div class="author-detail-wrapper" style="grid-column: 1/-1;">
            
            <div class="profile-top-section">
                <div class="profile-photo-square">
                    <img src="${author.image}" alt="${author.title}" onerror="this.src='https://via.placeholder.com/150x150?text=No+Photo'">
                </div>
                
                <div class="profile-header-text">
                    <h1>${author.title}</h1>
                    <p class="profile-subtitle">${author.info}</p>
                </div>
            </div>
            
            <hr class="profile-divider">
            
            <div class="profile-bio-text">${author.bio}</div>
            
        </div>`;
}

// Filter Logic
function filterResources(category) {
    document.getElementById('heroSection').style.display = 'flex';
    document.getElementById('filterContainer').style.display = 'flex';
    document.getElementById('backBtn').style.display = 'none';

    currentFilter = category;
    document.querySelectorAll('.btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${category}`);
    if (activeBtn) activeBtn.classList.add('active');

    const filtered = (category === 'all') ? materials : materials.filter(item => item.type === category);
    displayMaterials(filtered, false);
}

// Search Logic
function searchResources() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const searched = materials.filter(item => {
        const matchesText = item.title.toLowerCase().includes(searchTerm) || item.info.toLowerCase().includes(searchTerm);
        const matchesCategory = (currentFilter === 'all' || item.type === currentFilter);
        return matchesText && matchesCategory;
    });
    displayMaterials(searched, false);
}

// Utility
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayMaterials(materials);
});
function toggleMenu() {
    const nav = document.getElementById('nav-list');
    nav.classList.toggle('active');
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav-list').classList.remove('active');
    });
});