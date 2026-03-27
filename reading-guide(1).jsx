import { useState, useMemo } from "react";
import { Search, BookOpen, Users, Clock, ChevronDown, ChevronRight, MapPin, X } from "lucide-react";

/* ═══════════════════ DATA ═══════════════════ */

const HW = [
  {
    id: 1, pages: "1–31", narrator: "Somlata", chapter: "Chapter 1",
    label: "HW 1",
    decade: "Probably late 1950s – early 1960s",
    decadeNote: "Best estimate, based on a textual clue in Ch. 3: Somlata mentions wanting to open a store selling radios and tape recorders — consumer electronics that were newly popular in India in the late 1960s–70s. Working backwards, her early chapters likely begin in the late 1950s to early 1960s.",
    summary: "Somlata, an 18-year-old from a poor family, marries into the declining Mitra Chowdhury zamindar household. Her husband Chakor (nicknamed Fuchu) is unemployed and the family survives by selling off land and jewelry. The formidable Pishima — the family patriarch's elderly, widowed sister — rules the house. When Pishima dies, the family frantically searches for her hidden jewelry box. But Pishima's ghost appears to Somlata and commands her to hide the box. Somlata obeys, terrified, and is now burdened with a dangerous secret.",
    lookFor: [
      "How does Somlata describe the Mitra household when she first arrives?",
      "What is the family's attitude toward work and money?",
      "Why does Pishima choose Somlata — the newest, least powerful family member — to guard the jewelry box?",
      "What power dynamics do you notice among the women of the household?"
    ]
  },
  {
    id: 2, pages: "35–59", narrator: "Boshon", chapter: "Chapter 2",
    label: "HW 2",
    decade: "Probably late 1970s – 1980s",
    decadeNote: "Best estimate: Boshon was born near the end of Somlata's chapters (late 1960s–70s), so as a young adult she'd likely be in this era. Amalesh returning from America fits the period when studying or working abroad was becoming more common for educated Indians.",
    summary: "The narration shifts without explanation to a completely new voice: Boshon, a bold, book-loving young woman on a school picnic under a luminous moon. While her friend Priti chatters about her fiancé Nitish, Boshon feels detached from romantic pursuits. She wanders off alone, reflecting on loneliness and independence. Memories of a brilliant but emotionally distant schoolmate, Amalesh, surface. When the group's lorry breaks down, the girls push it together in a moment of joyful camaraderie. Boshon emerges as fiercely independent, questioning traditional expectations for women — though haunted by a quiet melancholy. Pay attention to any details that might hint at who she is and how she connects to Somlata's story.",
    lookFor: [
      "How does Boshon's voice and worldview differ from Somlata's?",
      "What is Boshon's attitude toward marriage and romance? What experiences shaped this?",
      "Why does the author withhold information about who Boshon is in relation to the other characters?",
      "What role does the natural world (the moon, the landscape) play in this chapter?"
    ]
  },
  {
    id: 3, pages: "63–87", narrator: "Somlata", chapter: "Chapter 3 (first half)",
    label: "HW 3",
    decade: "Probably late 1960s – early 1970s",
    decadeNote: "Textual clue: Somlata mentions wanting to open a store selling radios and tape recorders — consumer electronics that were newly popular in India in the late 1960s–70s. This is our best anchor for the novel's timeline.",
    summary: "Somlata's narration resumes. Pishima's ghost haunts her daily life — spoiling her cooking, predicting she'll become a widow, taunting her about Chakor's faithfulness. When the family faces financial collapse, Somlata makes a bold move: she sells her own wedding jewelry to fund a sari shop for Chakor, defying the family's belief that trade is beneath their aristocratic dignity. The shop begins to bring in money. Somlata also learns of Chakor's visits to a woman named Kamala, but resists Pishima's attempts to weaponize her jealousy.",
    lookFor: [
      "How does Pishima's ghost interact with Somlata? Is she purely malicious, or something more complex?",
      "What does it mean that Somlata sells her own jewelry (not Pishima's)?",
      "How do the men of the family react to the idea of running a shop? Why?",
      "How does Somlata respond to learning about Chakor's mistress? What does Pishima want her to do — and why does Somlata refuse?"
    ]
  },
  {
    id: 4, pages: "87–111", narrator: "Somlata", chapter: "Chapter 3 (second half)",
    label: "HW 4",
    decade: "Probably late 1960s – early 1970s (continued)",
    decadeNote: "Continuous with HW 3 — still anchored by the tape recorder clue. Somlata's practical ambition (expanding the shop) contrasts sharply with the men's clinging to an aristocratic identity that has no legal or economic basis anymore.",
    summary: "Somlata continues to navigate family conflict as relatives express disdain for Chakor's shop. Despite external pressures, Somlata fosters love and stability in her marriage, encouraging Chakor to rediscover purpose. Pishima's ghostly presence grows more menacing, taunting Somlata and goading her toward revenge or an affair. The chapter culminates in a tender moment between Somlata and Chakor, and the joyful arrival of a baby daughter.",
    lookFor: [
      "How has Somlata changed from the meek bride we met in Chapter 1?",
      "Pishima goads Somlata toward revenge and an affair. Why does Somlata refuse? What does this tell us about her character?",
      "What details does Mukhopadhyay give us about the new baby? Do any of them feel significant?",
      "What is the significance of the baby being a girl in the context of this story?"
    ]
  },
  {
    id: 5, pages: "115–141", narrator: "Boshon", chapter: "Chapter 4",
    label: "HW 5",
    decade: "Probably late 1970s – 1980s",
    decadeNote: "Best estimate: Boshon was born near the end of Somlata's chapters (late 1960s–70s), so as a young adult she'd likely be in this era. Amalesh returning from America fits the period when studying or working abroad was becoming more common for educated Indians.",
    summary: "Boshon narrates again. She lives alone on the second floor of her family's house, relishing her independence. Conversations with friends reveal her complex feelings about beauty, wealth, and expectation. Her mother insists she safeguard an old jewelry box belonging to a deceased great-aunt. Boshon reconnects with Amalesh, who has returned from America, stirring unresolved feelings. The chapter weaves together themes of independence, familial legacy, and the question of whether love is worth the vulnerability it demands. The novella ends with a famously open, abrupt conclusion.",
    lookFor: [
      "By the end of this chapter, do you have a clearer sense of who Boshon is and how she connects to Somlata's story?",
      "In what ways does Boshon resemble Pishima? In what ways is she different?",
      "What does the jewelry box mean to Boshon — and why might her mother be so insistent about it?",
      "Why do you think Mukhopadhyay chose to end the novel the way he did?"
    ]
  }
];

const PLOT_TIMELINE = [
  { hw: 1, event: "Somlata marries into the Mitra family", detail: "18-year-old Somlata arrives at the once-grand but now crumbling Mitra household. Her husband Chakor is 32 and unemployed.", type: "somlata" },
  { hw: 1, event: "Somlata discovers the family's poverty", detail: "The zamindar family spent their remaining wealth on the wedding itself. They survive by selling land and pawning jewelry.", type: "somlata" },
  { hw: 1, event: "Pishima dies", detail: "The elderly widow Roshomoyee (Pishima) dies at about 70, after nearly six decades of enforced widowhood.", type: "pishima" },
  { hw: 1, event: "The family searches for the jewelry box", detail: "Everyone tears the house apart looking for Pishima's gold — her dowry of roughly 100 bhoris, the family's most valuable remaining asset.", type: "pishima" },
  { hw: 1, event: "Pishima's ghost appears to Somlata", detail: "The dead aunt commands Somlata to hide the jewelry box and keep it from the rest of the family. Terrified, Somlata obeys.", type: "pishima" },
  { hw: 2, event: "Boshon's narration begins", detail: "A new voice enters — bold, bookish, independent. The reader doesn't yet know who she is or how she connects to Somlata's story.", type: "boshon" },
  { hw: 2, event: "The moonlit picnic", detail: "Boshon's school group goes on an outing. While her friend Priti chatters about romance, Boshon wanders off alone, preferring solitude.", type: "boshon" },
  { hw: 2, event: "Memories of Amalesh surface", detail: "Boshon recalls a brilliant but emotionally distant schoolmate. Despite her stated independence, the memory carries an unresolved longing.", type: "boshon" },
  { hw: 2, event: "Boshon returns and talks with Sreemoyee", detail: "After the picnic, Boshon speaks with her neighbor Sreemoyee, who has married into a miserly family. Sreemoyee has suffered a miscarriage — possibly due to inadequate medical care — and her behavior has become erratic: she sings loudly and makes strange noises. The conversation adds a shadow of domestic suffering to Boshon's world of independence.", type: "boshon" },
  { hw: 3, event: "Pishima haunts Somlata's daily life", detail: "The ghost spoils her cooking, predicts widowhood, taunts her about Chakor's faithfulness, and asks mortifyingly intimate questions.", type: "pishima" },
  { hw: 3, event: "Somlata sells her own jewelry", detail: "To fund a sari shop for Chakor, Somlata pawns her wedding necklace — not Pishima's hidden gold. A pivotal act of agency.", type: "somlata" },
  { hw: 3, event: "The sari shop opens", detail: "Despite the family's outrage that a zamindar would engage in trade, the shop begins to bring in money and stabilize their finances.", type: "somlata" },
  { hw: 3, event: "Somlata learns of Chakor's mistress", detail: "She discovers Chakor visits a woman named Kamala. Pishima urges revenge, but Somlata refuses to let bitterness consume her.", type: "somlata" },
  { hw: 4, event: "A young man begins following Somlata", detail: "Pishima notices and goads Somlata toward an affair, trying to weaponize her loneliness and frustration.", type: "pishima" },
  { hw: 4, event: "Family confrontation over the shop", detail: "The father-in-law and brothers-in-law confront Somlata about the family's decline, clinging to aristocratic pride over practical survival.", type: "somlata" },
  { hw: 4, event: "Boshon is born", detail: "The chapter ends with the arrival of Somlata's baby daughter.", type: "somlata" },
  { hw: 5, event: "Boshon lives alone upstairs", detail: "Now clearly Somlata's grown daughter, Boshon occupies the enormous upper rooms of the family house, relishing her solitude.", type: "boshon" },
  { hw: 5, event: "The jewelry box resurfaces", detail: "Somlata (now Boshon's mother) insists Boshon safeguard the same box Pishima entrusted to her decades ago.", type: "pishima" },
  { hw: 5, event: "Amalesh returns from America", detail: "Boshon's former schoolmate reappears, stirring feelings she thought she'd buried. Independence clashes with vulnerability.", type: "boshon" },
  { hw: 5, event: "The novella's abrupt ending", detail: "The story closes with a famously open, unresolved moment — leaving the reader to decide what comes next for Boshon.", type: "boshon" }
];

const GLOSSARY = [
  { term: "Pishima / Pishi", pronunciation: "PEE-shee-mah", definition: "Father's sister (paternal aunt). The family's name for Roshomoyee, the ghost who drives the plot.", category: "family" },
  { term: "Mashashuri", pronunciation: "MAH-shah-shoo-ree", definition: "Mother-in-law. Somlata's term for Chakor's mother.", category: "family" },
  { term: "Meja / Mejaa", pronunciation: "MAY-jah", definition: "Wife of the middle or elder brother. Refers to Bandana, Somlata's suspicious sister-in-law.", category: "family" },
  { term: "Baroma", pronunciation: "BAH-roh-mah", definition: "Elder aunt or wife of the eldest brother. Boshon's aunt, who holds traditional views on gender.", category: "family" },
  { term: "Fuchu", pronunciation: "FOO-choo", definition: "Chakor's family nickname — a diminutive pet name suggesting his status as the younger, babied son.", category: "family" },
  { term: "Roshomoyee", pronunciation: "ROH-sho-MOY-ee", definition: "Pishima's real name. Rarely used — the family knows her only by her kinship title.", category: "family" },
  { term: "Boudi", pronunciation: "BOW-dee", definition: "Elder brother's wife. A common respectful term in Bengali families.", category: "family" },
  { term: "Dada / da", pronunciation: "DAH-dah", definition: "Elder brother. 'Da' is an affectionate suffix — hence 'Amalesh da,' meaning 'older Amalesh.'", category: "family" },
  { term: "Didi", pronunciation: "DEE-dee", definition: "Elder sister. Also used respectfully for older women.", category: "family" },
  { term: "Baba", pronunciation: "BAH-bah", definition: "Father. Also used as a term of affection for children.", category: "family" },
  { term: "Ma", pronunciation: "MAH", definition: "Mother. Also used affectionately to address girls and women.", category: "family" },
  { term: "Goynar Baksho", pronunciation: "GOY-nar BOK-sho", definition: "The original Bengali title: 'The Jewelry Box.' The box containing Pishima's gold dowry is the story's central symbol.", category: "culture" },
  { term: "Stridhan", pronunciation: "STREE-dhun", definition: "A woman's personal property — primarily jewelry given at marriage. Legally hers alone. Pishima's box is her stridhan.", category: "culture" },
  { term: "Bhori", pronunciation: "BORE-ee", definition: "A unit of weight for gold (~11.66 grams). Pishima's box holds about 100 bhoris — a substantial fortune.", category: "culture" },
  { term: "Sari", pronunciation: "SAH-ree", definition: "A long unstitched cloth (5–9 yards) draped as a garment. Chakor opens a sari shop.", category: "culture" },
  { term: "Sindoor", pronunciation: "SIN-door", definition: "Red vermilion powder in a married woman's hair part. A key marker of married status. Widows must remove it.", category: "culture" },
  { term: "Shankha", pronunciation: "SHON-kha", definition: "White conch-shell bangles worn by married Bengali Hindu women. Removed upon widowhood.", category: "culture" },
  { term: "Andarmahal", pronunciation: "UN-dar-MAH-hal", definition: "The inner quarters where women lived, separated from public/male areas. Also called the zenana.", category: "culture" },
  { term: "Zenana", pronunciation: "zeh-NAH-nah", definition: "Women's quarters in a household (from Persian/Urdu). Same as andarmahal.", category: "culture" },
  { term: "Puja", pronunciation: "POO-jah", definition: "Hindu worship or prayer. Also refers to major festivals, especially Durga Puja — Bengal's biggest celebration.", category: "culture" },
  { term: "Durga Puja", pronunciation: "DOOR-gah POO-jah", definition: "Bengal's most important festival honoring the goddess Durga. Community celebrations, art, feasting, and new clothes.", category: "culture" },
  { term: "Shuntki", pronunciation: "SHOON-tkee", definition: "Dried fish — associated with poorer or rural communities. Somlata's refusal to eat it reflects class tensions.", category: "culture" },
  { term: "Thakur", pronunciation: "TAH-koor", definition: "Title of respect for landlords or upper-caste men. Can also refer to a deity or idol.", category: "culture" },
  { term: "Namaskar", pronunciation: "NAH-mosh-kar", definition: "Formal Bengali greeting, said with palms pressed together. More formal than 'namaste.'", category: "culture" },
  { term: "Paan", pronunciation: "PAHN", definition: "Betel leaf filled with areca nut, chewed as a mild stimulant and digestive. Common after meals.", category: "culture" },
  { term: "Hookah", pronunciation: "HOO-kah", definition: "Water pipe for smoking tobacco. Once a mark of leisure and status in zamindar households.", category: "culture" },
  { term: "Lorry", pronunciation: "LOR-ee", definition: "A truck (British English, standard in India). The vehicle that breaks down during Boshon's picnic.", category: "culture" },
  { term: "Scooter", pronunciation: "SKOO-ter", definition: "Small motorized two-wheeler (like a Vespa). Boshon rides one — a symbol of her modern independence.", category: "culture" },
  { term: "Dhoti", pronunciation: "DOH-tee", definition: "Men's garment — a long cloth wrapped around the waist and legs. Traditional Bengali Hindu dress.", category: "culture" },
  { term: "Kurta", pronunciation: "KOOR-tah", definition: "Loose-fitting shirt or tunic worn by men and women across South Asia.", category: "culture" },
  { term: "Luchi", pronunciation: "LOO-chee", definition: "Deep-fried puffed bread from white flour. A beloved Bengali treat for special occasions.", category: "culture" },
  { term: "Dal", pronunciation: "DAHL", definition: "Cooked lentil dish — a staple of daily meals across India and Bangladesh.", category: "culture" },
  { term: "Bhaat", pronunciation: "BAHT", definition: "Cooked rice — the centerpiece of every Bengali meal.", category: "culture" },
  { term: "Hilsa / Ilish", pronunciation: "HIL-sah / IH-lish", definition: "Prized river fish, the 'king of fish' in Bengali cuisine. A cultural identity marker.", category: "culture" },
  { term: "Zamindar", pronunciation: "zah-MEEN-dar", definition: "Hereditary landowner under the British system. The Mitra family's former status — now in decline.", category: "history" },
  { term: "Zamindari", pronunciation: "zah-meen-DAH-ree", definition: "The zamindar system or estate. 'Zamindari abolition' = the 1950s laws ending the landlord system.", category: "history" },
  { term: "Desh", pronunciation: "DAYSH", definition: "Homeland. For displaced Bengalis, it means their ancestral home in East Bengal — a place of deep emotional loss.", category: "history" },
  { term: "Partition", pronunciation: "par-TIH-shun", definition: "The 1947 division of British India into India and Pakistan. Bengal was split: West (India), East (Pakistan, later Bangladesh).", category: "history" },
  { term: "Kolkata / Calcutta", pronunciation: "kol-KAH-tah", definition: "Capital of West Bengal. After Partition, millions of Hindu refugees fled here. Renamed from Calcutta in 2001.", category: "history" },
  { term: "East Bengal", pronunciation: "as written", definition: "Eastern portion of Bengal — became East Pakistan (1947), then Bangladesh (1971).", category: "history" },
  { term: "Mymensingh", pronunciation: "MY-men-sing", definition: "City in present-day Bangladesh where author Mukhopadhyay was born.", category: "history" },
  { term: "Sahitya Akademi", pronunciation: "SAH-hit-ya ah-KAH-dem-ee", definition: "India's national academy of letters. Its fellowship is the country's highest literary honor.", category: "history" },
  { term: "Permanent Settlement", pronunciation: "as written", definition: "1793 British law formalizing zamindars as hereditary landowners in Bengal.", category: "history" }
];

const HIST_TIMELINE = [
  { year: "1793", event: "Permanent Settlement Act", detail: "British formalize the zamindar system, creating the hereditary landlord class the Mitra family belongs to." },
  { year: "1856", event: "Hindu Widow's Remarriage Act", detail: "Technically allows remarriage, but social stigma makes it nearly impossible for women like Pishima." },
  { year: "1935", event: "Author born", detail: "Shirshendu Mukhopadhyay born in Mymensingh, British Bengal (now Bangladesh)." },
  { year: "1947", event: "Partition of Bengal", detail: "Bengal split along religious lines. Hindu zamindars lose everything and flee to Kolkata." },
  { year: "1950–51", event: "Zamindari Abolition", detail: "Indian government ends the landlord system. Former aristocrats lose all remaining authority." },
  { year: "1971", event: "Bangladesh Liberation War", detail: "East Pakistan becomes Bangladesh. Another wave of ~7.2 million refugees enters India." },
  { year: "1993", event: "Novel published", detail: "Goynar Baksho appears in the Puja issue of Desh, Bengal's most prestigious literary magazine." },
  { year: "2013", event: "Film released", detail: "Director Aparna Sen's adaptation stars Konkona Sen Sharma (Somlata) and Moushumi Chatterjee (Pishima)." },
  { year: "2020", event: "English translation", detail: "Arunava Sinha's translation published by HarperVia — the edition your class is reading." }
];

const CATS = { family: "Family Terms", culture: "Culture & Daily Life", history: "History & Places" };
const CAT_COLORS = { family: "#B5451B", culture: "#C17817", history: "#4A7C3F" };
const TYPE_COLORS = { somlata: "#B5451B", boshon: "#4A7C3F", pishima: "#9B7B2F" };

/* ═══════════ MAP (Wikipedia image) ═══════════ */

function PartitionMap() {
  return (
    <div style={{ margin: "16px 0" }}>
      <svg viewBox="0 0 400 460" style={{ width: "100%", maxWidth: 380, display: "block", margin: "0 auto" }}>
        <rect width="400" height="460" fill="#FAF4EA" rx="8" />
        <text x="200" y="36" textAnchor="middle" fontSize="14" fontWeight="600" fill="#3D2B1F" fontFamily="Georgia, serif">The Partition of Bengal, 1947</text>
        <text x="200" y="52" textAnchor="middle" fontSize="10" fill="#8B7B6B" fontStyle="italic" fontFamily="Georgia, serif">Hindu families like the Mitras fled East Bengal for Kolkata</text>
        <path d="M100,400 Q200,370 300,400 L300,460 L100,460 Z" fill="#C5D5E4" opacity="0.4" />
        <text x="200" y="435" textAnchor="middle" fontSize="10" fill="#6B8BA4" fontStyle="italic" fontFamily="Georgia, serif">Bay of Bengal</text>
        <path d="M220,80 L305,98 L325,155 L315,215 L295,275 L275,330 L255,370 L220,385 L200,350 L190,290 L200,235 L210,175 L210,115 Z" fill="#EEDCC4" stroke="#B5451B" strokeWidth="1.5" strokeDasharray="6,3" />
        <text x="258" y="210" textAnchor="middle" fontSize="12" fontWeight="600" fill="#8B5E3C" fontFamily="Georgia, serif">East Bengal</text>
        <text x="258" y="228" textAnchor="middle" fontSize="9" fill="#A07850" fontStyle="italic" fontFamily="Georgia, serif">(East Pakistan 1947;</text>
        <text x="258" y="240" textAnchor="middle" fontSize="9" fill="#A07850" fontStyle="italic" fontFamily="Georgia, serif">Bangladesh 1971)</text>
        <path d="M80,95 L210,115 L210,175 L200,235 L190,290 L200,350 L220,385 L178,405 L138,385 L100,340 L80,275 L70,215 L75,155 Z" fill="#E4EDDA" stroke="#4A7C3F" strokeWidth="1.5" />
        <text x="140" y="230" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3D6832" fontFamily="Georgia, serif">West Bengal</text>
        <text x="140" y="248" textAnchor="middle" fontSize="9" fill="#5A8A4E" fontStyle="italic" fontFamily="Georgia, serif">(India)</text>
        <text x="213" y="140" textAnchor="middle" fontSize="8" fill="#B5451B" fontFamily="Georgia, serif" transform="rotate(82, 213, 140)">PARTITION LINE</text>
        <circle cx="162" cy="345" r="5.5" fill="#B5451B" stroke="#FAF4EA" strokeWidth="2" />
        <text x="145" y="365" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3D2B1F" fontFamily="Georgia, serif">Kolkata</text>
        <text x="145" y="376" textAnchor="middle" fontSize="8" fill="#8B7B6B" fontStyle="italic" fontFamily="Georgia, serif">(Calcutta)</text>
        <circle cx="268" cy="148" r="4.5" fill="#C17817" stroke="#FAF4EA" strokeWidth="2" />
        <text x="268" y="140" textAnchor="middle" fontSize="9" fontWeight="600" fill="#3D2B1F" fontFamily="Georgia, serif">Mymensingh</text>
        <defs><marker id="ah" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#B5451B" /></marker></defs>
        <path d="M256,158 Q218,250 172,335" fill="none" stroke="#B5451B" strokeWidth="1.5" strokeDasharray="4,4" markerEnd="url(#ah)" />
        <text x="200" y="278" textAnchor="middle" fontSize="8" fill="#B5451B" fontStyle="italic" fontFamily="Georgia, serif" transform="rotate(-50, 200, 278)">Migration after Partition</text>
        <rect x="20" y="410" width="9" height="9" fill="#E4EDDA" stroke="#4A7C3F" strokeWidth="1" />
        <text x="33" y="419" fontSize="9" fill="#3D2B1F" fontFamily="Georgia, serif">West Bengal (India)</text>
        <rect x="20" y="425" width="9" height="9" fill="#EEDCC4" stroke="#B5451B" strokeWidth="1" strokeDasharray="3,2" />
        <text x="33" y="434" fontSize="9" fill="#3D2B1F" fontFamily="Georgia, serif">East Bengal (Bangladesh)</text>
      </svg>
      <p style={{ fontSize: 11, color: "#8B7B6B", textAlign: "center", marginTop: 6, fontStyle: "italic", lineHeight: 1.4 }}>
        The author was born in Mymensingh and migrated to Kolkata as a child during Partition. (Diagram — for the full Wikipedia map, see the GitHub-hosted version.)
      </p>
    </div>
  );
}

/* ═══════════ FAMILY TREE ═══════════ */

function FamilyTree() {
  const [selected, setSelected] = useState(null);
  const [showOutsiders, setShowOutsiders] = useState(false);

  const familyPeople = {
    pishima: { name: "Pishima (Roshomoyee)", role: "The Ghost Aunt", desc: "Married at 7, widowed at 12. Spent ~58 years as a child widow — denied colored clothing, jewelry, rich food, and any possibility of love. After death, her ghost haunts Somlata: bitter, profane, darkly funny, and determined to control the jewelry box from beyond the grave. The emotional engine of the entire story.", color: "#9B7B2F" },
    fatherInLaw: { name: "Father-in-law", role: "Pishima's Younger Brother", desc: "Head of the declining Mitra household. Opposes the family engaging in trade, clinging to zamindar pride as the family goes bankrupt.", color: null },
    mashashuri: { name: "Mashashuri", role: "Mother-in-law", desc: "More sympathetic to Somlata than others. Privately acknowledges the men are lazy and advises Somlata to push Chakor toward productivity.", color: null },
    elderBro: { name: "Elder Brother", role: "Chakor's Older Brother", desc: "Equally idle as Chakor. Married to Meja. Shares the belief that labor is beneath their zamindar dignity.", color: null },
    meja: { name: "Meja (Bandana)", role: "Elder Sister-in-law", desc: "Suspects Somlata has Pishima's jewelry box and creates ongoing tension and suspicion in the household.", color: null },
    chakor: { name: "Chakor (Fuchu)", role: "Somlata's Husband", desc: "The younger son, 32 at marriage. Initially lazy and unemployed. Eventually persuaded by Somlata to open a sari shop. Has a mistress named Kamala.", color: null },
    somlata: { name: "Somlata", role: "Narrator · Ch. 1 & 3", desc: "An 18-year-old from a poor family who marries in. Meek at first, she gradually reveals deep intelligence and determination. Hides the jewelry box, starts the business, holds everything together — all while managing a ghost.", color: "#B5451B" },
    boshon: { name: "Boshon", role: "Narrator · Ch. 2 & 4", desc: "Educated, rebellious, feminist. Rides a scooter, devours books, rejects marriage. Her voice is completely unlike Somlata's — fierce, ironic, and uncompromising. As you read, notice any details that might hint at how she connects to the family from Ch. 1.", color: "#4A7C3F" },
  };

  const outsiderPeople = {
    amalesh: {
      name: "Amalesh da",
      role: "Boshon's former classmate",
      appears: "Ch. 2 & 4",
      desc: "A brilliant, emotionally reserved young man from Boshon's school days. He goes to America and returns years later, stirring feelings Boshon had convinced herself she didn't have. His nickname 'da' suggests he was slightly older — a figure of intellectual admiration as well as unresolved romantic longing. His return in Chapter 4 creates the emotional climax the novella leaves unresolved.",
      color: "#4A7C3F"
    },
    sreemoyee: {
      name: "Sreemoyee",
      role: "Boshon's neighbor",
      appears: "Ch. 2",
      desc: "Boshon's neighbor who has married into a miserly family. She suffers a miscarriage — possibly the result of her family's unwillingness to spend on proper medical care. After this, her behavior becomes erratic: she sings loudly and makes unexpected noises. Boshon speaks with her upon returning from the field trip in Chapter 2. Sreemoyee's situation quietly illustrates the stakes of the conventional path Boshon refuses — the vulnerability that comes with financial dependence on a husband's family.",
      color: "#4A7C3F"
    },
    priti: {
      name: "Priti",
      role: "Boshon's friend",
      appears: "Ch. 2",
      desc: "Boshon's bubbly, romance-focused friend on the picnic. She chatters about her fiancé Nitish and can't understand why Boshon remains uninterested in finding a husband. Priti represents the conventional path Boshon rejects — not a villain, just someone who's made different choices.",
      color: "#4A7C3F"
    },
    kamala: {
      name: "Kamala",
      role: "Chakor's mistress",
      appears: "Ch. 3",
      desc: "The woman Chakor visits. She never appears directly in the narrative — we only learn of her through Somlata's discovery and Pishima's taunts. Her existence is used to test Somlata: will she respond with jealousy and revenge (as Pishima urges), or hold her marriage together anyway? Somlata chooses the latter.",
      color: "#B5451B"
    },
  };

  const allPeople = { ...familyPeople, ...outsiderPeople };
  const sel = selected ? allPeople[selected] : null;
  const isKey = k => k === "pishima" || k === "somlata" || k === "boshon";

  return (
    <div>
      {/* Family section */}
      <p style={{ fontStyle: "italic", color: "#7A6B5E", marginBottom: 16, lineHeight: 1.6, fontSize: 13 }}>
        Click any character for details. The three central women are highlighted.
      </p>
      {[
        { label: "Generation 1 — The Old World", keys: ["pishima", "fatherInLaw", "mashashuri"] },
        { label: "Generation 2 — Transition", keys: ["elderBro", "meja", "chakor", "somlata"] },
        { label: "Generation 3 — The Modern World", keys: ["boshon"] }
      ].map((gen, gi) => (
        <div key={gi}>
          {gi > 0 && <div style={{ display: "flex", justifyContent: "center", margin: "4px 0" }}><div style={{ width: 1, height: 16, background: "#D4C5B0" }} /></div>}
          <div style={{ textAlign: "center", marginBottom: 5 }}>
            <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "#A0927F" }}>{gen.label}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
            {gen.keys.map(k => (
              <button key={k} onClick={() => setSelected(selected === k ? null : k)}
                style={{ padding: "7px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 12, color: "#3D2B1F", transition: "all 0.15s", minWidth: 110,
                  border: selected === k ? "2px solid #C17817" : isKey(k) ? `2px solid ${familyPeople[k].color || "#B5451B"}` : "1px solid #D4C5B0",
                  background: selected === k ? "#FDF0E0" : isKey(k) ? "#FEF8F2" : "#FDFBF7" }}>
                <div style={{ fontWeight: 600 }}>{familyPeople[k].name}</div>
                <div style={{ fontSize: 10, color: "#8B7B6B", marginTop: 1 }}>{familyPeople[k].role}</div>
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Outside characters toggle */}
      <div style={{ marginTop: 20, borderTop: "1px solid #E0D5C8", paddingTop: 14 }}>
        <button onClick={() => setShowOutsiders(!showOutsiders)}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 13, color: "#5C4A3E", padding: 0, marginBottom: showOutsiders ? 12 : 0 }}>
          {showOutsiders ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          <span style={{ fontWeight: 600 }}>Outside the Family</span>
          <span style={{ fontSize: 11, color: "#A0927F" }}>— Amalesh, Sreemoyee, Priti, Kamala</span>
        </button>
        {showOutsiders && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <p style={{ fontSize: 12, color: "#7A6B5E", margin: "0 0 8px", fontStyle: "italic" }}>Characters who aren't members of the Mitra family but shape the story.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {Object.entries(outsiderPeople).map(([k, p]) => (
                <button key={k} onClick={() => setSelected(selected === k ? null : k)}
                  style={{ padding: "7px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 12, color: "#3D2B1F", transition: "all 0.15s", minWidth: 110,
                    border: selected === k ? "2px solid #C17817" : "1px dashed #C8B89E",
                    background: selected === k ? "#FDF0E0" : "#FDFAF6" }}>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "#8B7B6B", marginTop: 1 }}>{p.role}</div>
                  <div style={{ fontSize: 9.5, color: "#A0927F", marginTop: 1 }}>appears: {p.appears}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {sel && (
        <div style={{ marginTop: 14, padding: 14, background: "#FDF0E0", borderRadius: 8, borderLeft: "3px solid #C17817", position: "relative" }}>
          <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 6, right: 8, background: "none", border: "none", cursor: "pointer", color: "#A0927F" }}><X size={14} /></button>
          <div style={{ fontWeight: 700, fontSize: 16, color: "#3D2B1F" }}>{sel.name}</div>
          <div style={{ fontSize: 11, color: "#C17817", marginBottom: 6, fontStyle: "italic" }}>{sel.role}</div>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: "#4A3728", margin: 0 }}>{sel.desc}</p>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ MAIN ═══════════════ */

export default function App() {
  const [tab, setTab] = useState("reading");
  const [expandedHW, setExpandedHW] = useState(null);
  const [glossarySearch, setGlossarySearch] = useState("");
  const [glossaryFilter, setGlossaryFilter] = useState("all");
  const [timelineFilter, setTimelineFilter] = useState(0);

  const filteredGlossary = useMemo(() => {
    return GLOSSARY.filter(g => {
      const s = glossarySearch.toLowerCase();
      const ok = !s || g.term.toLowerCase().includes(s) || g.definition.toLowerCase().includes(s);
      return ok && (glossaryFilter === "all" || g.category === glossaryFilter);
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [glossarySearch, glossaryFilter]);

  const filteredTimeline = timelineFilter === 0 ? PLOT_TIMELINE : PLOT_TIMELINE.filter(t => t.hw === timelineFilter);

  const tabs = [
    { id: "reading", label: "Reading Guide", icon: <BookOpen size={14} /> },
    { id: "characters", label: "Characters", icon: <Users size={14} /> },
    { id: "timeline", label: "Story Timeline", icon: <Clock size={14} /> },
    { id: "glossary", label: "Glossary", icon: <Search size={14} /> },
    { id: "context", label: "Background", icon: <MapPin size={14} /> }
  ];

  return (
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", background: "#FBF8F3", color: "#3D2B1F", minHeight: "100vh" }}>
      {/* Header — deep teal/slate instead of brown */}
      <div style={{ background: "linear-gradient(160deg, #1E3A3A 0%, #2E5050 50%, #244040 100%)", padding: "26px 20px 20px", color: "#EDF4F4" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 3, color: "#8DC4C0", marginBottom: 5 }}>Reading Companion</div>
          <h1 style={{ fontSize: 24, fontWeight: 400, margin: "0 0 4px", fontStyle: "italic" }}>The Aunt Who Wouldn't Die</h1>
          <div style={{ fontSize: 13, color: "#B8D8D6" }}>Shirshendu Mukhopadhyay · Translated by Arunava Sinha</div>
          <div style={{ fontSize: 11, color: "#7AADAA", marginTop: 2 }}>Bengali: <em>Goynar Baksho</em> ("The Jewelry Box") · HarperVia, 2020</div>
        </div>
      </div>

      <div style={{ borderBottom: "1px solid #E6D9CA", background: "#F8F2EA", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ padding: "10px 13px", border: "none", background: "none", cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 12, color: tab === t.id ? "#B5451B" : "#8B7B6B", borderBottom: tab === t.id ? "2px solid #B5451B" : "2px solid transparent", display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap", transition: "all 0.15s" }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "18px 16px 50px" }}>

        {tab === "reading" && (
          <div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "#5C4A3E", marginBottom: 16 }}>
              This novella alternates between two narrators across four chapters. Click any assignment for a summary and reading questions. <strong style={{ color: "#B5451B" }}>Somlata</strong> narrates Ch. 1 & 3. <strong style={{ color: "#4A7C3F" }}>Boshon</strong> narrates Ch. 2 & 4.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {HW.map(hw => {
                const open = expandedHW === hw.id;
                const c = hw.narrator === "Somlata" ? "#B5451B" : "#4A7C3F";
                return (
                  <div key={hw.id} style={{ border: "1px solid #E0D5C8", borderRadius: 8, overflow: "hidden", background: open ? "#FAF6EF" : "#FDFBF7" }}>
                    <button onClick={() => setExpandedHW(open ? null : hw.id)}
                      style={{ width: "100%", padding: "12px 14px", border: "none", background: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: c, color: "#FAF0E4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{hw.narrator[0]}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#3D2B1F" }}>{hw.label}: {hw.chapter}</div>
                        <div style={{ fontSize: 11, color: "#8B7B6B", marginTop: 1 }}>pp. {hw.pages} · <span style={{ fontWeight: 600, color: c }}>{hw.narrator}</span></div>
                      </div>
                      {open ? <ChevronDown size={15} color="#8B7B6B" /> : <ChevronRight size={15} color="#8B7B6B" />}
                    </button>
                    {open && (
                      <div style={{ padding: "0 14px 14px" }}>
                        <div style={{ borderTop: "1px solid #E0D5C8", paddingTop: 12 }}>
                          {/* Decade context badge */}
                          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#F0EAE0", border: "1px solid #D4C5B0", borderRadius: 20, padding: "3px 10px", marginBottom: 10 }}>
                            <Clock size={10} color="#9B7B2F" />
                            <span style={{ fontSize: 10.5, color: "#6B4F2A", fontWeight: 600 }}>{hw.decade}</span>
                          </div>
                          <p style={{ fontSize: 12, lineHeight: 1.6, color: "#6B5B4F", margin: "0 0 12px", fontStyle: "italic", borderLeft: "2px solid #D4C5B0", paddingLeft: 8 }}>{hw.decadeNote}</p>

                          <h4 style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1.5, color: "#C17817", margin: "0 0 5px", fontWeight: 600 }}>Summary</h4>
                          <p style={{ fontSize: 13, lineHeight: 1.7, color: "#4A3728", margin: "0 0 14px" }}>{hw.summary}</p>
                          <h4 style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1.5, color: "#C17817", margin: "0 0 7px", fontWeight: 600 }}>What to look for</h4>
                          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                            {hw.lookFor.map((q, i) => (
                              <div key={i} style={{ padding: "7px 10px", background: "#FDF6EE", borderRadius: 4, fontSize: 12.5, lineHeight: 1.6, color: "#4A3728", borderLeft: `2px solid ${c}` }}>{q}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "characters" && (
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 400, fontStyle: "italic", margin: "0 0 4px" }}>The Mitra Family</h2>
            <p style={{ fontSize: 12, color: "#7A6B5E", marginBottom: 16, lineHeight: 1.5 }}>Three generations of a Bengali zamindar family in decline, linked by a ghost and a jewelry box.</p>
            <FamilyTree />
          </div>
        )}

        {tab === "timeline" && (
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 400, fontStyle: "italic", margin: "0 0 4px" }}>Story Timeline</h2>
            <p style={{ fontSize: 12, color: "#7A6B5E", marginBottom: 12, lineHeight: 1.5 }}>Key plot events in order. Filter by assignment to track what happens in each reading.</p>
            <div style={{ display: "flex", gap: 4, marginBottom: 14, flexWrap: "wrap" }}>
              {[{ v: 0, l: "All" }, ...HW.map(h => ({ v: h.id, l: h.label }))].map(f => (
                <button key={f.v} onClick={() => setTimelineFilter(f.v)}
                  style={{ padding: "4px 10px", borderRadius: 14, border: "1px solid #D4C5B0", background: timelineFilter === f.v ? "#4A3021" : "#FDFBF7", color: timelineFilter === f.v ? "#FAF0E4" : "#6B5B4F", cursor: "pointer", fontSize: 11, fontFamily: "Georgia, serif" }}>{f.l}</button>
              ))}
            </div>
            <div style={{ position: "relative", paddingLeft: 18 }}>
              <div style={{ position: "absolute", left: 4, top: 0, bottom: 0, width: 2, background: "#E0D5C8" }} />
              {filteredTimeline.map((t, i) => (
                <div key={i} style={{ position: "relative", paddingBottom: 16, paddingLeft: 16 }}>
                  <div style={{ position: "absolute", left: -4, top: 4, width: 10, height: 10, borderRadius: "50%", background: TYPE_COLORS[t.type], border: "2px solid #FBF8F3" }} />
                  <div style={{ fontSize: 10, color: "#A0927F", marginBottom: 1 }}>HW {t.hw}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#3D2B1F", marginBottom: 2 }}>{t.event}</div>
                  <p style={{ fontSize: 12.5, lineHeight: 1.6, color: "#5C4A3E", margin: 0 }}>{t.detail}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 10, paddingTop: 8, borderTop: "1px solid #E0D5C8", flexWrap: "wrap" }}>
              {[["somlata", "Somlata"], ["boshon", "Boshon"], ["pishima", "Pishima / ghost"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#6B5B4F" }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: TYPE_COLORS[k] }} /> {v}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "glossary" && (
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 400, fontStyle: "italic", margin: "0 0 4px" }}>Glossary</h2>
            <p style={{ fontSize: 12, color: "#7A6B5E", marginBottom: 12, lineHeight: 1.5 }}>{GLOSSARY.length} terms from the translation. Search or filter below.</p>
            <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
              <div style={{ position: "relative", flex: 1, minWidth: 160 }}>
                <Search size={13} style={{ position: "absolute", left: 9, top: 9, color: "#A0927F" }} />
                <input type="text" placeholder="Search terms…" value={glossarySearch} onChange={e => setGlossarySearch(e.target.value)}
                  style={{ width: "100%", padding: "7px 7px 7px 28px", borderRadius: 6, border: "1px solid #D4C5B0", fontFamily: "Georgia, serif", fontSize: 12.5, background: "#FAF6EF", color: "#3D2B1F", boxSizing: "border-box" }} />
              </div>
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                {[["all", "All"], ...Object.entries(CATS)].map(([k, v]) => (
                  <button key={k} onClick={() => setGlossaryFilter(k)}
                    style={{ padding: "4px 9px", borderRadius: 14, border: "1px solid #D4C5B0", background: glossaryFilter === k ? "#4A3021" : "#FDFBF7", color: glossaryFilter === k ? "#FAF0E4" : "#6B5B4F", cursor: "pointer", fontSize: 10.5, fontFamily: "Georgia, serif", whiteSpace: "nowrap" }}>{v}</button>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#A0927F", marginBottom: 8 }}>{filteredGlossary.length} term{filteredGlossary.length !== 1 ? "s" : ""}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {filteredGlossary.length === 0 && <p style={{ color: "#A0927F", fontStyle: "italic", textAlign: "center", padding: 14 }}>No matching terms.</p>}
              {filteredGlossary.map((g, i) => (
                <div key={i} style={{ padding: "9px 12px", background: "#FAF6EF", borderRadius: 5, borderLeft: `3px solid ${CAT_COLORS[g.category]}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 3 }}>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{g.term}</span>
                    <span style={{ fontSize: 10.5, color: "#A0927F", fontStyle: "italic" }}>{g.pronunciation}</span>
                  </div>
                  <p style={{ fontSize: 12.5, lineHeight: 1.6, color: "#4A3728", margin: "2px 0 0" }}>{g.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "context" && (
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 400, fontStyle: "italic", margin: "0 0 12px" }}>Background Context</h2>

            <Sec title="About the Author">
              <p>Shirshendu Mukhopadhyay (born 1935) is one of the most celebrated writers in modern Bengali literature, with over 50 novels and 20 short story collections. Born in Mymensingh — now Bangladesh — his family migrated to Kolkata during the 1947 Partition. He is widely considered Bengal's most beloved ghost story writer. His honors include the Sahitya Akademi Award (1989) and Fellowship (2021), India's highest literary honor. <em>Goynar Baksho</em> was published in 1993 and adapted into a celebrated 2013 film by director Aparna Sen.</p>
            </Sec>

            <Sec title="The Zamindar System">
              <p>A <strong>zamindar</strong> was a hereditary landowner who collected taxes from peasant farmers. The British formalized this through the Permanent Settlement of 1793, creating a powerful aristocracy. Zamindar families lived as <strong>joint families</strong> — multiple generations under one roof, governed by the eldest male, with strict hierarchies of age and gender.</p>
              <p>This world collapsed after independence. Partition (1947) forced Hindu zamindars in East Bengal to flee. Then the Zamindari Abolition Acts (1950–51) ended the system. Former aristocrats who had never worked lost everything. The Mitra family embodies this — the men cling to pride while Somlata recognizes survival requires adaptation.</p>
            </Sec>

            <Sec title="The Partition of Bengal (1947)">
              <PartitionMap />
              <p>When British India was divided in August 1947, Bengal was split along religious lines. For Hindu families — especially zamindars — this meant losing ancestral homes, land, and identity. An estimated 2.6 million Hindus migrated in the initial wave. By 1951, roughly 27% of Kolkata's population consisted of refugees.</p>
              <p>The Bengali concept of <strong><em>desh</em></strong> (homeland) captures this loss. For migrants, <em>desh</em> meant the specific villages they left behind — a homeland frozen in memory. Author Mukhopadhyay experienced this firsthand, migrating from Mymensingh to Kolkata as a child.</p>
            </Sec>

            <Sec title="Three Generations of Bengali Women">
              <p><strong>Pishima's generation</strong> faced the harshest restrictions. Women lived in the <em>andarmahal</em>. Widows wore only white, stripped off jewelry, ate restricted diets, and sometimes shaved their heads. Remarriage was forbidden. Pishima endured nearly six decades of this.</p>
              <p><strong>Somlata's generation</strong> found practical power within patriarchy. When the men refused to work, she stepped in — selling her jewelry to start a business. Agency through pragmatism.</p>
              <p><strong>Boshon's generation</strong> benefited from expanding education and reform. Educated, mobile, vocal — she openly rejects traditional expectations.</p>
            </Sec>

            <Sec title="Why the Jewelry Box Matters">
              <p>In Hindu Bengali culture, <strong><em>stridhan</em></strong> refers to a woman's personal property — primarily jewelry given at marriage. For women who couldn't earn money or own land, jewelry was their entire financial identity. Pishima's box is the one thing the patriarchal system could not take from her. Her insistence that Somlata hide it from the men is her final act of defiance.</p>
            </Sec>

            <Sec title="Historical Timeline">
              <div style={{ position: "relative", paddingLeft: 16 }}>
                <div style={{ position: "absolute", left: 3, top: 0, bottom: 0, width: 2, background: "#E0D5C8" }} />
                {HIST_TIMELINE.map((t, i) => (
                  <div key={i} style={{ position: "relative", paddingBottom: 12, paddingLeft: 14 }}>
                    <div style={{ position: "absolute", left: -4, top: 3, width: 9, height: 9, borderRadius: "50%", background: "#C17817", border: "2px solid #FBF8F3" }} />
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#C17817", fontFamily: "'Courier New', monospace" }}>{t.year}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#3D2B1F", marginLeft: 6 }}>{t.event}</span>
                    <p style={{ fontSize: 12, lineHeight: 1.5, color: "#5C4A3E", margin: "1px 0 0" }}>{t.detail}</p>
                  </div>
                ))}
              </div>
            </Sec>

            <div style={{ marginTop: 20, padding: 12, background: "#F5EFE5", borderRadius: 8 }}>
              <h4 style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1.5, color: "#C17817", margin: "0 0 4px" }}>Sources</h4>
              <div style={{ fontSize: 11, lineHeight: 1.7, color: "#7A6B5E" }}>
                Wikipedia: Shirshendu Mukhopadhyay, Partition of Bengal (1947), Zamindars of Bengal, Arunava Sinha, Goynar Baksho (film) · Banglapedia: "Zamindar," "Women" · HarperCollins publisher page · Chicago Review of Books · World Literature Today · Smithsonian BookDragon / Shelf Awareness · Film Companion · Encyclopedia Britannica · Bookey summary PDF (instructor-provided) · Partition map: Wikimedia Commons
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Sec({ title, children }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: "#3D2B1F", margin: "0 0 6px", borderBottom: "1px solid #E0D5C8", paddingBottom: 4 }}>{title}</h3>
      <div style={{ fontSize: 13, lineHeight: 1.7, color: "#4A3728" }}>
        {children}
      </div>
    </section>
  );
}
