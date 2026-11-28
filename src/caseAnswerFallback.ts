export interface CaseAnswerKey {
  caseId: string;
  correctTimeline: string[];
  keyEvidenceIndices: number[];
  culpritKeywords: string[];
  otherSuspects: string[];
  evidenceKeywords: string[];
  debriefNotes: string[];
  maxHints?: number;
}

export const caseAnswerKeys: Record<string, CaseAnswerKey> = {
  // =========================================================================
  // LEVEL 1: EASY CASES (01 - 05 • 50 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  'case-01': {
    caseId: 'case-01',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['gaurav'],
    otherSuspects: ['ananya', 'varun', 'meghana'],
    evidenceKeywords: ['pikachu', 'sticker', 'logitech', 'wireless', 'mouse', 'slide', 'podium'],
    debriefNotes: [
      'Culprit: Gaurav — Left his yellow Pikachu-stickered wireless Logitech mouse beside the stage podium.',
      'Stage Tech Log confirms only Gaurav (Slide Operator) uses a personal wireless mouse with anime/cartoon stickers on stage.',
    ],
  },
  'case-02': {
    caseId: 'case-02',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['sanjay'],
    otherSuspects: ['priya', 'rakesh', 'divya'],
    evidenceKeywords: ['s.k.', '1st sem mech', 'casio', 'fx-991', 'calculator', 'initials', 'judge'],
    debriefNotes: [
      'Culprit: Sanjay K. — Dropped his Casio fx-991 EX scientific calculator engraved with "S.K. — 1st Sem Mech" under the judge’s chair.',
      'The Participant Roster confirms only Sanjay Kulkarni (1st-Year Mechanical) holds the initials S.K. in that section.',
    ],
  },
  'case-03': {
    caseId: 'case-03',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['neha'],
    otherSuspects: ['karthik', 'shreya', 'manish'],
    evidenceKeywords: ['free_exam_answers_here', 'iphone 13', 'metro', 'cover', 'hotspot', 'back desk', 'lab 1'],
    debriefNotes: [
      'Culprit: Neha R. — Hosted the prank hotspot near the Lab 1 back desk and dropped her clear iPhone 13 cover with her Metro card and name sticker.',
      'Lab 1 Wi-Fi Scan recorded maximum signal strength for Free_Exam_Answers_Here right next to Neha’s back-desk seat.',
    ],
  },
  'case-04': {
    caseId: 'case-04',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['aditi'],
    otherSuspects: ['nikhil', 'harsha', 'kavya'],
    evidenceKeywords: ['starbucks', 'coffee', 'cup', 'marker', 'whiteboard', '11:30', 'lobby'],
    debriefNotes: [
      'Culprit: Aditi — Left her barista-labeled Starbucks takeaway cup ("Aditi") and blue whiteboard marker cap below the altered lobby schedule.',
      'Lobby Register confirms Aditi was the only volunteer carrying a takeaway coffee cup in the lobby at 11:30 AM.',
    ],
  },
  'case-05': {
    caseId: 'case-05',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['vikram'],
    otherSuspects: ['deepak', 'sneha', 'pooja'],
    evidenceKeywords: ["gold's gym", 'golds gym', 'bagalkote', '#108', '108', 'neon', 'orange', 'wristband', 'router'],
    debriefNotes: [
      'Culprit: Vikram — Dropped his neon orange Gold’s Gym Bagalkote Member #108 wristband behind the unplugged Seminar Hall Wi-Fi router.',
      'The Student Club Note confirms only Vikram works out at Gold’s Gym Bagalkote and wears their neon orange band.',
    ],
  },

  // =========================================================================
  // LEVEL 2: MEDIUM CASES (06 - 25 • 75 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  'case-06': {
    caseId: 'case-06',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['siddharth'],
    otherSuspects: ['kavya', 'pranav', 'volunteer'],
    evidenceKeywords: ['82%', '11%', 'battery', 'user_rohan', '7975688602', '797568860x', '07:30', '01:45', '1:45', 'cctv', '950', 'doctored', 'reused', 'screenshot'],
    debriefNotes: [
      'Culprit: Siddharth — Flashed a reused/doctored UPI receipt (82% battery, 07:30 PM, USER_ROHAN, 7975688602) while his own phone died at 11% battery on 01:45 PM CCTV.',
      'Stall Bank Statement confirms zero ₹950 credit at 01:45 PM when Siddharth took the two hoodies.',
    ],
  },
  'case-07': {
    caseId: 'case-07',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['tejas'],
    otherSuspects: ['ananya', 'rohan', 'meera'],
    evidenceKeywords: ['214', '#214', 'sound crew', 'pass', 'mixer', 'backstage', 'food court', 'whatsapp', '06:50'],
    debriefNotes: [
      'Culprit: Tejas — Dropped his assigned Sound Crew Pass #214 beside the backstage audio mixer while claiming on WhatsApp to be outside at the food court.',
      'The Sound Crew Pass Register proves #214 was issued exclusively to Tejas.',
    ],
  },
  'case-08': {
    caseId: 'case-08',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['riya'],
    otherSuspects: ['harsha', 'abhishek', 'pooja'],
    evidenceKeywords: ['reflection', 'red', 'bottle', 'flask', 'green', 'spiral', 'notebook', 'instagram', '03:45', 'hostel'],
    debriefNotes: [
      'Culprit: Riya — The dark laptop glass reflection shows a red flask bottle and green spiral notebook matching her 03:45 PM hostel desk Instagram story.',
      'Harsha, Abhishek, and Pooja have verified outdoor/canteen stories away from their laptops at 03:45 PM.',
    ],
  },
  'case-09': {
    caseId: 'case-09',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['nithin'],
    otherSuspects: ['riya', 'abhishek', 'pooja'],
    evidenceKeywords: ['1,200', '1200', '400', '1,600', '1600', 'domino', 'ordered by', 'qr', 'unpaid', 'zpdjgk'],
    debriefNotes: [
      'Culprit: Nithin — Collected ₹400 each from Riya, Abhishek, and Pooja (₹1,200) and placed the order under his account, leaving his own ₹400 share unpaid.',
      'The QR-linked Domino’s receipt confirms Ordered by: Nithin with ₹1,200 paid online and ₹400 unpaid.',
    ],
  },
  'case-10': {
    caseId: 'case-10',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['prashanth'],
    otherSuspects: ['karthik', 'rohan', 'sagar'],
    evidenceKeywords: ['gadag', 'bagalkote', 'train', 'railway', 'ticket', '02:15', '2:15', 'box #2', '04:50', '7omrqu'],
    debriefNotes: [
      'Culprit: Prashanth — Dropped his 02:15 PM Gadag-to-Bagalkote railway ticket right next to Feedback Box #2 at 04:50 PM.',
      'The Commuter Register confirms only Prashanth rides the afternoon Gadag–Bagalkote passenger train.',
    ],
  },
  'case-11': {
    caseId: 'case-11',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['manoj'],
    otherSuspects: ['sneha', 'deepak', 'kavya'],
    evidenceKeywords: ['umbrella', 'wooden handle', 'echo', 'voice note', '05:10', '5:10', 'indoors', 'rain', '16.18', '587101', 'yaeemz'],
    debriefNotes: [
      'Culprit: Manoj — Sent a fake 05:10 PM voice note with indoor hallway echo (zero rain sounds) and dropped his folded black umbrella with a broken wooden handle.',
      'The coordinate QR clue (16.18° N, 75.69° E -> Bagalkote 587101) points back to the campus event scene.',
    ],
  },
  'case-12': {
    caseId: 'case-12',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['chetan'],
    otherSuspects: ['kiran', 'ananya', 'harsha'],
    evidenceKeywords: ['2ba25is041', 'holographic', 'sticker', 'library pc #08', 'pc #08', 'avion_2k26', '11:20', 'airpods'],
    debriefNotes: [
      'Culprit: Chetan — Created the fake Avion_2k26 giveaway page at 11:20 AM from Library PC #08 and dropped his holographic sticker bearing USN 2BA25IS041.',
      'Chetan’s own alibi confirms his USN is 2BA25IS041 and that he sat at Library PC #08 at 11:20 AM.',
    ],
  },
  'case-13': {
    caseId: 'case-13',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['shashank'],
    otherSuspects: ['ananya', 'kiran', 'meera'],
    evidenceKeywords: ['2ba25ec019', 'navanagar', 'bus pass', 'ece', 'mic', 'podium', 'route'],
    debriefNotes: [
      'Culprit: Shashank — Dropped his Navanagar – BEC Campus student bus pass (2BA25EC019) behind the sabotaged podium microphone.',
      'The Stage Crew Note confirms only Shashank (1st-year ECE from Navanagar) helped set up the podium mic stand.',
    ],
  },
  'case-14': {
    caseId: 'case-14',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['deepak'],
    otherSuspects: ['kavya', 'rohan', 'neha'],
    evidenceKeywords: ['d.m.', 'fastrack', 'watch', 'clasp', '06:10', '6:10', 'control booth', 'mahajan', 'poll'],
    debriefNotes: [
      'Culprit: Deepak M. — Dropped his broken-clasp Fastrack watch engraved "D.M." beside the control booth mouse pad during the 06:10 PM break.',
      'Control Room Log confirms only Deepak Mahajan entered the control booth at 06:10 PM when the Best Costume poll was rigged.',
    ],
  },
  'case-15': {
    caseId: 'case-15',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['arjun'],
    otherSuspects: ['varun', 'sneha', 'divya'],
    evidenceKeywords: ['team titans', 'shaker', 'bottle', 'black', '02:55', '2:55', 'cctv', 'hall b', 'latch'],
    debriefNotes: [
      'Culprit: Arjun — Dropped his "Team Titans — Captain" black shaker bottle outside Seminar Hall B right after jamming the latch.',
      'Corridor CCTV at 02:55 PM captures Arjun holding that exact black shaker bottle outside Hall B five minutes before the debate.',
    ],
  },
  'case-16': {
    caseId: 'case-16',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['karthik'],
    otherSuspects: ['sneha', 'aarav', 'rakesh'],
    evidenceKeywords: ['blue', 'lanyard', 'silver', 'hp', 'green', 'usb', 'cam-04', 'avon@2026', '22:48', '10:49'],
    debriefNotes: [
      'Culprit: Karthik — CAM-04 CCTV (22:48:15) captures his blue Student Organizer lanyard, silver HP laptop, glowing green USB, and the Admin: Avon@2026 pink sticky note right before the 10:49 PM reset.',
      'Aarav uses a black gaming laptop and left by 10:00 PM, Sneha wears a green lanyard, and Rakesh wears a black staff lanyard.',
    ],
  },
  'case-17': {
    caseId: 'case-17',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['meera'],
    otherSuspects: ['kiran', 'sagar', 'pooja'],
    evidenceKeywords: ['desk b', 'router 1', 'router 2', 'router 3', 'no signal', 'outside', 'overlap', 'circle', '04:18'],
    debriefNotes: [
      "Culprit: Meera — Desk B is the only seat inside both Router 1 and Router 2's dashed coverage circles while remaining outside Router 3's range.",
      'Desk C falls inside Router 3, while Desks A and D do not overlap both Router 1 and Router 2 simultaneously.',
    ],
  },
  'case-18': {
    caseId: 'case-18',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['abhishek'],
    otherSuspects: ['kavya', 'neha', 'vikram'],
    evidenceKeywords: ['09:45', '02:15', '2:15', 'mirror', 'clock', 'room 202', 'key log', 'av check', '2:00'],
    debriefNotes: [
      'Culprit: Abhishek — A mirror flips 02:15 PM horizontally to read 09:45, pinpointing Abhishek’s 02:00–02:30 PM AV check slot in Room 202.',
      'Kavya was in Room 202 at 9:45 AM before the tie-breaker puzzle sheets were printed at 1:30 PM.',
    ],
  },
  'case-19': {
    caseId: 'case-19',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['pranav'],
    otherSuspects: ['varun', 'riya', 'ananya'],
    evidenceKeywords: ['earplug', 'green', 'balcony', 'cctv', '06:44', '06:45', 'modem_noise', 'unattended', 'stage edge'],
    debriefNotes: [
      "Culprit: Pranav — Balcony CCTV at 06:44 PM catches Pranav reaching over the unattended console to trigger modem_noise.mp3 on Varun's laptop and dropping his green foam earplug.",
      'The 06:45 PM Stage Front Photo confirms Varun was down at the stage edge with Riya fixing a wireless mic pack.',
    ],
  },
  'case-20': {
    caseId: 'case-20',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['harsha'],
    otherSuspects: ['kavya', 'rohit', 'sneha'],
    evidenceKeywords: ['yellow hoodie', 'row 4', 'white text', 'footer', 'hall a', '12:15', 'cctv', 'zaba1h'],
    debriefNotes: [
      'Culprit: Harsha — The highlighted white-on-white footer signature ("yellow hoodie — Row 4") directly matches Harsha sitting in Row 4 on 12:15 PM Hall A CCTV.',
      'The C snippet prints E (`C` + 2) and the verification QR (qrto.org/Zaba1H) confirms the hidden trail.',
    ],
  },
  'case-21': {
    caseId: 'case-21',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['manoj'],
    otherSuspects: ['divya', 'rohan', 'pooja'],
    evidenceKeywords: ['white', 'swift', 'maruti', 'car', 'terrace', 'stairs', 'emoji', '01:40', 'hdmi', 'parking'],
    debriefNotes: [
      'Culprit: Manoj — The dropped emoji cipher decodes to Cable Box -> Terrace Stairs -> White Car, matching Manoj’s white Maruti Swift parked beside the terrace stairs.',
      'Parking Lot Gate Log (01:40 PM) confirms only Manoj brought a white Swift onto campus.',
    ],
  },
  'case-22': {
    caseId: 'case-22',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['siddharth'],
    otherSuspects: ['kiran', 'aarav', 'tarun'],
    evidenceKeywords: ['18', '#18', 'jersey', 'brightness', 'night cctv', '07:45', '7:45', 'cricket', 'saraswati'],
    debriefNotes: [
      'Culprit: Siddharth — Enhancing the dark 07:45 PM CCTV frame exposes jersey #18 on the culprit’s back, matching Siddharth from cricket practice.',
      'Kiran wears #07, Aarav wears #45, and Tarun wears #10.',
    ],
  },
  'case-23': {
    caseId: 'case-23',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['naveen'],
    otherSuspects: ['priya', 'rohan', 'harish'],
    evidenceKeywords: ['forwarded: 0', '0 times', 'forms.gle', 'forms-gle', 'hhv2jiemiiidqzea6', '10:12', 'fake form', '100', 'lookalike'],
    debriefNotes: [
      'Culprit: Naveen — WhatsApp forward tracing shows Forwarded: 0 times on Naveen’s 10:12 AM post, proving he originated the fake ₹100 registration form trap.',
      'Rohan merely forwarded it once (Forwarded: 1 time), and Harish was a victim who paid ₹100.',
    ],
  },
  'case-24': {
    caseId: 'case-24',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['nikhil'],
    otherSuspects: ['kavya', 'sagar', 'divya'],
    evidenceKeywords: ['av-spare-02', 'brass key', 'biometric', '01:49', '1:49', '11:00', 'corridor', 'av control'],
    debriefNotes: [
      'Culprit: Nikhil — Signed out key AV-SPARE-02 at 11:00 AM and swiped his biometric badge into the AV corridor at 01:49 PM right before the 01:50 PM deletion.',
      'Kavya holds AV-MASTER-01 and Sagar has no AV corridor biometric access.',
    ],
  },
  'case-25': {
    caseId: 'case-25',
    maxHints: 2,
    correctTimeline: [],
    keyEvidenceIndices: [],
    culpritKeywords: ['tejas'],
    otherSuspects: ['aishwarya', 'rohan', 'meghana'],
    evidenceKeywords: ['03:50', '05:15', '5:15', 'exif', 'tv', 'final results', 'clock', 'rolled back', 'proto_done'],
    debriefNotes: [
      'Culprit: Tejas — Manually rolled back his phone clock to 03:50 PM in proto_done.jpg, exposed by the lobby TV in the background already showing 05:15 PM Final Results.',
      'Only Tejas had physical possession of the prototype box after 04:30 PM, and Judge Aishwarya saw an unwired table at 04:00 PM.',
    ],
  },

  // =========================================================================
  // LEVEL 3: HARD CASES (26 - 30 • 100 PTS MAX • WITH 4-STEP TIMELINE)
  // =========================================================================
  'case-26': {
    caseId: 'case-26',
    maxHints: 2,
    correctTimeline: [
      'Devansh K. places his backpack down at his assigned seat (Row 6, Desk 02) right beside the network table.',
      '05:40 PM: Someone unplugs the main LAN switch cable, disconnecting the arena leaderboard.',
      'Volunteers find a laminated QR luggage tag lying directly beneath the network switch table.',
      "Scanning the QR tag reveals Devansh K.'s name, seat, and Hostel Block D details.",
    ],
    keyEvidenceIndices: [],
    culpritKeywords: ['devansh'],
    otherSuspects: ['ananya', 'kiran', 'pooja'],
    evidenceKeywords: ['devansh_k', 'row-6_desk-02', 'row 6', 'desk 02', 'block-d', 'block d', 'luggage tag', 'qr', 'lan', '05:40'],
    debriefNotes: [
      'Culprit: Devansh K. — The laminated QR luggage tag dropped beneath the unplugged LAN switch decodes directly to OWNER: DEVANSH_K | SEAT: ROW-6_DESK-02 | HOSTEL: BLOCK-D.',
      'The Hall Seating Chart confirms ROW-6_DESK-02 sits directly in front of the network switch table.',
    ],
  },
  'case-27': {
    caseId: 'case-27',
    maxHints: 2,
    correctTimeline: [
      'Sneha puts up the official glossy Wi-Fi QR posters across the lobby stands.',
      '11:35 AM: Aarav P. tapes his fake Rickroll QR sheet over the lobby poster using rough sketch paper.',
      'Participants scan the lobby QR code and get redirected to a loud Rickroll video.',
      "Peeling back the fake poster reveals Aarav P.'s rocket sketch and initials on the reverse side.",
    ],
    keyEvidenceIndices: [],
    culpritKeywords: ['aarav'],
    otherSuspects: ['sneha', 'rakesh', 'divya'],
    evidenceKeywords: ['a.p.', 'rocket', 'sketch', 'rough', 'rickroll', '11:35', 'patil', 'wi-fi', 'poster'],
    debriefNotes: [
      'Culprit: Aarav P. — The back of the fake Rickroll QR sheet carries a pencil rocket doodle with initials A.P. on rough sketch paper.',
      'Volunteer Log confirms only Aarav Patil sketches rockets on his rough sheets on the design team.',
    ],
  },
  'case-28': {
    caseId: 'case-28',
    maxHints: 2,
    correctTimeline: [
      'Judge Pooja seals the winner card with gold foil tape and leaves it on the green room tray.',
      '05:50 PM: Varun enters the green room with transparent tape and swaps the envelope with a blank dummy.',
      'Varun tosses the torn gold-sealed envelope into the green room bin before walking out.',
      'The host opens the fake envelope on stage and finds a blank sheet of paper.',
    ],
    keyEvidenceIndices: [],
    culpritKeywords: ['varun'],
    otherSuspects: ['pooja', 'meera', 'kiran'],
    evidenceKeywords: ['transparent', 'tape', 'gold foil', 'green room', '05:50', '5:50', 'bin', 'envelope', 'cctv'],
    debriefNotes: [
      'Culprit: Varun — Swapped the gold-foil winner envelope with a blank sheet sealed with transparent office tape while discarding the torn original in the green room bin.',
      'Green Room CCTV at 05:50 PM captures Varun entering with a roll of transparent tape and touching the trophy tray.',
    ],
  },
  'case-29': {
    caseId: 'case-29',
    maxHints: 2,
    correctTimeline: [
      'Audio Lead Rohan loads fresh unmarked AA batteries into the keynote wireless microphone.',
      '02:40 PM: Sanjay steps behind the stage curtain and swaps the fresh cells with his red-dotted dead batteries.',
      "The guest speaker's microphone cuts out two minutes into the keynote address.",
      'Stage crew finds two red-dotted Robotics Club dead batteries dropped behind the curtain.',
    ],
    keyEvidenceIndices: [],
    culpritKeywords: ['sanjay'],
    otherSuspects: ['rohan', 'ananya', 'neha'],
    evidenceKeywords: ['red dot', 'duracell', 'aa', 'batteries', 'robotics club', '02:40', '2:40', 'curtain', 'backstage'],
    debriefNotes: [
      'Culprit: Sanjay — Swapped the keynote mic’s fresh cells with depleted Duracell AA batteries marked with the Robotics Club’s signature red dot.',
      'Backstage Log (02:40 PM) confirms only Sanjay from the Robotics Club visited the stage curtain area.',
    ],
  },
  'case-30': {
    caseId: 'case-30',
    maxHints: 2,
    correctTimeline: [
      '04:10 PM: Akash B. pays for an A4 adhesive vinyl QR sticker at Star Prints Bagalkote.',
      'While Kavya steps away to hand out snacks, Akash pastes the fake QR sticker onto the exit standee.',
      'Students scanning the exit standee get redirected to a prank meme instead of the certificate form.',
      "Volunteers find Akash's 04:10 PM Star Prints receipt dropped right beside the standee.",
    ],
    keyEvidenceIndices: [],
    culpritKeywords: ['akash'],
    otherSuspects: ['priya', 'kavya', 'rakesh'],
    evidenceKeywords: ['akash_b', 'star prints', 'vinyl', 'sticker', '04:10', '4:10', 'standee', 'receipt', 'upi'],
    debriefNotes: [
      'Culprit: Akash B. — Dropped the 04:10 PM Star Prints Bagalkote receipt paid via UPI: Akash_B for the A4 adhesive vinyl QR sticker pasted over the exit standee.',
      'Standee Inspection confirms a glossy A4 vinyl QR sticker was laid directly over the official feedback QR code.',
    ],
  },
};

const SUMMARY_FILLER_WORDS = new Set([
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

function matchesTerm(text: string, term: string): boolean {
  const normalizedTerm = term.toLowerCase();
  if (/^[a-z0-9]{1,5}$/i.test(normalizedTerm)) {
    const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
  }
  return text.includes(normalizedTerm);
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

export function evaluateAnswerSummary(key: CaseAnswerKey, report: string, maxPoints = 50) {
  const trimmed = report.trim();
  const halfPoints = Math.round(maxPoints / 2);
  if (!trimmed) {
    return {
      summaryScore: 0,
      maxPoints,
      culpritMatched: false,
      culpritPoints: 0,
      clueHits: 0,
      cluePoints: 0,
      extraSuspectCount: 0,
      multiCulpritPenalty: 0,
      hasInfo: false,
    };
  }
  const lower = trimmed.toLowerCase();
  const culpritMatched = key.culpritKeywords.some((term) => matchesTerm(lower, term));
  const clueHits = key.evidenceKeywords.filter((term) => matchesTerm(lower, term)).length;

  const extraSuspectNames = key.otherSuspects.filter((name) => isExtraSuspectAccused(lower, name));
  const extraSuspectCount = extraSuspectNames.length;
  const penaltyPerExtra = maxPoints >= 100 ? 30 : maxPoints >= 75 ? 25 : 15;
  const multiCulpritPenalty = extraSuspectCount * penaltyPerExtra;

  const nameTokensToExclude = new Set([...key.culpritKeywords, ...key.otherSuspects]);
  const meaningfulInfoWords = lower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(
      (word) =>
        word.length >= 3 &&
        !nameTokensToExclude.has(word) &&
        !SUMMARY_FILLER_WORDS.has(word)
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
    hasInfo,
  };
}

export function gradeCaseVerdict(
  caseId: string,
  timelineOrder: string[],
  report: string,
  hintsUsed: number,
  elapsedSeconds: number
) {
  const key = caseAnswerKeys[caseId];
  if (!key) return null;

  const totalSteps = key.correctTimeline.length;
  const hasTimeline = totalSteps > 0;
  const maxScore = getCaseMaxScoreById(caseId);
  const summaryMax = hasTimeline ? 50 : maxScore;

  let timelineMatches = 0;
  for (let i = 0; i < totalSteps; i += 1) {
    if (timelineOrder[i] === key.correctTimeline[i]) timelineMatches += 1;
  }

  const perStepPoints = hasTimeline ? 50 / totalSteps : 0;
  const sequenceScore = hasTimeline ? Number((timelineMatches * perStepPoints).toFixed(2)) : undefined;
  const summaryEval = evaluateAnswerSummary(key, report, summaryMax);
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

  const message = hasTimeline
    ? `Sequence ${sequenceScore}/50 (${timelineMatches}/${totalSteps} × ${perStepLabel} pts) + Summary ${summaryEval.summaryScore}/50.`
    : `Answer summary ${summaryEval.summaryScore}/${summaryMax} (No timeline required for this case).`;

  return {
    score: finalScore,
    maxScore,
    sequenceScore,
    summaryScore: summaryEval.summaryScore,
    timelineMatches,
    totalTimeline: totalSteps,
    hintsUsed,
    elapsedSeconds: Math.max(1, elapsedSeconds),
    submittedAt: new Date().toISOString(),
    explanations,
    message,
  };
}

export function gradeCaseVerdictLocally(
  caseId: string,
  timelineOrder: string[],
  report: string,
  hintsUsed: number,
  elapsedSeconds: number
) {
  return gradeCaseVerdict(caseId, timelineOrder, report, hintsUsed, elapsedSeconds);
}
