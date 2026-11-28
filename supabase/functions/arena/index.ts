// Supabase Edge Function: arena (Hybrid: Supabase Auth + Neon PostgreSQL)
// Deploy with: supabase functions deploy arena --no-verify-jwt=false
// Required secret: supabase secrets set NEON_DATABASE_URL="postgresql://..."

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { neon } from 'https://esm.sh/@neondatabase/serverless@0.10.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-arena-admin',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
const adminTokenSecret =
  Deno.env.get('ADMIN_TOKEN_SECRET') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

const authClient = createClient(supabaseUrl, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const neonDatabaseUrl = Deno.env.get('NEON_DATABASE_URL') || '';
const sqlClient = neonDatabaseUrl ? neon(neonDatabaseUrl) : null;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function signAdminToken(secret: string): Promise<string> {
  const exp = Date.now() + 24 * 60 * 60 * 1000;
  const payload = String(exp);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  const sigHex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${payload}.${sigHex}`;
}

async function verifyAdminToken(token: string, secret: string): Promise<boolean> {
  const [payload, sigHex] = token.split('.');
  if (!payload || !sigHex) return false;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const expectedBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  const expectedHex = Array.from(new Uint8Array(expectedBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return expectedHex === sigHex;
}

const caseAnswerKeys: Record<
  string,
  { correctTimeline: string[]; debriefNotes: string[]; maxHints?: number }
> = {
  // =========================================================================
  // LEVEL 1: EASY CASES (01 - 05 • 50 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  'case-01': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Gaurav — Left his yellow Pikachu-stickered wireless Logitech mouse beside the stage podium.',
      'Stage Tech Log confirms only Gaurav (Slide Operator) uses a personal wireless mouse with anime/cartoon stickers on stage.',
    ],
  },
  'case-02': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Sanjay K. — Dropped his Casio fx-991 EX scientific calculator engraved with "S.K. — 1st Sem Mech" under the judge’s chair.',
      'The Participant Roster confirms only Sanjay Kulkarni (1st-Year Mechanical) holds the initials S.K. in that section.',
    ],
  },
  'case-03': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Neha R. — Hosted the prank hotspot near the Lab 1 back desk and dropped her clear iPhone 13 cover with her Metro card and name sticker.',
      'Lab 1 Wi-Fi Scan recorded maximum signal strength for Free_Exam_Answers_Here right next to Neha’s back-desk seat.',
    ],
  },
  'case-04': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Aditi — Left her barista-labeled Starbucks takeaway cup ("Aditi") and blue whiteboard marker cap below the altered lobby schedule.',
      'Lobby Register confirms Aditi was the only volunteer carrying a takeaway coffee cup in the lobby at 11:30 AM.',
    ],
  },
  'case-05': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Vikram — Dropped his neon orange Gold’s Gym Bagalkote Member #108 wristband behind the unplugged Seminar Hall Wi-Fi router.',
      'The Student Club Note confirms only Vikram works out at Gold’s Gym Bagalkote and wears their neon orange band.',
    ],
  },

  // =========================================================================
  // LEVEL 2: MEDIUM CASES (06 - 25 • 75 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  'case-06': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Siddharth — Flashed a reused/doctored UPI receipt (82% battery, 07:30 PM, USER_ROHAN, 7975688602) while his own phone died at 11% battery on 01:45 PM CCTV.',
      'Stall Bank Statement confirms zero ₹950 credit at 01:45 PM when Siddharth took the two hoodies.',
    ],
  },
  'case-07': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Tejas — Dropped his assigned Sound Crew Pass #214 beside the backstage audio mixer while claiming on WhatsApp to be outside at the food court.',
      'The Sound Crew Pass Register proves #214 was issued exclusively to Tejas.',
    ],
  },
  'case-08': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Riya — The dark laptop glass reflection shows a red flask bottle and green spiral notebook matching her 03:45 PM hostel desk Instagram story.',
      'Harsha, Abhishek, and Pooja have verified outdoor/canteen stories away from their laptops at 03:45 PM.',
    ],
  },
  'case-09': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Nithin — Collected ₹400 each from Riya, Abhishek, and Pooja (₹1,200) and placed the order under his account, leaving his own ₹400 share unpaid.',
      'The QR-linked Domino’s receipt confirms Ordered by: Nithin with ₹1,200 paid online and ₹400 unpaid.',
    ],
  },
  'case-10': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Prashanth — Dropped his 02:15 PM Gadag-to-Bagalkote railway ticket right next to Feedback Box #2 at 04:50 PM.',
      'The Commuter Register confirms only Prashanth rides the afternoon Gadag–Bagalkote passenger train.',
    ],
  },
  'case-11': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Manoj — Sent a fake 05:10 PM voice note with indoor hallway echo (zero rain sounds) and dropped his folded black umbrella with a broken wooden handle.',
      'The coordinate QR clue (16.18° N, 75.69° E -> Bagalkote 587101) points back to the campus event scene.',
    ],
  },
  'case-12': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Chetan — Created the fake Avion_2k26 giveaway page at 11:20 AM from Library PC #08 and dropped his holographic sticker bearing USN 2BA25IS041.',
      'Chetan’s own alibi confirms his USN is 2BA25IS041 and that he sat at Library PC #08 at 11:20 AM.',
    ],
  },
  'case-13': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Shashank — Dropped his Navanagar – BEC Campus student bus pass (2BA25EC019) behind the sabotaged podium microphone.',
      'The Stage Crew Note confirms only Shashank (1st-year ECE from Navanagar) helped set up the podium mic stand.',
    ],
  },
  'case-14': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Deepak M. — Dropped his broken-clasp Fastrack watch engraved "D.M." beside the control booth mouse pad during the 06:10 PM break.',
      'Control Room Log confirms only Deepak Mahajan entered the control booth at 06:10 PM when the Best Costume poll was rigged.',
    ],
  },
  'case-15': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Arjun — Dropped his "Team Titans — Captain" black shaker bottle outside Seminar Hall B right after jamming the latch.',
      'Corridor CCTV at 02:55 PM captures Arjun holding that exact black shaker bottle outside Hall B five minutes before the debate.',
    ],
  },
  'case-16': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Karthik — CAM-04 CCTV (22:48:15) captures his blue Student Organizer lanyard, silver HP laptop, glowing green USB, and the Admin: Avon@2026 pink sticky note right before the 10:49 PM reset.',
      'Aarav uses a black gaming laptop and left by 10:00 PM, Sneha wears a green lanyard, and Rakesh wears a black staff lanyard.',
    ],
  },
  'case-17': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      "Culprit: Meera — Desk B is the only seat inside both Router 1 and Router 2's dashed coverage circles while remaining outside Router 3's range.",
      'Desk C falls inside Router 3, while Desks A and D do not overlap both Router 1 and Router 2 simultaneously.',
    ],
  },
  'case-18': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Abhishek — A mirror flips 02:15 PM horizontally to read 09:45, pinpointing Abhishek’s 02:00–02:30 PM AV check slot in Room 202.',
      'Kavya was in Room 202 at 9:45 AM before the tie-breaker puzzle sheets were printed at 1:30 PM.',
    ],
  },
  'case-19': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      "Culprit: Pranav — Balcony CCTV at 06:44 PM catches Pranav reaching over the unattended console to trigger modem_noise.mp3 on Varun's laptop and dropping his green foam earplug.",
      'The 06:45 PM Stage Front Photo confirms Varun was down at the stage edge with Riya fixing a wireless mic pack.',
    ],
  },
  'case-20': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Harsha — The highlighted white-on-white footer signature ("yellow hoodie — Row 4") directly matches Harsha sitting in Row 4 on 12:15 PM Hall A CCTV.',
      'The C snippet prints E (`C` + 2) and the verification QR (qrto.org/Zaba1H) confirms the hidden trail.',
    ],
  },
  'case-21': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Manoj — The dropped emoji cipher decodes to Cable Box -> Terrace Stairs -> White Car, matching Manoj’s white Maruti Swift parked beside the terrace stairs.',
      'Parking Lot Gate Log (01:40 PM) confirms only Manoj brought a white Swift onto campus.',
    ],
  },
  'case-22': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Siddharth — Enhancing the dark 07:45 PM CCTV frame exposes jersey #18 on the culprit’s back, matching Siddharth from cricket practice.',
      'Kiran wears #07, Aarav wears #45, and Tarun wears #10.',
    ],
  },
  'case-23': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Naveen — WhatsApp forward tracing shows Forwarded: 0 times on Naveen’s 10:12 AM post, proving he originated the fake ₹100 registration form trap.',
      'Rohan merely forwarded it once (Forwarded: 1 time), and Harish was a victim who paid ₹100.',
    ],
  },
  'case-24': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Nikhil — Signed out key AV-SPARE-02 at 11:00 AM and swiped his biometric badge into the AV corridor at 01:49 PM right before the 01:50 PM deletion.',
      'Kavya holds AV-MASTER-01 and Sagar has no AV corridor biometric access.',
    ],
  },
  'case-25': {
    maxHints: 2,
    correctTimeline: [],
    debriefNotes: [
      'Culprit: Tejas — Manually rolled back his phone clock to 03:50 PM in proto_done.jpg, exposed by the lobby TV in the background already showing 05:15 PM Final Results.',
      'Only Tejas had physical possession of the prototype box after 04:30 PM, and Judge Aishwarya saw an unwired table at 04:00 PM.',
    ],
  },

  // =========================================================================
  // LEVEL 3: HARD CASES (26 - 30 • 100 PTS MAX • WITH 4-STEP TIMELINE)
  // =========================================================================
  'case-26': {
    maxHints: 2,
    correctTimeline: [
      'Devansh K. places his backpack down at his assigned seat (Row 6, Desk 02) right beside the network table.',
      '05:40 PM: Someone unplugs the main LAN switch cable, disconnecting the arena leaderboard.',
      'Volunteers find a laminated QR luggage tag lying directly beneath the network switch table.',
      "Scanning the QR tag reveals Devansh K.'s name, seat, and Hostel Block D details.",
    ],
    debriefNotes: [
      'Culprit: Devansh K. — The laminated QR luggage tag dropped beneath the unplugged LAN switch decodes directly to OWNER: DEVANSH_K | SEAT: ROW-6_DESK-02 | HOSTEL: BLOCK-D.',
      'The Hall Seating Chart confirms ROW-6_DESK-02 sits directly in front of the network switch table.',
    ],
  },
  'case-27': {
    maxHints: 2,
    correctTimeline: [
      'Sneha puts up the official glossy Wi-Fi QR posters across the lobby stands.',
      '11:35 AM: Aarav P. tapes his fake Rickroll QR sheet over the lobby poster using rough sketch paper.',
      'Participants scan the lobby QR code and get redirected to a loud Rickroll video.',
      "Peeling back the fake poster reveals Aarav P.'s rocket sketch and initials on the reverse side.",
    ],
    debriefNotes: [
      'Culprit: Aarav P. — The back of the fake Rickroll QR sheet carries a pencil rocket doodle with initials A.P. on rough sketch paper.',
      'Volunteer Log confirms only Aarav Patil sketches rockets on his rough sheets on the design team.',
    ],
  },
  'case-28': {
    maxHints: 2,
    correctTimeline: [
      'Judge Pooja seals the winner card with gold foil tape and leaves it on the green room tray.',
      '05:50 PM: Varun enters the green room with transparent tape and swaps the envelope with a blank dummy.',
      'Varun tosses the torn gold-sealed envelope into the green room bin before walking out.',
      'The host opens the fake envelope on stage and finds a blank sheet of paper.',
    ],
    debriefNotes: [
      'Culprit: Varun — Swapped the gold-foil winner envelope with a blank sheet sealed with transparent office tape while discarding the torn original in the green room bin.',
      'Green Room CCTV at 05:50 PM captures Varun entering with a roll of transparent tape and touching the trophy tray.',
    ],
  },
  'case-29': {
    maxHints: 2,
    correctTimeline: [
      'Audio Lead Rohan loads fresh unmarked AA batteries into the keynote wireless microphone.',
      '02:40 PM: Sanjay steps behind the stage curtain and swaps the fresh cells with his red-dotted dead batteries.',
      "The guest speaker's microphone cuts out two minutes into the keynote address.",
      'Stage crew finds two red-dotted Robotics Club dead batteries dropped behind the curtain.',
    ],
    debriefNotes: [
      'Culprit: Sanjay — Swapped the keynote mic’s fresh cells with depleted Duracell AA batteries marked with the Robotics Club’s signature red dot.',
      'Backstage Log (02:40 PM) confirms only Sanjay from the Robotics Club visited the stage curtain area.',
    ],
  },
  'case-30': {
    maxHints: 2,
    correctTimeline: [
      '04:10 PM: Akash B. pays for an A4 adhesive vinyl QR sticker at Star Prints Bagalkote.',
      'While Kavya steps away to hand out snacks, Akash pastes the fake QR sticker onto the exit standee.',
      'Students scanning the exit standee get redirected to a prank meme instead of the certificate form.',
      "Volunteers find Akash's 04:10 PM Star Prints receipt dropped right beside the standee.",
    ],
    debriefNotes: [
      'Culprit: Akash B. — Dropped the 04:10 PM Star Prints Bagalkote receipt paid via UPI: Akash_B for the A4 adhesive vinyl QR sticker pasted over the exit standee.',
      'Standee Inspection confirms a glossy A4 vinyl QR sticker was laid directly over the official feedback QR code.',
    ],
  },
};

const summaryCriteria: Record<
  string,
  { culprit: string[]; others: string[]; clues: string[] }
> = {
  'case-01': { culprit: ['gaurav'], others: ['ananya', 'varun', 'meghana'], clues: ['pikachu', 'sticker', 'logitech', 'wireless', 'mouse', 'slide', 'podium'] },
  'case-02': { culprit: ['sanjay'], others: ['priya', 'rakesh', 'divya'], clues: ['s.k.', '1st sem mech', 'casio', 'fx-991', 'calculator', 'initials', 'judge'] },
  'case-03': { culprit: ['neha'], others: ['karthik', 'shreya', 'manish'], clues: ['free_exam_answers_here', 'iphone 13', 'metro', 'cover', 'hotspot', 'back desk', 'lab 1'] },
  'case-04': { culprit: ['aditi'], others: ['nikhil', 'harsha', 'kavya'], clues: ['starbucks', 'coffee', 'cup', 'marker', 'whiteboard', '11:30', 'lobby'] },
  'case-05': { culprit: ['vikram'], others: ['deepak', 'sneha', 'pooja'], clues: ["gold's gym", 'golds gym', 'bagalkote', '#108', '108', 'neon', 'orange', 'wristband', 'router'] },
  'case-06': { culprit: ['siddharth'], others: ['kavya', 'pranav', 'volunteer'], clues: ['82%', '11%', 'battery', 'user_rohan', '7975688602', '797568860x', '07:30', '01:45', '1:45', 'cctv', '950', 'doctored', 'reused', 'screenshot'] },
  'case-07': { culprit: ['tejas'], others: ['ananya', 'rohan', 'meera'], clues: ['214', '#214', 'sound crew', 'pass', 'mixer', 'backstage', 'food court', 'whatsapp', '06:50'] },
  'case-08': { culprit: ['riya'], others: ['harsha', 'abhishek', 'pooja'], clues: ['reflection', 'red', 'bottle', 'flask', 'green', 'spiral', 'notebook', 'instagram', '03:45', 'hostel'] },
  'case-09': { culprit: ['nithin'], others: ['riya', 'abhishek', 'pooja'], clues: ['1,200', '1200', '400', '1,600', '1600', 'domino', 'ordered by', 'qr', 'unpaid', 'zpdjgk'] },
  'case-10': { culprit: ['prashanth'], others: ['karthik', 'rohan', 'sagar'], clues: ['gadag', 'bagalkote', 'train', 'railway', 'ticket', '02:15', '2:15', 'box #2', '04:50', '7omrqu'] },
  'case-11': { culprit: ['manoj'], others: ['sneha', 'deepak', 'kavya'], clues: ['umbrella', 'wooden handle', 'echo', 'voice note', '05:10', '5:10', 'indoors', 'rain', '16.18', '587101', 'yaeemz'] },
  'case-12': { culprit: ['chetan'], others: ['kiran', 'ananya', 'harsha'], clues: ['2ba25is041', 'holographic', 'sticker', 'library pc #08', 'pc #08', 'avion_2k26', '11:20', 'airpods'] },
  'case-13': { culprit: ['shashank'], others: ['ananya', 'kiran', 'meera'], clues: ['2ba25ec019', 'navanagar', 'bus pass', 'ece', 'mic', 'podium', 'route'] },
  'case-14': { culprit: ['deepak'], others: ['kavya', 'rohan', 'neha'], clues: ['d.m.', 'fastrack', 'watch', 'clasp', '06:10', '6:10', 'control booth', 'mahajan', 'poll'] },
  'case-15': { culprit: ['arjun'], others: ['varun', 'sneha', 'divya'], clues: ['team titans', 'shaker', 'bottle', 'black', '02:55', '2:55', 'cctv', 'hall b', 'latch'] },
  'case-16': { culprit: ['karthik'], others: ['sneha', 'aarav', 'rakesh'], clues: ['blue', 'lanyard', 'silver', 'hp', 'green', 'usb', 'cam-04', 'avon@2026', '22:48', '10:49'] },
  'case-17': { culprit: ['meera'], others: ['kiran', 'sagar', 'pooja'], clues: ['desk b', 'router 1', 'router 2', 'router 3', 'no signal', 'outside', 'overlap', 'circle', '04:18'] },
  'case-18': { culprit: ['abhishek'], others: ['kavya', 'neha', 'vikram'], clues: ['09:45', '02:15', '2:15', 'mirror', 'clock', 'room 202', 'key log', 'av check', '2:00'] },
  'case-19': { culprit: ['pranav'], others: ['varun', 'riya', 'ananya'], clues: ['earplug', 'green', 'balcony', 'cctv', '06:44', '06:45', 'modem_noise', 'unattended', 'stage edge'] },
  'case-20': { culprit: ['harsha'], others: ['kavya', 'rohit', 'sneha'], clues: ['yellow hoodie', 'row 4', 'white text', 'footer', 'hall a', '12:15', 'cctv', 'zaba1h'] },
  'case-21': { culprit: ['manoj'], others: ['divya', 'rohan', 'pooja'], clues: ['white', 'swift', 'maruti', 'car', 'terrace', 'stairs', 'emoji', '01:40', 'hdmi', 'parking'] },
  'case-22': { culprit: ['siddharth'], others: ['kiran', 'aarav', 'tarun'], clues: ['18', '#18', 'jersey', 'brightness', 'night cctv', '07:45', '7:45', 'cricket', 'saraswati'] },
  'case-23': { culprit: ['naveen'], others: ['priya', 'rohan', 'harish'], clues: ['forwarded: 0', '0 times', 'forms.gle', 'forms-gle', 'hhv2jiemiiidqzea6', '10:12', 'fake form', '100', 'lookalike'] },
  'case-24': { culprit: ['nikhil'], others: ['kavya', 'sagar', 'divya'], clues: ['av-spare-02', 'brass key', 'biometric', '01:49', '1:49', '11:00', 'corridor', 'av control'] },
  'case-25': { culprit: ['tejas'], others: ['aishwarya', 'rohan', 'meghana'], clues: ['03:50', '05:15', '5:15', 'exif', 'tv', 'final results', 'clock', 'rolled back', 'proto_done'] },
  'case-26': { culprit: ['devansh'], others: ['ananya', 'kiran', 'pooja'], clues: ['devansh_k', 'row-6_desk-02', 'row 6', 'desk 02', 'block-d', 'block d', 'luggage tag', 'qr', 'lan', '05:40'] },
  'case-27': { culprit: ['aarav'], others: ['sneha', 'rakesh', 'divya'], clues: ['a.p.', 'rocket', 'sketch', 'rough', 'rickroll', '11:35', 'patil', 'wi-fi', 'poster'] },
  'case-28': { culprit: ['varun'], others: ['pooja', 'meera', 'kiran'], clues: ['transparent', 'tape', 'gold foil', 'green room', '05:50', '5:50', 'bin', 'envelope', 'cctv'] },
  'case-29': { culprit: ['sanjay'], others: ['rohan', 'ananya', 'neha'], clues: ['red dot', 'duracell', 'aa', 'batteries', 'robotics club', '02:40', '2:40', 'curtain', 'backstage'] },
  'case-30': { culprit: ['akash'], others: ['priya', 'kavya', 'rakesh'], clues: ['akash_b', 'star prints', 'vinyl', 'sticker', '04:10', '4:10', 'standee', 'receipt', 'upi'] },
};

const summaryFillerWords = new Set([
  'the',
  'and',
  'for',
  'are',
  'was',
  'were',
  'has',
  'have',
  'had',
  'did',
  'does',
  'not',
  'but',
  'she',
  'her',
  'his',
  'him',
  'they',
  'them',
  'their',
  'this',
  'that',
  'with',
  'from',
  'who',
  'what',
  'why',
  'how',
  'only',
  'name',
  'culprit',
  'suspect',
  'guilty',
  'hacker',
  'attacker',
  'person',
  'answer',
  'summary',
  'case',
  'think',
  'guess',
  'maybe',
  'probably',
  'definitely',
  'real',
  'true',
  'one',
  'because',
  'therefore',
]);

function matchesSummaryTerm(text: string, term: string): boolean {
  const normalized = term.toLowerCase();
  if (/^[a-z0-9]{1,5}$/i.test(normalized)) {
    const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
  }
  return text.includes(normalized);
}

function isExtraSuspectAccused(lowerText: string, name: string): boolean {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`\\b${escaped}\\b`, 'gi');
  for (const match of lowerText.matchAll(pattern)) {
    const idx = match.index ?? -1;
    if (idx < 0) continue;
    const before = lowerText.slice(Math.max(0, idx - 24), idx);
    const after = lowerText.slice(idx + name.length, idx + name.length + 6);
    if (/^['’]s\b/i.test(after)) continue;
    if (/\b(?:from|of|for|to|victim|not|innocent|unlike|against)\s+$/i.test(before)) continue;
    return true;
  }
  return false;
}

function getCaseMaxScoreById(caseId: string): number {
  const num = Number(caseId.replace(/\D+/g, ''));
  if (num >= 1 && num <= 5) return 50;
  if (num >= 6 && num <= 25) return 75;
  return 100;
}

function evaluateAnswerSummary(caseId: string, report: string, maxPoints = 50) {
  const trimmed = report.trim();
  const criteria = summaryCriteria[caseId];
  const halfPoints = Math.round(maxPoints / 2);
  if (!trimmed || !criteria) {
    return {
      summaryScore: 0,
      maxPoints,
      culpritMatched: false,
      culpritPoints: 0,
      clueHits: 0,
      cluePoints: 0,
      extraSuspectCount: 0,
      multiCulpritPenalty: 0,
    };
  }
  const lower = trimmed.toLowerCase();
  const culpritMatched = criteria.culprit.some((term) => matchesSummaryTerm(lower, term));
  const clueHits = criteria.clues.filter((term) => matchesSummaryTerm(lower, term)).length;

  const extraSuspectNames = criteria.others.filter((name) =>
    isExtraSuspectAccused(lower, name)
  );
  const extraSuspectCount = extraSuspectNames.length;
  const penaltyPerExtra = maxPoints >= 100 ? 30 : maxPoints >= 75 ? 25 : 15;
  const multiCulpritPenalty = extraSuspectCount * penaltyPerExtra;

  const nameTokensToExclude = new Set([...criteria.culprit, ...criteria.others]);
  const meaningfulInfoWords = lower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(
      (word) =>
        word.length >= 3 &&
        !nameTokensToExclude.has(word) &&
        !summaryFillerWords.has(word)
    );

  const hasInfo = clueHits >= 1 || meaningfulInfoWords.length >= 2;
  const culpritPoints = culpritMatched ? halfPoints : 0;
  const infoMax = maxPoints - halfPoints;
  const singleWordCredit = Math.round(infoMax * 0.6);
  const cluePoints = culpritMatched
    ? hasInfo
      ? infoMax
      : meaningfulInfoWords.length === 1
      ? singleWordCredit
      : 0
    : clueHits > 0
    ? Math.min(Math.round(maxPoints * 0.3), clueHits * Math.max(5, Math.round(maxPoints * 0.1)))
    : meaningfulInfoWords.length >= 3
    ? Math.round(maxPoints * 0.1)
    : 0;

  const summaryScore = Math.max(
    0,
    Math.min(maxPoints, culpritPoints + cluePoints - multiCulpritPenalty)
  );

  return {
    summaryScore,
    maxPoints,
    culpritMatched,
    culpritPoints,
    clueHits,
    cluePoints,
    extraSuspectCount,
    multiCulpritPenalty,
  };
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function compactCaseScores(raw: unknown): Record<string, Record<string, unknown>> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, Record<string, unknown>> = {};
  for (const [cId, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const item = value as Record<string, unknown>;
    out[cId] = {
      score: item.score ?? 0,
      maxScore: item.maxScore,
      sequenceScore: item.sequenceScore,
      summaryScore: item.summaryScore,
      timelineMatches: item.timelineMatches ?? 0,
      totalTimeline: item.totalTimeline ?? 0,
      hintsUsed: item.hintsUsed ?? 0,
      elapsedSeconds: item.elapsedSeconds ?? 0,
      submittedAt: item.submittedAt,
    };
  }
  return out;
}

let gameTimersTableEnsured = false;

async function ensureGameTimersTable(sql: NonNullable<typeof sqlClient>): Promise<boolean> {
  if (gameTimersTableEnsured) return true;
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS public.game_timers (
        game_id uuid PRIMARY KEY,
        accumulated_seconds integer NOT NULL DEFAULT 0,
        live_since timestamptz,
        duration_minutes integer,
        updated_at timestamptz NOT NULL DEFAULT NOW()
      )
    `;
    gameTimersTableEnsured = true;
    return true;
  } catch {
    return false;
  }
}

function parseMinutesFromGame(rawDuration: unknown, name: unknown): number {
  const num = typeof rawDuration === 'number' ? rawDuration : Number(rawDuration);
  if (Number.isFinite(num) && num >= 1) {
    return Math.max(1, Math.min(300, Math.round(num)));
  }
  const match = typeof name === 'string' ? name.match(/\((\d+)\s*m\)/i)?.[1] : undefined;
  if (match) {
    const parsed = Number(match);
    if (Number.isFinite(parsed) && parsed >= 1) {
      return Math.max(1, Math.min(300, Math.round(parsed)));
    }
  }
  return 30;
}

async function fetchGamesWithTimersAndAutoExpire(
  sql: NonNullable<typeof sqlClient>
): Promise<Array<Record<string, unknown>>> {
  const hasTimers = await ensureGameTimersTable(sql);
  const gameRows = await sql`
    SELECT id, name, case_id, status, participant_count, created_at
    FROM public.games
    ORDER BY created_at DESC
    LIMIT 5
  `;
  const timerMap = new Map<string, Record<string, unknown>>();
  if (hasTimers && gameRows.length > 0) {
    try {
      const timerRows = await sql`
        SELECT game_id, accumulated_seconds, live_since, duration_minutes
        FROM public.game_timers
      `;
      for (const row of timerRows) {
        timerMap.set(String(row.game_id), row);
      }
    } catch {
      // Fall back to games.created_at when timer rows cannot be read.
    }
  }

  const nowMs = Date.now();
  const enriched: Array<Record<string, unknown>> = [];
  for (const game of gameRows) {
    const gId = String(game.id);
    const timer = timerMap.get(gId);
    const durationMinutes = parseMinutesFromGame(timer?.duration_minutes, game.name);
    const totalSeconds = durationMinutes * 60;
    const baseSeconds = timer ? Math.max(0, Number(timer.accumulated_seconds || 0)) : 0;
    const liveSinceRaw = timer?.live_since
      ? String(timer.live_since)
      : game.status === 'live' && !timer
      ? String(game.created_at)
      : null;
    const liveSinceMs = liveSinceRaw ? Date.parse(liveSinceRaw) : NaN;
    const elapsedSeconds =
      game.status === 'live' && Number.isFinite(liveSinceMs)
        ? baseSeconds + Math.max(0, Math.floor((nowMs - liveSinceMs) / 1000))
        : baseSeconds;

    if (game.status === 'live' && elapsedSeconds >= totalSeconds) {
      await sql`
        UPDATE public.games
        SET status = 'ended'
        WHERE id = ${gId}::uuid AND status = 'live'
      `;
      if (hasTimers) {
        try {
          await sql`
            INSERT INTO public.game_timers (
              game_id, accumulated_seconds, live_since, duration_minutes, updated_at
            )
            VALUES (${gId}::uuid, ${totalSeconds}, NULL, ${durationMinutes}, NOW())
            ON CONFLICT (game_id) DO UPDATE SET
              accumulated_seconds = EXCLUDED.accumulated_seconds,
              live_since = NULL,
              duration_minutes = EXCLUDED.duration_minutes,
              updated_at = NOW()
          `;
        } catch {
          // Ignore auxiliary timer table failures.
        }
      }
      enriched.push({
        ...game,
        status: 'ended',
        duration_minutes: durationMinutes,
        accumulated_seconds: totalSeconds,
        live_since: null,
        server_now: nowMs,
      });
    } else {
      enriched.push({
        ...game,
        duration_minutes: durationMinutes,
        accumulated_seconds: baseSeconds,
        live_since:
          game.status === 'live' && Number.isFinite(liveSinceMs) ? liveSinceMs : null,
        server_now: nowMs,
      });
    }
  }
  return enriched;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    if (!sqlClient) {
      return json(
        { error: 'NEON_DATABASE_URL secret is not configured in Supabase Edge Function secrets.' },
        500
      );
    }
    const sql = sqlClient;

    const authHeader = req.headers.get('Authorization') || '';
    const jwt = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!jwt) {
      return json({ error: 'Authentication required.' }, 401);
    }

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser(jwt);

    if (authError || !user) {
      return json({ error: 'Authentication required.' }, 401);
    }

    const body = await req.json();
    const { action, ...payload } = body || {};

    if (action === 'adminLogin') {
      const passcode = String(payload.passcode || '').trim();
      const expectedPasscode = Deno.env.get('ADMIN_PASSCODE') || 'ARENA-ADMIN-2026';
      if (!passcode || passcode !== expectedPasscode) {
        return json({ error: 'Invalid organizer passcode.' }, 403);
      }
      if (!adminTokenSecret) {
        return json({ error: 'Admin token secret is not configured.' }, 500);
      }
      const adminToken = await signAdminToken(adminTokenSecret);
      return json({ adminToken, isAdmin: true });
    }

    if (action === 'listMyTeams') {
      const teamRows = await sql`
        SELECT id, name, created_at
        FROM public.teams
        WHERE ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      if (teamRows.length === 0) {
        return json({ teams: [] });
      }
      const team = teamRows[0];
      const slotRows = await sql`
        SELECT COUNT(*)::int AS slot
        FROM public.teams
        WHERE created_at < ${team.created_at}
      `;
      return json({
        teams: [
          {
            id: team.id,
            name: team.name,
            slot: slotRows[0]?.slot ?? 0,
          },
        ],
      });
    }

    if (action === 'getSharedState') {
      const requestedTeamId = String(payload.teamId || '').trim();
      const myRankPromise = UUID_RE.test(requestedTeamId)
        ? sql`
            SELECT id, team_id, team_name, score, elapsed_seconds, case_scores
            FROM public.rankings
            WHERE team_id = ${requestedTeamId}::uuid
            LIMIT 1
          `
        : sql`
            SELECT id, team_id, team_name, score, elapsed_seconds, case_scores
            FROM public.rankings
            WHERE ${user.id}::uuid = ANY(member_ids)
            LIMIT 1
          `;

      const [myRankRows, gameRows, announcementRows, statRows] = await Promise.all([
        myRankPromise,
        fetchGamesWithTimersAndAutoExpire(sql),
        sql`
          SELECT id, title, message, created_at
          FROM public.announcements
          ORDER BY created_at DESC
          LIMIT 6
        `,
        sql`
          SELECT registered_teams
          FROM public.stats
          WHERE id = 1
          LIMIT 1
        `,
      ]);

      const ownRank = myRankRows[0];
      return json({
        myRanking: ownRank
          ? {
              ...ownRank,
              case_scores: compactCaseScores(ownRank.case_scores),
            }
          : null,
        games: gameRows,
        announcements: announcementRows,
        registeredCount: Number(statRows[0]?.registered_teams ?? 0),
        serverNow: Date.now(),
      });
    }

    if (action === 'createTeam') {
      const accessCode = String(payload.accessCode || '').trim();
      const expectedCode = Deno.env.get('REGISTRATION_ACCESS_CODE') || 'Avion_2026';
      if (!accessCode || accessCode !== expectedCode) {
        return json(
          { error: 'Invalid access code. Please contact the organizer for the valid access code.' },
          403
        );
      }
      const name = String(payload.name || '').trim();
      if (name.length < 2 || name.length > 30) {
        return json({ error: 'Team name must be between 2 and 30 characters.' }, 400);
      }

      const existingMembership = await sql`
        SELECT id, name, created_at
        FROM public.teams
        WHERE ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      if (existingMembership[0]) {
        const existingTeam = existingMembership[0];
        const slotRows = await sql`
          SELECT COUNT(*)::int AS slot
          FROM public.teams
          WHERE created_at < ${existingTeam.created_at}
        `;
        return json({
          id: existingTeam.id,
          name: existingTeam.name,
          slot: slotRows[0]?.slot ?? 0,
        });
      }

      let team: Record<string, unknown>;
      try {
        const inserted = await sql`
          INSERT INTO public.teams (name, owner_id, member_ids)
          VALUES (${name}, ${user.id}::uuid, ARRAY[${user.id}::uuid])
          RETURNING id, name, created_at
        `;
        if (!inserted[0]) {
          return json({ error: 'Unable to create team.' }, 400);
        }
        team = inserted[0];
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to create team.';
        if (msg.toLowerCase().includes('duplicate key') || msg.toLowerCase().includes('unique')) {
          return json({ error: 'Team name is already registered. Choose a different team name.' }, 400);
        }
        return json({ error: msg }, 400);
      }

      const [totalRows, beforeRows] = await Promise.all([
        sql`SELECT COUNT(*)::int AS count FROM public.teams`,
        sql`SELECT COUNT(*)::int AS count FROM public.teams WHERE created_at < ${team.created_at}`,
      ]);
      const totalCount = Number(totalRows[0]?.count ?? 1);
      const beforeCount = Number(beforeRows[0]?.count ?? Math.max(0, totalCount - 1));

      await sql`
        INSERT INTO public.stats (id, registered_teams)
        VALUES (1, ${totalCount})
        ON CONFLICT (id) DO UPDATE SET registered_teams = EXCLUDED.registered_teams
      `;

      return json({
        id: team.id,
        name: team.name,
        slot: beforeCount,
      });
    }

    if (action === 'joinTeam') {
      return json(
        { error: 'Only one player can play per team. Invite codes are disabled.' },
        403
      );
    }

    if (action === 'leaveTeam') {
      const teamId = String(payload.teamId || '');
      if (teamId && !UUID_RE.test(teamId)) {
        return json({ left: true });
      }
      const teamRows = teamId
        ? await sql`
            SELECT id, member_ids
            FROM public.teams
            WHERE id = ${teamId}::uuid AND ${user.id}::uuid = ANY(member_ids)
            LIMIT 1
          `
        : await sql`
            SELECT id, member_ids
            FROM public.teams
            WHERE ${user.id}::uuid = ANY(member_ids)
            LIMIT 1
          `;
      const team = teamRows[0];
      if (!team) {
        return json({ left: true });
      }

      const members = Array.isArray(team.member_ids) ? (team.member_ids as string[]) : [];
      const nextMembers = members.filter((id) => id !== user.id);

      if (nextMembers.length === 0) {
        await sql`DELETE FROM public.teams WHERE id = ${team.id}::uuid`;
      } else {
        await Promise.all([
          sql`UPDATE public.teams SET member_ids = ${nextMembers}::uuid[] WHERE id = ${team.id}::uuid`,
          sql`UPDATE public.rankings SET member_ids = ${nextMembers}::uuid[] WHERE team_id = ${team.id}::uuid`,
        ]);
      }

      const countRows = await sql`SELECT COUNT(*)::int AS count FROM public.teams`;
      await sql`
        INSERT INTO public.stats (id, registered_teams)
        VALUES (1, ${Number(countRows[0]?.count ?? 0)})
        ON CONFLICT (id) DO UPDATE SET registered_teams = EXCLUDED.registered_teams
      `;
      return json({ left: true });
    }

    if (action === 'beginInvestigation') {
      const caseId = String(payload.caseId || '');
      const teamId = String(payload.teamId || '');
      if (!caseAnswerKeys[caseId]) return json({ error: 'Case file not found.' }, 404);
      if (!UUID_RE.test(teamId)) return json({ error: 'Team membership required.' }, 403);

      const teamRows = await sql`
        SELECT id
        FROM public.teams
        WHERE id = ${teamId}::uuid AND ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      if (teamRows.length === 0) return json({ error: 'Team membership required.' }, 403);

      const currentGames = await fetchGamesWithTimersAndAutoExpire(sql);
      if (currentGames.length > 0 && !currentGames.some((g) => g.status === 'live')) {
        const latestStatus = String(currentGames[0]?.status || 'ended');
        return json(
          {
            error:
              latestStatus === 'paused'
                ? 'Game is currently paused by the administrator.'
                : 'The game has ended. All cases are now closed.',
          },
          403
        );
      }

      const existingRows = await sql`
        SELECT progress, hints_used, started_at
        FROM public.sessions
        WHERE team_id = ${teamId}::uuid AND case_id = ${caseId}
        LIMIT 1
      `;
      if (existingRows[0]) {
        const existing = existingRows[0];
        const elapsedSeconds = Math.max(
          0,
          Math.floor((Date.now() - new Date(String(existing.started_at)).getTime()) / 1000)
        );
        return json({
          progress: existing.progress || {},
          hintsUsed: Number(existing.hints_used || 0),
          elapsedSeconds,
        });
      }

      const initialProgress = { report: '', selectedEvidence: [], timelineOrder: [] };
      const createdRows = await sql`
        INSERT INTO public.sessions (team_id, case_id, last_writer, progress)
        VALUES (${teamId}::uuid, ${caseId}, ${user.id}::uuid, ${JSON.stringify(initialProgress)}::jsonb)
        ON CONFLICT (team_id, case_id) DO NOTHING
        RETURNING progress
      `;
      if (createdRows[0]) {
        return json({ progress: createdRows[0].progress, hintsUsed: 0, elapsedSeconds: 0 });
      }

      const retryRows = await sql`
        SELECT progress, hints_used, started_at
        FROM public.sessions
        WHERE team_id = ${teamId}::uuid AND case_id = ${caseId}
        LIMIT 1
      `;
      const retry = retryRows[0];
      if (!retry) return json({ error: 'Unable to start investigation.' }, 400);
      return json({
        progress: retry.progress || initialProgress,
        hintsUsed: Number(retry.hints_used || 0),
        elapsedSeconds: Math.max(
          0,
          Math.floor((Date.now() - new Date(String(retry.started_at)).getTime()) / 1000)
        ),
      });
    }

    if (action === 'saveInvestigationProgress') {
      return json({ ok: true });
    }

    if (action === 'useInvestigationHint') {
      const caseId = String(payload.caseId || '');
      const teamId = String(payload.teamId || '');
      if (!UUID_RE.test(teamId)) return json({ error: 'Team membership required.' }, 403);

      const teamRows = await sql`
        SELECT id
        FROM public.teams
        WHERE id = ${teamId}::uuid AND ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      if (teamRows.length === 0) return json({ error: 'Team membership required.' }, 403);

      const sessionRows = await sql`
        SELECT id, hints_used
        FROM public.sessions
        WHERE team_id = ${teamId}::uuid AND case_id = ${caseId}
        LIMIT 1
      `;
      const session = sessionRows[0];
      if (!session) return json({ error: 'Start the investigation first.' }, 404);

      const currentGames = await fetchGamesWithTimersAndAutoExpire(sql);
      if (currentGames.length > 0 && !currentGames.some((g) => g.status === 'live')) {
        return json({ error: 'The game has ended. All cases are now closed.' }, 403);
      }

      const maxHints = caseAnswerKeys[caseId]?.maxHints ?? 2;
      const nextHints = Math.min(maxHints, Number(session.hints_used || 0) + 1);
      await sql`
        UPDATE public.sessions
        SET hints_used = ${nextHints}, last_writer = ${user.id}::uuid
        WHERE id = ${session.id}::uuid
      `;
      return json({ hintsUsed: nextHints });
    }

    if (action === 'submitInvestigation') {
      const caseId = String(payload.caseId || '');
      const teamId = String(payload.teamId || '');
      const key = caseAnswerKeys[caseId];
      if (!key) return json({ error: 'Case answer key not found.' }, 404);
      if (!UUID_RE.test(teamId)) return json({ error: 'Team membership required.' }, 403);

      const teamRows = await sql`
        SELECT id, name, owner_id, member_ids
        FROM public.teams
        WHERE id = ${teamId}::uuid AND ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      const team = teamRows[0];
      if (!team) return json({ error: 'Team membership required.' }, 403);

      const existingRankRows = await sql`
        SELECT score, elapsed_seconds, case_scores
        FROM public.rankings
        WHERE team_id = ${team.id}::uuid
        LIMIT 1
      `;
      const existingRank = existingRankRows[0];
      const existingCompacted = compactCaseScores(existingRank?.case_scores);
      if (Object.hasOwn(existingCompacted, caseId)) {
        const existingResult = existingCompacted[caseId];
        const existingScore = Number(existingRank?.score || 0);
        const existingElapsed = Number(existingRank?.elapsed_seconds || 0);
        const rankRows = await sql`
          SELECT (COUNT(*)::int + 1) AS rank
          FROM public.rankings
          WHERE score > ${existingScore}
             OR (score = ${existingScore} AND elapsed_seconds < ${existingElapsed})
        `;
        return json({
          ...existingResult,
          rank: Number(rankRows[0]?.rank ?? 1),
          message: 'This case was already closed by your team. Returning verified result.',
        });
      }

      const currentGames = await fetchGamesWithTimersAndAutoExpire(sql);
      if (currentGames.length > 0 && !currentGames.some((g) => g.status === 'live')) {
        const latestStatus = String(currentGames[0]?.status || 'ended');
        return json(
          {
            error:
              latestStatus === 'paused'
                ? 'Game is currently paused by the administrator.'
                : 'The game has ended. Submissions are now closed.',
          },
          403
        );
      }

      const sessionRows = await sql`
        SELECT id, hints_used, started_at
        FROM public.sessions
        WHERE team_id = ${teamId}::uuid AND case_id = ${caseId}
        LIMIT 1
      `;
      const session = sessionRows[0];

      const clientHints =
        typeof payload.hintsUsed === 'number' && Number.isFinite(payload.hintsUsed)
          ? Math.max(0, Math.min(key.maxHints ?? 2, Math.round(payload.hintsUsed)))
          : 0;
      const hintsUsed = Math.max(Number(session?.hints_used || 0), clientHints);
      const clientElapsed =
        typeof payload.elapsedSeconds === 'number' && Number.isFinite(payload.elapsedSeconds)
          ? Math.max(1, Math.min(10800, Math.round(payload.elapsedSeconds)))
          : 60;
      const elapsedSeconds = session
        ? Math.max(1, Math.floor((Date.now() - new Date(String(session.started_at)).getTime()) / 1000))
        : clientElapsed;
      const timelineOrder = Array.isArray(payload.timelineOrder) ? payload.timelineOrder : [];
      const reportText = typeof payload.report === 'string' ? payload.report : '';
      const totalSteps = key.correctTimeline.length;
      const hasTimeline = totalSteps > 0;
      const maxScore = getCaseMaxScoreById(caseId);
      const summaryMax = hasTimeline ? 50 : maxScore;
      let timelineMatches = 0;
      for (let i = 0; i < totalSteps; i += 1) {
        if (timelineOrder[i] === key.correctTimeline[i]) timelineMatches += 1;
      }

      const perStepPoints = hasTimeline ? 50 / totalSteps : 0;
      const sequenceScore = hasTimeline
        ? Number((timelineMatches * perStepPoints).toFixed(2))
        : undefined;
      const summaryEval = evaluateAnswerSummary(caseId, reportText, summaryMax);
      const rawScore = (sequenceScore ?? 0) + summaryEval.summaryScore - hintsUsed * 5;
      const finalScore = Math.max(0, Math.min(maxScore, Math.round(rawScore)));
      const perStepLabel = hasTimeline ? Number(perStepPoints.toFixed(1)).toString() : '0';
      const halfMax = Math.round(summaryMax / 2);

      const summaryDetailParts = [
        `Culprit ${summaryEval.culpritMatched ? 'identified' : 'missing'} (${summaryEval.culpritPoints}/${halfMax})`,
        `Info & clues (${summaryEval.cluePoints}/${summaryMax - halfMax})`,
      ];
      if (summaryEval.extraSuspectCount > 0) {
        summaryDetailParts.push(
          `Multiple culprit names penalty (-${summaryEval.multiCulpritPenalty} pts for ${summaryEval.extraSuspectCount} extra suspect${summaryEval.extraSuspectCount === 1 ? '' : 's'})`
        );
      }

      const explanations = [
        ...(hasTimeline
          ? [
              {
                title: 'Sequence recognition (50 pts)',
                correct: timelineMatches === totalSteps,
                explanation: `${timelineMatches} of ${totalSteps} orders matched (${sequenceScore} / 50 pts · ${perStepLabel} pts each).`,
              },
            ]
          : []),
        {
          title: hasTimeline ? 'Answer summary (50 pts)' : `Answer summary (${summaryMax} pts)`,
          correct: summaryEval.summaryScore >= Math.round(summaryMax * 0.7),
          explanation: `${summaryEval.summaryScore} / ${summaryMax} pts — ${summaryDetailParts.join(' · ')}.`,
        },
        ...key.debriefNotes.map((note, idx) => ({
          title: `Forensic finding 0${idx + 1}`,
          correct: true,
          explanation: note,
        })),
      ];

      const storedCaseRecord = {
        score: finalScore,
        maxScore,
        sequenceScore,
        summaryScore: summaryEval.summaryScore,
        timelineMatches,
        totalTimeline: totalSteps,
        hintsUsed,
        elapsedSeconds,
        submittedAt: new Date().toISOString(),
      };

      const caseScores = {
        ...existingCompacted,
        [caseId]: storedCaseRecord,
      };
      const totalScore = Math.round(
        Object.values(caseScores).reduce(
          (sum: number, item: unknown) => sum + ((item as { score?: number }).score || 0),
          0
        )
      );
      const totalElapsed = Math.round(
        Object.values(caseScores).reduce(
          (sum: number, item: unknown) =>
            sum + ((item as { elapsedSeconds?: number }).elapsedSeconds || 0),
          0
        )
      );
      const memberIds = Array.isArray(team.member_ids) ? (team.member_ids as string[]) : [user.id];
      const ownerId = team.owner_id ? String(team.owner_id) : null;

      await sql`
        INSERT INTO public.rankings (
          team_id, team_name, owner_id, member_ids, mode, score, elapsed_seconds, case_scores, updated_at
        )
        VALUES (
          ${team.id}::uuid,
          ${String(team.name || 'Team')},
          ${ownerId}::uuid,
          ${memberIds}::uuid[],
          'Team',
          ${totalScore},
          ${totalElapsed},
          ${JSON.stringify(caseScores)}::jsonb,
          NOW()
        )
        ON CONFLICT (team_id) DO UPDATE SET
          team_name = EXCLUDED.team_name,
          owner_id = EXCLUDED.owner_id,
          member_ids = EXCLUDED.member_ids,
          mode = EXCLUDED.mode,
          score = EXCLUDED.score,
          elapsed_seconds = EXCLUDED.elapsed_seconds,
          case_scores = EXCLUDED.case_scores,
          updated_at = EXCLUDED.updated_at
      `;

      if (session) {
        await sql`
          UPDATE public.sessions
          SET completed = true
          WHERE id = ${session.id}::uuid
        `;
      }

      const rankRows = await sql`
        SELECT (COUNT(*)::int + 1) AS rank
        FROM public.rankings
        WHERE score > ${totalScore}
           OR (score = ${totalScore} AND elapsed_seconds < ${totalElapsed})
      `;

      const message = hasTimeline
        ? `Sequence ${sequenceScore}/50 (${timelineMatches}/${totalSteps} × ${perStepLabel} pts) + Summary ${summaryEval.summaryScore}/50.`
        : `Answer summary ${summaryEval.summaryScore}/${summaryMax} (No timeline required for this case).`;

      return json({
        ...storedCaseRecord,
        rank: Number(rankRows[0]?.rank ?? 1),
        explanations,
        message,
      });
    }

    if (action === 'syncLocalScores') {
      const teamId = String(payload.teamId || '');
      if (!UUID_RE.test(teamId)) return json({ error: 'Team membership required.' }, 403);

      const teamRows = await sql`
        SELECT id, name, owner_id, member_ids
        FROM public.teams
        WHERE id = ${teamId}::uuid AND ${user.id}::uuid = ANY(member_ids)
        LIMIT 1
      `;
      const team = teamRows[0];
      if (!team) return json({ error: 'Team membership required.' }, 403);

      const incoming =
        payload.caseScores && typeof payload.caseScores === 'object'
          ? (payload.caseScores as Record<string, Record<string, unknown>>)
          : {};

      const existingRankRows = await sql`
        SELECT case_scores
        FROM public.rankings
        WHERE team_id = ${team.id}::uuid
        LIMIT 1
      `;
      const existingRank = existingRankRows[0];

      const caseScores: Record<string, unknown> = compactCaseScores(existingRank?.case_scores);
      let changed = false;

      for (const [caseId, item] of Object.entries(incoming)) {
        if (!caseAnswerKeys[caseId] || !item || typeof item !== 'object') continue;
        if (Object.hasOwn(caseScores, caseId)) continue;
        const maxScore = getCaseMaxScoreById(caseId);
        const safeScore =
          typeof item.score === 'number' && Number.isFinite(item.score)
            ? Math.max(0, Math.min(maxScore, Math.round(item.score)))
            : 0;
        const safeElapsed =
          typeof item.elapsedSeconds === 'number' && Number.isFinite(item.elapsedSeconds)
            ? Math.max(1, Math.min(10800, Math.round(item.elapsedSeconds)))
            : 60;
        caseScores[caseId] = {
          score: safeScore,
          maxScore,
          sequenceScore:
            typeof item.sequenceScore === 'number' ? item.sequenceScore : undefined,
          summaryScore:
            typeof item.summaryScore === 'number' ? item.summaryScore : undefined,
          hintsUsed:
            typeof item.hintsUsed === 'number' ? Math.max(0, Math.round(item.hintsUsed)) : 0,
          elapsedSeconds: safeElapsed,
          submittedAt:
            typeof item.submittedAt === 'string' ? item.submittedAt : new Date().toISOString(),
          timelineMatches:
            typeof item.timelineMatches === 'number' ? item.timelineMatches : 0,
          totalTimeline:
            typeof item.totalTimeline === 'number'
              ? item.totalTimeline
              : caseAnswerKeys[caseId].correctTimeline.length,
        };
        changed = true;
      }

      if (changed) {
        const totalScore = Math.round(
          Object.values(caseScores).reduce(
            (sum: number, item: unknown) => sum + ((item as { score?: number }).score || 0),
            0
          )
        );
        const totalElapsed = Math.round(
          Object.values(caseScores).reduce(
            (sum: number, item: unknown) =>
              sum + ((item as { elapsedSeconds?: number }).elapsedSeconds || 0),
            0
          )
        );
        const memberIds = Array.isArray(team.member_ids) ? (team.member_ids as string[]) : [user.id];
        const ownerId = team.owner_id ? String(team.owner_id) : null;

        await sql`
          INSERT INTO public.rankings (
            team_id, team_name, owner_id, member_ids, mode, score, elapsed_seconds, case_scores, updated_at
          )
          VALUES (
            ${team.id}::uuid,
            ${String(team.name || 'Team')},
            ${ownerId}::uuid,
            ${memberIds}::uuid[],
            'Team',
            ${totalScore},
            ${totalElapsed},
            ${JSON.stringify(caseScores)}::jsonb,
            NOW()
          )
          ON CONFLICT (team_id) DO UPDATE SET
            team_name = EXCLUDED.team_name,
            owner_id = EXCLUDED.owner_id,
            member_ids = EXCLUDED.member_ids,
            mode = EXCLUDED.mode,
            score = EXCLUDED.score,
            elapsed_seconds = EXCLUDED.elapsed_seconds,
            case_scores = EXCLUDED.case_scores,
            updated_at = EXCLUDED.updated_at
        `;
      }

      return json({ synced: changed });
    }

    if (action === 'joinGame') {
      return json({ error: 'Invite codes are disabled.' }, 403);
    }

    const tokenAdmin = adminTokenSecret
      ? await verifyAdminToken(
          req.headers.get('x-arena-admin') || String(payload.adminToken || ''),
          adminTokenSecret
        )
      : false;
    const isAdmin = Boolean(
      tokenAdmin || user.app_metadata?.role === 'admin' || user.app_metadata?.admin === true
    );
    if (!isAdmin) return json({ error: 'Administrator access required.' }, 403);

    if (action === 'adminCreateGame') {
      const name = String(payload.name || '').trim();
      if (!name) return json({ error: 'Event name is required.' }, 400);
      const caseId = String(payload.caseId || 'case-01');
      const requestedStatus = payload.status === 'live' ? 'live' : 'open';
      const durationMinutes = parseMinutesFromGame(payload.durationMinutes, name);
      const hasTimers = await ensureGameTimersTable(sql);
      if (requestedStatus === 'live') {
        await sql`
          UPDATE public.games
          SET status = 'ended'
          WHERE status <> 'ended'
        `;
        if (hasTimers) {
          try {
            await sql`
              UPDATE public.game_timers
              SET accumulated_seconds = accumulated_seconds + COALESCE(
                    GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (NOW() - live_since)))::int),
                    0
                  ),
                  live_since = NULL,
                  updated_at = NOW()
              WHERE live_since IS NOT NULL
            `;
          } catch {
            // Ignore auxiliary timer errors.
          }
        }
      }
      const gameRows = await sql`
        INSERT INTO public.games (name, case_id, status)
        VALUES (${name}, ${caseId}, ${requestedStatus})
        RETURNING id, name, case_id, status, participant_count, created_at
      `;
      const game = gameRows[0];
      if (!game) return json({ error: 'Unable to create game.' }, 400);
      const nowMs = Date.now();
      if (hasTimers) {
        try {
          await sql`
            INSERT INTO public.game_timers (
              game_id, accumulated_seconds, live_since, duration_minutes, updated_at
            )
            VALUES (
              ${String(game.id)}::uuid,
              0,
              ${requestedStatus === 'live' ? new Date(nowMs).toISOString() : null},
              ${durationMinutes},
              NOW()
            )
            ON CONFLICT (game_id) DO UPDATE SET
              accumulated_seconds = 0,
              live_since = EXCLUDED.live_since,
              duration_minutes = EXCLUDED.duration_minutes,
              updated_at = NOW()
          `;
        } catch {
          // Ignore auxiliary timer errors.
        }
      }
      return json({
        id: game.id,
        name: game.name,
        caseId: game.case_id,
        status: game.status,
        durationMinutes,
        accumulatedSeconds: 0,
        liveSince: requestedStatus === 'live' ? nowMs : null,
        serverNow: nowMs,
        participantCount: game.participant_count ?? 0,
        createdAt: game.created_at,
      });
    }

    if (action === 'adminSetGameStatus') {
      const gameId = String(payload.gameId || '').trim();
      const status = String(payload.status || 'open');
      if (!['open', 'live', 'paused', 'ended'].includes(status)) {
        return json({ error: 'Invalid event status.' }, 400);
      }
      const applyToAll = Boolean(payload.applyToAll) || gameId === '*';
      if (!applyToAll && !UUID_RE.test(gameId)) {
        return json({ error: 'Invalid game ID.' }, 400);
      }
      const nextName =
        typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim() : null;
      const requestedDuration =
        payload.durationMinutes !== undefined
          ? parseMinutesFromGame(payload.durationMinutes, nextName)
          : null;
      const hasTimers = await ensureGameTimersTable(sql);

      const freezeTimerIds = async (ids: string[]) => {
        if (!hasTimers || ids.length === 0) return;
        for (const id of ids) {
          try {
            await sql`
              INSERT INTO public.game_timers (
                game_id, accumulated_seconds, live_since, updated_at
              )
              VALUES (${id}::uuid, 0, NULL, NOW())
              ON CONFLICT (game_id) DO UPDATE SET
                accumulated_seconds = public.game_timers.accumulated_seconds + COALESCE(
                  GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (NOW() - public.game_timers.live_since)))::int),
                  0
                ),
                live_since = NULL,
                updated_at = NOW()
            `;
          } catch {
            // Ignore auxiliary timer errors.
          }
        }
      };

      if (status === 'paused') {
        if (applyToAll) {
          const paused = await sql`
            UPDATE public.games
            SET status = 'paused'
            WHERE status = 'live'
            RETURNING id
          `;
          await freezeTimerIds(paused.map((r) => String(r.id)));
          if (UUID_RE.test(gameId)) {
            const extraPaused = await sql`
              UPDATE public.games
              SET status = 'paused'
              WHERE id = ${gameId}::uuid AND status <> 'ended'
              RETURNING id
            `;
            await freezeTimerIds(extraPaused.map((r) => String(r.id)));
          }
        } else {
          const pausedRows = await sql`
            UPDATE public.games
            SET status = 'paused'
            WHERE id = ${gameId}::uuid AND status <> 'ended'
            RETURNING id
          `;
          if (pausedRows.length === 0) {
            const fallbackPaused = await sql`
              UPDATE public.games
              SET status = 'paused'
              WHERE status = 'live'
              RETURNING id
            `;
            await freezeTimerIds(fallbackPaused.map((r) => String(r.id)));
          } else {
            await freezeTimerIds(pausedRows.map((r) => String(r.id)));
          }
        }
      } else if (status === 'ended') {
        if (applyToAll) {
          const ended = await sql`
            UPDATE public.games
            SET status = 'ended'
            WHERE status <> 'ended'
            RETURNING id
          `;
          await freezeTimerIds(ended.map((r) => String(r.id)));
        } else {
          const endedRows = await sql`
            UPDATE public.games
            SET status = 'ended'
            WHERE id = ${gameId}::uuid
            RETURNING id
          `;
          if (endedRows.length === 0) {
            const fallbackEnded = await sql`
              UPDATE public.games
              SET status = 'ended'
              WHERE status <> 'ended'
              RETURNING id
            `;
            await freezeTimerIds(fallbackEnded.map((r) => String(r.id)));
          } else {
            await freezeTimerIds(endedRows.map((r) => String(r.id)));
          }
        }
      } else {
        if (status === 'live') {
          if (UUID_RE.test(gameId)) {
            const endedOthers = await sql`
              UPDATE public.games
              SET status = 'ended'
              WHERE id <> ${gameId}::uuid AND status <> 'ended'
              RETURNING id
            `;
            await freezeTimerIds(endedOthers.map((r) => String(r.id)));
          }
        }
        let updatedRows: Record<string, unknown>[] = [];
        let targetId = UUID_RE.test(gameId) ? gameId : '';
        if (!targetId && applyToAll) {
          const latestRows = await sql`
            SELECT id
            FROM public.games
            WHERE status <> 'ended'
            ORDER BY created_at DESC
            LIMIT 1
          `;
          targetId = latestRows[0]?.id ? String(latestRows[0].id) : '';
        }
        if (targetId && UUID_RE.test(targetId)) {
          updatedRows = nextName
            ? await sql`
                UPDATE public.games
                SET status = ${status}, name = ${nextName}
                WHERE id = ${targetId}::uuid
                RETURNING id, name, created_at
              `
            : await sql`
                UPDATE public.games
                SET status = ${status}
                WHERE id = ${targetId}::uuid
                RETURNING id, name, created_at
              `;
          if (updatedRows.length > 0 && hasTimers) {
            const resolvedDuration =
              requestedDuration ?? parseMinutesFromGame(null, updatedRows[0].name);
            try {
              if (status === 'live') {
                await sql`
                  INSERT INTO public.game_timers (
                    game_id, accumulated_seconds, live_since, duration_minutes, updated_at
                  )
                  VALUES (${targetId}::uuid, 0, NOW(), ${resolvedDuration}, NOW())
                  ON CONFLICT (game_id) DO UPDATE SET
                    live_since = COALESCE(public.game_timers.live_since, NOW()),
                    duration_minutes = ${resolvedDuration},
                    updated_at = NOW()
                `;
              } else {
                await freezeTimerIds([targetId]);
              }
            } catch {
              // Ignore auxiliary timer errors.
            }
          }
        }
        if (updatedRows.length === 0) {
          return json({ error: 'Event not found.' }, 404);
        }
      }

      const updatedGames = await fetchGamesWithTimersAndAutoExpire(sql);
      return json({ ok: true, games: updatedGames, serverNow: Date.now() });
    }

    if (action === 'adminAnnounce') {
      const title = String(payload.title || '').trim();
      const message = String(payload.message || '').trim();
      if (!title || !message) {
        return json({ error: 'Title and message are required.' }, 400);
      }
      const inserted = await sql`
        INSERT INTO public.announcements (title, message)
        VALUES (${title}, ${message})
        RETURNING id, title, message, created_at
      `;
      const created = inserted[0] || null;
      return json({ ...(created || {}), ok: true, announcement: created });
    }

    if (action === 'adminListTeams') {
      const [teamRows, rankingRows, gameRows, announcementRows] = await Promise.all([
        sql`
          SELECT id, name, member_ids
          FROM public.teams
          ORDER BY created_at ASC
          LIMIT 500
        `,
        sql`
          SELECT id, team_id, team_name, mode, score, elapsed_seconds, case_scores
          FROM public.rankings
          ORDER BY score DESC
          LIMIT 200
        `,
        fetchGamesWithTimersAndAutoExpire(sql),
        sql`
          SELECT id, title, message, created_at
          FROM public.announcements
          ORDER BY created_at DESC
          LIMIT 6
        `,
      ]);

      return json({
        teams: teamRows.map((t) => ({
          id: t.id,
          name: t.name,
          memberCount: Array.isArray(t.member_ids) ? t.member_ids.length : 0,
        })),
        rankings: rankingRows.map((row) => ({
          ...row,
          case_scores: compactCaseScores(row.case_scores),
        })),
        games: gameRows,
        announcements: announcementRows,
      });
    }

    return json({ error: `Unknown action: ${action}` }, 400);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : 'Server error' }, 500);
  }
});
