import case06UpiReceiptImg from './assets/cases/case-06-upi-receipt.jpg';
import case07SoundPassImg from './assets/cases/case-07-sound-pass.jpg';
import case08LaptopReflectionImg from './assets/cases/case-08-laptop-reflection.jpg';
import case09QrImg from './assets/cases/case-09-qr.png';
import case10QrImg from './assets/cases/case-10-qr.jpg';
import case11QrImg from './assets/cases/case-11-qr.png';
import case16Cam04CctvImg from './assets/cases/case-16-cam04-cctv.jpg';
import case17WifiMapImg from './assets/cases/case-17-wifi-map.jpg';
import case20QrImg from './assets/cases/case-20-qr.png';

export type CaseDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface CaseEvidence {
  type: string;
  title: string;
  detail: string;
  image?: string;
  qrUrl?: string;
  externalUrl?: string;
}

export interface CaseSuspect {
  name: string;
  role: string;
  note: string;
}

export interface InvestigationCase {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  difficulty: CaseDifficulty;
  duration: number;
  icon:
    | 'scan'
    | 'mail'
    | 'database'
    | 'fingerprint'
    | 'shield'
    | 'code'
    | 'globe'
    | 'footprints'
    | 'key'
    | 'sun';
  color: 'cyan' | 'emerald' | 'amber' | 'indigo' | 'violet' | 'rose';
  briefing: string;
  incident: string;
  evidence: CaseEvidence[];
  suspects: CaseSuspect[];
  timeline: string[];
  hints: string[];
}

export function getCaseMaxScore(difficulty: CaseDifficulty): number {
  if (difficulty === 'Easy') return 50;
  if (difficulty === 'Medium') return 75;
  return 100;
}

export const cases: InvestigationCase[] = [
  // =========================================================================
  // LEVEL 1: EASY CASES (CASES 01 - 05 • 50 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  {
    id: 'case-01',
    title: 'The Dropped Lab Mouse & Sticker',
    subtitle: 'Dropped Item & Laptop Decal Match',
    category: 'Physical Clue & Decal Match',
    difficulty: 'Easy',
    duration: 5,
    icon: 'scan',
    color: 'cyan',
    briefing:
      'Someone changed the welcome screen wallpaper on the main stage presentation laptop to a Rickroll meme. A wireless Logitech mouse with a yellow Pikachu sticker was found dropped beside the podium.',
    incident: 'Dropped Pikachu-stickered wireless mouse and stage tech log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail: 'Black Logitech wireless mouse with a small yellow Pikachu sticker underneath.',
      },
      {
        type: 'TECH LOG',
        title: 'Stage Tech Log',
        detail:
          'Only one volunteer uses a personal wireless mouse with anime/cartoon stickers on stage.',
      },
    ],
    suspects: [
      {
        name: 'Ananya',
        role: 'Event Anchor',
        note: 'I only use the laptop trackpad and was holding the cue cards near the entrance.',
      },
      {
        name: 'Varun',
        role: 'Audio Operator',
        note: 'I stayed behind the sound mixer console in the back balcony all morning.',
      },
      {
        name: 'Gaurav',
        role: 'Slide Operator',
        note: 'That Pikachu wireless mouse is mine! I was checking the stage laptop slides right before the event started!',
      },
      {
        name: 'Meghana',
        role: 'Hospitality Lead',
        note: 'I was at the main gate welcoming the chief guest with flowers.',
      },
    ],
    timeline: [],
    hints: [
      'Look at the yellow Pikachu sticker on the dropped wireless mouse.',
      'Match the Pikachu mouse and stage slide duties to Gaurav.',
    ],
  },
  {
    id: 'case-02',
    title: 'The Dropped Calculator & Score Sheet',
    subtitle: 'Dropped Item & Engraved Name',
    category: 'Physical Clue & Roster Match',
    difficulty: 'Easy',
    duration: 5,
    icon: 'fingerprint',
    color: 'indigo',
    briefing:
      "Someone sneaked into the judging booth and added 50 bonus points to Team Phoenix's tally sheet. A Casio fx-991 EX scientific calculator was found dropped under the judge's chair.",
    incident: 'Dropped personalized Casio calculator and participant roster.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Casio fx-991 EX calculator with the initials "S.K. — 1st Sem Mech" scratched onto the back cover.',
      },
      {
        type: 'ROSTER LOG',
        title: 'Participant Roster',
        detail: 'Only Sanjay Kulkarni (1st-Year Mechanical) has the initials S.K. in that section.',
      },
    ],
    suspects: [
      {
        name: 'Priya',
        role: '1st-Year CSE',
        note: 'I was sitting in Hall A waiting for the second round to begin.',
      },
      {
        name: 'Sanjay K.',
        role: '1st-Year Mech',
        note: 'I lost my Casio fx-991 EX calculator with my initials scratched on the back near the judging booth!',
      },
      {
        name: 'Rakesh',
        role: 'Score Volunteer',
        note: 'I use my phone calculator app and never stepped away from the refreshment table.',
      },
      {
        name: 'Divya',
        role: '1st-Year Civil',
        note: 'I left my calculator in my hostel room today because this is a non-calculator event.',
      },
    ],
    timeline: [],
    hints: [
      'Check the initials and branch scratched onto the back of the dropped calculator.',
      'Match S.K. — 1st Sem Mech to Sanjay K.',
    ],
  },
  {
    id: 'case-03',
    title: 'The Dropped Hot-Spot Phone Cover',
    subtitle: 'Dropped Cover & Personal Hotspot Name',
    category: 'Physical Clue & Wi-Fi Scan',
    difficulty: 'Easy',
    duration: 5,
    icon: 'globe',
    color: 'emerald',
    briefing:
      'During the quiz round, someone turned on a loud prank hotspot named Free_Exam_Answers_Here that distracted everyone in Lab 1. A transparent phone cover with a Metro card inside was dropped near the back desk.',
    incident: 'Dropped iPhone 13 cover with Metro card and Lab 1 Wi-Fi signal scan.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Clear iPhone 13 cover containing a Namma Metro smart card and a small sticker reading "Neha R.".',
      },
      {
        type: 'WI-FI SCAN',
        title: 'Lab 1 Wi-Fi Scan',
        detail:
          'Hotspot Free_Exam_Answers_Here showed maximum signal strength right next to the back desk.',
      },
    ],
    suspects: [
      {
        name: 'Karthik',
        role: '1st-Year ECE',
        note: 'I use a Redmi phone and was sitting in the front row right beside the invigilator.',
      },
      {
        name: 'Shreya',
        role: 'Lab Volunteer',
        note: 'I was standing near the entrance door checking participant ID cards.',
      },
      {
        name: 'Manish',
        role: '1st-Year ISE',
        note: 'My phone was switched off inside my backpack during the entire quiz.',
      },
      {
        name: 'Neha R.',
        role: '1st-Year CSE',
        note: 'I was sitting at the back desk in Lab 1 and accidentally dropped my clear iPhone cover with my Metro card!',
      },
    ],
    timeline: [],
    hints: [
      'Read the name sticker tucked inside the dropped transparent phone cover.',
      'Match Neha R. and the back-desk seat in Lab 1.',
    ],
  },
  {
    id: 'case-04',
    title: 'The Dropped Coffee Cup & Marker',
    subtitle: 'Dropped Cup Name & Whiteboard Marker',
    category: 'Physical Clue & Lobby Register',
    difficulty: 'Easy',
    duration: 5,
    icon: 'footprints',
    color: 'amber',
    briefing:
      'Someone erased the official schedule on the auditorium lobby whiteboard and wrote "Event Cancelled — Free Samosas at Gate 2". A Starbucks takeaway cup was found dropped right below the board.',
    incident: 'Dropped labeled coffee cup beside whiteboard and lobby register.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Paper coffee cup with the barista-written name "Aditi" and a blue whiteboard marker cap beside it.',
      },
      {
        type: 'LOBBY LOG',
        title: 'Lobby Register',
        detail: 'Aditi was the only volunteer carrying a takeaway coffee cup in the lobby at 11:30 AM.',
      },
    ],
    suspects: [
      {
        name: 'Aditi',
        role: 'Publicity Volunteer',
        note: "Yes, that coffee cup with 'Aditi' written on it is mine! I walked past the lobby whiteboard at 11:30 AM.",
      },
      {
        name: 'Nikhil',
        role: 'Tech Lead',
        note: 'I was inside the server room configuring the scoreboard router all morning.',
      },
      {
        name: 'Harsha',
        role: '1st-Year Mech',
        note: 'I was in the workshop building our robotics chassis until noon.',
      },
      {
        name: 'Kavya',
        role: 'Registration Lead',
        note: 'I never left the helpdesk counter outside Hall A.',
      },
    ],
    timeline: [],
    hints: [
      'Check the customer name written on the dropped coffee cup.',
      'Match Aditi to the suspect list.',
    ],
  },
  {
    id: 'case-05',
    title: 'The Dropped Gym Wristband',
    subtitle: 'Dropped Silicone Band & Membership Tag',
    category: 'Physical Clue & Club Note',
    difficulty: 'Easy',
    duration: 5,
    icon: 'shield',
    color: 'violet',
    briefing:
      "Someone unplugged the Wi-Fi router in the Seminar Hall during the live coding round, pausing everyone's screen. A neon orange gym wristband was found dropped behind the router rack.",
    incident: 'Dropped Gold’s Gym Bagalkote wristband behind router rack.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail: 'Neon orange silicone band printed with Gold’s Gym Bagalkote — Member #108.',
      },
      {
        type: 'CLUB NOTE',
        title: 'Student Club Note',
        detail:
          'Only Vikram works out at Gold’s Gym Bagalkote and wears their neon orange member band.',
      },
    ],
    suspects: [
      {
        name: 'Deepak',
        role: '1st-Year Civil',
        note: "I don't go to any gym; I was sitting in Row 2 trying to finish my code.",
      },
      {
        name: 'Sneha',
        role: 'Event Coordinator',
        note: 'I was on the stage microphone announcing the remaining time.',
      },
      {
        name: 'Vikram',
        role: '1st-Year CSE',
        note: "I wear a neon orange Gold's Gym wristband, yeah—I walked behind the router rack to tie my shoelace!",
      },
      {
        name: 'Pooja',
        role: '1st-Year ECE',
        note: 'I was at the water cooler outside the hall when the Wi-Fi dropped.',
      },
    ],
    timeline: [],
    hints: [
      'Read the gym name printed on the dropped neon orange wristband.',
      "Match the Gold's Gym wristband to Vikram's statement.",
    ],
  },

  // =========================================================================
  // LEVEL 2: MEDIUM CASES (CASES 06 - 25 • 75 PTS MAX • NO TIMELINE BUILDER)
  // =========================================================================
  {
    id: 'case-06',
    title: 'The Fake Merch Counter UPI Receipt',
    subtitle: 'Visual Screenshot Inspection & CCTV Battery Check',
    category: 'Visual Forensics & CCTV',
    difficulty: 'Medium',
    duration: 5,
    icon: 'scan',
    color: 'rose',
    briefing:
      'At 01:45 PM, a student picked up two hoodies worth ₹950 at the Avion Merch Counter and flashed a "Payment Successful" UPI screenshot. When the stall checked its account at closing, zero payment had arrived.',
    incident: 'UPI receipt image metadata vs. 01:45 PM merch stall CCTV and bank statement.',
    evidence: [
      {
        type: 'IMAGE CLUE',
        title: 'Evidence 1 — UPI Receipt Screenshot',
        detail:
          'Inspect the UPI receipt screenshot image (time, battery percentage, transaction details, and the PhoneNu clue to solve for X).',
        image: case06UpiReceiptImg,
      },
      {
        type: 'CCTV LOG',
        title: 'Evidence 2 — Merch Stall CCTV Log (01:45 PM)',
        detail:
          'A student wearing a grey sweatshirt shows his phone screen at 01:45 PM; his screen displays a red low-battery warning (11%) before shutting off.',
      },
      {
        type: 'BANK LOG',
        title: 'Evidence 3 — Stall Bank Statement',
        detail: '01:38 PM: ₹250 (Kavya_R) | 01:52 PM: ₹450 (Pranav_S). No ₹950 payment recorded.',
      },
    ],
    suspects: [
      {
        name: 'Kavya R.',
        role: '1st-Year CSE',
        note: 'I only bought a wristband and badge for ₹250 at 1:38 PM—check the bank statement!',
      },
      {
        name: '',
        role: '2nd-Year Civil',
        note: 'I paid ₹450 for a cap at 1:52 PM. My phone was at 82% battery because I charged it during lunch!',
      },
      {
        name: 'Siddharth',
        role: '1st-Year Mech',
        note: 'I took two hoodies at 1:45 PM and showed my payment screen! My phone was at 11% battery and died right after!',
      },
      {
        name: '',
        role: 'Merch Volunteer',
        note: 'There was a huge line at 1:45 PM, so I just glanced at the green checkmark and handed over the hoodies.',
      },
    ],
    timeline: [],
    hints: [
      'Look at the phone battery percentage (82%), timestamp (07:30 PM), USER_ROHAN label, and solve the PhoneNu clue for X in the UPI receipt image.',
      "Compare that 82% battery / 07:30 PM receipt image against the CCTV log at 01:45 PM, which notes the buyer's phone was dying at 11% with zero ₹950 credit.",
    ],
  },
  {
    id: 'case-07',
    title: 'The Torn Sound Crew Backstage Pass',
    subtitle: 'Dropped Pass & Issue Register',
    category: 'Physical Pass & Access Audit',
    difficulty: 'Medium',
    duration: 5,
    icon: 'key',
    color: 'cyan',
    briefing:
      'Someone sneaked into the restricted backstage audio mixer zone during the evening band performance and changed the equalizer presets. Security found a torn paper pass on the floor right beside the mixer console.',
    incident: 'Torn backstage pass (#214), pass register, and WhatsApp chat timestamp.',
    evidence: [
      {
        type: 'IMAGE CLUE',
        title: 'Evidence 1 — Torn Backstage Pass (#214)',
        detail: 'Torn paper pass found on the floor beside the backstage audio mixer reading "SOUND CREW PASS - #214".',
        image: case07SoundPassImg,
      },
      {
        type: 'ACCESS REGISTER',
        title: 'Evidence 2 — Sound Crew Pass Register',
        detail: '#212: Ananya | #213: Rohan | #214: Tejas | #215: Meera.',
      },
      {
        type: 'CHAT LOG',
        title: 'Evidence 3 — WhatsApp Group Chat (06:50 PM)',
        detail:
          'Tejas: "Guys I\'m stuck outside near the food court with the general crowd, security isn\'t letting anyone backstage!"',
      },
    ],
    suspects: [
      {
        name: 'Ananya',
        role: '1st-Year ECE',
        note: 'I used my pass (#212) at the front stage gate and stayed near the speaker stack.',
      },
      {
        name: 'Tejas',
        role: '1st-Year ISE',
        note: 'I never went near the backstage mixer! I was outside at the food court the whole evening.',
      },
      {
        name: 'Rohan',
        role: '2nd-Year CSE',
        note: 'I still have my pass (#213) clipped right here to my lanyard!',
      },
      {
        name: 'Meera',
        role: '2nd-Year EEE',
        note: 'I returned my pass (#215) to the stage coordinator at 5:30 PM before going home.',
      },
    ],
    timeline: [],
    hints: [
      'Read the pass number printed below the QR graphic on the torn pass image (#214).',
      "Look up Pass #214 in the Sound Crew Pass Register and compare with Tejas's WhatsApp alibi.",
    ],
  },
  {
    id: 'case-08',
    title: 'The Leaked Finals Question Bank Reflection',
    subtitle: 'Screen Reflection & Instagram Story Matching',
    category: 'Visual Forensics & OSINT',
    difficulty: 'Medium',
    duration: 5,
    icon: 'scan',
    color: 'indigo',
    briefing:
      'A photo of the confidential AVON FINALS QUESTION BANK document open in Word was leaked in a participant group before the finale. Only four core paper-setters had access to the file on their laptops.',
    incident: 'Screen glare reflection analysis and 03:45 PM Instagram stories.',
    evidence: [
      {
        type: 'IMAGE CLUE',
        title: 'Evidence 1 — Leaked Laptop Screen Photo',
        detail:
          'Leaked photo of the Avon Finals Question Bank open on a laptop screen. Zoom into the dark glass reflection to inspect items on the desk.',
        image: case08LaptopReflectionImg,
      },
      {
        type: 'OSINT LOG',
        title: 'Evidence 2 — Suspect Instagram Stories (03:45 PM)',
        detail:
          'Harsha: Selfie sitting on the canteen steps eating a samosa. • Riya: Photo of her hostel study desk featuring a red insulated flask bottle and a green spiral notebook, captioned "Afternoon prep!". • Abhishek: Boomerang from the outdoor badminton court. • Pooja: Photo of tea glasses at the main gate stall.',
      },
    ],
    suspects: [
      {
        name: 'Harsha',
        role: 'Paper Setter',
        note: 'My laptop was inside my backpack while I was sitting at the canteen steps.',
      },
      {
        name: 'Abhishek',
        role: 'Quiz Master',
        note: 'I was playing badminton outdoors all afternoon; my laptop was locked in my room.',
      },
      {
        name: 'Pooja',
        role: 'Event Coord',
        note: 'I was at the main gate tea stall from 3:30 PM to 4:15 PM.',
      },
      {
        name: 'Riya',
        role: 'Question Lead',
        note: "I was at my hostel desk studying at 3:45 PM! I didn't open the question bank file.",
      },
    ],
    timeline: [],
    hints: [
      'Zoom into the dark glass reflection on the laptop screen—what two items are sitting on the desk?',
      "Match the red bottle and green spiral notebook with the suspects' 03:45 PM Instagram stories.",
    ],
  },
  {
    id: 'case-09',
    title: 'The Fake Split-Bill WhatsApp Screenshot',
    subtitle: 'Bill Math Verification & QR Receipt Inspection',
    category: 'QR Forensics & Bill Audit',
    difficulty: 'Medium',
    duration: 5,
    icon: 'fingerprint',
    color: 'emerald',
    briefing:
      "Four volunteers ordered ₹1,600 worth of pizza for the organizing crew (₹400 each). One volunteer collected ₹400 from the other three (₹1,200 total) and claimed he paid the full bill—yet the delivery rider said ₹400 was still unpaid, and a crumpled Domino's bill QR slip was dropped at the gate.",
    incident: 'QR-encoded Domino’s split-bill receipt and volunteer UPI transfer records.',
    evidence: [
      {
        type: 'QR CODE',
        title: 'Evidence 1 — Crumpled Domino’s Bill QR Code',
        detail:
          'Crumpled Domino’s bill QR slip dropped at the gate. Scan the QR code or click Open QR Link to inspect the receipt.',
        image: case09QrImg,
        qrUrl: 'https://qrto.org/ZpdjGK',
      },
    ],
    suspects: [
      {
        name: 'Nithin',
        role: 'Food Coordinator',
        note: "I collected ₹400 from everyone and placed the order on my Domino's app, yeah—must be an app glitch!",
      },
      {
        name: 'Riya',
        role: 'Design Volunteer',
        note: 'I transferred ₹400 to Nithin on Google Pay at 1:42 PM—here is my bank debit!',
      },
      {
        name: 'Abhishek',
        role: 'Tech Volunteer',
        note: 'I sent ₹400 to Nithin via UPI right after Riya did.',
      },
      {
        name: 'Pooja',
        role: 'Stage Volunteer',
        note: 'I paid Nithin ₹400 in cash at 1:45 PM in front of everyone.',
      },
    ],
    timeline: [],
    hints: [
      "Look at the Domino's receipt: only ₹1,200 (the three friends' shares) was paid online, leaving ₹400 unpaid.",
      'Check who placed the order on their account (Ordered by: Nithin).',
    ],
  },
  {
    id: 'case-10',
    title: 'The Dropped Train Ticket & Locker Prank',
    subtitle: 'Dropped Railway Ticket & QR Verification',
    category: 'QR Clue & Transit Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'footprints',
    color: 'amber',
    briefing:
      'Someone taped shut all the feedback drop-boxes in the lobby at 04:50 PM, dropping an unreserved Indian Railways ticket right next to Box #2.',
    incident: 'Scan-Me QR clue, Gadag–Bagalkote train ticket, and commuter register.',
    evidence: [
      {
        type: 'QR CODE',
        title: 'Evidence 1 — Lobby Drop-Box QR Clue',
        detail:
          'Scan the QR code or open https://qrto.org/7oMrQu to inspect the station & locker verification clue.',
        image: case10QrImg,
        qrUrl: 'https://qrto.org/7oMrQu',
      },
      {
        type: 'DROPPED ITEM',
        title: 'Evidence 2 — Dropped Item at Scene',
        detail: 'Railway ticket from Gadag to Bagalkote issued today at 02:15 PM.',
      },
      {
        type: 'COMMUTER LOG',
        title: 'Evidence 3 — Hostel & Commuter Register',
        detail: 'Only Prashanth commutes on the afternoon Gadag–Bagalkote passenger train.',
      },
    ],
    suspects: [
      {
        name: '',
        role: '1st-Year CSE',
        note: "I stay in the boys' hostel on campus and haven't been to the railway station all week.",
      },
      {
        name: '',
        role: '1st-Year ECE',
        note: 'I live in Vidyagiri and walk 5 minutes to college every morning.',
      },
      {
        name: '',
        role: '1st-Year Mech',
        note: 'I came on the 2:15 PM train from Gadag to Bagalkote today and walked past the lobby boxes at 4:50 PM!',
      },
      {
        name: '',
        role: '2nd-Year Civil',
        note: 'I rode my bicycle from Navanagar and was in the library until 5:30 PM.',
      },
    ],
    timeline: [],
    hints: [
      'Read the origin station printed on the dropped railway ticket (Gadag to Bagalkote).',
      'Match the 02:15 PM Gadag train commuter to Prashanth.',
    ],
  },
  {
    id: 'case-11',
    title: 'The Voice Note Rain Clue & Dropped Umbrella',
    subtitle: 'Background Weather Audio, Coordinates & QR Clue',
    category: 'Audio & QR Deduction',
    difficulty: 'Medium',
    duration: 5,
    icon: 'globe',
    color: 'violet',
    briefing:
      'Someone spilled blue poster paint across the registration banner at 05:10 PM. A folded black umbrella with a broken wooden handle was found dropped near the banner stand.',
    incident: 'Coordinate QR clue, 05:10 PM voice note audio, and dropped umbrella.',
    evidence: [
      {
        type: 'QR CODE',
        title: 'Evidence 1 — Coordinate Puzzle & Find ME QR',
        detail:
          'Image puzzle: "Find the city located approximately 16.18° North and 75.69° East. Identify the city and discover the PIN code of its Head Post Office." Scan the QR code or click Open QR Link.',
        image: case11QrImg,
        qrUrl: 'https://qrto.org/YAEEMZ',
      },
    ],
    suspects: [],
    timeline: [],
    hints: [
      'Notice the indoor echo (and lack of rain sounds) in the 05:10 PM voice note claiming to be outdoors in the rain.',
      'Match the wooden-handle black umbrella to Manoj.',
    ],
  },
  {
    id: 'case-12',
    title: 'The Fake Instagram Giveaway Page',
    subtitle: 'Instagram Handle History & Dropped Sticker',
    category: 'Social Engineering & USN Match',
    difficulty: 'Medium',
    duration: 5,
    icon: 'mail',
    color: 'cyan',
    briefing:
      'A fake Instagram page (Avion_2k26) tricked 1st-years into sharing their passwords for "free AirPods". A holographic laptop sticker was found dropped at the library PC where the page was created.',
    incident: 'Dropped holographic USN sticker and Library PC #08 account creation log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Holographic sticker reading "Code, Sleep, Repeat — 2BA25IS041" found next to Library PC #08.',
      },
      {
        type: 'ACCOUNT LOG',
        title: 'Instagram Account Info',
        detail: 'Avion_2k26 was created at 11:20 AM from Library PC #08.',
      },
    ],
    suspects: [
      {
        name: '',
        role: '',
        note: 'My USN starts with 2BA25CS, not IS, and I use my own laptop.',
      },
      {
        name: '',
        role: '',
        note: 'Our official fest handle is @avion_bec_official—we never run AirPods giveaways.',
      },
      {
        name: '',
        role: '',
        note: 'I was in the mechanical lab from 10:00 AM to 1:00 PM.',
      },
      {
        name: '',
        role: '',
        note: 'My USN is 2BA25IS041, yeah, I was sitting at Library PC #08 at 11:20 AM!',
      },
    ],
    timeline: [],
    hints: [
      'Read the USN printed on the dropped holographic sticker (2BA25IS041).',
      'Match USN 2BA25IS041 and Library PC #08 at 11:20 AM to Chetan.',
    ],
  },
  {
    id: 'case-13',
    title: 'The Dropped Bus Pass & Sabotaged Mic',
    subtitle: 'Dropped Student Bus Pass & Stage Log',
    category: 'Physical Clue & Crew Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'key',
    color: 'emerald',
    briefing:
      'Find the section where the student’s original admission documents and registration details were submitted. Someone muted and sabotaged the podium microphone before the debate, leaving a student bus pass behind the podium.',
    incident: 'Dropped Navanagar–BEC Campus student bus pass and stage setup log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Student bus pass valid for Route Navanagar – BEC Campus with roll number 2BA25EC019.',
      },
      {
        type: 'CREW LOG',
        title: 'Stage Crew Note',
        detail:
          'Only one 1st-year ECE student from Navanagar helped set up the podium mic stand before the debate.',
      },
    ],
    suspects: [
      {
        name: 'Shashank',
        role: '1st-Year ECE',
        note: 'I live in Navanagar and lost my student bus pass near the stage earlier, yeah!',
      },
      {
        name: 'Ananya',
        role: 'Debate Host',
        note: "I live in the girls' hostel on campus and don't have a bus pass.",
      },
      {
        name: 'Kiran',
        role: '2nd-Year CSE',
        note: "I ride my scooter to college and was in the judges' room the whole time.",
      },
      {
        name: 'Meera',
        role: '1st-Year Civil',
        note: 'I commute from Vidyagiri, not Navanagar, and never went onto the stage.',
      },
    ],
    timeline: [],
    hints: [
      'Check the bus route (Navanagar – BEC Campus) and branch code (EC) on the dropped bus pass.',
      'Match the Navanagar 1st-year ECE student to Shashank.',
    ],
  },
  {
    id: 'case-14',
    title: 'The Dropped Watch & Altered Poll',
    subtitle: 'Dropped Watch Strap & Admin PC Activity',
    category: 'Physical Forensics & Booth Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'shield',
    color: 'amber',
    briefing:
      'Someone rigged the "Best Costume" live audience poll on the control laptop, dropping a silver-link Fastrack watch beside the mouse pad.',
    incident: 'Engraved broken Fastrack watch (D.M.) and 06:10 PM control booth log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Fastrack analog watch with a broken clasp and the initials D.M. engraved on the back plate.',
      },
      {
        type: 'CONTROL LOG',
        title: 'Control Room Log (06:10 PM)',
        detail: 'Only Deepak Mahajan entered the control booth during the 06:10 PM costume break.',
      },
    ],
    suspects: [
      {
        name: 'Kavya',
        role: 'Poll Moderator',
        note: 'I wear a pink smartwatch and stepped out for water at 6:08 PM.',
      },
      {
        name: 'Rohan',
        role: 'Lighting Tech',
        note: 'I was up on the spotlight balcony during the entire costume round.',
      },
      {
        name: 'Deepak M.',
        role: '1st-Year Mech',
        note: 'My Fastrack watch clasp broke at 6:10 PM when I went into the control booth to ask about music cues!',
      },
      {
        name: 'Neha',
        role: 'Anchor',
        note: 'I was on stage interviewing the participants at 6:10 PM.',
      },
    ],
    timeline: [],
    hints: [
      'Check the initials engraved on the back of the dropped Fastrack watch (D.M.).',
      'Match D.M. and the 06:10 PM control booth entry to Deepak M.',
    ],
  },
  {
    id: 'case-15',
    title: 'The Dropped Gym Shaker & Locked Door',
    subtitle: 'Dropped Bottle Sticker & Corridor CCTV',
    category: 'Physical Clue & CCTV',
    difficulty: 'Medium',
    duration: 5,
    icon: 'footprints',
    color: 'indigo',
    briefing:
      'Someone jammed the latch on Seminar Hall B so the rival debate team arrived late, dropping a black protein shaker bottle outside the door.',
    incident: 'Team Titans shaker bottle and 02:55 PM corridor CCTV.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail: 'Black shaker bottle with a sticker reading "Team Titans — Captain".',
      },
      {
        type: 'CCTV LOG',
        title: 'Corridor CCTV (02:55 PM)',
        detail:
          'Shows Arjun carrying a black shaker bottle outside Seminar Hall B five minutes before the debate began.',
      },
    ],
    suspects: [
      {
        name: 'Varun',
        role: 'Debate Judge',
        note: 'I was inside Seminar Hall B waiting for both teams to arrive at 3:00 PM.',
      },
      {
        name: 'Arjun',
        role: 'Team Titans Captain',
        note: 'That Team Titans shaker bottle is mine, yeah—I walked past Hall B at 2:55 PM before the round!',
      },
      {
        name: 'Sneha',
        role: 'Rival Team Captain',
        note: 'My team got locked outside Hall B at 3:00 PM and almost got disqualified!',
      },
      {
        name: 'Divya',
        role: 'Timekeeper',
        note: "I was at the printing room picking up the judges' score sheets.",
      },
    ],
    timeline: [],
    hints: [
      'Read the team title printed on the dropped shaker bottle (Team Titans — Captain).',
      'Match the 02:55 PM corridor CCTV footage to Arjun.',
    ],
  },
  {
    id: 'case-16',
    title: 'The Late-Night Lab CAM-04 Snapshot',
    subtitle: 'Visual CCTV Inspection & Lanyard Color Code',
    category: 'Visual CCTV Forensics',
    difficulty: 'Medium',
    duration: 5,
    icon: 'scan',
    color: 'rose',
    briefing:
      'At 10:49 PM, someone logged into the Avon event server from a lab computer using the admin password and reset the team standings after the building doors locked.',
    incident: 'CAM-04 CCTV snapshot (22:48:15) and ID lanyard color code.',
    evidence: [
      {
        type: 'CCTV PHOTO',
        title: 'Evidence 1 — CAM-04 CCTV Snapshot',
        detail:
          'CAM-04 CCTV snapshot captured at 22:48:15 inside the computer lab. Inspect the pink sticky note (Admin: Avon@2026), glowing green USB, silver HP laptop, and blue ID lanyard.',
        image: case16Cam04CctvImg,
      },
      {
        type: 'LOGISTICS NOTE',
        title: 'Evidence 2 — Logistics Note',
        detail:
          'Only Student Organizers were issued blue ID lanyards with photo badges; general participants wear green lanyards and faculty wear black lanyards.',
      },
    ],
    suspects: [
      {
        name: 'Sneha',
        role: '1st-Year (Green)',
        note: 'I wear a green participant lanyard and left the building at 9:30 PM before the gate closed.',
      },
      {
        name: 'Aarav',
        role: 'Organizer (Blue)',
        note: 'I was in the hostel by 10:00 PM, and I use a black gaming laptop, not a silver HP laptop.',
      },
      {
        name: 'Karthik',
        role: 'Organizer (Blue)',
        note: 'I was working late on my silver HP laptop with my blue organizer lanyard, yeah, but stepped out for water at 10:45 PM!',
      },
      {
        name: 'Rakesh',
        role: 'Lab Staff (Black)',
        note: 'I wrote the admin password on a pink sticky note earlier for testing, and I wear a black staff lanyard.',
      },
    ],
    timeline: [],
    hints: [
      'Zoom into the CAM-04 image to inspect the pink sticky note (Admin: Avon@2026), glowing green USB, and blue ID lanyard on the desk.',
      'Match the blue organizer lanyard and silver HP laptop to Karthik.',
    ],
  },
  {
    id: 'case-17',
    title: 'The Hall-02 Wi-Fi Coverage Map',
    subtitle: 'Visual Map Overlap Deduction',
    category: 'Network Triangulation',
    difficulty: 'Medium',
    duration: 5,
    icon: 'globe',
    color: 'cyan',
    briefing:
      'During the auditorium quiz finale in Hall-02, an unknown laptop flooded the local network and froze the buzzer app for everyone.',
    incident: 'Hall-02 router coverage circles and 04:18 PM Wi-Fi signal log.',
    evidence: [
      {
        type: 'MAP CLUE',
        title: 'Evidence 1 — Hall-02 Wi-Fi Coverage Map',
        detail:
          'Hall-02 auditorium floor plan showing the dashed Wi-Fi signal circles for Router 1, Router 2, and Router 3, along with Desks A, B, C, and D.',
        image: case17WifiMapImg,
      },
      {
        type: 'NETWORK LOG',
        title: 'Evidence 2 — Auditorium Wi-Fi Log (04:18 PM)',
        detail:
          'Router 1: CONNECTED (Inside Circle) • Router 2: CONNECTED (Inside Circle) • Router 3: NO SIGNAL (Outside Circle).',
      },
    ],
    suspects: [
      {
        name: 'Kiran',
        role: 'Desk A',
        note: 'I was sitting on the far-left side at Desk A; my buzzer app worked fine until the freeze.',
      },
      {
        name: 'Sagar',
        role: 'Desk C',
        note: 'I was sitting in the center-back at Desk C right in front of Router 3.',
      },
      {
        name: 'Pooja',
        role: 'Desk D',
        note: 'I was sitting on the far-right side at Desk D next to Router 2.',
      },
      {
        name: 'Meera',
        role: 'Desk B',
        note: "I was sitting up near the front-center at Desk B—my laptop didn't reach Router 3 from there!",
      },
    ],
    timeline: [],
    hints: [
      'Look at the dashed circles on the Hall-02 map: find where Router 1 and Router 2 overlap.',
      "Eliminate Desk C because it falls inside Router 3's circle—leaving Desk B.",
    ],
  },
  {
    id: 'case-18',
    title: 'The Wall Clock Reflection Trap',
    subtitle: 'Mirror Clock Reading & Room Key Log',
    category: 'Visual Deduction & Key Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'sun',
    color: 'amber',
    briefing:
      'Someone photographed the confidential tie-breaker puzzle inside Room 202. The leaked photo shows no face, only a mirror reflection of the wall clock behind the desk.',
    incident: 'Mirrored analog clock reading (09:45 -> 02:15 PM) and Room 202 key log.',
    evidence: [
      {
        type: 'PHOTO CLUE',
        title: 'Photo Clue',
        detail:
          'In the wall mirror reflection, the analog clock hands point to 09:45 (meaning the real un-mirrored time on the clock was 02:15 PM!).',
      },
      {
        type: 'KEY LOG',
        title: 'Room 202 Key Log',
        detail:
          '09:30–10:00 AM: Kavya (Setup) • 02:00–02:30 PM: Abhishek (AV Check) • 04:00–04:30 PM: Neha (Cleanup).',
      },
    ],
    suspects: [
      {
        name: 'Kavya',
        role: 'Setup Volunteer',
        note: 'I was in Room 202 at 9:45 AM—before the puzzle sheets were even printed!',
      },
      {
        name: 'Abhishek',
        role: 'AV Technician',
        note: 'I had the Room 202 key from 2:00 to 2:30 PM to test the projector, yeah!',
      },
      {
        name: 'Neha',
        role: 'Cleanup Lead',
        note: 'I only entered Room 202 at 4:00 PM after the event ended.',
      },
      {
        name: 'Vikram',
        role: 'Quiz Master',
        note: 'I locked the puzzle sheets inside Room 202 at 1:30 PM and kept the spare key.',
      },
    ],
    timeline: [],
    hints: [
      'Remember that a clock seen in a mirror is horizontally flipped—09:45 in a mirror is actually 02:15 in real life!',
      'Check the Room 202 Key Log for 02:15 PM.',
    ],
  },
  {
    id: 'case-19',
    title: 'The Dropped Earplug & Sound Booth Sabotage',
    subtitle: 'Unlocked Console Frame-Job & Balcony CCTV',
    category: 'CCTV & Alibi Verification',
    difficulty: 'Medium',
    duration: 5,
    icon: 'database',
    color: 'violet',
    briefing:
      "During the final dance performance, the stage music suddenly cut out and switched to a dial-up modem sound from Sound Engineer Varun's laptop.",
    incident: 'Media switch log, 06:45 PM Stage Front Photo, and 06:44 PM Balcony CCTV.',
    evidence: [
      {
        type: 'SECRET HINT',
        title: 'Secret Location Riddle',
        detail:
          '"I have no face, but I can get everyone\'s attention. I have no legs, but I can travel across the BEC campus. Sometimes I bring music, sometimes announcements, and sometimes a lecturer\'s warning! Who am I?" (Location).',
      },
      {
        type: 'MEDIA LOG',
        title: 'Laptop Media Log',
        detail: "06:45 PM — Audio Track Switched to modem_noise.mp3 on Varun's Laptop.",
      },
      {
        type: 'CCTV LOG',
        title: 'Stage Front Photo (06:45 PM) & Balcony CCTV (06:44 PM)',
        detail:
          "Stage Front Photo (06:45 PM) shows Varun standing down at the front stage edge fixing a dancer's wireless mic pack. Balcony CCTV (06:44 PM): While Varun is down on stage, Pranav leans over the unattended balcony sound desk and hits Play on Varun's laptop, dropping a green foam earplug.",
      },
    ],
    suspects: [
      {
        name: '',
        role: 'Sound Engineer',
        note: 'I had to run down to the front of the stage at 6:43 PM to fix a broken mic belt!',
      },
      {
        name: '',
        role: 'Dance Coordinator',
        note: 'I was standing next to Varun at the front stage edge holding spare batteries.',
      },
      {
        name: '',
        role: '1st-Year Mech',
        note: 'I was sitting in the balcony wearing green foam earplugs because the music was loud, yeah!',
      },
      {
        name: '',
        role: 'Event Host',
        note: 'I was backstage waiting to announce the next team.',
      },
    ],
    timeline: [],
    hints: [
      "Verify Varun's alibi at 06:45 PM using the Stage Front Photo.",
      'Match the Balcony CCTV (06:44 PM) and dropped green foam earplug to Pranav.',
    ],
  },
  {
    id: 'case-20',
    title: 'The Invisible White-Text Announcement',
    subtitle: 'Hidden Text Clue & Code QR Check',
    category: 'Web Forensics & QR Cipher',
    difficulty: 'Medium',
    duration: 5,
    icon: 'code',
    color: 'indigo',
    briefing:
      'Someone posted a fake "Free Lunch Coupons Cancelled" notice on the Avon info page and hid a bragging signature in white-on-white invisible text at the bottom.',
    incident: 'Highlighted white-on-white footer text, Hall A CCTV, and character-shift QR clue.',
    evidence: [
      {
        type: 'WEB CLUE',
        title: 'Highlighted Hidden Text',
        detail:
          'Dragging the cursor across the blank footer reveals: "Pranked by the guy wearing the yellow hoodie — Row 4!"',
      },
      {
        type: 'CCTV LOG',
        title: 'Hall A CCTV (12:15 PM)',
        detail:
          'Shows four suspects in Hall A: Kavya (blue jacket), Rohit (black tee), Sneha (red kurti), and Harsha (bright yellow hoodie, sitting in Row 4).',
      },
      {
        type: 'QR CODE',
        title: 'Character-Shift Code & Verification QR',
        detail:
          'Question: "Do not search for the password. Execute the logic, understand the character shift and reveal the secret." #include <stdio.h> int main() { char ch = \'C\'; printf("%c", ch + 2); return 0; } — Scan the QR code or click Open QR Link.',
        image: case20QrImg,
        qrUrl: 'https://qrto.org/Zaba1H',
      },
    ],
    suspects: [
      {
        name: 'Kavya',
        role: 'Web Volunteer',
        note: '',
      },
      {
        name: 'Rohit',
        role: '1st-Year CSE',
        note: '',
      },
      {
        name: 'Sneha',
        role: 'Content Lead',
        note: '',
      },
      {
        name: 'Harsha',
        role: '1st-Year ECE',
        note: '',
      },
    ],
    timeline: [],
    hints: [
      'Read the secret message revealed by highlighting the white-on-white text (yellow hoodie — Row 4).',
      'Match the yellow hoodie and Row 4 seat on Hall A CCTV to Harsha.',
    ],
  },
  {
    id: 'case-21',
    title: 'The Emoji Treasure Map & Keychain',
    subtitle: 'Emoji Cipher & Parking Gate Match',
    category: 'Cipher & Gate Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'key',
    color: 'emerald',
    briefing:
      'All 15 spare HDMI cables vanished from the tech store before the afternoon demo. A dropped sticky note with emojis was found outside the store door.',
    incident: 'Emoji cipher note and 01:40 PM parking lot gate log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Sticky note reading: 🔌📦 ➡ 🪜⬆ ➡ 🚗⚪ (Cable Box -> Terrace Stairs -> White Swift Car).',
      },
      {
        type: 'GATE LOG',
        title: 'Parking Lot Gate Log (01:40 PM)',
        detail:
          'Only Manoj drove a white Maruti Swift onto campus today and parked beside the terrace staircase.',
      },
    ],
    suspects: [
      {
        name: 'Divya',
        role: 'Tech Store Lead',
        note: 'I take the college bus every day and locked the cable box at 1:15 PM.',
      },
      {
        name: 'Manoj',
        role: '2nd-Year Mech',
        note: 'I drove my white Swift to college today and parked near the stairs, yeah!',
      },
      {
        name: 'Rohan',
        role: '1st-Year CSE',
        note: 'I rode my black Pulsar bike and was in the canteen during lunch.',
      },
      {
        name: 'Pooja',
        role: 'Event Coord',
        note: "I don't drive a car and was inside the auditorium checking stage lights.",
      },
    ],
    timeline: [],
    hints: [
      'Decode the final emoji pair (🚗⚪ = White Car).',
      'Check the Parking Lot Gate Log at 01:40 PM to see who drives a white car.',
    ],
  },
  {
    id: 'case-22',
    title: 'The Brightness-Hidden Night CCTV Clue',
    subtitle: 'Low-Light Photo Enhancement & Jersey Number',
    category: 'Image Enhancement & Roster',
    difficulty: 'Medium',
    duration: 5,
    icon: 'scan',
    color: 'amber',
    briefing:
      "Someone spray-painted a meme on the outdoor welcome board after sunset (07:45 PM). Turning up the brightness on the dark night CCTV frame reveals a faint number on the culprit's back.",
    incident: 'Enhanced night CCTV frame showing jersey #18 and location clue.',
    evidence: [
      {
        type: 'CCTV CLUE',
        title: 'Night CCTV Enhancement & Location Clue',
        detail:
          '"I hold no books in my hands for you to borrow, yet I represent the power of learning. I am associated with wisdom, music and education. Students often begin their academic journey by seeking blessings here. Identify the location." Find me?',
      },
    ],
    suspects: [
      {
        name: 'Kiran',
        role: '1st-Year CSE',
        note: 'I wear jersey #07 (Dhoni) and went straight to my hostel room at 7:00 PM.',
      },
      {
        name: 'Aarav',
        role: '1st-Year ECE',
        note: 'I wear jersey #45 (Rohit) and was eating dinner at the mess at 7:45 PM.',
      },
      {
        name: 'Siddharth',
        role: '1st-Year Civil',
        note: 'I wear jersey #18, yeah, I walked past the outdoor welcome board after cricket practice!',
      },
      {
        name: 'Tarun',
        role: '1st-Year Mech',
        note: 'I wear jersey #10 and stayed at the ground packing the cricket kit bag.',
      },
    ],
    timeline: [],
    hints: [
      'Look at the jersey number (#18) revealed when the dark CCTV photo is brightened.',
      'Match jersey #18 on the Sports Practice Log to Siddharth.',
    ],
  },
  {
    id: 'case-23',
    title: 'The Fake Google Form Registration Trap',
    subtitle: 'Lookalike URL Check & Shared Link History',
    category: 'Phishing URL & Forward Trace',
    difficulty: 'Medium',
    duration: 5,
    icon: 'globe',
    color: 'rose',
    briefing:
      'USE ME? Someone circulated a fake registration link in 1st-year class groups trapping students into sending ₹100 via a lookalike form.',
    incident: 'Shared registration form link and 10:12 AM WhatsApp forward trace.',
    evidence: [
      {
        type: 'URL CLUE',
        title: 'Shared Fake Form Link',
        detail:
          'Fake Form URL: https://forms.gle/hHv2jieMiiiDqzEa6 — verify the shared registration trap link and lookalike form warning.',
        externalUrl: 'https://forms.gle/hHv2jieMiiiDqzEa6',
      },
      {
        type: 'TRACE LOG',
        title: 'WhatsApp Forward Trace (10:12 AM)',
        detail:
          'Naveen was the original creator (Forwarded: 0 times) who posted the fake URL in four 1st-year class groups.',
      },
    ],
    suspects: [
      {
        name: '',
        role: 'Registration Head',
        note: 'Our official form uses a real forms.gle short link and collects zero UPI money online!',
      },
      {
        name: '',
        role: '1st-Year CSE',
        note: 'I forwarded the link once (Forwarded: 1 time) thinking it was the real registration form!',
      },
      {
        name: '',
        role: '1st-Year ISE',
        note: 'I paid ₹100 into that fake form at 10:20 AM and realized I got scammed!',
      },
      {
        name: '',
        role: '2nd-Year EEE',
        note: 'I posted the link in the 1st-year groups at 10:12 AM to help them register quickly, yeah!',
      },
    ],
    timeline: [],
    hints: [
      "Notice the WhatsApp trace showing Forwarded: 0 times on Naveen's 10:12 AM message.",
      'Real Google Forms never collect unauthorized registration UPI fees or use lookalike domains.',
    ],
  },
  {
    id: 'case-24',
    title: 'The Dropped Room Key & Deleted Slides',
    subtitle: 'Physical Key Tag & Biometric Swipe Log',
    category: 'Physical Key & Biometric Log',
    difficulty: 'Medium',
    duration: 5,
    icon: 'key',
    color: 'cyan',
    briefing:
      'Someone entered the empty AV control room at 01:50 PM and deleted the closing ceremony video. A brass key with tag AV-SPARE-02 was dropped inside the room.',
    incident: 'Dropped AV-SPARE-02 key tag and 01:49 PM corridor biometric swipe.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail: 'Brass key attached to a plastic tag labeled AV-SPARE-02.',
      },
      {
        type: 'BIOMETRIC LOG',
        title: 'Key Issue Register & Biometric Log',
        detail:
          'AV-SPARE-02 was issued to Nikhil at 11:00 AM; his ID card also swiped into the AV corridor at 01:49 PM.',
      },
    ],
    suspects: [
      {
        name: 'Kavya',
        role: 'Media Lead',
        note: 'I hold AV-MASTER-01 and was in the main auditorium during lunch.',
      },
      {
        name: 'Nikhil',
        role: 'AV Volunteer',
        note: 'I signed out AV-SPARE-02 at 11:00 AM and walked down the AV corridor at 1:49 PM, yeah!',
      },
      {
        name: 'Sagar',
        role: '1st-Year Mech',
        note: "I don't have biometric access to the AV corridor; my ID only opens the workshop.",
      },
      {
        name: 'Divya',
        role: 'Anchor',
        note: 'I was rehearsing with the cultural team in the green room from 1:30 to 2:30 PM.',
      },
    ],
    timeline: [],
    hints: [
      'Check who signed out key AV-SPARE-02 in the Key Issue Register.',
      'Confirm the 01:49 PM biometric corridor swipe belongs to Nikhil.',
    ],
  },
  {
    id: 'case-25',
    title: 'The Altered Photo Timestamp Metadata',
    subtitle: 'Image EXIF Date vs. Event Reality',
    category: 'EXIF Metadata & Visual Audit',
    difficulty: 'Medium',
    duration: 5,
    icon: 'fingerprint',
    color: 'indigo',
    briefing:
      'A rival team claimed they finished building their hardware prototype before the 04:00 PM deadline by submitting a photo showing 03:50 PM on their phone screen—even though their table was empty at 04:00 PM.',
    incident: 'Rolled-back EXIF timestamp (03:50 PM) contradicting background TV (05:15 PM).',
    evidence: [
      {
        type: 'METADATA LOG',
        title: 'Photo Metadata (EXIF) & Visual Check',
        detail:
          'File proto_done.jpg shows Camera Date: 03:50 PM, however the device clock was manually rolled back—because the live scoreboard TV visible in the background of the photo already displays the 05:15 PM Final Results!',
      },
      {
        type: 'TABLE LOG',
        title: 'Team Table Log',
        detail: 'Only Tejas had physical possession of the prototype box after 04:30 PM.',
      },
    ],
    suspects: [
      {
        name: 'Aishwarya',
        role: 'Hardware Judge',
        note: "When I inspected their table at 4:00 PM sharp, they didn't even have the circuit wired up!",
      },
      {
        name: 'Rohan',
        role: 'Event Volunteer',
        note: 'We only switched the lobby TV to the Final Results screen at 5:15 PM.',
      },
      {
        name: 'Tejas',
        role: 'Team Volt Lead',
        note: 'Look at the photo timestamp—it clearly says 3:50 PM! We finished on time, yeah!',
      },
      {
        name: 'Meghana',
        role: '1st-Year ECE',
        note: 'My team submitted at 3:40 PM and left our prototype on the display table.',
      },
    ],
    timeline: [],
    hints: [
      "Look at what is playing on the lobby TV in the background of Tejas's 03:50 PM photo (05:15 PM Final Results).",
      "A photo taken at 03:50 PM cannot show a 05:15 PM TV screen unless the phone's clock was changed.",
    ],
  },

  // =========================================================================
  // LEVEL 3: HARD CASES (CASES 26 - 30 • 100 PTS MAX • WITH 4-STEP TIMELINE)
  // =========================================================================
  {
    id: 'case-26',
    title: 'The Live Room Treasure Hunt QR Clue',
    subtitle: 'Dropped QR Code & Seating Chart Match',
    category: 'QR Payload & Seating Grid',
    difficulty: 'Hard',
    duration: 5,
    icon: 'scan',
    color: 'cyan',
    briefing:
      'Someone disconnected the main LAN switch in the event hall during the finale, dropping a laminated QR luggage tag under the network table.',
    incident: 'Laminated QR luggage tag payload and hall seating chart.',
    evidence: [
      {
        type: 'QR SCAN',
        title: 'Dropped Item (QR Tag Scan)',
        detail:
          'Scanning the laminated luggage tag reveals: OWNER: DEVANSH_K | SEAT: ROW-6_DESK-02 | HOSTEL: BLOCK-D.',
      },
      {
        type: 'SEATING CHART',
        title: 'Hall Seating Chart',
        detail: 'ROW-6_DESK-02 sits directly in front of the network switch table.',
      },
    ],
    suspects: [
      {
        name: 'Ananya',
        role: '1st-Year CSE',
        note: "I sit in Row 1 near the stage and live in Girls' Hostel Block A.",
      },
      {
        name: 'Kiran',
        role: 'Network Volunteer',
        note: 'I was up at the front podium checking the judge laptops when the LAN dropped.',
      },
      {
        name: 'Pooja',
        role: '1st-Year ISE',
        note: "I sit in Row 3 and don't have a QR tag on my backpack.",
      },
      {
        name: 'Devansh K.',
        role: '1st-Year Mech',
        note: 'I sit at Row 6 Desk 02 and live in Block D, yeah—my backpack luggage tag must have snapped off!',
      },
    ],
    timeline: [
      'Devansh K. places his backpack down at his assigned seat (Row 6, Desk 02) right beside the network table.',
      '05:40 PM: Someone unplugs the main LAN switch cable, disconnecting the arena leaderboard.',
      'Volunteers find a laminated QR luggage tag lying directly beneath the network switch table.',
      "Scanning the QR tag reveals Devansh K.'s name, seat, and Hostel Block D details.",
    ],
    hints: [
      'Read the owner name and seat code decoded from the dropped QR luggage tag (DEVANSH_K | ROW-6_DESK-02).',
      'Match those details to Devansh K. in the suspect list.',
    ],
  },
  {
    id: 'case-27',
    title: 'The Fake Wi-Fi Password Sticky Trap',
    subtitle: 'Handwriting Comparison & Stationery Audit',
    category: 'Physical Forensics & QR Swap',
    difficulty: 'Hard',
    duration: 5,
    icon: 'shield',
    color: 'amber',
    briefing:
      'Someone taped a fake QR code poster over the real event Wi-Fi poster in the lobby, redirecting students to a rickroll page.',
    incident: 'Pencil rocket sketch with initials A.P. on back of fake QR sheet.',
    evidence: [
      {
        type: 'POSTER CLUE',
        title: 'Poster Clue',
        detail:
          'On the back of the fake QR poster, a faint pencil sketch of a rocket with the initials A.P. is drawn.',
      },
      {
        type: 'VOLUNTEER LOG',
        title: 'Sketchbook & Volunteer Log',
        detail:
          'Aarav Patil is the only volunteer on the design team who sketches rockets on his rough sheets.',
      },
    ],
    suspects: [
      {
        name: 'Sneha',
        role: 'Poster Lead',
        note: 'I printed the official Wi-Fi posters on glossy paper—this fake one was printed on rough sketch paper!',
      },
      {
        name: 'Aarav P.',
        role: '1st-Year CSE',
        note: 'My initials are A.P. and I love sketching rockets on rough paper, yeah—I was near the lobby poster stand!',
      },
      {
        name: 'Rakesh',
        role: 'Security Volunteer',
        note: 'I noticed students laughing when they scanned the lobby Wi-Fi QR at 11:45 AM.',
      },
      {
        name: 'Divya',
        role: '1st-Year ECE',
        note: 'I was inside Seminar Hall A participating in the morning quiz.',
      },
    ],
    timeline: [
      'Sneha puts up the official glossy Wi-Fi QR posters across the lobby stands.',
      '11:35 AM: Aarav P. tapes his fake Rickroll QR sheet over the lobby poster using rough sketch paper.',
      'Participants scan the lobby QR code and get redirected to a loud Rickroll video.',
      "Peeling back the fake poster reveals Aarav P.'s rocket sketch and initials on the reverse side.",
    ],
    hints: [
      'Check the initials (A.P.) and rocket doodle found on the back of the fake QR sheet.',
      'Match A.P. and the rocket sketches to Aarav P.',
    ],
  },
  {
    id: 'case-28',
    title: 'The Swapped Prize Envelope',
    subtitle: 'Envelope Seal Color & Green Room Log',
    category: 'Physical Forensics & CCTV',
    difficulty: 'Hard',
    duration: 5,
    icon: 'fingerprint',
    color: 'violet',
    briefing:
      'During the prize ceremony, the host opened the "1st Place Winner" envelope and found a blank sheet of paper instead of the winner card.',
    incident: 'Gold foil seal vs. transparent tape swap and 05:50 PM Green Room CCTV.',
    evidence: [
      {
        type: 'FORENSIC NOTE',
        title: 'Envelope Forensic Note',
        detail:
          'The original envelope was sealed with gold foil tape; the swapped fake envelope was sealed with plain transparent office tape and dropped in the green room trash bin was the torn gold-sealed envelope.',
      },
      {
        type: 'CCTV LOG',
        title: 'Green Room CCTV (05:50 PM)',
        detail:
          'While the host is on stage, Varun enters the green room carrying a roll of transparent tape and touches the trophy tray.',
      },
    ],
    suspects: [
      {
        name: 'Pooja',
        role: 'Chief Judge',
        note: 'I sealed the real winner card inside a gold-foil envelope at 5:30 PM and placed it on the green room tray.',
      },
      {
        name: 'Meera',
        role: 'Event Host',
        note: 'I was on stage introducing the sponsors from 5:45 to 6:00 PM.',
      },
      {
        name: 'Varun',
        role: 'Stage Runner',
        note: 'I went into the green room at 5:50 PM with transparent tape to fix a torn banner, yeah!',
      },
      {
        name: 'Kiran',
        role: '1st-Year CSE',
        note: 'I was sitting in the audience waiting for the results to be announced.',
      },
    ],
    timeline: [
      'Judge Pooja seals the winner card with gold foil tape and leaves it on the green room tray.',
      '05:50 PM: Varun enters the green room with transparent tape and swaps the envelope with a blank dummy.',
      'Varun tosses the torn gold-sealed envelope into the green room bin before walking out.',
      'The host opens the fake envelope on stage and finds a blank sheet of paper.',
    ],
    hints: [
      'Notice the fake envelope was resealed with plain transparent tape instead of gold foil tape.',
      'Match the 05:50 PM green room CCTV and transparent tape to Varun.',
    ],
  },
  {
    id: 'case-29',
    title: 'The Sabotaged Bluetooth Mic Battery',
    subtitle: 'Dropped Dead Batteries & Backstage Log',
    category: 'Hardware Sabotage & Club Tag',
    difficulty: 'Hard',
    duration: 5,
    icon: 'database',
    color: 'emerald',
    briefing:
      'Right as the guest speaker began his keynote, his wireless mic died because someone swapped fresh batteries with dead ones, dropping two drained Duracell AA cells behind the curtain.',
    incident: 'Red-dotted Robotics Club dead AA batteries and 02:40 PM backstage log.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Two dead Duracell AA batteries marked with a red dot (🔴) used by the Robotics Club to label depleted cells.',
      },
      {
        type: 'BACKSTAGE LOG',
        title: 'Backstage Log (02:40 PM)',
        detail:
          'Only Sanjay from the Robotics Club visited the stage curtain area to borrow spare batteries.',
      },
    ],
    suspects: [
      {
        name: 'Rohan',
        role: 'Audio Lead',
        note: 'I put brand-new unmarked batteries into the keynote mic at 2:30 PM!',
      },
      {
        name: 'Ananya',
        role: 'Host',
        note: 'I was at the entrance welcoming the guest speaker at 2:40 PM.',
      },
      {
        name: 'Neha',
        role: '1st-Year CSE',
        note: "I don't belong to the Robotics Club and was seated in Row 5.",
      },
      {
        name: 'Sanjay',
        role: 'Robotics Club Member',
        note: 'We mark dead batteries with a red dot in our club, yeah—I walked behind the stage curtain at 2:40 PM!',
      },
    ],
    timeline: [
      'Audio Lead Rohan loads fresh unmarked AA batteries into the keynote wireless microphone.',
      '02:40 PM: Sanjay steps behind the stage curtain and swaps the fresh cells with his red-dotted dead batteries.',
      "The guest speaker's microphone cuts out two minutes into the keynote address.",
      'Stage crew finds two red-dotted Robotics Club dead batteries dropped behind the curtain.',
    ],
    hints: [
      'Check which club marks its dead AA batteries with a red dot (🔴).',
      'Match the 02:40 PM backstage visit to Sanjay.',
    ],
  },
  {
    id: 'case-30',
    title: 'The Cloned Feedback QR Standee',
    subtitle: 'QR URL Redirect & Print Shop Receipt',
    category: 'QR Overlay & Receipt Trace',
    difficulty: 'Hard',
    duration: 5,
    icon: 'globe',
    color: 'rose',
    briefing:
      'Every student who scanned the exit feedback QR standee got sent to a prank meme page instead of the certificate claim form. A dropped print-shop receipt was found beside the standee.',
    incident: 'Star Prints Bagalkote UPI receipt (Akash_B) and pasted A4 vinyl QR sticker.',
    evidence: [
      {
        type: 'DROPPED ITEM',
        title: 'Dropped Item at Scene',
        detail:
          'Print-shop receipt from Star Prints Bagalkote timed 04:10 PM for 1 x A4 Adhesive Vinyl Sticker — Paid via UPI: Akash_B.',
      },
      {
        type: 'STANDEE AUDIT',
        title: 'Standee Inspection',
        detail:
          'A glossy A4 vinyl QR sticker had been pasted directly over the original feedback QR code on the standee.',
      },
    ],
    suspects: [
      {
        name: 'Priya',
        role: 'Certificate Lead',
        note: 'We printed the original standees two days ago—nobody from our team went to Star Prints today!',
      },
      {
        name: 'Akash B.',
        role: '1st-Year ISE',
        note: 'I printed an A4 sticker at Star Prints at 4:10 PM for my project box, yeah—I walked past the exit standee!',
      },
      {
        name: 'Kavya',
        role: 'Exit Volunteer',
        note: 'I stepped away from the exit standee at 4:25 PM to hand out snack boxes.',
      },
      {
        name: 'Rakesh',
        role: '1st-Year Civil',
        note: 'I was inside the auditorium watching the prize distribution until 5:00 PM.',
      },
    ],
    timeline: [
      '04:10 PM: Akash B. pays for an A4 adhesive vinyl QR sticker at Star Prints Bagalkote.',
      'While Kavya steps away to hand out snacks, Akash pastes the fake QR sticker onto the exit standee.',
      'Students scanning the exit standee get redirected to a prank meme instead of the certificate form.',
      "Volunteers find Akash's 04:10 PM Star Prints receipt dropped right beside the standee.",
    ],
    hints: [
      'Check the UPI payer name printed on the dropped Star Prints receipt (Akash_B).',
      'Match the 04:10 PM A4 vinyl sticker purchase to the sticker pasted over the exit standee.',
    ],
  },
];
