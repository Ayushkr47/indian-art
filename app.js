/**
 * Indian Art History — Interactive Portal Engine
 * Developed for CLA-I Assignment • CO1
 * Curators: Ayush Kashyap, Parishrut Singh, Sai Harshith Moluguri
 */

// ==========================================
// Comprehensive Dataset: Epochs, Artworks & Sites
// ==========================================
const artHeritageData = [
  {
    id: "indus-dancing-girl",
    title: "Indus Valley — Dancing Girl",
    year: "c. 2500 BCE",
    periodCategory: "ancient",
    mediumCategory: "Sculpture",
    type: "Lost-wax Bronze Sculpture",
    location: {
      name: "Mohenjo-daro",
      region: "Sindh",
      lat: 27.329,
      lng: 68.138
    },
    desc: "A celebrated 10.5 cm bronze figurine depicting a youthful woman standing in an assertive tribhanga-like posture, adorned with an armful of bangles and a necklace.",
    context: "Excavated from the HR area of Mohenjo-daro in 1926. The Indus Valley Civilization showcased urban sophistication, sanitary drainage, and highly refined metallurgical knowledge over 4,500 years ago.",
    why: "It is the world’s oldest iconic masterpiece of cire perdue (lost-wax casting), demonstrating profound anatomical observation, naturalistic stylization, and lively expressive agency.",
    tags: ["Indus Valley", "Bronze Casting", "Lost-Wax", "Ancient Urban"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gradIndus" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f5e6d0"/>
          <stop offset="100%" stop-color="#d4b896"/>
        </radialGradient>
      </defs>
      <rect width="160" height="120" fill="url(#gradIndus)" rx="8"/>
      <!-- Pedestal -->
      <path d="M45 106 L115 106 L110 114 L50 114 Z" fill="#8c5835" opacity="0.6"/>
      <!-- Head with bun -->
      <circle cx="82" cy="24" r="10" fill="#6d3c1b"/>
      <ellipse cx="91" cy="22" rx="5" ry="6" fill="#583015"/>
      <!-- Torso & hips -->
      <path d="M78 34 Q73 52 79 72 Q82 85 80 100" stroke="#6d3c1b" stroke-width="7" fill="none" stroke-linecap="round"/>
      <!-- Right hand on hip -->
      <path d="M76 43 L63 56 L72 65" stroke="#6d3c1b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Left arm with stacked bangles resting on leg -->
      <path d="M83 43 L97 58 L85 78" stroke="#6d3c1b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Stacked bangles lines -->
      <line x1="88" y1="48" x2="94" y2="54" stroke="#c49a45" stroke-width="2"/>
      <line x1="91" y1="52" x2="96" y2="57" stroke="#c49a45" stroke-width="2"/>
      <line x1="93" y1="58" x2="89" y2="65" stroke="#c49a45" stroke-width="2"/>
      <!-- Legs in slight relaxed bend -->
      <path d="M78 88 L74 106 M82 88 L85 106" stroke="#6d3c1b" stroke-width="6" stroke-linecap="round"/>
      <!-- Subtle highlight -->
      <circle cx="80" cy="22" r="3" fill="#9e5c30" opacity="0.7"/>
    </svg>`
  },
  {
    id: "ajanta-murals",
    title: "Ajanta Caves — Murals & Padmapani",
    year: "c. 2nd c. BCE – 6th c. CE",
    periodCategory: "classical",
    mediumCategory: "Painting",
    type: "Fresco-Secco Rock Murals",
    location: {
      name: "Ajanta Caves",
      region: "Maharashtra",
      lat: 20.552,
      lng: 75.703
    },
    desc: "Celebrated narrative murals depicting Jataka tales and Bodhisattvas. The iconic Padmapani (Bearer of the Lotus) epitomizes serene grace, divine compassion, and rhythmic fluidity.",
    context: "Carved into horse-shoe basalt cliffs above the Waghora River under Satavahana and Vakataka patronage. Ajanta served as a premier monastic university and sanctuary along Deccan trade routes.",
    why: "Ajanta defined the classical canon of Indian painting (Chitrasutra), pioneering foreshortening, psychological expression, subtle shading, and mineral pigment techniques that influenced all Asian Buddhist art.",
    tags: ["Ajanta", "Buddhist Art", "Vakataka", "Fresco", "Bodhisattva"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#3d2618" rx="8"/>
      <!-- Cave arch rock background -->
      <path d="M10 110 Q80 15 150 110 Z" fill="#634027"/>
      <!-- Bodhisattva aura / halo -->
      <circle cx="80" cy="46" r="26" fill="#caa168" opacity="0.6"/>
      <!-- Crown / Tiara with jewels -->
      <path d="M68 28 L80 14 L92 28 L80 23 Z" fill="#e0b853"/>
      <!-- Face -->
      <ellipse cx="80" cy="42" rx="14" ry="17" fill="#d9a56c"/>
      <!-- Serene eyes and tilak -->
      <path d="M74 41 Q77 44 80 41 M80 41 Q83 44 86 41" stroke="#3b1f13" stroke-width="1.8" fill="none"/>
      <!-- Shoulders & torso in triple bend -->
      <path d="M56 75 C65 58 72 58 80 60 C88 58 95 58 104 75" fill="#c79257"/>
      <!-- Blue lotus held in hand -->
      <path d="M96 68 Q106 60 102 50 C96 52 93 60 96 68 Z" fill="#3b6cb5"/>
      <line x1="97" y1="68" x2="101" y2="85" stroke="#255431" stroke-width="2.5"/>
      <!-- Ornate beaded necklace -->
      <path d="M72 63 Q80 72 88 63" stroke="#f0d58a" stroke-width="2.5" fill="none" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: "ellora-kailash",
    title: "Ellora — Kailash Monolith",
    year: "c. 8th century CE",
    periodCategory: "classical",
    mediumCategory: "Architecture",
    type: "Monolithic Rock-Cut Architecture",
    location: {
      name: "Ellora Caves",
      region: "Maharashtra",
      lat: 20.026,
      lng: 75.179
    },
    desc: "Cave 16 (Kailasanatha) is the largest monolithic rock excavation in the world, carved vertically top-down from a single cliff face by excavating over 200,000 tonnes of basalt.",
    context: "Commissioned under Rashtrakuta King Krishna I. Ellora is unique for its harmonious co-existence of Buddhist, Hindu, and Jain rock monuments in a contiguous escarpment.",
    why: "Represents an astonishing feat of architectural engineering, sculptural precision, and cosmological planning, embodying Mount Kailash on earth with dynamic multi-tiered relief panels.",
    tags: ["Ellora", "Rashtrakuta", "Monolithic", "Rock-Cut", "Shaivism"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#2c2725" rx="8"/>
      <!-- Excavated quarry cliff backdrop -->
      <path d="M0 0 L40 40 L35 120 L0 120 Z M160 0 L120 40 L125 120 L160 120 Z" fill="#443c39"/>
      <!-- Kailash Temple central Shikhara -->
      <path d="M80 18 L62 55 L98 55 Z" fill="#9c7857"/>
      <path d="M80 12 L77 18 L83 18 Z" fill="#c4a584"/>
      <!-- Tiered Mandapa -->
      <rect x="52" y="55" width="56" height="18" fill="#846345" rx="2"/>
      <rect x="46" y="73" width="68" height="24" fill="#6d5036" rx="2"/>
      <!-- Rock-cut carved pillars & elephants at base -->
      <rect x="44" y="97" width="72" height="18" fill="#583f2b"/>
      <circle cx="56" cy="106" r="6" fill="#846345"/>
      <circle cx="80" cy="106" r="6" fill="#846345"/>
      <circle cx="104" cy="106" r="6" fill="#846345"/>
      <!-- Highlights -->
      <line x1="80" y1="18" x2="80" y2="73" stroke="#e0c29d" stroke-width="1.5" opacity="0.6"/>
    </svg>`
  },
  {
    id: "chola-nataraja",
    title: "Chola Period — Shiva Nataraja",
    year: "c. 9th–13th century CE",
    periodCategory: "medieval",
    mediumCategory: "Sculpture",
    type: "Lost-Wax Temple Bronze",
    location: {
      name: "Thanjavur",
      region: "Tamil Nadu",
      lat: 10.787,
      lng: 79.137
    },
    desc: "Shiva dancing the cosmic dance of creation and destruction (Ananda Tandava) framed within a circular prabhamandala (aureole of flames), treading upon ignorance (Apasmara).",
    context: "Created by royal master guilds under imperial Chola patronage (Rajaraja I and Queen Sembiyan Mahadevi). These bronzes were carried in grand temple processions as Utsava Murtis.",
    why: "Praised by art historians like Ananda Coomaraswamy and Auguste Rodin as one of humankind's supreme sculptural harmonies—uniting science, metaphysical theology, and dynamic kinetic balance.",
    tags: ["Chola", "Panchaloha", "Nataraja", "Processional Bronze", "Tandava"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gradNataraja" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4a2511"/>
          <stop offset="100%" stop-color="#241107"/>
        </radialGradient>
      </defs>
      <rect width="160" height="120" fill="url(#gradNataraja)" rx="8"/>
      <!-- Prabhamandala (Aureole of Flames) -->
      <circle cx="80" cy="58" r="46" fill="none" stroke="#d49237" stroke-width="4.5"/>
      <!-- Flame tips around circle -->
      <circle cx="80" cy="12" r="3" fill="#ff7f24"/>
      <circle cx="112" cy="24" r="3" fill="#ff7f24"/>
      <circle cx="126" cy="58" r="3" fill="#ff7f24"/>
      <circle cx="112" cy="92" r="3" fill="#ff7f24"/>
      <circle cx="48" cy="24" r="3" fill="#ff7f24"/>
      <circle cx="34" cy="58" r="3" fill="#ff7f24"/>
      <circle cx="48" cy="92" r="3" fill="#ff7f24"/>
      <!-- Shiva head & Jatas (flying locks) -->
      <circle cx="80" cy="33" r="8" fill="#c48135"/>
      <line x1="62" y1="34" x2="98" y2="34" stroke="#c48135" stroke-width="2.5"/>
      <!-- 4 Arms: Upper right Damaru, Upper left Agni, Abhaya mudra, Gajahasta -->
      <path d="M80 43 L80 66" stroke="#c48135" stroke-width="6"/>
      <line x1="80" y1="46" x2="52" y2="38" stroke="#c48135" stroke-width="3"/>
      <circle cx="51" cy="37" r="2.5" fill="#f5b85d"/>
      <line x1="80" y1="46" x2="108" y2="37" stroke="#c48135" stroke-width="3"/>
      <circle cx="109" cy="36" r="3" fill="#ff5511"/>
      <line x1="80" y1="52" x2="62" y2="52" stroke="#c48135" stroke-width="3"/>
      <line x1="80" y1="52" x2="97" y2="65" stroke="#c48135" stroke-width="3"/>
      <!-- Legs: Right leg crushing Apasmara dwarf, Left leg lifted diagonally across -->
      <line x1="80" y1="66" x2="80" y2="88" stroke="#c48135" stroke-width="5" stroke-linecap="round"/>
      <path d="M80 66 L62 76 L52 70" stroke="#c48135" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Apasmara Dwarf on Lotus Base -->
      <rect x="66" y="88" width="28" height="6" fill="#8c5825" rx="3"/>
      <ellipse cx="80" cy="100" rx="30" ry="7" fill="#8a4f21"/>
    </svg>`
  },
  {
    id: "khajuraho-temples",
    title: "Khajuraho — Chandela Sculptures",
    year: "c. 10th–12th century CE",
    periodCategory: "medieval",
    mediumCategory: "Sculpture",
    type: "Nagara Temple Sandstone Carvings",
    location: {
      name: "Khajuraho",
      region: "Madhya Pradesh",
      lat: 24.831,
      lng: 79.919
    },
    desc: "Masterpieces of northern Nagara sandstone architecture, renowned for their intricate bands of apsaras, celestial dancers, musicians, warriors, and profound allegorical scenes.",
    context: "Built under the Chandela dynasty in the Vindhya mountains. Of the original 85 temples celebrating Hindu and Jain traditions, 25 survive today as UNESCO monuments.",
    why: "Exemplifies peak medieval Indian sculptural virtuosity, celebrating the four goals of human life (Dharma, Artha, Kama, Moksha) through sensuous, organic sandstone reliefs.",
    tags: ["Khajuraho", "Chandela", "Nagara", "Sandstone", "Apsaras"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#f6ecd7" rx="8"/>
      <!-- Warm sandstone temple spire silhouette -->
      <path d="M80 10 Q68 45 64 85 L96 85 Q92 45 80 10 Z" fill="#cb925d"/>
      <circle cx="80" cy="8" r="4" fill="#8c5225"/>
      <!-- Flanking Urushringas (mini spires) -->
      <path d="M60 45 Q52 70 50 85 L70 85 Z" fill="#b97c45"/>
      <path d="M100 45 Q108 70 110 85 L90 85 Z" fill="#b97c45"/>
      <!-- Relief frieze bands -->
      <rect x="42" y="85" width="76" height="24" fill="#a76834" rx="2"/>
      <line x1="42" y1="92" x2="118" y2="92" stroke="#e8c79c" stroke-width="1.5"/>
      <line x1="42" y1="100" x2="118" y2="100" stroke="#e8c79c" stroke-width="1.5"/>
      <!-- Stylized dancers in frieze -->
      <circle cx="56" cy="96" r="2.5" fill="#fdf0dd"/>
      <circle cx="80" cy="96" r="2.5" fill="#fdf0dd"/>
      <circle cx="104" cy="96" r="2.5" fill="#fdf0dd"/>
      <rect x="36" y="109" width="88" height="6" fill="#7d471d" rx="2"/>
    </svg>`
  },
  {
    id: "mughal-miniature",
    title: "Mughal Miniature Painting",
    year: "c. 16th–18th century CE",
    periodCategory: "miniature",
    mediumCategory: "Painting",
    type: "Court Manuscript Illumination",
    location: {
      name: "Agra & Delhi",
      region: "Delhi / UP",
      lat: 28.613,
      lng: 77.209
    },
    desc: "Intricately detailed court paintings depicting royal durbars, hunts, flora, fauna, and literary chronicles with single-hair brush accuracy and burnished gold leaf.",
    context: "Flourished in royal karkhanas (ateliers) under Emperors Akbar, Jahangir, and Shah Jahan. Master artists like Basawan, Daswanth, and Mansur fused Persian refined delicacy with Indian vibrant palettes and European aerial perspective.",
    why: "A brilliant synthesis of intercultural aesthetics that revolutionized documentary portraiture, natural history illustration, and manuscript narrative arts.",
    tags: ["Mughal", "Miniature", "Akbarnama", "Wasli", "Court Ateliers"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#f3dfb0" rx="8"/>
      <!-- Decorative floral border (Hashiya) -->
      <rect x="12" y="8" width="136" height="104" fill="#fff8e3" stroke="#87431d" stroke-width="3"/>
      <rect x="18" y="14" width="124" height="92" fill="#2d523a" opacity="0.12"/>
      <!-- Court arch window (Jharokha) -->
      <path d="M46 95 L46 50 Q80 20 114 50 L114 95 Z" fill="#ecd5a2" stroke="#d4923b" stroke-width="2"/>
      <!-- Royal figure with turban & jewel -->
      <ellipse cx="80" cy="52" rx="10" ry="12" fill="#d29e71"/>
      <!-- Ornate turban with plume -->
      <path d="M70 47 Q80 34 90 47 Z" fill="#b3362a"/>
      <path d="M72 38 Q70 26 75 24" stroke="#e8c75a" stroke-width="2" fill="none"/>
      <!-- Robe / Angrakha with gold sash (Patka) -->
      <path d="M68 64 Q80 72 92 64 L94 95 L66 95 Z" fill="#a8352b"/>
      <rect x="76" y="74" width="8" height="21" fill="#d4af37"/>
    </svg>`
  },
  {
    id: "rajasthani-miniature",
    title: "Rajasthani Miniature Painting",
    year: "c. 17th–19th century CE",
    periodCategory: "miniature",
    mediumCategory: "Painting",
    type: "Rajput School Miniature",
    location: {
      name: "Jaipur",
      region: "Rajasthan",
      lat: 26.912,
      lng: 75.787
    },
    desc: "Vibrant compositions dominated by intense cinnabar reds, turmeric yellows, lapis blues, and lyrical depictions of Radha-Krishna devotion, Barahmasa (seasons), and Ragamalas.",
    context: "Cultivated in royal Rajput principalities including Mewar, Marwar, Bundi, Kota, and Kishangarh. Nihal Chand's 'Bani Thani' stands as the quintessential icon of this genre.",
    why: "Transformed classical literature and musical modes into visual poetry, emphasizing emotional fervor (Bhakti), expressive eyes, and stylized natural landscapes.",
    tags: ["Rajasthani", "Rajput", "Ragamala", "Jaipur", "Bhakti"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#e85d3f" rx="8"/>
      <rect x="10" y="8" width="140" height="104" fill="#fcf6e8" stroke="#ffd700" stroke-width="2.5"/>
      <!-- Stylized starry night / peacock sky -->
      <rect x="14" y="12" width="132" height="42" fill="#1b2a47"/>
      <circle cx="120" cy="24" r="6" fill="#fffbe0"/>
      <!-- Traditional palace pavilion -->
      <path d="M30 65 L80 40 L130 65 Z" fill="#dfc08f"/>
      <!-- Figures: Blue-hued Krishna & Radha -->
      <circle cx="68" cy="74" r="7" fill="#4d7eb8"/>
      <circle cx="92" cy="75" r="7" fill="#d99f73"/>
      <!-- Garland & drapery -->
      <path d="M64 82 Q80 94 96 82" stroke="#ffeb79" stroke-width="2.5" fill="none"/>
      <path d="M60 82 L76 108 L54 108 Z" fill="#ebaa34"/>
      <path d="M84 82 L104 108 L84 108 Z" fill="#d4392f"/>
    </svg>`
  },
  {
    id: "madhubani-mithila",
    title: "Madhubani / Mithila Painting",
    year: "c. 18th–19th century CE (Ancient Roots)",
    periodCategory: "folk",
    mediumCategory: "Folk",
    type: "Regional Folk & Ritual Painting",
    location: {
      name: "Madhubani / Mithila",
      region: "Bihar",
      lat: 26.350,
      lng: 86.070
    },
    desc: "Folk art characterized by striking two-dimensional outlines, fish-scale textures, sacred fish, peacocks, trees of life, and ritual Kohbar motifs with no empty white spaces.",
    context: "Passed down matrilineally across generations in Mithila (Bihar). Originally painted on freshly plastered mud walls of domestic huts during marriages and festivals using twig brushes and natural dyes.",
    why: "Celebrates community ritual knowledge, environmental harmony, and female artistic agency, now recognized worldwide as an enduring icon of Indian living heritage.",
    tags: ["Madhubani", "Mithila", "Bihar", "Living Tradition", "Folk Art"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#faeed1" rx="8"/>
      <!-- Traditional double border with geometric hatch -->
      <rect x="8" y="8" width="144" height="104" fill="none" stroke="#9e2a14" stroke-width="3"/>
      <rect x="13" y="13" width="134" height="94" fill="none" stroke="#255938" stroke-width="1.5"/>
      <!-- Central Sacred Sun / Kamal Motif -->
      <circle cx="80" cy="60" r="32" fill="#fde076" stroke="#9e2a14" stroke-width="3"/>
      <circle cx="80" cy="60" r="14" fill="#e75b34" stroke="#9e2a14" stroke-width="2"/>
      <!-- Radiating floral / symbolic rays -->
      <path d="M80 20 L80 100 M40 60 L120 60 M52 32 L108 88 M108 32 L52 88" stroke="#9e2a14" stroke-width="2.5"/>
      <!-- Sacred Fish Motifs in corners -->
      <ellipse cx="32" cy="30" rx="10" ry="6" fill="#4281a4" transform="rotate(-25 32 30)"/>
      <ellipse cx="128" cy="90" rx="10" ry="6" fill="#4281a4" transform="rotate(-25 128 90)"/>
    </svg>`
  },
  {
    id: "puri-pattachitra",
    title: "Puri — Odisha Pattachitra",
    year: "c. 12th–19th century CE",
    periodCategory: "folk",
    mediumCategory: "Folk",
    type: "Traditional Cloth Scroll Painting",
    location: {
      name: "Puri",
      region: "Odisha",
      lat: 19.813,
      lng: 85.831
    },
    desc: "Rigorous cloth-based scroll paintings celebrating Lord Jagannath, Subhadra, Balabhadra, and Krishna-Leela with crisp calligraphic contours and vegetable/mineral colors.",
    context: "Created by Chitrakar hereditary painter communities centered in Puri and Raghurajpur village, closely intertwined with the ritual worship of Jagannath Temple.",
    why: "Exemplifies an unbroken lineage of indigenous preparation—from tamarind-seed treated cotton canvas to conch-shell white—merging classical iconography with vibrant folk energy.",
    tags: ["Pattachitra", "Odisha", "Puri", "Jagannath", "Cloth Scroll"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="120" fill="#2b1a11" rx="8"/>
      <!-- Ornate leaf border -->
      <rect x="10" y="8" width="140" height="104" fill="#a83222" stroke="#e8bd43" stroke-width="3"/>
      <!-- Temple triad / Jagannath large circular eyes -->
      <ellipse cx="80" cy="58" rx="36" ry="32" fill="#111111" stroke="#f4ce53" stroke-width="3"/>
      <!-- Iconic round sacred eyes -->
      <circle cx="68" cy="56" r="11" fill="#ffffff"/>
      <circle cx="68" cy="56" r="6" fill="#111111"/>
      <circle cx="68" cy="56" r="2.5" fill="#e3371e"/>
      <circle cx="92" cy="56" r="11" fill="#ffffff"/>
      <circle cx="92" cy="56" r="6" fill="#111111"/>
      <circle cx="92" cy="56" r="2.5" fill="#e3371e"/>
      <!-- Tilak & Vaishnava insignia -->
      <path d="M76 40 Q80 32 84 40 L84 48 L76 48 Z" fill="#ffffff"/>
      <path d="M68 76 Q80 86 92 76" stroke="#e3371e" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "warli-painting",
    title: "Warli Tribal Painting",
    year: "20th c. & Indigenous Prehistoric Roots",
    periodCategory: "folk",
    mediumCategory: "Folk",
    type: "Tribal Wall Art",
    location: {
      name: "Warli region (Thane / Palghar)",
      region: "Maharashtra",
      lat: 19.800,
      lng: 73.000
    },
    desc: "Monochromatic white figures painted on mud walls using elementary geometry: circles representing celestial bodies, triangles symbolizing mountains and trees, and lines indicating kinetic rhythm.",
    context: "Practiced by the indigenous Warli community in the Sahyadri mountains of Maharashtra. Made during rice harvests, weddings (Lagnacha Chawk), and fertility rituals using rice flour paste.",
    why: "A brilliant demonstration of how minimal, non-narrative geometry can articulate community communion, ecological harmony, and festive celebration without regal or courtly hierarchy.",
    tags: ["Warli", "Tribal Art", "Maharashtra", "Geometry", "Tarpa Dance"],
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Mud-clay ochre background -->
      <rect width="160" height="120" fill="#7a4224" rx="8"/>
      <!-- White rice paste circular communal dance (Tarpa) -->
      <circle cx="80" cy="62" r="38" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="6,4" opacity="0.6"/>
      <!-- Center musician / Tarpa player -->
      <circle cx="80" cy="50" r="4.5" fill="#ffffff"/>
      <path d="M76 56 L84 56 L80 64 Z M76 72 L84 72 L80 64 Z" fill="#ffffff"/>
      <line x1="80" y1="72" x2="76" y2="82" stroke="#ffffff" stroke-width="2"/>
      <line x1="80" y1="72" x2="84" y2="82" stroke="#ffffff" stroke-width="2"/>
      <!-- Dancers forming the circle -->
      <!-- Dancer 1 -->
      <circle cx="114" cy="54" r="3.5" fill="#ffffff"/>
      <polygon points="111,58 117,58 114,64" fill="#ffffff"/>
      <polygon points="111,70 117,70 114,64" fill="#ffffff"/>
      <line x1="114" y1="70" x2="111" y2="78" stroke="#ffffff" stroke-width="1.8"/>
      <line x1="114" y1="70" x2="117" y2="78" stroke="#ffffff" stroke-width="1.8"/>
      <!-- Dancer 2 -->
      <circle cx="46" cy="54" r="3.5" fill="#ffffff"/>
      <polygon points="43,58 49,58 46,64" fill="#ffffff"/>
      <polygon points="43,70 49,70 46,64" fill="#ffffff"/>
      <line x1="46" y1="70" x2="43" y2="78" stroke="#ffffff" stroke-width="1.8"/>
      <line x1="46" y1="70" x2="49" y2="78" stroke="#ffffff" stroke-width="1.8"/>
      <!-- Dancer 3 (bottom) -->
      <circle cx="80" cy="94" r="3.5" fill="#ffffff"/>
      <polygon points="77,98 83,98 80,103" fill="#ffffff"/>
      <polygon points="77,108 83,108 80,103" fill="#ffffff"/>
      <line x1="80" y1="108" x2="77" y2="114" stroke="#ffffff" stroke-width="1.8"/>
      <line x1="80" y1="108" x2="83" y2="114" stroke="#ffffff" stroke-width="1.8"/>
      <!-- Tribal tree of life symbol top corner -->
      <line x1="20" y1="18" x2="20" y2="38" stroke="#ffffff" stroke-width="2"/>
      <line x1="20" y1="24" x2="28" y2="18" stroke="#ffffff" stroke-width="1.8"/>
      <line x1="20" y1="28" x2="12" y2="22" stroke="#ffffff" stroke-width="1.8"/>
    </svg>`
  }
];

// ==========================================
// Application State & Controller
// ==========================================
let currentMap = null;
let mapMarkers = {};
let activeTab = "timelineView";
let activeModalItem = null;

document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initTheme();
  renderTimeline(artHeritageData);
  initTabs();
  initFilters();
  initModalListeners();
  initGeospatialMap();
});

// Initialize Lucide Icons
function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ==========================================
// Theme Management (Light Parchment / Dark Imperial)
// ==========================================
function initTheme() {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("iaf_theme") || "light";
  setTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const newTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(newTheme);
  });

  function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("iaf_theme", theme);

    if (theme === "dark") {
      themeIcon.setAttribute("data-lucide", "sun");
      themeLabel.textContent = "Light Mode";
    } else {
      themeIcon.setAttribute("data-lucide", "moon");
      themeLabel.textContent = "Dark Mode";
    }
    initIcons();
  }
}

// ==========================================
// Timeline Rendering
// ==========================================
function renderTimeline(items) {
  const container = document.getElementById("timelineList");
  const filterStats = document.getElementById("filterStats");
  
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 60px 20px; background:var(--card-bg); border-radius:var(--radius-md); border:1px dashed var(--card-border);">
        <i data-lucide="compass" style="width:48px; height:48px; color:var(--text-subtle); margin-bottom:12px;"></i>
        <h3 style="font-family:var(--font-serif); margin-bottom:6px;">No Artworks Found</h3>
        <p style="color:var(--text-muted); font-size:14px;">Try refining your search keyword or clearing the filters.</p>
      </div>
    `;
    filterStats.innerHTML = `Found <strong>0</strong> matching traditions`;
    initIcons();
    return;
  }

  filterStats.innerHTML = `Showing <strong>${items.length}</strong> historical traditions`;

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.id = `card-${item.id}`;
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.title}, ${item.year}`);

    const tagsHtml = item.tags.slice(0, 3).map(tag => `<span class="card-tag">${tag}</span>`).join("");

    card.innerHTML = `
      <div class="art" aria-hidden="true">${item.svg}</div>
      <div class="card-body">
        <div class="card-top-meta">
          <span class="year">${item.year}</span>
          <span class="location-tag">
            <i data-lucide="map-pin"></i> ${item.location.name} (${item.location.region})
          </span>
        </div>
        <h2 class="card-title">${item.title}</h2>
        <div class="card-type">
          <i data-lucide="sparkle"></i> ${item.type}
        </div>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer-action">
          <div class="card-tags">${tagsHtml}</div>
          <div class="card-btn-group">
            <button class="btn-sm btn-details" onclick="event.stopPropagation(); openModalById('${item.id}')">
              <i data-lucide="eye"></i> Deep Dive
            </button>
            <button class="btn-sm btn-map-jump" onclick="event.stopPropagation(); jumpToMap('${item.id}')">
              <i data-lucide="navigation"></i> Map
            </button>
          </div>
        </div>
      </div>
    `;

    // Click on entire card opens modal
    card.addEventListener("click", () => openModalById(item.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModalById(item.id);
      }
    });

    container.appendChild(card);
  });

  initIcons();
}

// ==========================================
// Filtering & Search Logic
// ==========================================
function initFilters() {
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const periodFilter = document.getElementById("periodFilter");
  const typeFilter = document.getElementById("typeFilter");

  function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    const period = periodFilter.value;
    const type = typeFilter.value;

    clearSearchBtn.style.display = query ? "block" : "none";

    const filtered = artHeritageData.filter(item => {
      // Period filter
      if (period !== "all" && item.periodCategory !== period) {
        return false;
      }
      // Type/Medium filter
      if (type !== "all" && item.mediumCategory !== type) {
        return false;
      }
      // Search query
      if (query) {
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchDesc = item.desc.toLowerCase().includes(query);
        const matchYear = item.year.toLowerCase().includes(query);
        const matchLoc = item.location.name.toLowerCase().includes(query) || item.location.region.toLowerCase().includes(query);
        const matchType = item.type.toLowerCase().includes(query);
        const matchTags = item.tags.some(t => t.toLowerCase().includes(query));
        return matchTitle || matchDesc || matchYear || matchLoc || matchType || matchTags;
      }
      return true;
    });

    renderTimeline(filtered);
  }

  searchInput.addEventListener("input", applyFilters);
  periodFilter.addEventListener("change", applyFilters);
  typeFilter.addEventListener("change", applyFilters);

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    applyFilters();
    searchInput.focus();
  });
}

// ==========================================
// Tab Navigation
// ==========================================
function initTabs() {
  const tabs = document.querySelectorAll(".tab-btn");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");
      if (targetTab === "authorsSection") {
        const authorsSec = document.getElementById("authorsSection");
        if (authorsSec) {
          authorsSec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      switchTab(targetTab);
    });
  });
}

function switchTab(tabId) {
  activeTab = tabId;
  const tabs = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".view-panel");

  tabs.forEach(t => {
    if (t.getAttribute("data-tab") === tabId) {
      t.classList.add("active");
    } else {
      t.classList.remove("active");
    }
  });

  panels.forEach(p => {
    if (p.id === tabId) {
      p.classList.add("active");
    } else {
      p.classList.remove("active");
    }
  });

  // If opening map tab, make sure Leaflet recalculates dimensions
  if (tabId === "mapView" && currentMap) {
    setTimeout(() => {
      currentMap.invalidateSize();
    }, 200);
  }

  window.scrollTo({ top: document.querySelector(".view-tabs").offsetTop - 20, behavior: "smooth" });
}

// ==========================================
// Geospatial Map (Leaflet.js)
// ==========================================
function initGeospatialMap() {
  if (typeof L === "undefined") {
    console.warn("Leaflet library not loaded yet");
    return;
  }

  const mapContainer = document.getElementById("map");
  if (!mapContainer) return;

  // Center on India subcontinent
  currentMap = L.map("map", {
    scrollWheelZoom: false
  }).setView([22.5, 78.9], 5);

  // Elegant warm CartoDB Positron / OSM tiles
  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 18
  }).addTo(currentMap);

  // Custom marker pin HTML
  const customIcon = L.divIcon({
    className: "custom-pin-wrap",
    html: `<div class="custom-pin"><div class="custom-pin-inner"></div></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  // Plot each artwork location
  artHeritageData.forEach(item => {
    const marker = L.marker([item.location.lat, item.location.lng], { icon: customIcon }).addTo(currentMap);

    const popupContent = `
      <div class="popup-container">
        <div class="popup-region">${item.location.region} • ${item.year}</div>
        <h3 class="popup-title">${item.title}</h3>
        <div class="popup-art">${item.type}</div>
        <p class="popup-desc">${item.desc}</p>
        <button class="popup-btn" onclick="jumpToTimeline('${item.id}')">
          📜 View in Timeline
        </button>
      </div>
    `;

    marker.bindPopup(popupContent);
    mapMarkers[item.id] = marker;
  });

  // Quick region filter buttons
  const regionChips = document.querySelectorAll("[data-map-filter]");
  regionChips.forEach(chip => {
    chip.addEventListener("click", () => {
      regionChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      const filterRegion = chip.getAttribute("data-map-filter");
      if (filterRegion === "all") {
        currentMap.flyTo([22.5, 78.9], 5, { duration: 1.2 });
      } else {
        const matched = artHeritageData.filter(i => i.location.region.toLowerCase().includes(filterRegion.toLowerCase()));
        if (matched.length > 0) {
          const group = new L.featureGroup(matched.map(m => mapMarkers[m.id]));
          currentMap.fitBounds(group.getBounds().pad(0.3), { duration: 1.2 });
          if (matched.length === 1) {
            mapMarkers[matched[0].id].openPopup();
          }
        }
      }
    });
  });

  // Reset Map View button
  document.getElementById("resetMapBtn").addEventListener("click", () => {
    regionChips.forEach(c => c.classList.remove("active"));
    document.querySelector('[data-map-filter="all"]').classList.add("active");
    currentMap.flyTo([22.5, 78.9], 5, { duration: 1 });
  });
}

// Navigate from Timeline directly to Map pin
function jumpToMap(id) {
  closeModal();
  switchTab("mapView");

  const item = artHeritageData.find(x => x.id === id);
  if (!item || !currentMap) return;

  setTimeout(() => {
    currentMap.flyTo([item.location.lat, item.location.lng], 8, {
      duration: 1.3
    });
    setTimeout(() => {
      if (mapMarkers[id]) {
        mapMarkers[id].openPopup();
      }
    }, 1400);
  }, 250);
}

// Navigate from Map popup to Timeline card
window.jumpToTimeline = function(id) {
  switchTab("timelineView");
  setTimeout(() => {
    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
      card.style.transform = "scale(1.03)";
      card.style.boxShadow = "0 0 0 3px var(--terracotta)";
      setTimeout(() => {
        card.style.transform = "";
        card.style.boxShadow = "";
      }, 1600);
    }
  }, 300);
};

// ==========================================
// Modal Dialog Controller
// ==========================================
function initModalListeners() {
  const modal = document.getElementById("modal");
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") {
      closeModal();
    }
  });

  document.getElementById("modalMapBtn").addEventListener("click", () => {
    if (activeModalItem) {
      jumpToMap(activeModalItem.id);
    }
  });
}

window.openModalById = function(id) {
  const item = artHeritageData.find(x => x.id === id);
  if (!item) return;

  activeModalItem = item;
  const modal = document.getElementById("modal");

  document.getElementById("martSvg").innerHTML = item.svg;
  document.getElementById("myear").textContent = item.year;
  document.getElementById("mtype").textContent = item.type;
  document.getElementById("mtitle").textContent = item.title;
  document.getElementById("mlocName").textContent = `${item.location.name}, ${item.location.region}`;
  document.getElementById("mdesc").textContent = item.desc;
  document.getElementById("mcontext").textContent = item.context;
  document.getElementById("mwhy").textContent = item.why;

  const tagsContainer = document.getElementById("mtags");
  tagsContainer.innerHTML = item.tags.map(t => `<span>${t}</span>`).join("");

  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; // Prevent background scroll
  initIcons();
};

window.closeModal = function() {
  const modal = document.getElementById("modal");
  modal.style.display = "none";
  document.body.style.overflow = "";
};
