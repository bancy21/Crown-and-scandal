(function () {
  'use strict';

  // Crown & Scandal — Hospital Gameplay, Interactions & Animation Expansion
  // Modular expansion layered cleanly atop Seoul Royal University Medical Centre.
  // Preserves all existing architecture, floors, rooms, interiors, and features.

  let ctx = null;
  let initialized = false;
  let seqState = null; // Active multi-step player/NPC clinical sequence
  let autoTimer = 4.0;
  let panelOverlay = null;
  let procDockEl = null;
  let procDockTitle = null;
  let procDockSub = null;
  let procDockFill = null;
  let activeWheelchair = null;
  const wheelchairs = [];
  const patientMap = {};
  const spotRegisteredIds = {};

  // Verified Inside-Room Hospital Beds, ORs, ICU & Maternity Suites (grounded to exact mattress tops)
  const HOSPITAL_BEDS = [
    { id: 'hospital_bed_1', spotId: 'hospital_bed_1', floorKey: 'GF', label: 'GF Observation Bay 01', x: 64.2, y: 0.72, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 65.35, y: 0.12, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 64.2, y: 0.12, z: -68.4, yaw: 0 } },
    { id: 'hospital_bed_2', spotId: 'hospital_bed_2', floorKey: 'GF', label: 'GF Observation Bay 02', x: 67.2, y: 0.72, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 68.35, y: 0.12, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 67.2, y: 0.12, z: -68.4, yaw: 0 } },
    { id: 'hospital_bed_3', spotId: 'hospital_bed_3', floorKey: 'GF', label: 'GF Observation Bay 03', x: 70.2, y: 0.72, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 71.35, y: 0.12, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 70.2, y: 0.12, z: -67.5, yaw: 0 } },
    { id: 'hospital_bed_4', spotId: 'hospital_bed_4', floorKey: 'GF', label: 'GF ER Trauma Bay 01', x: 64.5, y: 0.72, z: -72.00, yaw: 0, rigOffsetY: -0.015, stand: { x: 65.65, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5 }, vacate: { x: 65.7, y: 0.12, z: -70.6, yaw: 0 } },
    { id: 'hospital_bed_5', spotId: 'hospital_bed_5', floorKey: 'GF', label: 'GF ER Trauma Bay 02', x: 68.0, y: 0.72, z: -72.00, yaw: 0, rigOffsetY: -0.015, stand: { x: 69.15, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5 }, vacate: { x: 68.0, y: 0.12, z: -70.4, yaw: 0 } },
    { id: 'hospital_bed_6', spotId: 'hospital_bed_6', floorKey: 'GF', label: 'GF VIP Arrival Suite 06', x: 101.20, y: 0.72, z: -64.80, yaw: -Math.PI * 0.5, rigOffsetY: -0.015, stand: { x: 100.2, y: 0.12, z: -64.8, yaw: Math.PI * 0.5 }, vacate: { x: 100.2, y: 0.12, z: -64.8, yaw: -Math.PI * 0.5 } },
    { id: 'hospital_bed_7', spotId: 'hospital_bed_7', floorKey: 'GF', label: 'GF Royal Concierge Suite 07', x: 101.20, y: 0.72, z: -69.20, yaw: -Math.PI * 0.5, rigOffsetY: -0.015, stand: { x: 100.2, y: 0.12, z: -69.2, yaw: Math.PI * 0.5 }, vacate: { x: 100.2, y: 0.12, z: -69.2, yaw: -Math.PI * 0.5 } },
    { id: 'hospital_exam', spotId: 'hospital_exam', floorKey: 'GF', label: 'GF Trauma Operating Table', x: 66.5, y: 1.07, z: -77.40, yaw: 0, pose: 'surgery_supine', rigOffsetY: -0.01, stand: { x: 65.55, y: 0.12, z: -77.4, yaw: Math.PI * 0.5 }, vacate: { x: 69.2, y: 0.12, z: -78.2, yaw: Math.PI * 0.5 } },
    { id: 'sr_4f_pacu_1', spotId: 'sr_4f_pacu_1', floorKey: '4F', label: '4F PACU Recovery Bay 01', x: 76.0, y: 12.12, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 77.15, y: 11.52, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 76.0, y: 11.52, z: -63.8, yaw: 0 } },
    { id: 'sr_4f_pacu_2', spotId: 'sr_4f_pacu_2', floorKey: '4F', label: '4F PACU Recovery Bay 02', x: 79.8, y: 12.12, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 80.95, y: 11.52, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 79.8, y: 11.52, z: -63.8, yaw: 0 } },
    { id: 'sr_4f_pacu_3', spotId: 'sr_4f_pacu_3', floorKey: '4F', label: '4F PACU Recovery Bay 03', x: 83.6, y: 12.12, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 84.75, y: 11.52, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 83.6, y: 11.52, z: -63.8, yaw: 0 } },
    { id: 'sr_4f_surgery', spotId: 'sr_4f_surgery', floorKey: '4F', label: '4F OR-3 Cardiovascular Table', x: 77.5, y: 12.47, z: -84.38, yaw: 0, pose: 'surgery_supine', rigOffsetY: -0.01, stand: { x: 76.5, y: 11.52, z: -84.45, yaw: Math.PI * 0.5 }, vacate: { x: 75.0, y: 11.52, z: -82.8, yaw: 0 } },
    { id: 'sr_5f_icu_bed_1', spotId: 'sr_5f_icu_bed_1', floorKey: '5F', label: '5F ICU Critical Care Suite 01', x: 66.8, y: 15.92, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 67.95, y: 15.32, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 68.0, y: 15.32, z: -66.2, yaw: 0 } },
    { id: 'sr_5f_icu_bed_2', spotId: 'sr_5f_icu_bed_2', floorKey: '5F', label: '5F ICU Critical Care Bay 02', x: 72.0, y: 15.92, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 73.15, y: 15.32, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 72.0, y: 15.32, z: -66.2, yaw: 0 } },
    { id: 'sr_5f_icu_bed_3', spotId: 'sr_5f_icu_bed_3', floorKey: '5F', label: '5F ICU Critical Care Bay 03', x: 77.2, y: 15.92, z: -65.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 78.35, y: 15.32, z: -65.4, yaw: -Math.PI * 0.5 }, vacate: { x: 77.2, y: 15.32, z: -66.2, yaw: 0 } },
    { id: 'sr_6F_bed', spotId: 'sr_6F_bed', floorKey: '6F', label: '6F Private Suite 601', x: 66.5, y: 19.72, z: -65.70, yaw: 0, rigOffsetY: -0.015, stand: { x: 67.65, y: 19.12, z: -65.65, yaw: -Math.PI * 0.5 }, vacate: { x: 67.85, y: 19.12, z: -65.65, yaw: 0 } },
    { id: 'sr_6F_bed_r2', spotId: 'sr_6F_bed_r2', floorKey: '6F', label: '6F Room 602 Bed A', x: 64.6, y: 19.72, z: -85.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 65.75, y: 19.12, z: -85.0, yaw: -Math.PI * 0.5 }, vacate: { x: 66.8, y: 19.12, z: -84.6, yaw: 0 } },
    { id: 'sr_6F_bed_r2_b', spotId: 'sr_6F_bed_r2', floorKey: '6F', label: '6F Room 602 Bed B', x: 69.2, y: 19.72, z: -85.40, yaw: 0, rigOffsetY: -0.015, stand: { x: 70.35, y: 19.12, z: -85.0, yaw: -Math.PI * 0.5 }, vacate: { x: 70.6, y: 19.12, z: -84.6, yaw: 0 } },
    { id: 'sr_9f_ldr_bed', spotId: 'sr_9f_ldr_bed', floorKey: '9F', label: '9F Labour & Delivery Table', x: 67.5, y: 31.47, z: -66.25, yaw: 0, pose: 'labor_breathe', rigOffsetY: -0.012, stand: { x: 68.6, y: 30.52, z: -66.25, yaw: -Math.PI * 0.5 }, vacate: { x: 68.9, y: 30.52, z: -65.2, yaw: 0 } },
    { id: 'sr_9f_postpartum_1', spotId: 'sr_9f_postpartum_1', floorKey: '9F', label: '9F Postpartum Suite 01', x: 80.5, y: 31.12, z: -84.20, yaw: 0, rigOffsetY: -0.015, stand: { x: 81.65, y: 30.52, z: -84.2, yaw: -Math.PI * 0.5 }, vacate: { x: 81.8, y: 30.52, z: -83.4, yaw: 0 } },
    { id: 'sr_9f_postpartum_2', spotId: 'sr_9f_postpartum_2', floorKey: '9F', label: '9F Postpartum Suite 02', x: 86.0, y: 31.12, z: -84.20, yaw: 0, rigOffsetY: -0.015, stand: { x: 87.15, y: 30.52, z: -84.2, yaw: -Math.PI * 0.5 }, vacate: { x: 87.2, y: 30.52, z: -83.4, yaw: 0 } },
  ];

  // 14-System Patient Registry anchored to existing hospital NPCs & grounded beds
  const INITIAL_PATIENTS = [
    {
      id: 'patient-er-wait',
      name: 'Citizen Claire (Atrium)',
      dept: 'GF Atrium Lounge',
      floorKey: 'GF',
      roomLabel: 'Atrium Waiting Bench',
      complaint: 'Persistent dry cough & mild fever (38.3°C)',
      diagnosis: 'Acute Viral Bronchitis',
      rxOrder: 'Antipyretic Syrup & Steam Nebulizer',
      hr: 96, bp: '124/80', spo2: 96, temp: 38.3, pain: 4,
      symptomPose: 'patient_cough',
      bedId: 'hospital_bed_2',
      bedPos: { x: 90.2, y: 0.12, z: -69.1, yaw: 0 },
      examStand: { x: 90.2, y: 0.12, z: -68.15, yaw: Math.PI },
      status: 'Needs Triage / Rx',
    },
    {
      id: 'patient-cough-rx',
      name: 'Outpatient Min-a (Cough · Rx)',
      dept: 'GF Main Pharmacy Queue',
      floorKey: 'GF',
      roomLabel: 'Main Pharmacy Counter',
      complaint: 'Dry tickle cough & seasonal airway irritation',
      diagnosis: 'Upper Respiratory Cough — Cleared for Discharge Rx',
      rxOrder: 'Dextromethorphan Syrup, Honey Lozenge & Mask',
      hr: 86, bp: '118/76', spo2: 98, temp: 37.3, pain: 2,
      symptomPose: 'patient_cough',
      bedId: 'hospital_bed_2',
      bedPos: { x: 96.4, y: 0.12, z: -84.2, yaw: Math.PI },
      examStand: { x: 96.4, y: 0.12, z: -83.25, yaw: Math.PI },
      status: 'Awaiting Cough Rx Bag',
    },
    {
      id: 'patient-er-pain',
      name: 'Patient So-hee (GF ER Pain)',
      dept: 'GF Emergency',
      floorKey: 'GF',
      roomLabel: 'ER Acute Triage',
      complaint: 'Sharp right-flank pain & chills',
      diagnosis: 'Renal Colic / Acute Dehydration',
      rxOrder: 'IV Ketorolac & 0.9% Normal Saline Bolus',
      hr: 108, bp: '138/88', spo2: 97, temp: 37.9, pain: 7,
      symptomPose: 'patient_shiver',
      bedId: 'hospital_bed_4',
      bedPos: { x: 71.4, y: 0.12, z: -62.5, yaw: Math.PI },
      examStand: { x: 71.4, y: 0.12, z: -63.45, yaw: 0 },
      status: 'Acute Triage',
    },
    {
      id: 'patient-emergency',
      name: 'Emergency Resident Mateo',
      dept: 'GF ER Trauma Bay 01',
      floorKey: 'GF',
      roomLabel: 'ER Bay 01',
      complaint: 'Acute surgical abdomen / trauma shock',
      diagnosis: 'Surgical Acute Condition — Stabilized on ER Telemetry',
      rxOrder: 'IV Fluids, Analgesia & Emergency Laparoscopic Repair',
      hr: 118, bp: '100/64', spo2: 95, temp: 37.0, pain: 6,
      symptomPose: 'bed_pain',
      bedId: 'hospital_bed_4',
      bedPos: { x: 64.5, y: 0.72, z: -72.00, yaw: 0 },
      examStand: { x: 65.5, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5 },
      status: 'ER Bay 01',
    },
    {
      id: 'patient-ward-1',
      name: 'Patient Camille (Obs 01)',
      dept: 'GF Observation Bay 01',
      floorKey: 'GF',
      roomLabel: 'Observation Bay 01',
      complaint: 'Chest tightness & post-sprain recovery',
      diagnosis: 'Paroxysmal Supraventricular Tachycardia',
      rxOrder: 'Telemetry Monitoring, IV Saline & Oral Dose',
      hr: 126, bp: '102/66', spo2: 94, temp: 37.1, pain: 5,
      symptomPose: 'bed_pain',
      bedId: 'hospital_bed_1',
      bedPos: { x: 64.2, y: 0.72, z: -65.40, yaw: 0 },
      examStand: { x: 65.25, y: 0.12, z: -65.4, yaw: -Math.PI * 0.5 },
      status: 'Monitored',
    },
    {
      id: 'patient-er-2',
      name: 'Patient Lucas (ER Bay 02)',
      dept: 'GF ER Trauma Bay 02',
      floorKey: 'GF',
      roomLabel: 'ER Bay 02',
      complaint: 'Post-syncope dizziness & sprained ankle',
      diagnosis: 'Vasovagal Syncope',
      rxOrder: 'IV Hydration & Orthostatic Check',
      hr: 88, bp: '96/62', spo2: 98, temp: 36.8, pain: 2,
      symptomPose: 'sleep',
      bedId: 'hospital_bed_5',
      bedPos: { x: 68.0, y: 0.72, z: -72.00, yaw: 0 },
      examStand: { x: 69.05, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5 },
      status: 'Resting',
    },
    {
      id: 'patient-vip-7',
      name: 'Duke Armand (VIP Suite 07)',
      dept: 'GF VIP Arrival Suite 07',
      floorKey: 'GF',
      roomLabel: 'VIP Suite 07',
      complaint: 'Executive exhaustion & mild hypertension',
      diagnosis: 'Stress-Induced Hypertension',
      rxOrder: 'Bed Rest, Chamomile Hydration & BP Check',
      hr: 82, bp: '142/88', spo2: 98, temp: 36.7, pain: 2,
      symptomPose: 'sleep',
      bedId: 'hospital_bed_7',
      bedPos: { x: 101.20, y: 0.72, z: -69.20, yaw: -Math.PI * 0.5 },
      examStand: { x: 100.2, y: 0.12, z: -69.2, yaw: Math.PI * 0.5 },
      status: 'VIP Bed Rest',
    },
    {
      id: 'patient-2f-wait',
      name: 'Citizen Ji-hoon (2F)',
      dept: '2F Cardiology Clinic',
      floorKey: '2F',
      roomLabel: '2F Cardiology & Phlebotomy',
      complaint: 'Annual cardiac lipid & ECG screening',
      diagnosis: 'Borderline Hypertension — Lifestyle + Follow-up',
      rxOrder: 'Low-Dose ACE Inhibitor & Lipid Panel',
      hr: 78, bp: '134/84', spo2: 99, temp: 36.7, pain: 0,
      symptomPose: 'converse',
      bedPos: { x: 85.5, y: 3.92, z: -71.2, yaw: 0 },
      examStand: { x: 85.5, y: 3.92, z: -70.2, yaw: Math.PI },
      status: 'Lab Pending',
    },
    {
      id: 'patient-3f-mri',
      name: 'Patient Ji-woo',
      dept: '3F 3.0T MRI Suite',
      floorKey: '3F',
      roomLabel: '3F Radiology Bore',
      complaint: 'Migraine aura & neuro-vascular workup',
      diagnosis: 'Benign Tension Migraine (Normal 3.0T MRA)',
      rxOrder: 'Sumatriptan PRN & Hydration',
      hr: 70, bp: '118/74', spo2: 99, temp: 36.6, pain: 3,
      symptomPose: 'sleep',
      bedPos: { x: 66.5, y: 8.54, z: -66.15, yaw: 0 },
      examStand: { x: 68.2, y: 7.72, z: -67.8, yaw: -0.6 },
      status: 'Imaging Queue',
    },
    {
      id: 'patient-4f-or3',
      name: 'Patient Min-su',
      dept: '4F Hybrid OR-3',
      floorKey: '4F',
      roomLabel: 'OR-3 Cardiovascular Theatre',
      complaint: 'Minimally invasive mitral valve repair',
      diagnosis: 'Severe Mitral Regurgitation (Repaired)',
      rxOrder: 'Post-Op Cefazolin & Heparin Protocol',
      hr: 64, bp: '114/72', spo2: 100, temp: 36.5, pain: 0,
      symptomPose: 'surgery_supine',
      bedId: 'sr_4f_surgery',
      bedPos: { x: 77.5, y: 12.47, z: -84.38, yaw: 0 },
      examStand: { x: 76.5, y: 11.52, z: -84.45, yaw: Math.PI * 0.5 },
      status: 'In Surgery',
    },
    {
      id: 'patient-4f-pacu',
      name: 'Patient Sung (4F PACU)',
      dept: '4F PACU Recovery',
      floorKey: '4F',
      roomLabel: 'PACU Bay 02',
      complaint: 'Post-op awakening after arthroscopy',
      diagnosis: 'Stable Post-Anesthesia Recovery',
      rxOrder: 'PRN Analgesia & Warm Blanket',
      hr: 74, bp: '118/74', spo2: 99, temp: 36.6, pain: 2,
      symptomPose: 'sleep',
      bedId: 'sr_4f_pacu_2',
      bedPos: { x: 79.8, y: 12.12, z: -65.40, yaw: 0 },
      examStand: { x: 80.85, y: 11.52, z: -65.4, yaw: -Math.PI * 0.5 },
      status: 'PACU Recovery',
    },
    {
      id: 'patient-5f-icu',
      name: 'Patient Tae-oh',
      dept: '5F Medical ICU',
      floorKey: '5F',
      roomLabel: 'ICU Suite 01',
      complaint: 'Post-pneumonia respiratory weaning',
      diagnosis: 'Recovering ARDS — Weaning O2',
      rxOrder: 'Pip-Tazo IV Titration & Respiratory Physio',
      hr: 82, bp: '118/76', spo2: 97, temp: 37.0, pain: 2,
      symptomPose: 'sleep',
      bedId: 'sr_5f_icu_bed_1',
      bedPos: { x: 66.8, y: 15.92, z: -65.4, yaw: 0 },
      examStand: { x: 67.85, y: 15.32, z: -66.2, yaw: -Math.PI * 0.45 },
      status: 'ICU Monitored',
    },
    {
      id: 'patient-6f-pain',
      name: 'Patient Joon-ho',
      dept: '6F General Ward',
      floorKey: '6F',
      roomLabel: 'Room 602',
      complaint: 'Post-op laparoscopic soreness',
      diagnosis: 'Uncomplicated Post-Op Recovery',
      rxOrder: 'Acetaminophen 1g IV + Oral Analgesia',
      hr: 90, bp: '126/78', spo2: 98, temp: 37.2, pain: 6,
      symptomPose: 'bed_pain',
      bedId: 'sr_6F_bed_r2',
      bedPos: { x: 64.6, y: 19.72, z: -85.4, yaw: 0 },
      examStand: { x: 65.7, y: 19.12, z: -85.0, yaw: -Math.PI * 0.5 },
      status: 'Needs Analgesia',
    },
    {
      id: 'patient-8f-rehab',
      name: 'Resident Jeong-hee',
      dept: '8F / B8 Neuro-Rehab',
      floorKey: '8F',
      roomLabel: '8F Mobility Track & B8 Rehab',
      complaint: 'Post-stroke left leg gait strengthening',
      diagnosis: 'Improving Hemiparesis — Rehab Phase II',
      rxOrder: 'Parallel-Bar Gait + Seated Knee ROM',
      hr: 76, bp: '122/76', spo2: 99, temp: 36.6, pain: 1,
      symptomPose: 'converse',
      bedPos: { x: 84.0, y: 26.72, z: -75.5, yaw: Math.PI },
      examStand: { x: 82.8, y: 26.72, z: -75.5, yaw: Math.PI * 0.5 },
      status: 'Rehab Active',
    },
    {
      id: 'patient-9f-labour',
      name: 'Expectant Mother Ji-eun (9F LDR)',
      dept: '9F Labour & Delivery',
      floorKey: '9F',
      roomLabel: '9F Family Delivery Suite',
      complaint: 'Active term labour contractions (3 min apart)',
      diagnosis: 'Term Active Phase — Reassuring Fetal Monitoring',
      rxOrder: 'Coached Delivery, Cord Clamping & Skin-to-Skin',
      hr: 92, bp: '122/76', spo2: 99, temp: 36.9, pain: 5,
      symptomPose: 'labor_breathe',
      bedId: 'sr_9f_ldr_bed',
      bedPos: { x: 67.5, y: 31.47, z: -66.25, yaw: 0 },
      examStand: { x: 68.55, y: 30.52, z: -66.25, yaw: -Math.PI * 0.5 },
      status: 'Active Labour (9F LDR)',
    },
    {
      id: 'patient-9f-mother',
      name: 'New Mum Eun-bi (9F)',
      dept: '9F Maternity & Nursery',
      floorKey: '9F',
      roomLabel: '9F Postpartum Suite 01',
      complaint: 'Postpartum recovery & newborn latch',
      diagnosis: 'Term Spontaneous Delivery — Healthy Newborn',
      rxOrder: 'Fetal Doppler, Postpartum Oxytocin & Nursery Feed',
      hr: 84, bp: '116/74', spo2: 99, temp: 36.8, pain: 3,
      symptomPose: 'sleep',
      bedId: 'sr_9f_postpartum_1',
      bedPos: { x: 80.5, y: 31.12, z: -84.2, yaw: 0 },
      examStand: { x: 81.55, y: 30.52, z: -84.2, yaw: -Math.PI * 0.5 },
      status: 'Postpartum Suite 01',
    },
    {
      id: 'patient-9f-prenatal',
      name: 'Expectant Mother Ha-na (9F Prenatal)',
      dept: '9F Prenatal OB-GYN',
      floorKey: '9F',
      roomLabel: '9F Prenatal Ultrasound',
      complaint: '36-week fetal growth ultrasound & OB check',
      diagnosis: 'Healthy Third-Trimester Pregnancy',
      rxOrder: 'Prenatal Ultrasound & Iron Vitamin Refill',
      hr: 80, bp: '114/72', spo2: 99, temp: 36.7, pain: 1,
      symptomPose: 'pregnant_hold',
      bedPos: { x: 84.5, y: 30.52, z: -64.8, yaw: Math.PI },
      examStand: { x: 83.4, y: 30.52, z: -64.8, yaw: Math.PI * 0.5 },
      status: 'Prenatal Check-Up',
    },
  ];

  // Medical Student OSCE Simulation Cases (System 14)
  const OSCE_CASES = [
    {
      id: 'osce_cardiac',
      title: 'Case 01 · Sudden Chest Tightness in ER Bay 01',
      vignette: 'A 42-year-old patient arrives clutching their chest: HR 132 bpm, BP 98/64, SpO2 93%, diaphoretic.',
      examChoices: [
        { label: 'Auscultate Heart/Lungs + 12-Lead ECG + SpO2', score: 34, note: 'Correct! Immediate auscultation and ECG confirm SVT/ischemia risk.' },
        { label: 'Tap patellar reflex only', score: 10, note: 'Missed cardiopulmonary priority.' },
        { label: 'Skip physical exam and send home', score: 0, note: 'Unsafe clinical omission.' },
      ],
      dxChoices: [
        { label: 'Supraventricular Tachycardia / Acute Cardiac Event', score: 33, note: 'Accurate differential diagnosis.' },
        { label: 'Mild Seasonal Allergy', score: 5, note: 'Does not explain HR 132 & hypotension.' },
        { label: 'Sprained Ankle', score: 0, note: 'Incorrect.' },
      ],
      txChoices: [
        { label: 'O2 + Vagal/Adenosine Protocol & Defib Pads Ready', score: 33, note: 'Exemplary ACLS management!' },
        { label: 'Prescribe sunscreen and warm tea', score: 4, note: 'Inadequate for unstable tachycardia.' },
        { label: 'Delay care 48 hours', score: 0, note: 'Critical delay.' },
      ],
    },
    {
      id: 'osce_maternity',
      title: 'Case 02 · 9F Term Labour & Neonatal Assessment',
      vignette: 'Expectant mother at 39 weeks in active contractions (4 min apart). Fetal heart baseline 142 bpm.',
      examChoices: [
        { label: 'Fetal Doppler + Contraction Timing + Maternal BP', score: 34, note: 'Spot-on obstetric assessment!' },
        { label: 'Check dental fillings only', score: 4, note: 'Irrelevant to active labour.' },
        { label: 'Run high-dose radiation CT', score: 0, note: 'Contraindicated in pregnancy.' },
      ],
      dxChoices: [
        { label: 'Active Phase Stage I Term Labour (Reassuring FHR)', score: 33, note: 'Accurate obstetric staging.' },
        { label: 'Appendicitis', score: 6, note: 'Unlikely with rhythmic 4-min contractions.' },
        { label: 'Dehydration headache', score: 0, note: 'Incorrect.' },
      ],
      txChoices: [
        { label: 'Coached Breathing + Sterile Delivery + APGAR & Skin-to-Skin', score: 33, note: 'Gold-standard respectful maternity care!' },
        { label: 'Tell patient to run laps in B8 Rehab', score: 0, note: 'Unsafe during active labour.' },
        { label: 'Skip newborn APGAR scoring', score: 8, note: 'Newborn assessment is mandatory.' },
      ],
    },
  ];

  // Wheelchair definitions parked across departments
  const WHEELCHAIR_SPAWNS = [
    { id: 'wc_gf_atrium', label: 'Atrium Wheelchair', floorKey: 'GF', x: 86.6, y: 0.12, z: -64.4, yaw: Math.PI * 0.75, accentHex: 0x1d4ed8 },
    { id: 'wc_gf_er', label: 'ER Transport Wheelchair', floorKey: 'GF', x: 66.2, y: 0.12, z: -62.4, yaw: 0, accentHex: 0xb91c1c },
    { id: 'wc_4f_pacu', label: '4F PACU Wheelchair', floorKey: '4F', x: 75.0, y: 11.52, z: -64.6, yaw: Math.PI, accentHex: 0x0f766e },
    { id: 'wc_9f_mat', label: '9F Maternity Wheelchair', floorKey: '9F', x: 82.6, y: 30.52, z: -66.4, yaw: Math.PI, accentHex: 0xdb2777 },
    { id: 'wc_b8_rehab', label: 'B8 Rehab Wheelchair', floorKey: 'CAMPUS', x: 85.8, y: 0.12, z: -122.4, yaw: Math.PI, accentHex: 0x0284c7 },
  ];

  function getActor(id) {
    if (!ctx || !Array.isArray(ctx.actors)) return null;
    for (let i = 0; i < ctx.actors.length; i++) {
      if (ctx.actors[i] && ctx.actors[i].id === id) return ctx.actors[i];
    }
    return null;
  }

  function findNearestHospitalNpc(roles, floorKey, px, pz) {
    if (!ctx || !Array.isArray(ctx.actors)) return null;
    let best = null;
    let bestScore = Infinity;
    for (let i = 0; i < ctx.actors.length; i++) {
      const a = ctx.actors[i];
      if (!a || !a.mesh || !a.mesh.root) continue;
      if (roles && roles.length && roles.indexOf(a.role) === -1) continue;
      const fMatch = !floorKey || !a.hospitalFloor || a.hospitalFloor === floorKey ? 0 : 500;
      const p = a.mesh.root.position;
      const d = Math.hypot(p.x - px, p.z - pz) + fMatch;
      if (d < bestScore) {
        bestScore = d;
        best = a;
      }
    }
    return best;
  }

  function ensurePatientRecord(id, fallbackActor) {
    if (patientMap[id]) return patientMap[id];
    const p = INITIAL_PATIENTS.find(function (x) { return x.id === id; });
    if (p) {
      patientMap[id] = Object.assign({}, p);
      return patientMap[id];
    }
    if (fallbackActor) {
      const aPos = fallbackActor.mesh && fallbackActor.mesh.root ? fallbackActor.mesh.root.position : { x: 84, y: 0.12, z: -66 };
      const flKey = fallbackActor.hospitalFloor || 'GF';
      const baseFloorY = Math.abs((aPos.y || 0) - 0.12) > 1.0 && Math.abs((aPos.y || 0) - Math.round((aPos.y || 0))) < 0.4 ? aPos.y : (fallbackActor.homeY || 0.12);
      patientMap[id] = {
        id: fallbackActor.id,
        name: fallbackActor.name || 'Hospital Patient',
        dept: flKey + ' Outpatient / Ward',
        floorKey: flKey,
        roomLabel: flKey + ' Consultation',
        complaint: 'General clinical evaluation & vital monitoring',
        diagnosis: 'Mild fatigue — Observation & Hydration',
        rxOrder: 'Oral Electrolyte Solution & Rest',
        hr: 82, bp: '120/76', spo2: 98, temp: 36.9, pain: 2,
        symptomPose: 'converse',
        bedPos: { x: aPos.x, y: aPos.y, z: aPos.z, yaw: 0 },
        examStand: { x: aPos.x + 1.1, y: typeof fallbackActor.homeY === 'number' && fallbackActor.homeY < aPos.y ? fallbackActor.homeY : baseFloorY, z: aPos.z, yaw: -Math.PI * 0.5 },
        status: 'Outpatient',
      };
      return patientMap[id];
    }
    return null;
  }

  function findOpenHospitalBed(floorKey, preferredBedId, excludeActorId) {
    if (preferredBedId) {
      const exact = HOSPITAL_BEDS.find(function (b) { return b.id === preferredBedId; });
      if (exact) return exact;
    }
    const isBedTaken = function (bed) {
      if (!ctx || !Array.isArray(ctx.actors)) return false;
      for (let i = 0; i < ctx.actors.length; i++) {
        const a = ctx.actors[i];
        if (!a || a.id === excludeActorId || !a.mesh || !a.mesh.root) continue;
        if (a.stationaryPose !== 'sleep' && a.stationaryPose !== 'bed_pain') continue;
        const ap = a.mesh.root.position;
        if (Math.abs(ap.y - bed.y) < 1.2 && Math.hypot(ap.x - bed.x, ap.z - bed.z) < 1.25) {
          return true;
        }
      }
      return false;
    };
    const sameFloorOpen = HOSPITAL_BEDS.filter(function (b) {
      return (!floorKey || b.floorKey === floorKey) && !isBedTaken(b);
    });
    if (sameFloorOpen.length) return sameFloorOpen[0];
    const anyOpen = HOSPITAL_BEDS.filter(function (b) { return !isBedTaken(b); });
    if (anyOpen.length) return anyOpen[0];
    return HOSPITAL_BEDS[1];
  }

  function admitPatientToBed(patientOrId, preferredBedId) {
    if (!ctx || !ctx.playerCtrl) return false;
    if (seqState) cancelSequence(true);
    const act = typeof patientOrId === 'string' ? getActor(patientOrId) : patientOrId;
    if (!act || !act.mesh || !act.mesh.root) {
      toast('Could not locate patient to place in bed.');
      return false;
    }
    const rec = ensurePatientRecord(act.id, act);
    const targetBed = findOpenHospitalBed(rec ? rec.floorKey : (act.hospitalFloor || 'GF'), preferredBedId || (rec && rec.bedId), act.id);
    if (!targetBed) return false;

    // Release from any parked or active wheelchair
    for (let wi = 0; wi < wheelchairs.length; wi++) {
      const wc = wheelchairs[wi];
      if (wc && wc.occupantNpc === act) {
        if (ctx.playerCtrl.getTransport && ctx.playerCtrl.getTransport() && ctx.playerCtrl.getTransport().entity === wc) {
          ctx.playerCtrl.exitTransport();
        }
        wc.occupantNpc = null;
      }
    }

    const bedRigY = typeof targetBed.rigOffsetY === 'number' ? targetBed.rigOffsetY : -0.015;
    const bedPose = targetBed.pose || 'sleep';

    act.isTalking = false;
    act.summon = null;
    act.hospChoreo = null;
    act.chatPartner = null;
    act.patrolR = 0;
    act.waypoints = null;
    act.hospitalFloor = targetBed.floorKey;
    act.homeX = targetBed.x;
    act.homeY = targetBed.y;
    act.homeZ = targetBed.z;
    act.stationaryYaw = targetBed.yaw || 0;
    act.stationaryPose = bedPose;
    act.rigOffsetY = bedRigY;
    act.ivArmOut = false;
    act.occupiesSpotId = targetBed.spotId;
    act.vacatePos = Object.assign({}, targetBed.vacate);
    act.mesh.root.visible = true;
    act.mesh.root.position.set(targetBed.x, targetBed.y, targetBed.z);
    act.mesh.root.rotation.y = targetBed.yaw || 0;

    if (window.CrownAnim) {
      window.CrownAnim.applyPose(act.mesh, bedPose, 0.016, performance.now() * 0.001, {
        rigOffsetY: bedRigY,
        instantSnap: true,
      });
      act.wasInPose = true;
    }

    if (rec) {
      rec.bedId = targetBed.id;
      rec.floorKey = targetBed.floorKey;
      rec.dept = targetBed.label;
      rec.roomLabel = targetBed.label;
      rec.bedPos = { x: targetBed.x, y: targetBed.y, z: targetBed.z, yaw: targetBed.yaw || 0 };
      rec.examStand = Object.assign({}, targetBed.stand);
      rec.status = 'In Bed · ' + targetBed.label;
    }

    // Move player cleanly beside the bed if on another floor or far away
    const pCur = ctx.playerCtrl.actor && ctx.playerCtrl.actor.root ? ctx.playerCtrl.actor.root.position : null;
    if (
      !pCur ||
      getActiveFloorKey() !== targetBed.floorKey ||
      Math.abs(pCur.y - targetBed.stand.y) > 1.8 ||
      Math.hypot(pCur.x - targetBed.stand.x, pCur.z - targetBed.stand.z) > 6.5
    ) {
      gotoHospitalFloor(targetBed.floorKey, targetBed.stand.x, targetBed.stand.z, targetBed.stand.y, targetBed.stand.yaw);
    }

    rewardClinicalCare(45, 14, 'Bedside Admission (' + (act.name || 'Patient') + ')');
    toast((act.name || 'Patient') + ' placed comfortably into ' + targetBed.label + '! (+₡45)');
    return true;
  }

  function getActiveFloorKey() {
    if (ctx && ctx.castle && ctx.castle.hospital && typeof ctx.castle.hospital.getActiveFloorKey === 'function') {
      return ctx.castle.hospital.getActiveFloorKey();
    }
    return 'GF';
  }

  function gotoHospitalFloor(floorKey, x, z, y, yaw) {
    if (!ctx || !ctx.playerCtrl) return;
    const pCtrl = ctx.playerCtrl;
    if (pCtrl.getTransport && pCtrl.getTransport() && pCtrl.getTransport().kind !== 'wheelchair') {
      pCtrl.exitTransport();
    }
    if (floorKey && floorKey !== 'CAMPUS' && ctx.castle && ctx.castle.hospital && typeof ctx.castle.hospital.setActiveFloor === 'function') {
      ctx.castle.hospital.setActiveFloor(floorKey);
      if (typeof ctx.castle.updateCutaway === 'function') {
        ctx.castle.updateCutaway({ x: x, y: y, z: z }, 'auto', { x: x, y: y + 2.2, z: z - 5.5 });
      }
    }
    pCtrl.teleport(x, z, typeof yaw === 'number' ? yaw : 0, y);
    if (ctx.camCtrl && typeof ctx.camCtrl.resetCamera === 'function') {
      ctx.camCtrl.resetCamera(typeof yaw === 'number' ? yaw : 0);
    }
    if (typeof ctx.syncHud === 'function' && pCtrl.actor) {
      ctx.syncHud(pCtrl.actor.root.position);
    }
  }

  function toast(msg) {
    if (ctx && typeof ctx.toast === 'function') ctx.toast(msg);
  }

  function rewardClinicalCare(crowns, xp, label) {
    if (ctx && ctx.game) {
      ctx.game.money = (ctx.game.money || 0) + (crowns || 0);
    }
    if (window.CrownNeeds && typeof window.CrownNeeds.applyBoost === 'function') {
      window.CrownNeeds.applyBoost({ composure: 12, fun: 8 });
    }
    if (ctx && ctx.career && typeof ctx.career.awardShiftProgress === 'function' && ctx.game) {
      ctx.career.awardShiftProgress(ctx.game, xp || 20, crowns || 0, label || 'Clinical Care');
    }
    if (ctx && typeof ctx.syncHud === 'function' && ctx.playerCtrl && ctx.playerCtrl.actor) {
      ctx.syncHud(ctx.playerCtrl.actor.root.position);
    }
  }

  // Smooth paired choreography player (controls player pose + 0..N partner NPCs across phased steps)
  function startSequence(cfg) {
    if (!ctx || !ctx.playerCtrl || !ctx.playerCtrl.actor) return false;
    cancelSequence(true);

    const pCtrl = ctx.playerCtrl;
    if (pCtrl.getTransport && pCtrl.getTransport()) {
      pCtrl.exitTransport();
    }
    if (pCtrl.getActivity && pCtrl.getActivity()) {
      pCtrl.clearActivityPose(false);
    }
    if (typeof cfg.prepare === 'function') cfg.prepare();

    const pPos = cfg.playerStand || null;
    if (pPos) {
      if (cfg.floorKey && cfg.floorKey !== 'CAMPUS' && getActiveFloorKey() !== cfg.floorKey) {
        gotoHospitalFloor(cfg.floorKey, pPos.x, pPos.z, pPos.y, pPos.yaw || 0);
      } else {
        const curP = pCtrl.actor.root.position;
        if (Math.hypot(curP.x - pPos.x, curP.z - pPos.z) > 12 || Math.abs(curP.y - pPos.y) > 1.8) {
          pCtrl.teleport(pPos.x, pPos.z, pPos.yaw || 0, pPos.y);
        } else {
          pCtrl.actor.root.position.set(pPos.x, pPos.y, pPos.z);
          if (typeof pPos.yaw === 'number') pCtrl.actor.root.rotation.y = pPos.yaw;
        }
      }
    }

    const totalDur = (cfg.steps || []).reduce(function (acc, st) { return acc + (st.dur || 2.5); }, 0);
    seqState = {
      title: cfg.title || 'Clinical Procedure',
      steps: cfg.steps || [],
      stepIdx: 0,
      stepElapsed: 0,
      elapsed: 0,
      totalDur: Math.max(0.5, totalDur),
      actors: [],
      onComplete: cfg.onComplete || null,
      onCancel: cfg.onCancel || null,
      locksPlayer: cfg.locksPlayer !== false,
    };

    // Snap / bind partner NPCs cleanly into hospChoreo
    if (Array.isArray(cfg.partners)) {
      cfg.partners.forEach(function (pt) {
        const act = typeof pt.actor === 'string' ? getActor(pt.actor) : pt.actor;
        if (!act || !act.mesh || !act.mesh.root) return;
        const saved = {
          actor: act,
          prevPos: act.mesh.root.position.clone(),
          prevYaw: act.mesh.root.rotation.y,
          prevStatPose: act.stationaryPose,
          prevProp: act.carriedItem,
        };
        seqState.actors.push(saved);
        act.isTalking = false;
        act.summon = null;
        act.chatPartner = null;
        act.hospChoreo = {
          active: true,
          pose: pt.pose || 'converse',
          prop: pt.prop || null,
          x: pt.x,
          y: pt.y,
          z: pt.z,
          yaw: pt.yaw,
          rigOffsetY: pt.rigOffsetY,
          ivArmOut: pt.ivArmOut,
          targetSite: pt.targetSite,
        };
      });
    }

    if (seqState.locksPlayer && typeof pCtrl.setMovementLocked === 'function') {
      pCtrl.setMovementLocked(true);
    }
    applySequenceStep(0);
    updateProcDockUI();
    return true;
  }

  function applySequenceStep(idx) {
    if (!seqState || !seqState.steps[idx]) return;
    const st = seqState.steps[idx];
    const pCtrl = ctx.playerCtrl;

    if (seqState.locksPlayer && st.playerPose) {
      const stand = st.playerPos || null;
      if (stand) {
        pCtrl.actor.root.position.set(stand.x, stand.y, stand.z);
        if (typeof stand.yaw === 'number') pCtrl.actor.root.rotation.y = stand.yaw;
      }
      pCtrl.setActivityPose({
        id: 'hosp_seq_' + idx,
        label: st.label || seqState.title,
        pose: st.playerPose,
        rigOffsetY: st.rigOffsetY,
        targetSite: st.targetSite,
        x: stand ? stand.x : pCtrl.actor.root.position.x,
        y: stand ? stand.y : pCtrl.actor.root.position.y,
        z: stand ? stand.z : pCtrl.actor.root.position.z,
        yaw: stand && typeof stand.yaw === 'number' ? stand.yaw : pCtrl.actor.root.rotation.y,
      });
    }
    if (Array.isArray(st.partnerStates)) {
      st.partnerStates.forEach(function (ps) {
        const act = typeof ps.id === 'string' ? getActor(ps.id) : ps.actor;
        if (!act || !act.hospChoreo) return;
        if (ps.pose) act.hospChoreo.pose = ps.pose;
        if (ps.prop !== undefined) act.hospChoreo.prop = ps.prop;
        if (typeof ps.x === 'number') act.hospChoreo.x = ps.x;
        if (typeof ps.y === 'number') act.hospChoreo.y = ps.y;
        if (typeof ps.z === 'number') act.hospChoreo.z = ps.z;
        if (typeof ps.yaw === 'number') act.hospChoreo.yaw = ps.yaw;
        if (ps.rigOffsetY !== undefined) act.hospChoreo.rigOffsetY = ps.rigOffsetY;
        if (ps.ivArmOut !== undefined) act.hospChoreo.ivArmOut = ps.ivArmOut;
        if (ps.targetSite !== undefined) act.hospChoreo.targetSite = ps.targetSite;
      });
    }
    if (st.toast) toast(st.toast);
    updateProcDockUI();
  }

  function cancelSequence(silent) {
    if (!seqState) return;
    const old = seqState;
    seqState = null;
    if (ctx && ctx.playerCtrl) {
      if (typeof ctx.playerCtrl.setMovementLocked === 'function') ctx.playerCtrl.setMovementLocked(false);
      if (old.locksPlayer && typeof ctx.playerCtrl.clearActivityPose === 'function') {
        ctx.playerCtrl.clearActivityPose(false);
      }
    }
    old.actors.forEach(function (entry) {
      if (entry.actor) {
        entry.actor.hospChoreo = null;
        entry.actor.carriedItem = entry.prevProp || null;
        if (entry.actor.mesh) entry.actor.mesh.carriedItem = entry.prevProp || null;
        if (typeof ctx.setActorPropVisible === 'function') {
          ctx.setActorPropVisible(entry.actor, entry.prevProp || null);
        }
      }
    });
    if (!silent && typeof old.onCancel === 'function') old.onCancel();
    updateProcDockUI();
  }

  function finishSequence() {
    if (!seqState) return;
    const old = seqState;
    seqState = null;
    if (ctx && ctx.playerCtrl) {
      if (typeof ctx.playerCtrl.setMovementLocked === 'function') ctx.playerCtrl.setMovementLocked(false);
      if (old.locksPlayer && typeof ctx.playerCtrl.clearActivityPose === 'function') {
        ctx.playerCtrl.clearActivityPose(false);
      }
    }
    old.actors.forEach(function (entry) {
      if (entry.actor) {
        entry.actor.hospChoreo = null;
        entry.actor.carriedItem = entry.prevProp || null;
        if (entry.actor.mesh) entry.actor.mesh.carriedItem = entry.prevProp || null;
        if (typeof ctx.setActorPropVisible === 'function') {
          ctx.setActorPropVisible(entry.actor, entry.prevProp || null);
        }
      }
    });
    if (typeof old.onComplete === 'function') old.onComplete();
    updateProcDockUI();
  }

  // =========================================================================
  // 14 CORE HOSPITAL GAMEPLAY SEQUENCES
  // =========================================================================

  // 1. Doctor Clinical Examination (BP, Auscultation, Otoscope, Reflex, Prescribe)
  function runDoctorExam(patientId) {
    const pAct = getActor(patientId);
    const rec = ensurePatientRecord(patientId || 'patient-er-wait', pAct);
    if (!rec) return false;
    const stand = rec.examStand;
    const bed = rec.bedPos;
    const isBedPatient = bed.y > 0.3 && Math.abs(bed.y - stand.y) > 0.25;
    const dBedX = stand.x - bed.x;
    const dBedZ = stand.z - bed.z;
    const dBedLen = Math.max(0.01, Math.hypot(dBedX, dBedZ));
    const edgeSitPos = {
      x: bed.x + (dBedX / dBedLen) * 0.34,
      y: stand.y,
      z: bed.z + (dBedZ / dBedLen) * 0.34,
      yaw: Math.atan2(dBedX, dBedZ),
      rigOffsetY: -0.32,
    };
    const patPoseSeat = isBedPatient ? 'bed_edge_sit' : 'sit';
    const patRigOff = isBedPatient ? -0.32 : -0.46;

    return startSequence({
      title: 'Clinical Exam · ' + rec.name,
      floorKey: rec.floorKey,
      playerStand: stand,
      partners: pAct ? [{
        actor: pAct,
        x: isBedPatient ? edgeSitPos.x : bed.x,
        y: stand.y,
        z: isBedPatient ? edgeSitPos.z : bed.z,
        yaw: Math.atan2(dBedX, dBedZ),
        pose: isBedPatient ? 'bed_edge_sit' : (rec.symptomPose || 'patient_cough'),
        rigOffsetY: patRigOff,
      }] : [],
      steps: [
        {
          label: '1/4 · Checking Blood Pressure & Pulse',
          playerPose: 'bp_check',
          dur: 2.6,
          toast: 'Checking ' + rec.name + ' blood pressure (' + rec.bp + ') and pulse (' + rec.hr + ' bpm)...',
          partnerStates: pAct ? [{ id: rec.id, pose: patPoseSeat, x: edgeSitPos.x, y: stand.y, z: edgeSitPos.z, yaw: edgeSitPos.yaw, rigOffsetY: patRigOff }] : [],
        },
        {
          label: '2/4 · Stethoscope Heart & Lung Auscultation',
          playerPose: 'auscultate',
          dur: 3.0,
          toast: 'Listening to breath and cardiac sounds with stethoscope...',
          partnerStates: pAct ? [{ id: rec.id, pose: patPoseSeat, x: edgeSitPos.x, y: stand.y, z: edgeSitPos.z, yaw: edgeSitPos.yaw, rigOffsetY: patRigOff }] : [],
        },
        {
          label: '3/4 · Otoscope ENT & Reflex Assessment',
          playerPose: isBedPatient ? 'otoscope_exam' : 'reflex_tap',
          dur: 2.6,
          partnerStates: pAct ? [{ id: rec.id, pose: patPoseSeat, x: edgeSitPos.x, y: stand.y, z: edgeSitPos.z, yaw: edgeSitPos.yaw, rigOffsetY: patRigOff }] : [],
        },
        {
          label: '4/4 · Diagnosis & Prescription Signed',
          playerPose: 'work_station',
          dur: 2.2,
          partnerStates: pAct ? [{
            id: rec.id,
            pose: isBedPatient ? 'sleep' : 'relieved',
            x: bed.x,
            y: isBedPatient ? bed.y : stand.y,
            z: bed.z,
            yaw: isBedPatient ? (bed.yaw || 0) : edgeSitPos.yaw,
            rigOffsetY: isBedPatient ? -0.015 : undefined,
          }] : [],
        },
      ],
      onComplete: function () {
        rec.status = 'Diagnosed · Rx Ready';
        rec.pain = Math.max(1, rec.pain - 2);
        if (pAct && pAct.mesh && pAct.mesh.root) {
          if (isBedPatient) {
            pAct.mesh.root.position.set(bed.x, bed.y, bed.z);
            pAct.mesh.root.rotation.y = bed.yaw || 0;
            pAct.stationaryPose = 'sleep';
            pAct.stationaryYaw = bed.yaw || 0;
            pAct.rigOffsetY = -0.015;
            if (window.CrownAnim) {
              window.CrownAnim.applyPose(pAct.mesh, 'sleep', 0.016, performance.now() * 0.001, { rigOffsetY: -0.015, instantSnap: true });
              pAct.wasInPose = true;
            }
          } else {
            pAct.mesh.root.position.set(bed.x, stand.y, bed.z);
            pAct.stationaryPose = null;
          }
          pAct.hospPostCareUntil = performance.now() * 0.001 + 45;
        }
        rewardClinicalCare(120, 30, 'Doctor Examination (' + rec.name + ')');
        toast('Diagnosis logged: ' + rec.diagnosis + ' · Rx: ' + rec.rxOrder + ' (+₡120)');
      },
    });
  }

  // Exact Targeted Injection (Arm Deltoid IM vs Dorsal Hand/Wrist IV) with Synchronized Patient Presentation
  function runTargetedInjection(patientId, targetSite, bedRef) {
    const pAct = typeof patientId === 'string' ? getActor(patientId) : patientId;
    const rec = ensurePatientRecord((pAct && pAct.id) || patientId || 'patient-ward-1', pAct);
    if (!rec) return false;
    const site = targetSite === 'hand' ? 'hand' : 'arm';
    const isBed = Boolean(bedRef || (rec.bedPos && rec.bedPos.y > (rec.examStand.y + 0.25)));
    const bed = bedRef ? { x: bedRef.x, y: bedRef.y, z: bedRef.z, yaw: bedRef.yaw || 0 } : rec.bedPos;
    const floorY = bedRef ? bedRef.stand.y : rec.examStand.y;
    const patPos = isBed
      ? { x: bed.x, y: bed.y, z: bed.z, yaw: bed.yaw || 0 }
      : (pAct && pAct.mesh && pAct.mesh.root ? { x: pAct.mesh.root.position.x, y: pAct.mesh.root.position.y, z: pAct.mesh.root.position.z, yaw: pAct.mesh.root.rotation.y || 0 } : rec.bedPos);

    // Compute exact bedside/chairside distance along anatomical right (+cosYaw, -sinYaw) & torso/wrist offset
    const patYaw = patPos.yaw || 0;
    const fwdX = Math.sin(patYaw);
    const fwdZ = Math.cos(patYaw);
    const rightVecX = Math.cos(patYaw);
    const rightVecZ = -Math.sin(patYaw);
    const bedLongOff = site === 'hand' ? 1.04 : 1.18;
    const standSX = patPos.x + fwdX * 0.66 + rightVecX * 0.24;
    const standSZ = patPos.z + fwdZ * 0.66 + rightVecZ * 0.24;
    const stand = isBed
      ? {
          x: patPos.x - fwdX * bedLongOff + rightVecX * 0.96,
          y: floorY,
          z: patPos.z - fwdZ * bedLongOff + rightVecZ * 0.96,
          yaw: Math.atan2(-rightVecX, -rightVecZ),
        }
      : {
          x: standSX,
          y: floorY,
          z: standSZ,
          yaw: Math.atan2(patPos.x - standSX, patPos.z - standSZ),
        };

    const patPresentPose = isBed ? 'bed_pain' : (site === 'hand' ? 'present_hand_iv' : 'present_arm_shot');
    const patRigOff = isBed ? (typeof (bedRef && bedRef.rigOffsetY) === 'number' ? bedRef.rigOffsetY : -0.015) : (pAct ? pAct.rigOffsetY : undefined);

    return startSequence({
      title: (site === 'hand' ? 'Dorsal Hand IV Injection · ' : 'Deltoid Arm Injection · ') + rec.name,
      floorKey: (bedRef && bedRef.floorKey) || rec.floorKey,
      playerStand: stand,
      partners: pAct ? [{
        actor: pAct,
        x: patPos.x, y: patPos.y, z: patPos.z, yaw: patYaw,
        pose: patPresentPose,
        rigOffsetY: patRigOff,
        ivArmOut: site === 'hand',
      }] : [],
      steps: [
        {
          label: site === 'hand' ? '1/3 · Alcohol Swab & Dorsal Hand Vein Prep' : '1/3 · Cleansing Deltoid Muscle Injection Site',
          playerPose: 'work_examine',
          targetSite: site,
          dur: 1.6,
          toast: site === 'hand'
            ? ('Sterilizing dorsal hand vein on ' + rec.name + '...')
            : ('Prepping upper deltoid muscle on ' + rec.name + '...'),
        },
        {
          label: site === 'hand' ? '2/3 · Injecting Medication via Dorsal Hand IV' : '2/3 · Administering Arm IM Injection',
          playerPose: 'give_shot',
          targetSite: site,
          dur: 3.0,
          toast: site === 'hand'
            ? 'Delivering targeted IV dose cleanly into dorsal hand catheter!'
            : 'Delivering targeted deltoid arm injection!',
        },
        {
          label: '3/3 · Gauze Dressing & Post-Dose Comfort',
          playerPose: 'give_meds',
          targetSite: site,
          dur: 2.0,
          partnerStates: pAct ? [{
            id: rec.id,
            pose: isBed ? 'sleep' : 'relieved',
            ivArmOut: false,
            rigOffsetY: patRigOff,
          }] : [],
        },
      ],
      onComplete: function () {
        rec.pain = Math.max(0, (rec.pain || 4) - 3);
        rec.status = site === 'hand' ? 'Dorsal Hand IV Given' : 'Arm Shot Given';
        if (pAct && pAct.mesh && pAct.mesh.root) {
          pAct.ivArmOut = false;
          if (isBed) {
            pAct.stationaryPose = 'sleep';
            pAct.rigOffsetY = patRigOff;
          }
          pAct.hospPostCareUntil = performance.now() * 0.001 + 50;
        }
        rewardClinicalCare(105, 26, (site === 'hand' ? 'Dorsal Hand IV (' : 'Arm Injection (') + rec.name + ')');
        toast((site === 'hand' ? 'Dorsal hand IV' : 'Arm injection') + ' completed accurately for ' + rec.name + '! (+₡105)');
      },
    });
  }

  // 2. Nurse Bedside Care (IV Titration, Dorsal Hand IV Shot, Med Tray Delivery)
  function runNurseCare(patientId) {
    const pAct = getActor(patientId);
    const rec = ensurePatientRecord(patientId || 'patient-6f-pain', pAct);
    if (!rec) return false;
    const stand = rec.examStand;
    const bed = rec.bedPos;
    const isBed = bed.y > 0.3 && Math.abs(bed.y - stand.y) > 0.25;

    return startSequence({
      title: 'Nurse Bedside Care · ' + rec.name,
      floorKey: rec.floorKey,
      playerStand: stand,
      partners: pAct ? [{
        actor: pAct,
        x: bed.x, y: isBed ? bed.y : stand.y, z: bed.z,
        yaw: isBed ? (bed.yaw || 0) : Math.atan2(stand.x - bed.x, stand.z - bed.z),
        pose: rec.symptomPose || (isBed ? 'bed_pain' : 'pain'),
        rigOffsetY: isBed ? -0.015 : undefined,
        ivArmOut: isBed,
      }] : [],
      steps: [
        {
          label: '1/3 · Hanging & Titrating IV Line',
          playerPose: 'iv_hang',
          dur: 2.5,
          toast: 'Checking IV drip chamber and line patency for ' + rec.name + '...',
        },
        {
          label: '2/3 · Dorsal Hand IV Medication Bolus',
          playerPose: 'give_shot',
          targetSite: isBed ? 'hand' : 'arm',
          dur: 2.8,
          partnerStates: pAct ? [{ id: rec.id, pose: isBed ? 'bed_pain' : 'present_arm_shot', ivArmOut: isBed, rigOffsetY: isBed ? -0.015 : undefined }] : [],
        },
        {
          label: '3/3 · Stocked Med Tray Rounds & Recovery Check',
          playerPose: 'give_meds',
          dur: 2.4,
          partnerStates: pAct ? [{ id: rec.id, pose: isBed ? 'sleep' : 'relieved', ivArmOut: false, yaw: isBed ? (bed.yaw || 0) : undefined, rigOffsetY: isBed ? -0.015 : undefined }] : [],
        },
      ],
      onComplete: function () {
        rec.status = 'Resting Comfortably';
        rec.pain = 1;
        if (pAct && pAct.mesh && pAct.mesh.root) {
          pAct.ivArmOut = false;
          if (isBed) {
            pAct.mesh.root.position.set(bed.x, bed.y, bed.z);
            pAct.mesh.root.rotation.y = bed.yaw || 0;
            pAct.stationaryPose = 'sleep';
            pAct.stationaryYaw = bed.yaw || 0;
            pAct.rigOffsetY = -0.015;
            if (window.CrownAnim) {
              window.CrownAnim.applyPose(pAct.mesh, 'sleep', 0.016, performance.now() * 0.001, { rigOffsetY: -0.015, instantSnap: true });
              pAct.wasInPose = true;
            }
          } else {
            pAct.mesh.root.position.set(bed.x, stand.y, bed.z);
            pAct.stationaryPose = null;
          }
          pAct.hospPostCareUntil = performance.now() * 0.001 + 60;
        }
        rewardClinicalCare(95, 24, 'Bedside Nursing Care');
        toast(rec.name + ' comfort restored and vitals charted! (+₡95)');
      },
    });
  }

  // 4. Emergency Code Blue Resuscitation (AMBU Bag + Chest Compressions + Twin-Paddle Defib)
  function runCodeBlueSequence(patientId) {
    const rec = ensurePatientRecord(patientId || 'patient-ward-1');
    if (!rec) return false;
    const pAct = getActor(rec.id);
    const nurseAct = findNearestHospitalNpc(['nurse'], rec.floorKey, rec.examStand.x, rec.examStand.z);
    const stand = rec.examStand;
    const bed = rec.bedPos;
    const airX = bed.x;
    const airZ = bed.z - 2.08;

    return startSequence({
      title: 'CODE BLUE · Resuscitation',
      floorKey: rec.floorKey,
      playerStand: stand,
      partners: [
        pAct ? { actor: pAct, x: bed.x, y: bed.y, z: bed.z, yaw: 0, pose: 'bed_pain', rigOffsetY: -0.015 } : null,
        nurseAct ? { actor: nurseAct, x: airX, y: stand.y, z: airZ, yaw: 0, pose: 'ambu_bag' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/3 · High-Quality Chest Compressions & BVM Airway',
          playerPose: 'cpr_resus',
          dur: 3.4,
          toast: 'Code Blue active! Performing 30:2 compressions while Nurse manages AMBU airway...',
        },
        {
          label: '2/3 · Defibrillator Charging — "Stand Clear!"',
          playerPose: 'defib_shock',
          dur: 3.2,
          toast: 'Charging 200J Biphasic AED... CLEAR! Delivering synchronized shock!',
        },
        {
          label: '3/3 · ROSC Achieved · Stabilizing Telemetry',
          playerPose: 'auscultate',
          dur: 2.6,
          partnerStates: [
            pAct ? { id: rec.id, pose: 'sleep', rigOffsetY: -0.015 } : null,
            nurseAct ? { id: nurseAct.id, pose: 'bp_check' } : null,
          ].filter(Boolean),
        },
      ],
      onComplete: function () {
        rec.hr = 76;
        rec.bp = '116/74';
        rec.spo2 = 98;
        rec.status = 'ROSC · Stabilized';
        if (pAct) {
          pAct.stationaryPose = 'sleep';
          pAct.rigOffsetY = -0.015;
        }
        rewardClinicalCare(220, 50, 'Code Blue Resuscitation');
        toast('Return of Spontaneous Circulation! ' + rec.name + ' stabilized (HR 76, SpO2 98%) (+₡220)');
      },
    });
  }

  // 5. Multi-Character Surgical Team Procedure (4F OR-3 or GF Trauma OR)
  function runSurgicalProcedure(suiteKey) {
    const isOr3 = suiteKey !== 'gf_or';
    const floorKey = isOr3 ? '4F' : 'GF';
    const stand = isOr3 ? { x: 76.55, y: 11.52, z: -84.45, yaw: Math.PI * 0.5 } : { x: 65.55, y: 0.12, z: -77.4, yaw: Math.PI * 0.5 };
    const scrubPos = isOr3 ? { x: 78.35, y: 11.52, z: -84.45, yaw: -Math.PI * 0.5 } : { x: 67.35, y: 0.12, z: -77.4, yaw: -Math.PI * 0.5 };
    const anesthPos = isOr3 ? { x: 77.5, y: 11.52, z: -85.65, yaw: 0 } : { x: 66.5, y: 0.12, z: -78.55, yaw: 0 };

    const pat = getActor(isOr3 ? 'patient-4f-or3' : 'patient-or-table');
    const scrub = getActor(isOr3 ? 'nurse-4f-scrub' : 'nurse-amelie');
    const anesth = getActor(isOr3 ? 'surgeon-4f-cardiac' : 'anesth-laurent');

    // Auto-equip surgical PPE if player is not already scrubbed in
    if (ctx && ctx.playerCtrl && typeof ctx.playerCtrl.getWorkUniform === 'function' && ctx.playerCtrl.getWorkUniform() !== 'surgeon') {
      ctx.playerCtrl.setWorkUniform('surgeon');
      toast('Scrubbed into full sterile surgical PPE!');
    }

    return startSequence({
      title: isOr3 ? '4F OR-3 · Cardiovascular Team Surgery' : 'GF Trauma OR · Emergency Repair',
      floorKey: floorKey,
      playerStand: stand,
      partners: [
        pat ? { actor: pat, x: isOr3 ? 77.5 : 66.5, y: isOr3 ? 12.47 : 1.07, z: isOr3 ? -84.38 : -77.4, yaw: 0, pose: 'surgery_supine', rigOffsetY: -0.01 } : null,
        scrub ? { actor: scrub, x: scrubPos.x, y: scrubPos.y, z: scrubPos.z, yaw: scrubPos.yaw, pose: 'surg_pass' } : null,
        anesth ? { actor: anesth, x: anesthPos.x, y: anesthPos.y, z: anesthPos.z, yaw: anesthPos.yaw, pose: 'work_station' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/3 · Surgical Time-Out & Dorsal Hand IV Anesthesia',
          playerPose: 'work_station',
          dur: 2.3,
          toast: 'WHO Surgical Time-Out verified across Surgeon, Scrub Nurse & Anesthesia.',
        },
        {
          label: '2/3 · Micro-Surgical Incision & Instrument Pass',
          playerPose: 'operate_surgery',
          dur: 3.6,
          partnerStates: scrub ? [{ id: scrub.id, pose: 'surg_pass' }] : [],
        },
        {
          label: '3/3 · Suturing, Telemetry Sweep & PACU Sign-Off',
          playerPose: 'work_operate',
          dur: 2.6,
          partnerStates: scrub ? [{ id: scrub.id, pose: 'work_station' }] : [],
        },
      ],
      onComplete: function () {
        rewardClinicalCare(260, 55, isOr3 ? '4F OR-3 Valve Surgery' : 'GF Trauma Surgery');
        toast('Operation completed cleanly with zero complications! (+₡260)');
      },
    });
  }

  // 6. Maternity, Labour, Delivery, Prenatal Ultrasound & Newborn Care (9F)
  function runMaternitySequence(mode) {
    if (mode === 'prenatal') {
      const prePat = getActor('patient-9f-prenatal') || getActor('patient-9f-mother');
      const recPre = ensurePatientRecord(prePat ? prePat.id : 'patient-9f-prenatal', prePat);
      return startSequence({
        title: '9F Prenatal Clinic · Ultrasound Scan',
        floorKey: '9F',
        playerStand: { x: 83.4, y: 30.52, z: -64.8, yaw: Math.PI * 0.5 },
        partners: prePat ? [{ actor: prePat, x: 84.5, y: 30.52, z: -64.8, yaw: -Math.PI * 0.5, pose: 'pregnant_hold' }] : [],
        steps: [
          { label: '1/2 · Checking Maternal Vitals & Fetal Heartbeat', playerPose: 'bp_check', dur: 2.4, toast: 'Checking fetal heart tone (144 bpm) & blood pressure...' },
          { label: '2/2 · 36-Week Curvilinear Prenatal Ultrasound', playerPose: 'ultrasound_scan', dur: 3.0, partnerStates: prePat ? [{ id: prePat.id, pose: 'relieved' }] : [] },
        ],
        onComplete: function () {
          if (recPre) recPre.status = 'Prenatal Cleared · Healthy Baby';
          rewardClinicalCare(155, 34, '9F Prenatal Ultrasound');
          toast('Prenatal ultrasound healthy! Estimated fetal growth right on track! (+₡155)');
        },
      });
    }

    const rec = ensurePatientRecord('patient-9f-labour') || ensurePatientRecord('patient-9f-mother');
    const mum = getActor('patient-9f-labour') || getActor('patient-9f-mother');
    const midwife = getActor('midwife-9f-obgyn');
    const isFeed = mode === 'feed_baby' || mode === 'newborn';

    if (isFeed) {
      return startSequence({
        title: '9F Newborn Nursery · Skin-to-Skin & Bottle Feed',
        floorKey: '9F',
        playerStand: { x: 99.6, y: 30.52, z: -67.5, yaw: Math.PI * 0.5 },
        partners: midwife ? [{ actor: midwife, x: 98.4, y: 30.52, z: -66.0, yaw: Math.PI, pose: 'tend_baby' }] : [],
        steps: [
          {
            label: '1/3 · APGAR Score & Radiant Warmer Check',
            playerPose: 'tend_baby',
            dur: 2.8,
            toast: 'APGAR 9/10! Newborn reflexes strong and temperature 36.9°C.',
          },
          {
            label: '2/3 · Warm Nursery Milk Bottle Feeding',
            playerPose: 'feed_baby',
            dur: 3.8,
            toast: 'Feeding newborn gently while cradling head & swaddle...',
          },
          {
            label: '3/3 · Swaddle & Rocking Sooth',
            playerPose: 'lift_baby',
            dur: 2.6,
          },
        ],
        onComplete: function () {
          rewardClinicalCare(165, 36, '9F Newborn Nursery Care');
          toast('Newborn fed, swaddled & resting peacefully in 9F Nursery! (+₡165)');
        },
      });
    }

    return startSequence({
      title: '9F LDR Suite · Active Labour, Delivery & Newborn Care',
      floorKey: '9F',
      playerStand: { x: 68.55, y: 30.52, z: -66.25, yaw: -Math.PI * 0.5 },
      partners: [
        mum ? { actor: mum, x: 67.5, y: 31.47, z: -66.25, yaw: 0, pose: 'labor_breathe', rigOffsetY: -0.012 } : null,
        midwife ? { actor: midwife, x: 66.35, y: 30.52, z: -66.25, yaw: Math.PI * 0.5, pose: 'labor_coach' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/4 · Curvilinear Fetal Doppler & CTG Telemetry',
          playerPose: 'ultrasound_scan',
          dur: 2.6,
          toast: 'Fetal heart tone reassuring at 142 BPM — mother Ji-eun transitioning!',
        },
        {
          label: '2/4 · Coached Contraction Push & Breathing Support',
          playerPose: 'labor_coach',
          dur: 2.8,
          partnerStates: mum ? [{ id: mum.id, pose: 'labor_push', rigOffsetY: -0.012 }] : [],
        },
        {
          label: '3/4 · Coordinated Safe Delivery',
          playerPose: 'deliver_baby',
          dur: 3.0,
          partnerStates: [
            mum ? { id: mum.id, pose: 'sleep', rigOffsetY: -0.012 } : null,
            midwife ? { id: midwife.id, pose: 'tend_baby' } : null,
          ].filter(Boolean),
        },
        {
          label: '4/4 · Skin-to-Skin Cradle & First Feed',
          playerPose: 'feed_baby',
          dur: 3.2,
          toast: 'Welcome to the world! Healthy newborn delivered in 9F LDR Suite.',
        },
      ],
      onComplete: function () {
        if (rec) rec.status = 'Healthy Delivery Complete';
        if (mum) {
          mum.stationaryPose = 'sleep';
          mum.rigOffsetY = -0.012;
        }
        rewardClinicalCare(240, 48, '9F Safe Delivery & Newborn Care');
        toast('Mother & newborn healthy and resting together! (+₡240)');
      },
    });
  }

  // 7. ICU Patient Monitoring & Bedside Procedures (5F)
  function runIcuProcedure() {
    const rec = ensurePatientRecord('patient-5f-icu');
    const icuPat = getActor('patient-5f-icu');
    const icuNurse = getActor('nurse-5f-icu');

    return startSequence({
      title: '5F Critical Care · ICU Ventilator & Titration',
      floorKey: '5F',
      playerStand: { x: 67.95, y: 15.32, z: -65.4, yaw: -Math.PI * 0.5 },
      partners: [
        icuPat ? { actor: icuPat, x: 66.8, y: 15.92, z: -65.4, yaw: 0, pose: 'sleep', rigOffsetY: -0.015 } : null,
        icuNurse ? { actor: icuNurse, x: 68.4, y: 15.32, z: -67.0, yaw: -0.4, pose: 'work_station' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/3 · Telemetry & Arterial Line Audit',
          playerPose: 'lab_microscope',
          dur: 2.6,
          toast: 'Checking 5F ventilator PEEP, FiO2 & central venous waveform...',
        },
        {
          label: '2/3 · Central-Line IV Vasopressor & Antibiotic Titration',
          playerPose: 'iv_hang',
          dur: 2.6,
        },
        {
          label: '3/3 · Chest Physiotherapy & Lung Auscultation',
          playerPose: 'auscultate',
          dur: 2.6,
        },
      ],
      onComplete: function () {
        if (rec) { rec.spo2 = 99; rec.status = 'Weaning Ready'; }
        rewardClinicalCare(170, 38, '5F ICU Critical Care');
        toast('ICU telemetry optimal — Patient Tae-oh ready for step-down! (+₡170)');
      },
    });
  }

  // 8. Diagnostic Testing, Imaging & Laboratory (3F & 2F)
  function runDiagnosticLab(mode) {
    if (mode === 'blood_draw') {
      const rec = ensurePatientRecord('patient-2f-wait');
      const pat = getActor('patient-2f-wait');
      return startSequence({
        title: '2F Phlebotomy · Venipuncture Blood Draw',
        floorKey: '2F',
        playerStand: { x: 75.38, y: 3.92, z: -68.38, yaw: -Math.PI * 0.5 },
        partners: pat ? [{ actor: pat, x: 74.6, y: 3.92, z: -68.2, yaw: Math.PI * 0.5, pose: 'present_arm_shot' }] : [],
        steps: [
          { label: '1/2 · Tourniquet & Antecubital Venipuncture', playerPose: 'blood_draw', dur: 3.0, toast: 'Collecting EDTA & Chem-7 tubes cleanly...' },
          { label: '2/2 · Dispatch Specimen Up Pneumatic Chute to 3F Lab', playerPose: 'work_station', dur: 2.0, partnerStates: pat ? [{ id: pat.id, pose: 'relieved' }] : [] },
        ],
        onComplete: function () {
          if (rec) rec.status = 'Labs Sent to 3F';
          rewardClinicalCare(95, 22, 'Phlebotomy Blood Draw');
          toast('Blood panel safely dispatched to 3F Pathology! (+₡95)');
        },
      });
    }
    if (mode === 'pcr_lab') {
      const patho = getActor('path-3f-lab');
      return startSequence({
        title: '3F Pathology · PCR Centrifuge & Slide Microscopy',
        floorKey: '3F',
        playerStand: { x: 80.5, y: 7.72, z: -83.6, yaw: Math.PI },
        partners: patho ? [{ actor: patho, x: 82.0, y: 7.72, z: -83.6, yaw: Math.PI, pose: 'work_operate' }] : [],
        steps: [
          { label: '1/2 · Spinning PCR Assay Tubes', playerPose: 'work_operate', dur: 2.5, toast: 'Balancing rotor & running high-speed PCR thermal cycle...' },
          { label: '2/2 · Haematology Slide Microscopy & Sign-Off', playerPose: 'lab_microscope', dur: 3.0 },
        ],
        onComplete: function () {
          rewardClinicalCare(130, 30, '3F Pathology & PCR');
          toast('Pathology slides verified & PACS lab report uploaded! (+₡130)');
        },
      });
    }
    // 3F 3.0T MRI Acquisition
    const mriTech = getActor('tech-3f-mri');
    return startSequence({
      title: '3F 3.0T MRI · Diagnostic Neuro Scan',
      floorKey: '3F',
      playerStand: { x: 71.2, y: 7.72, z: -68.2, yaw: 0 },
      partners: mriTech ? [{ actor: mriTech, x: 72.4, y: 7.72, z: -68.2, yaw: 0, pose: 'work_station' }] : [],
      steps: [
        { label: '1/2 · Shielded Console Sequence & Contrast Ready', playerPose: 'work_station', dur: 2.5, toast: 'Running T1/T2-FLAIR & MRA sequences at 3.0 Tesla...' },
        { label: '2/2 · PACS Multi-Planar Review', playerPose: 'lab_microscope', dur: 2.6 },
      ],
      onComplete: function () {
        rewardClinicalCare(155, 34, '3F 3.0T MRI Acquisition');
        toast('High-resolution 3.0T MRI study cleared & sent to Neurology! (+₡155)');
      },
    });
  }

  // 9. Pharmacy & Prescription Fulfillment (GF Main Pharmacy)
  function runPharmacyDispense(patientId) {
    const rec = ensurePatientRecord(patientId || 'patient-er-wait');
    const pharm = getActor('pharmacist-jin');
    const pharmPos = pharm && pharm.mesh ? { x: pharm.mesh.root.position.x, y: 0.12, z: pharm.mesh.root.position.z } : { x: 95.8, y: 0.12, z: -82.4 };
    const stand = { x: pharmPos.x, y: 0.12, z: pharmPos.z + 1.35, yaw: Math.PI };

    return startSequence({
      title: 'GF Main Pharmacy · Prescription Dispensing',
      floorKey: 'GF',
      playerStand: stand,
      partners: pharm ? [{ actor: pharm, x: pharmPos.x, y: 0.12, z: pharmPos.z, yaw: 0, pose: 'rx_dispense' }] : [],
      steps: [
        { label: '1/3 · Verifying Physician E-Prescription', playerPose: 'work_station', dur: 2.2, toast: 'Checking dosage & allergies for ' + (rec ? rec.rxOrder : 'Outpatient Rx') + '...' },
        { label: '2/3 · Compounding & Counting Medication', playerPose: 'rx_dispense', dur: 2.5 },
        { label: '3/3 · Counselling & Handoff (Rx Bag Equipped)', playerPose: 'converse', dur: 2.2 },
      ],
      onComplete: function () {
        if (ctx && ctx.playerCtrl && typeof ctx.playerCtrl.setCarriedItem === 'function') {
          ctx.playerCtrl.setCarriedItem({ prop: 'pharmacyBag', label: 'Rx: ' + (rec ? rec.rxOrder : 'Prescription') });
        }
        if (rec) rec.status = 'Rx Dispensed';
        rewardClinicalCare(85, 22, 'Pharmacy Rx Fulfillment');
        toast('Prescription bag dispensed! Carry it to patient or discharge desk (+₡85)');
      },
    });
  }

  // 10. Physiotherapy & Rehabilitation (B8 Rehab Parallel Bars & Seated ROM)
  function runPhysioSession(kind) {
    const rec = ensurePatientRecord('patient-8f-rehab');
    const pat = getActor('patient-8f-rehab');
    const isRom = kind === 'rom';

    if (isRom) {
      return startSequence({
        title: 'B8 Rehab · Seated Knee & Mobility ROM',
        floorKey: 'CAMPUS',
        playerStand: { x: 93.4, y: 0.12, z: -117.6, yaw: Math.PI * 0.5 },
        partners: pat ? [{ actor: pat, x: 94.5, y: 0.12, z: -117.6, yaw: -Math.PI * 0.5, pose: 'seated_rom_rehab' }] : [],
        steps: [
          { label: '1/2 · Guided Quad Set & Knee Extension', playerPose: 'physio_assist', dur: 3.4, toast: 'Guiding controlled leg extension through full range of motion...' },
          { label: '2/2 · Balance & Strength Progress Logged', playerPose: 'bp_check', dur: 2.2, partnerStates: pat ? [{ id: pat.id, pose: 'relieved' }] : [] },
        ],
        onComplete: function () {
          if (rec) rec.status = 'Mobility Improved';
          rewardClinicalCare(135, 32, 'B8 Seated ROM Rehab');
          toast('Mobility milestones logged in B8 Rehab! (+₡135)');
        },
      });
    }

    return startSequence({
      title: 'B8 Rehab · Parallel-Bar Gait Training',
      floorKey: 'CAMPUS',
      playerStand: { x: 86.7, y: 0.12, z: -127.4, yaw: Math.PI * 0.5 },
      partners: pat ? [{ actor: pat, x: 87.9, y: 0.12, z: -127.4, yaw: 0, pose: 'physio_patient' }] : [],
      steps: [
        { label: '1/3 · Weight-Shift Grip Between Parallel Bars', playerPose: 'physio_assist', dur: 2.6, toast: 'Spotting patient balance smoothly along B8 parallel gait bars...' },
        { label: '2/3 · Coordinated Assisted Gait Strides', playerPose: 'physio_assist', dur: 3.4, partnerStates: pat ? [{ id: pat.id, z: -125.6 }] : [] },
        { label: '3/3 · Milestone Achieved & Encouragement', playerPose: 'converse', dur: 2.0, partnerStates: pat ? [{ id: pat.id, pose: 'relieved' }] : [] },
      ],
      onComplete: function () {
        if (rec) rec.status = 'Graduated Gait Bar';
        rewardClinicalCare(150, 35, 'B8 Parallel-Bar Physio');
        toast('Parallel-bar gait lap completed! (+₡150)');
      },
    });
  }

  // 14. Medical Student OSCE & CPR Manikin Simulation (B5 Sim Ward & 13F)
  function runManikinSimDrill() {
    const simSpot = ctx && ctx.castle && ctx.castle.spots ? ctx.castle.spots.sr_b5_sim_ward : null;
    const base = simSpot ? { x: simSpot.x + 1.0, y: simSpot.y || 0.12, z: simSpot.z + 1.8 } : { x: 118.0, y: 0.12, z: -121.0 };
    return startSequence({
      title: 'B5 / 13F Clinical Skills · CPR & Trauma Simulation',
      floorKey: 'CAMPUS',
      playerStand: { x: base.x, y: base.y, z: base.z, yaw: -Math.PI * 0.5 },
      steps: [
        { label: '1/3 · Scene Safety & Carotid Pulse Check', playerPose: 'auscultate', dur: 2.2, toast: 'Checking manikin responsiveness and airway patency...' },
        { label: '2/3 · Timed 110 BPM Chest Compression Drill', playerPose: 'manikin_cpr', dur: 3.4 },
        { label: '3/3 · AED Lead Placement & Faculty Debrief', playerPose: 'defib_shock', dur: 2.4 },
      ],
      onComplete: function () {
        rewardClinicalCare(110, 40, 'CPR Manikin Certification Drill');
        toast('OSCE Manikin Drill Passed (98% Compression Depth)! (+₡110, +40 XP)');
      },
    });
  }

  // =========================================================================
  // 11. FUNCTIONAL 3D ROLLING WHEELCHAIRS & ADMISSION / DISCHARGE
  // =========================================================================
  function buildWheelchairs() {
    if (!ctx || !ctx.scene || !window.CrownPlayer || typeof window.CrownPlayer.buildHospitalWheelchairMesh !== 'function') return;
    if (wheelchairs.length) return;

    WHEELCHAIR_SPAWNS.forEach(function (cfg) {
      const rig = window.CrownPlayer.buildHospitalWheelchairMesh({
        name: cfg.id,
        accentHex: cfg.accentHex,
      });
      if (!rig) return;
      rig.root.position.set(cfg.x, cfg.y, cfg.z);
      rig.root.rotation.y = cfg.yaw || 0;
      ctx.scene.add(rig.root);

      const wcObj = {
        id: cfg.id,
        label: cfg.label,
        floorKey: cfg.floorKey,
        homeX: cfg.x,
        homeY: cfg.y,
        homeZ: cfg.z,
        x: cfg.x,
        y: cfg.y,
        z: cfg.z,
        yaw: cfg.yaw || 0,
        group: rig.root,
        rearWheels: rig.rearWheels,
        frontWheels: rig.frontWheels,
        seatY: rig.seatY,
        pushDist: rig.pushDist,
        occupantNpc: null,
        spot: null,
      };
      wheelchairs.push(wcObj);
      registerWheelchairSpot(wcObj);
    });
  }

  function findWheelablePatientNear(x, y, z) {
    if (!ctx || !Array.isArray(ctx.actors)) return null;
    let best = null;
    let bestD = 18;
    for (let i = 0; i < ctx.actors.length; i++) {
      const a = ctx.actors[i];
      if (!a || !a.mesh || !a.mesh.root || !a.mesh.root.visible) continue;
      if (a.role !== 'patient' && !a.isCitizen && !a.isCompanion) continue;
      if (Math.abs(a.mesh.root.position.y - y) > 2.2) continue;
      const d = Math.hypot(a.mesh.root.position.x - x, a.mesh.root.position.z - z);
      if (d < bestD) {
        bestD = d;
        best = a;
      }
    }
    return best;
  }

  function boardWheelchair(wcObj, mode) {
    if (!wcObj || !ctx || !ctx.playerCtrl || typeof ctx.playerCtrl.enterWheelchair !== 'function') return false;
    if (seqState) cancelSequence(true);
    let occ = wcObj.occupantNpc || null;
    if (mode === 'push' && !occ) {
      occ = findWheelablePatientNear(wcObj.x, wcObj.y, wcObj.z);
      if (!occ) {
        toast('No patient or companion nearby — sitting in wheelchair instead!');
        mode = 'self';
      } else {
        wcObj.occupantNpc = occ;
        occ._prevStationaryPose = occ.stationaryPose;
        occ.hospChoreo = { active: true, lockedInWheelchair: true };
      }
    }
    activeWheelchair = wcObj;
    const res = ctx.playerCtrl.enterWheelchair(wcObj, {
      mode: mode,
      occupantNpc: occ,
      onExit: function (info) {
        activeWheelchair = null;
        if (info && info.occupantNpc) {
          const npc = info.occupantNpc;
          if (wcObj) wcObj.occupantNpc = npc; // Leave patient seated safely in parked wheelchair until discharged/transferred!
          toast((npc.name || 'Patient') + ' parked comfortably in wheelchair — tap Use / E to push or transfer!');
        }
      },
    });
    if (res) {
      toast(mode === 'push'
        ? ('Pushing ' + ((occ && occ.name) || 'patient') + ' in wheelchair! Guide gently to Clinic, Elevator or Discharge.')
        : 'Rolling in wheelchair! Use joystick/WASD to wheel across hospital corridors.');
    }
    return res;
  }

  function transferPatientOutOfWheelchair(wcObj, dischargeNow) {
    if (!wcObj || !wcObj.occupantNpc) {
      toast('No patient is currently seated in this wheelchair.');
      return false;
    }
    if (ctx && ctx.playerCtrl && ctx.playerCtrl.getTransport && ctx.playerCtrl.getTransport() && ctx.playerCtrl.getTransport().entity === wcObj) {
      ctx.playerCtrl.exitTransport();
    }
    const npc = wcObj.occupantNpc;
    wcObj.occupantNpc = null;
    npc.hospChoreo = null;
    npc.wasInPose = false;
    const wy = ctx.castle && typeof ctx.castle.groundHeightAt === 'function'
      ? ctx.castle.groundHeightAt(wcObj.x + 0.85, wcObj.z, wcObj.y)
      : wcObj.y;
    npc.mesh.root.position.set(wcObj.x + 0.85, wy, wcObj.z);
    if (dischargeNow) {
      const rec = ensurePatientRecord(npc.id);
      if (rec) rec.status = 'Discharged Home';
      npc.stationaryPose = 'relieved';
      npc.hospPostCareUntil = performance.now() * 0.001 + 25;
      rewardClinicalCare(160, 35, 'Patient Discharge');
      toast('Patient ' + npc.name + ' safely transferred & discharged with Rx summary! (+₡160)');
    } else {
      npc.stationaryPose = npc._prevStationaryPose || null;
      toast((npc.name || 'Patient') + ' transferred safely out of wheelchair!');
    }
    return true;
  }

  function findPatientInBed(bed) {
    if (!bed || !ctx || !Array.isArray(ctx.actors)) return null;
    for (let i = 0; i < ctx.actors.length; i++) {
      const a = ctx.actors[i];
      if (!a || !a.mesh || !a.mesh.root) continue;
      if (a.occupiesSpotId === bed.spotId && (a.stationaryPose === 'sleep' || a.stationaryPose === 'bed_pain' || a.stationaryPose === 'surgery_supine' || a.stationaryPose === 'labor_breathe' || a.stationaryPose === 'labor_push')) {
        return a;
      }
      const ap = a.mesh.root.position;
      if (Math.abs(ap.y - bed.y) < 1.2 && Math.hypot(ap.x - bed.x, ap.z - bed.z) < 1.25 && (a.stationaryPose === 'sleep' || a.stationaryPose === 'bed_pain' || a.stationaryPose === 'surgery_supine' || a.stationaryPose === 'labor_breathe')) {
        return a;
      }
    }
    return null;
  }

  function transferBedPatientToWheelchair(bedOrId) {
    const bed = typeof bedOrId === 'string'
      ? HOSPITAL_BEDS.find(function (b) { return b.id === bedOrId || b.spotId === bedOrId; })
      : bedOrId;
    if (!bed) return false;
    const occ = findPatientInBed(bed);
    if (!occ) {
      toast('No patient is resting on ' + bed.label + ' right now.');
      return false;
    }
    let bestWc = wheelchairs.find(function (w) { return !w.occupantNpc && Math.abs(w.y - bed.stand.y) < 2.2; })
      || wheelchairs[0];
    if (!bestWc) return false;
    if (bestWc.occupantNpc && bestWc.occupantNpc !== occ) {
      transferPatientOutOfWheelchair(bestWc, false);
    }
    // Teleport wheelchair smoothly beside bed & vacate bed cleanly
    bestWc.floorKey = bed.floorKey;
    bestWc.x = bed.stand.x + 0.15;
    bestWc.y = bed.stand.y;
    bestWc.z = bed.stand.z + 0.45;
    bestWc.yaw = bed.stand.yaw || 0;
    bestWc.group.visible = true;
    bestWc.group.position.set(bestWc.x, bestWc.y, bestWc.z);
    bestWc.group.rotation.y = bestWc.yaw;
    if (bestWc.spot) {
      bestWc.spot.x = bestWc.x;
      bestWc.spot.y = bestWc.y;
      bestWc.spot.z = bestWc.z;
    }
    occ.stationaryPose = null;
    occ.rigOffsetY = undefined;
    occ.ivArmOut = false;
    occ.occupiesSpotId = null;
    bestWc.occupantNpc = occ;
    occ.hospChoreo = { active: true, lockedInWheelchair: true };
    boardWheelchair(bestWc, 'push');
    rewardClinicalCare(55, 14, 'Bed to Wheelchair Transfer');
    toast((occ.name || 'Patient') + ' transferred from ' + bed.label + ' to wheelchair! (+₡55)');
    return true;
  }

  // Send a Nurse to GF Pharmacy or B1/Atrium Kitchen to visibly pick up & deliver a stocked Tray
  function dispatchNurseDelivery(kind, bedOrPatient) {
    if (!ctx || !ctx.royalCommands) return false;
    const isMeal = kind === 'meal';
    let destPos = null;
    let floorKey = getActiveFloorKey();
    let targetActor = null;
    if (bedOrPatient && bedOrPatient.stand) {
      destPos = Object.assign({}, bedOrPatient.stand);
      floorKey = bedOrPatient.floorKey || floorKey;
      targetActor = findPatientInBed(bedOrPatient);
    } else if (bedOrPatient && bedOrPatient.examStand) {
      destPos = Object.assign({}, bedOrPatient.examStand);
      floorKey = bedOrPatient.floorKey || floorKey;
      targetActor = getActor(bedOrPatient.id);
    }
    const nurseFn = isMeal ? ctx.royalCommands.sendNurseForMealTray : ctx.royalCommands.sendNurseForMedicalTray;
    if (typeof nurseFn !== 'function') return false;
    const nurse = nurseFn(null, {
      destPos: destPos,
      poseOnArrive: isMeal ? 'give_meds' : 'give_shot',
      reward: isMeal ? 95 : 110,
      onDelivered: function () {
        if (targetActor) {
          targetActor.hospPostCareUntil = performance.now() * 0.001 + 60;
          if (targetActor.stationaryPose === 'bed_pain') targetActor.stationaryPose = 'sleep';
        }
      },
    });
    return Boolean(nurse);
  }

  // Triage & Route Patient cleanly to Target Hospital Unit
  function triageRoutePatient(patientId, destKey) {
    const act = typeof patientId === 'string' ? getActor(patientId) : patientId;
    if (!act || !act.mesh || !act.mesh.root) {
      toast('Could not find patient to triage-route.');
      return false;
    }
    const routeBeds = {
      er: 'hospital_bed_4',
      obs: 'hospital_bed_2',
      or: 'sr_4f_surgery',
      pacu: 'sr_4f_pacu_1',
      icu: 'sr_5f_icu_bed_1',
      ward: 'sr_6F_bed',
      maternity: 'sr_9f_ldr_bed',
    };
    if (destKey === 'pharmacy') {
      return runOutpatientRxDischarge(act.id);
    }
    if (destKey === 'clinic2f') {
      const rec2 = ensurePatientRecord(act.id, act);
      act.isTalking = false;
      act.summon = null;
      act.hospChoreo = null;
      act.patrolR = 0;
      act.waypoints = null;
      act.hospitalFloor = '2F';
      act.homeX = 85.5;
      act.homeY = 3.92;
      act.homeZ = -70.6;
      act.stationaryPose = 'sit';
      act.stationaryYaw = 0;
      act.rigOffsetY = -0.45;
      act.mesh.root.position.set(85.5, 3.92, -70.6);
      act.mesh.root.rotation.y = 0;
      if (rec2) {
        rec2.floorKey = '2F';
        rec2.dept = '2F Cardiology Clinic';
        rec2.bedPos = { x: 85.5, y: 3.92, z: -70.6, yaw: 0 };
        rec2.examStand = { x: 85.5, y: 3.92, z: -69.6, yaw: Math.PI };
        rec2.status = 'Routed to 2F Clinic';
      }
      gotoHospitalFloor('2F', 85.5, -69.5, 3.92, Math.PI);
      rewardClinicalCare(70, 18, 'Triage Route to 2F Clinic');
      toast((act.name || 'Patient') + ' triaged and escorted to 2F Specialist Outpatient Clinic! (+₡70)');
      return true;
    }
    if (destKey === 'lab3f') {
      const rec3 = ensurePatientRecord(act.id, act);
      act.hospitalFloor = '3F';
      act.homeX = 71.2;
      act.homeY = 7.72;
      act.homeZ = -68.2;
      act.stationaryPose = 'converse';
      act.stationaryYaw = 0;
      act.rigOffsetY = undefined;
      act.mesh.root.position.set(71.2, 7.72, -68.2);
      if (rec3) {
        rec3.floorKey = '3F';
        rec3.dept = '3F MRI & Pathology Lab';
        rec3.status = 'Routed to 3F Diagnostics';
      }
      gotoHospitalFloor('3F', 71.2, -69.5, 7.72, 0);
      rewardClinicalCare(75, 18, 'Triage Route to 3F Diagnostics');
      toast((act.name || 'Patient') + ' triaged straight to 3F 3.0T MRI & Pathology Lab! (+₡75)');
      return true;
    }
    const targetBedId = routeBeds[destKey] || 'hospital_bed_2';
    const ok = admitPatientToBed(act, targetBedId);
    if (ok) {
      rewardClinicalCare(40, 12, 'Clinical Triage Routing');
    }
    return ok;
  }

  // Full End-to-End Emergency Journey:
  // Paramedic Stretcher -> ER Doctors Assemble -> 4F Emergency Surgery -> 4F PACU -> 6F Ward -> Rounds + Med & Meal Tray
  function runFullEmergencyJourney() {
    const erPat = getActor('patient-emergency');
    const drVance = getActor('er-doctor-vance');
    const drSeo = getActor('surgeon-4f-cardiac');
    const scrub = getActor('nurse-4f-scrub');
    const wardNurse = getActor('nurse-6f-charge');
    if (!erPat) return false;

    const pCtrl = ctx.playerCtrl;
    const pCur = pCtrl && pCtrl.actor ? pCtrl.actor.root.position : null;
    if (!pCur || getActiveFloorKey() !== 'GF') {
      gotoHospitalFloor('GF', 66.2, -69.8, 0.12, -Math.PI * 0.45);
    }

    return startSequence({
      title: 'Full Journey · ER -> Surgery -> PACU -> 6F Ward',
      floorKey: 'GF',
      playerStand: { x: 65.8, y: 0.12, z: -71.2, yaw: -Math.PI * 0.6 },
      partners: [
        { actor: erPat, x: 64.5, y: 0.72, z: -72.0, yaw: 0, pose: 'bed_pain', rigOffsetY: -0.015 },
        drVance ? { actor: drVance, x: 65.65, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5, pose: 'auscultate', prop: 'instrument' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/6 · Paramedic ER Arrival & Trauma Team Assembly',
          playerPose: 'work_examine',
          dur: 2.8,
          toast: 'Emergency arrival! ER Doctors assembling & prepping IV line in ER Bay 01...',
        },
        {
          label: '2/6 · Rushing to 4F Emergency Operating Theatre',
          playerPose: 'operate_surgery',
          playerPos: { x: 76.55, y: 11.52, z: -84.45, yaw: Math.PI * 0.5 },
          dur: 3.6,
          toast: 'Transferred to 4F OR-3! Operating under surgical boom lights...',
          partnerStates: [
            { id: erPat.id, pose: 'surgery_supine', x: 77.5, y: 12.47, z: -84.38, yaw: 0, rigOffsetY: -0.01 },
            drVance ? { id: drVance.id, pose: 'surg_pass', x: 78.35, y: 11.52, z: -84.45, yaw: -Math.PI * 0.5 } : null,
          ].filter(Boolean),
        },
        {
          label: '3/6 · 4F PACU Post-Op Recovery Room',
          playerPose: 'bp_check',
          playerPos: { x: 77.15, y: 11.52, z: -65.4, yaw: -Math.PI * 0.5 },
          dur: 2.8,
          toast: 'Surgery successful! Resting in 4F PACU Recovery Bay 01...',
          partnerStates: [
            { id: erPat.id, pose: 'sleep', x: 76.0, y: 12.12, z: -65.4, yaw: 0, rigOffsetY: -0.015 },
          ],
        },
        {
          label: '4/6 · Admitted to 6F Ward Bed & Surgeon Rounds',
          playerPose: 'auscultate',
          playerPos: { x: 67.65, y: 19.12, z: -65.65, yaw: -Math.PI * 0.5 },
          dur: 3.0,
          toast: 'Moved up to 6F Private Suite! Surgeon & Attending Doctor checking post-op incision...',
          partnerStates: [
            { id: erPat.id, pose: 'sleep', x: 66.5, y: 19.72, z: -65.7, yaw: 0, rigOffsetY: -0.015, ivArmOut: true },
            drVance ? { id: drVance.id, pose: 'work_station', x: 67.6, y: 19.12, z: -67.0, yaw: 0, prop: 'chart' } : null,
          ].filter(Boolean),
        },
        {
          label: '5/6 · Dorsal Hand IV Meds & Pharmacy Med Tray',
          playerPose: 'give_shot',
          targetSite: 'hand',
          playerPos: { x: 67.65, y: 19.12, z: -65.65, yaw: -Math.PI * 0.5 },
          dur: 3.0,
          toast: 'Administering Pharmacy IV tray antibiotics cleanly into dorsal hand catheter...',
        },
        {
          label: '6/6 · Hot Korean Hospital Meal Tray & Recovery',
          playerPose: 'give_meds',
          playerPos: { x: 67.65, y: 19.12, z: -65.65, yaw: -Math.PI * 0.5 },
          dur: 2.6,
          toast: 'Delivering warm Korean meal & oral recovery meds — Patient Mateo stabilized!',
          partnerStates: [
            { id: erPat.id, pose: 'sleep', x: 66.5, y: 19.72, z: -65.7, yaw: 0, rigOffsetY: -0.015, ivArmOut: false },
          ],
        },
      ],
      onComplete: function () {
        admitPatientToBed(erPat, 'sr_6F_bed');
        if (drSeo && ctx.royalCommands && typeof ctx.royalCommands.setActorPropVisible === 'function') {
          ctx.royalCommands.setActorPropVisible(drSeo, 'chart');
        }
        if (wardNurse && ctx.royalCommands && typeof ctx.royalCommands.sendNurseForMealTray === 'function') {
          ctx.royalCommands.sendNurseForMealTray(wardNurse, {
            pickupLoc: { x: 88.2, y: 19.12, z: -68.2, yaw: Math.PI, label: '6F Ward Pantry' },
            destPos: { x: 67.65, y: 19.12, z: -65.65, yaw: -Math.PI * 0.5 },
            poseOnArrive: 'give_meds',
            reward: 85,
          });
        }
        rewardClinicalCare(320, 70, 'End-to-End Emergency Care');
        toast('Full Emergency -> Surgery -> PACU -> 6F Ward Care Complete! (+₡320)');
      },
    });
  }

  // Outpatient Cough Exam -> Prescription -> Pharmacy Bag -> Discharged Home Walking Out
  function runOutpatientRxDischarge(patientId) {
    const targetId = patientId || 'patient-cough-rx';
    const pat = getActor(targetId) || getActor('patient-cough-rx') || getActor('patient-er-wait');
    const rec = ensurePatientRecord(pat ? pat.id : targetId, pat);
    const pharm = getActor('pharmacist-jin');
    if (!pat) return false;

    const stand = { x: 96.4, y: 0.12, z: -83.15, yaw: 0 };
    return startSequence({
      title: 'Outpatient Cough Rx & Pharmacy Discharge · ' + (rec ? rec.name : pat.name),
      floorKey: 'GF',
      playerStand: stand,
      partners: [
        { actor: pat, x: 96.4, y: 0.12, z: -84.2, yaw: Math.PI, pose: 'patient_cough' },
        pharm ? { actor: pharm, x: 96.5, y: 0.12, z: -86.6, yaw: 0, pose: 'rx_dispense', prop: 'pharmacyBag' } : null,
      ].filter(Boolean),
      steps: [
        {
          label: '1/3 · Listening to Lungs & Writing Cough Rx',
          playerPose: 'auscultate',
          dur: 2.5,
          toast: 'Auscultating lungs & signing cough syrup prescription for ' + (rec ? rec.name : pat.name) + '...',
        },
        {
          label: '2/3 · Pharmacist Dispensing Medicine Bag at Main Pharmacy',
          playerPose: 'rx_dispense',
          dur: 2.6,
          toast: 'Chief Pharmacist Dr. Jin packing cough syrup & oral meds into Pharmacy Rx bag...',
          partnerStates: [
            { id: pat.id, pose: 'relieved', prop: 'pharmacyBag' },
          ],
        },
        {
          label: '3/3 · Discharged Home Carrying Pharmacy Bag',
          playerPose: 'converse',
          dur: 2.0,
          partnerStates: [
            { id: pat.id, pose: 'relieved', prop: 'pharmacyBag' },
          ],
        },
      ],
      onComplete: function () {
        if (rec) rec.status = 'Discharged w/ Rx Bag';
        pat.patrolR = 0.8;
        pat.stationaryPose = null;
        pat.defaultCarryProp = 'pharmacyBag';
        pat.carriedItem = 'pharmacyBag';
        if (pat.mesh) pat.mesh.carriedItem = 'pharmacyBag';
        if (ctx && ctx.royalCommands && typeof ctx.royalCommands.setActorPropVisible === 'function') {
          ctx.royalCommands.setActorPropVisible(pat, 'pharmacyBag');
        }
        // Walk outpatient out through Atrium and South Avenue visibly carrying their Pharmacy Rx bag!
        pat.summon = {
          active: true,
          waypoints: [
            { x: 94.0, z: -80.4 },
            { x: 84.0, z: -76.5 },
            { x: 84.0, z: -61.0 },
            { x: 79.6, z: -54.0 },
          ],
          wpIdx: 0,
          targetX: 79.6,
          targetY: 0.12,
          targetZ: -28.0,
          pose: 'relieved',
          holdProp: 'pharmacyBag',
          carryProp: 'pharmacyBag',
          follow: false,
          timer: 32,
          arrived: false,
          firedArrive: false,
        };
        rewardClinicalCare(135, 30, 'Outpatient Cough Rx Discharge');
        toast((pat.name || 'Outpatient') + ' picked up their Rx bag at GF Pharmacy and is heading home cured! (+₡135)');
      },
    });
  }

  function registerWheelchairSpot(wcObj) {
    if (!ctx || !ctx.interactMgr || typeof ctx.interactMgr.upsertDynamicSpot !== 'function') return;
    wcObj.spot = {
      id: 'dyn_' + wcObj.id,
      title: wcObj.label + ' (Sit / Push / Bed Transfer)',
      x: wcObj.x,
      y: wcObj.y,
      z: wcObj.z,
      radius: 2.5,
      isDynamicEventSpot: true,
      prompt: wcObj.label + ' (Sit / Push / Transfer)',
      actions: [
        {
          id: wcObj.id + '_push',
          label: 'Wheel Nearest Patient / Companion',
          hint: 'Push patient smoothly along corridors and lifts',
          instant: true,
          onInstant: function () { boardWheelchair(wcObj, 'push'); },
        },
        {
          id: wcObj.id + '_self',
          label: 'Sit & Wheel Yourself',
          hint: 'Take a seat and roll using joystick or WASD',
          instant: true,
          onInstant: function () { boardWheelchair(wcObj, 'self'); },
        },
        {
          id: wcObj.id + '_bed',
          label: 'Move Seated Patient Into Hospital Bed',
          hint: 'Place patient comfortably into nearest open hospital bed',
          instant: true,
          onInstant: function () {
            if (!wcObj.occupantNpc) {
              toast('No patient is currently seated in this wheelchair.');
              return;
            }
            admitPatientToBed(wcObj.occupantNpc);
          },
        },
        {
          id: wcObj.id + '_transfer',
          label: 'Transfer Seated Patient / Discharge (+₡160)',
          hint: 'Safely assist patient out of wheelchair and discharge home',
          instant: true,
          onInstant: function () { transferPatientOutOfWheelchair(wcObj, true); },
        },
        {
          id: wcObj.id + '_reset',
          label: 'Return Wheelchair to Department Bay',
          hint: 'Park wheelchair neatly back in its bay',
          instant: true,
          onInstant: function () {
            if (wcObj.occupantNpc) transferPatientOutOfWheelchair(wcObj, false);
            wcObj.x = wcObj.homeX;
            wcObj.y = wcObj.homeY;
            wcObj.z = wcObj.homeZ;
            wcObj.group.position.set(wcObj.homeX, wcObj.homeY, wcObj.homeZ);
            wcObj.spot.x = wcObj.homeX;
            wcObj.spot.y = wcObj.homeY;
            wcObj.spot.z = wcObj.homeZ;
            toast(wcObj.label + ' returned to bay.');
          },
        },
      ],
    };
    ctx.interactMgr.upsertDynamicSpot(wcObj.spot);
  }

  // Decorate EVERY clicked hospital bed, OR table, ICU bay, LDR suite or nursery crib with interactive clinical care & Wheelchair <-> Bed transfers
  function decorateSpotActions(item, existingList) {
    const list = Array.isArray(existingList) ? existingList.slice() : [];
    if (!item || !item.id) return list;
    const idStr = String(item.id);
    const bed = HOSPITAL_BEDS.find(function (b) { return b.spotId === idStr || b.id === idStr; });
    const isHospitalBedSpot = Boolean(bed) || /^(hospital_bed_|hospital_exam|sr_4f_pacu|sr_4f_or_|sr_4f_surgery|sr_5f_icu|sr_6F_bed|sr_7F_bed|sr_8F_bed|sr_9f_ldr|sr_9f_postpartum|sr_9f_nursery|sr_14f_presidential)/.test(idStr);
    if (!isHospitalBedSpot) return list;
    if (list.some(function (a) { return a && a._hospClinicalDecorated; })) return list;

    const effBed = bed || {
      id: idStr,
      spotId: idStr,
      floorKey: getActiveFloorKey(),
      label: item.title || 'Hospital Bed',
      x: item.x || 0,
      y: (item.y || 0) + 0.60,
      z: item.z || 0,
      yaw: 0,
      rigOffsetY: /or_|surgery|ldr/.test(idStr) ? -0.01 : -0.015,
      stand: { x: (item.x || 0) + 1.05, y: item.y || getActiveFloorKey() === 'GF' ? 0.12 : (item.y || 0), z: item.z || 0, yaw: -Math.PI * 0.5 },
      vacate: { x: (item.x || 0) + 1.25, y: item.y || 0, z: (item.z || 0) + 0.6, yaw: 0 },
    };

    const extra = [];
    const occ = findPatientInBed(effBed);
    const pTrans = ctx && ctx.playerCtrl && ctx.playerCtrl.getTransport ? ctx.playerCtrl.getTransport() : null;
    const pushingWc = (pTrans && pTrans.kind === 'wheelchair' && pTrans.occupantNpc) ? pTrans : null;
    const parkedWcWithPatient = wheelchairs.find(function (w) {
      return w.occupantNpc && Math.abs(w.y - effBed.stand.y) < 2.2 && Math.hypot(w.x - effBed.x, w.z - effBed.z) < 8.5;
    });

    if (pushingWc) {
      extra.push({
        id: idStr + '_wc_to_bed',
        label: 'Move ' + (pushingWc.occupantNpc.name || 'Wheelchair Patient') + ' Into This Bed',
        hint: 'Transfer patient gently from wheelchair onto mattress',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { admitPatientToBed(pushingWc.occupantNpc, effBed.id); },
      });
    } else if (parkedWcWithPatient) {
      extra.push({
        id: idStr + '_parked_wc_to_bed',
        label: 'Transfer ' + (parkedWcWithPatient.occupantNpc.name || 'Wheelchair Patient') + ' Into Bed',
        hint: 'Move nearby wheelchair patient smoothly into this bed',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { admitPatientToBed(parkedWcWithPatient.occupantNpc, effBed.id); },
      });
    }

    if (occ) {
      extra.push({
        id: idStr + '_bed_to_wc',
        label: 'Transfer ' + (occ.name || 'Patient') + ' -> Wheelchair & Push (+₡55)',
        hint: 'Lift patient safely from bed into transport wheelchair',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { transferBedPatientToWheelchair(effBed); },
      });
      extra.push({
        id: idStr + '_shot_hand',
        label: 'Give Dorsal Hand / IV Injection to ' + (occ.name || 'Patient'),
        hint: 'Targeted hand catheter injection with synchronized arm alignment (+₡105)',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { runTargetedInjection(occ, 'hand', effBed); },
      });
      extra.push({
        id: idStr + '_shot_arm',
        label: 'Give Deltoid Arm Shot to ' + (occ.name || 'Patient'),
        hint: 'Targeted upper-arm injection (+₡105)',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { runTargetedInjection(occ, 'arm', effBed); },
      });
      extra.push({
        id: idStr + '_nurse_med_tray',
        label: 'Send Nurse to Pharmacy for Injection & Med Tray',
        hint: 'Nurse walks to Pharmacy, picks up stocked tray & brings it bedside',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { dispatchNurseDelivery('med', effBed); },
      });
      extra.push({
        id: idStr + '_nurse_meal_tray',
        label: 'Bring Korean Sikpan Meal Tray to ' + (occ.name || 'Patient'),
        hint: 'Nurse carries real Korean meal tray straight to patient bedside',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { dispatchNurseDelivery('meal', effBed); },
      });
    } else if (!/nursery/.test(idStr)) {
      const waitNear = findWheelablePatientNear(effBed.x, effBed.stand.y, effBed.z)
        || getActor('patient-er-wait')
        || getActor('patient-er-pain')
        || getActor('patient-cough-rx');
      if (waitNear) {
        extra.push({
          id: idStr + '_admit_nearest',
          label: 'Put ' + (waitNear.name || 'Nearest Patient') + ' Into This Bed',
          hint: 'Admit & tuck patient flush onto mattress (+₡45)',
          _hospClinicalDecorated: true,
          instant: true,
          onInstant: function () { admitPatientToBed(waitNear, effBed.id); },
        });
      }
    }

    if (/ldr|postpartum|nursery/.test(idStr)) {
      extra.push({
        id: idStr + '_maternity_run',
        label: /nursery/.test(idStr) ? '9F Newborn APGAR & Milk Feed Sequence' : 'Assist Active Labour & Delivery on 9F',
        hint: 'Full multi-character maternity & nursery care',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { runMaternitySequence(/nursery/.test(idStr) ? 'feed_baby' : 'delivery'); },
      });
    }
    if (/or_|surgery/.test(idStr)) {
      extra.push({
        id: idStr + '_surg_team',
        label: 'Lead Live Surgical Team Operation (+₡260)',
        hint: 'Coordinated surgeon, scrub nurse & draped OR table procedure',
        _hospClinicalDecorated: true,
        instant: true,
        onInstant: function () { runSurgicalProcedure(idStr === 'hospital_exam' ? 'gf_or' : '4f_or3'); },
      });
    }

    return extra.concat(list);
  }

  // Register concise hospital interactive clinical spots on GF, 5F, 9F, B8, B5
  function registerClinicalSpots() {
    if (!ctx || !ctx.interactMgr || typeof ctx.interactMgr.upsertDynamicSpot !== 'function') return;
    const clinicalSpots = [
      {
        id: 'dyn_hosp_gf_er_care',
        floorKey: 'GF',
        x: 65.5, y: 0.12, z: -65.4, radius: 2.6,
        prompt: 'ER Trauma Bay 01 · Examine / Code Blue',
        actions: [
          { id: 'er1_exam', label: 'Doctor Clinical Exam (+₡120)', run: function () { runDoctorExam('patient-ward-1'); } },
          { id: 'er1_nurse', label: 'Hang IV & Bedside Meds (+₡95)', run: function () { runNurseCare('patient-ward-1'); } },
          { id: 'er1_codeblue', label: 'CODE BLUE: CPR + AMBU + Defib (+₡220)', run: function () { runCodeBlueSequence('patient-ward-1'); } },
        ],
      },
      {
        id: 'dyn_hosp_gf_pharmacy',
        floorKey: 'GF',
        x: 95.8, y: 0.12, z: -81.0, radius: 2.6,
        prompt: 'GF Main Pharmacy · Dispense Rx Bag',
        actions: [
          { id: 'rx_disp', label: 'Verify & Dispense Rx Bag (+₡85)', run: function () { runPharmacyDispense('patient-er-wait'); } },
          { id: 'rx_rounds', label: 'Open Hospital Rounds & OSCE Tablet', run: function () { openHospitalPanel(); } },
        ],
      },
      {
        id: 'dyn_hosp_3f_lab',
        floorKey: '3F',
        x: 80.5, y: 7.72, z: -83.4, radius: 2.6,
        prompt: '3F Pathology Lab · PCR & Microscopy',
        actions: [
          { id: 'lab_pcr', label: 'Run PCR Centrifuge & Microscopy (+₡130)', run: function () { runDiagnosticLab('pcr_lab'); } },
          { id: 'lab_mri', label: 'Run 3.0T MRI Scan Sequence (+₡155)', run: function () { runDiagnosticLab('mri'); } },
        ],
      },
      {
        id: 'dyn_hosp_4f_or3',
        floorKey: '4F',
        x: 76.2, y: 11.52, z: -84.2, radius: 2.6,
        prompt: '4F OR-3 Hybrid Cardiovascular Theatre',
        actions: [
          { id: 'or3_team', label: 'Lead OR-3 Surgical Team Procedure (+₡260)', run: function () { runSurgicalProcedure('4f_or3'); } },
        ],
      },
      {
        id: 'dyn_hosp_5f_icu',
        floorKey: '5F',
        x: 68.1, y: 15.32, z: -65.4, radius: 2.6,
        prompt: '5F Critical Care · ICU Bedside Console',
        actions: [
          { id: 'icu_proc', label: 'ICU Ventilator & Titration Round (+₡170)', run: function () { runIcuProcedure(); } },
          { id: 'icu_codeblue', label: 'ICU Code Blue Resuscitation (+₡220)', run: function () { runCodeBlueSequence('patient-5f-icu'); } },
        ],
      },
      {
        id: 'dyn_hosp_9f_maternity',
        floorKey: '9F',
        x: 81.8, y: 30.52, z: -84.2, radius: 2.8,
        prompt: '9F Maternity & Nursery · Ultrasound / Delivery / Feed',
        actions: [
          { id: 'mat_deliv', label: 'Ultrasound, Coached Labour & Delivery (+₡240)', run: function () { runMaternitySequence('delivery'); } },
          { id: 'mat_feed', label: '9F Newborn APGAR & Bottle Feed (+₡165)', run: function () { runMaternitySequence('feed_baby'); } },
        ],
      },
      {
        id: 'dyn_hosp_b8_rehab',
        floorKey: 'CAMPUS',
        x: 87.6, y: 0.12, z: -127.4, radius: 3.0,
        prompt: 'B8 Rehab Clinic · Parallel-Bar Gait & ROM',
        actions: [
          { id: 'rehab_gait', label: 'Lead Parallel-Bar Gait Training (+₡150)', run: function () { runPhysioSession('gait'); } },
          { id: 'rehab_rom', label: 'Guide Seated Knee ROM Therapy (+₡135)', run: function () { runPhysioSession('rom'); } },
        ],
      },
    ];

    clinicalSpots.forEach(function (sp) {
      if (spotRegisteredIds[sp.id]) return;
      spotRegisteredIds[sp.id] = true;
      ctx.interactMgr.upsertDynamicSpot(sp);
    });
  }

  // =========================================================================
  // 12. AUTONOMOUS STAFF SCHEDULED BEHAVIOURS & SYMPTOM RECOVERY LOOP
  // =========================================================================
  function runAutonomousClinicalTick() {
    if (!ctx || !Array.isArray(ctx.actors) || seqState) return;
    const activeFloor = getActiveFloorKey();
    const nowSec = performance.now() * 0.001;

    // Subtle bedside autonomy on whichever floor player is inspecting
    if (activeFloor === 'GF') {
      const doc = getActor('er-doctor-vance');
      const pat = getActor('patient-er-wait');
      if (doc && pat && !doc.isTalking && !doc.summon && !pat.isTalking && !pat.hospChoreo && Math.random() < 0.45) {
        const pp = pat.mesh.root.position;
        if (Math.hypot(doc.mesh.root.position.x - pp.x, doc.mesh.root.position.z - pp.z) < 22) {
          doc.hospChoreo = {
            active: true,
            pose: ['auscultate', 'bp_check', 'otoscope_exam'][Math.floor(Math.random() * 3)],
            x: pp.x, y: 0.12, z: pp.z + 1.1,
            yaw: Math.PI,
            until: nowSec + 5.5,
          };
          pat.hospChoreo = {
            active: true,
            pose: (pat.hospPostCareUntil && nowSec < pat.hospPostCareUntil) ? 'relieved' : 'patient_cough',
            x: pp.x, y: 0.12, z: pp.z,
            yaw: 0,
            until: nowSec + 5.5,
          };
        }
      }
    } else if (activeFloor === '4F') {
      const scrub = getActor('nurse-4f-scrub');
      if (scrub && !scrub.isTalking && !scrub.hospChoreo) {
        scrub.hospChoreo = {
          active: true,
          pose: 'surg_pass',
          x: 78.40, y: 11.52, z: -84.45,
          yaw: -Math.PI * 0.5,
          until: nowSec + 7.5,
        };
      }
    } else if (activeFloor === '9F') {
      const mw = getActor('midwife-9f-obgyn');
      if (mw && !mw.isTalking && !mw.hospChoreo && Math.random() < 0.5) {
        mw.hospChoreo = {
          active: true,
          pose: 'feed_baby',
          x: 98.2, y: 30.52, z: -67.6,
          yaw: -Math.PI * 0.5,
          until: nowSec + 6.5,
        };
      }
    }
  }

  // Called once per frame from world.js main loop
  function update(dt, elapsedSec) {
    if (!initialized) return;

    // 1. Update wheelchair floor visibility when inside Building 1 vs Campus
    const activeFloor = getActiveFloorKey();
    for (let wi = 0; wi < wheelchairs.length; wi++) {
      const wc = wheelchairs[wi];
      if (!wc.group) continue;
      const isB1 = wc.x >= 60.5 && wc.x <= 107.5 && wc.z >= -92.5 && wc.z <= -59.5;
      const playerTransport = ctx.playerCtrl && ctx.playerCtrl.getTransport ? ctx.playerCtrl.getTransport() : null;
      const isPlayerOnThisWc = Boolean(playerTransport && playerTransport.kind === 'wheelchair' && playerTransport.entity === wc);
      if (isPlayerOnThisWc) {
        wc.group.visible = true;
      } else if (isB1) {
        wc.group.visible = (wc.floorKey === activeFloor || Math.abs(wc.y - (ctx.playerCtrl.actor.root.position.y || 0)) < 1.8);
      } else {
        wc.group.visible = true;
      }
      // Keep parked occupied wheelchair patient seated smoothly
      if (!isPlayerOnThisWc && wc.occupantNpc && wc.occupantNpc.mesh && wc.occupantNpc.mesh.root && wc.group.visible) {
        const occ = wc.occupantNpc;
        const sinY = Math.sin(wc.group.rotation.y);
        const cosY = Math.cos(wc.group.rotation.y);
        occ.mesh.root.position.set(wc.x + sinY * 0.03, wc.y + 0.04, wc.z + cosY * 0.03);
        occ.mesh.root.rotation.y = wc.group.rotation.y;
        if (window.CrownAnim) {
          const occLeg = occ.mesh.baseLeg || 0.94;
          window.CrownAnim.applyPose(occ.mesh, 'wheelchair_sit', dt, elapsedSec, { rigOffsetY: -occLeg * 0.56, wheelMoveWeight: 0 });
        }
      }
    }

    // 2. Step active clinical procedure sequence
    if (seqState) {
      seqState.elapsed += dt;
      seqState.stepElapsed += dt;
      const curStep = seqState.steps[seqState.stepIdx];
      if (curStep && seqState.stepElapsed >= (curStep.dur || 2.5)) {
        seqState.stepIdx += 1;
        seqState.stepElapsed = 0;
        if (seqState.stepIdx >= seqState.steps.length) {
          finishSequence();
        } else {
          applySequenceStep(seqState.stepIdx);
        }
      } else if (procDockFill && seqState) {
        const pct = Math.min(100, Math.round((seqState.elapsed / seqState.totalDur) * 100));
        procDockFill.style.width = pct + '%';
      }
    }

    // 3. Autonomous clinical staff cadence
    autoTimer -= dt;
    if (autoTimer <= 0) {
      autoTimer = 11.0;
      runAutonomousClinicalTick();
    }
  }

  // Called inside world.js NPC loop for any NPC with act.hospChoreo
  function stepActor(act, dt, elapsedSec) {
    if (!act || !act.hospChoreo || !act.hospChoreo.active || act.isTalking) return false;
    const ch = act.hospChoreo;
    const nowSec = performance.now() * 0.001;
    if (typeof ch.until === 'number' && nowSec > ch.until) {
      act.hospChoreo = null;
      act.carriedItem = act.defaultCarryProp || null;
      if (act.mesh) act.mesh.carriedItem = act.defaultCarryProp || null;
      if (ctx && typeof ctx.setActorPropVisible === 'function') {
        ctx.setActorPropVisible(act, act.defaultCarryProp || null);
      }
      return false;
    }
    if (ch.lockedInWheelchair) {
      // Positioned smoothly by wheelchair update above
      return true;
    }
    const rootObj = act.mesh && act.mesh.root;
    if (!rootObj) return false;
    if (typeof ch.x === 'number' && typeof ch.y === 'number' && typeof ch.z === 'number') {
      rootObj.position.set(ch.x, ch.y, ch.z);
    }
    if (typeof ch.yaw === 'number') {
      let diff = ((ch.yaw - rootObj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      rootObj.rotation.y += diff * Math.min(1, dt * 8.0);
    }
    if (ch.prop !== undefined) {
      act.carriedItem = ch.prop;
      if (act.mesh) act.mesh.carriedItem = ch.prop;
      if (ctx && ctx.royalCommands && typeof ctx.royalCommands.setActorPropVisible === 'function') {
        ctx.royalCommands.setActorPropVisible(act, ch.prop);
      }
    }
    if (window.CrownAnim && ch.pose) {
      window.CrownAnim.applyPose(act.mesh, ch.pose, dt, elapsedSec + (act.phase || 0), {
        rigOffsetY: ch.rigOffsetY,
        ivArmOut: ch.ivArmOut,
        targetSite: ch.targetSite,
      });
      act.wasInPose = true;
    }
    return true;
  }

  // =========================================================================
  // 13. CONTEXTUAL CLINICAL DIALOGUE INJECTION (world.js Conversation Modal)
  // =========================================================================
  function renderDialogueOptions(opts) {
    const act = opts && opts.actor;
    const makeBtn = opts && opts.makeBtn;
    const appendTurn = opts && opts.appendTurn;
    const refresh = opts && opts.refresh;
    const closeConv = opts && opts.closeConversation;
    if (!act || typeof makeBtn !== 'function') return;

    const isDocOrNurse = Boolean(act.isMedicalStaff || act.role === 'doctor' || act.role === 'er_doctor' || act.role === 'surgeon' || act.role === 'nurse');
    const isPatient = Boolean(act.role === 'patient' || /patient|new mum|resident jeong-hee|young harin|citizen ji-hoon|citizen min-ho|citizen claire/i.test(act.name || '') || act.id === 'patient-er-wait' || act.id === 'patient-er-pain');
    const isTraineeOrFaculty = Boolean(act.isUniversityFaculty || /intern|resident|dean|scientist/i.test(act.name || ''));
    const rec = ensurePatientRecord(act.id, act);

    if (isPatient) {
      makeBtn('Ask Symptoms & Medical History', 'friendly', function () {
        if (typeof appendTurn === 'function') {
          appendTurn('you', 'You', 'How are your symptoms feeling right now, and when did they start?');
          appendTurn('npc', act.name, rec
            ? ('Complaint: ' + rec.complaint + '. Vitals: HR ' + rec.hr + ', BP ' + rec.bp + ', SpO2 ' + rec.spo2 + '%.')
            : 'Thank you for checking on me! Feeling a bit sore today, though the Seoul Royal staff are wonderful.');
        }
        if (typeof refresh === 'function') refresh();
      });

      makeBtn('Put Patient in Hospital Bed', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        admitPatientToBed(act);
      });

      makeBtn('Examine Patient (Vitals + Stethoscope)', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        runDoctorExam(rec ? rec.id : act.id);
      });

      makeBtn('Give Injection in Arm (Deltoid)', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        runTargetedInjection(act.id, 'arm');
      });

      makeBtn('Give Injection in Dorsal Hand / IV', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        runTargetedInjection(act.id, 'hand');
      });

      makeBtn('Give Bedside Meds / IV Comfort', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        runNurseCare(rec ? rec.id : act.id);
      });

      makeBtn('Triage -> Send to Department (ER / OR / Ward / Rx)', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        openHospitalPanel('journeys');
      });

      makeBtn('Rx Discharge w/ Pharmacy Bag', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        runOutpatientRxDischarge(act.id);
      });

      makeBtn('Wheel Patient in Nearby Wheelchair', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        const pos = act.mesh && act.mesh.root ? act.mesh.root.position : { x: 86, y: 0.12, z: -64 };
        let bestWc = wheelchairs[0];
        let bestD = Infinity;
        for (let i = 0; i < wheelchairs.length; i++) {
          const w = wheelchairs[i];
          if (Math.abs(w.y - pos.y) > 2.2) continue;
          const d = Math.hypot(w.x - pos.x, w.z - pos.z);
          if (d < bestD) { bestD = d; bestWc = w; }
        }
        if (bestWc) {
          bestWc.occupantNpc = act;
          act.hospChoreo = { active: true, lockedInWheelchair: true };
          boardWheelchair(bestWc, 'push');
        }
      });
    } else if (isDocOrNurse) {
      makeBtn('Ask About Floor Patients & Rounds', 'friendly', function () {
        if (typeof appendTurn === 'function') {
          appendTurn('you', 'You', 'What is the latest clinical update on your unit right now?');
          appendTurn('npc', act.name, 'All monitors are live! Open Hospital Rounds anytime to dispatch med trays, meals, triage routing, surgeries, or outpatient discharges.');
        }
        if (typeof refresh === 'function') refresh();
      });

      makeBtn('Open Clinical Rounds & Journeys Tablet', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        openHospitalPanel();
      });

      if (act.role === 'nurse' || /pharmacist/i.test(act.id || '')) {
        makeBtn('Send Nurse to Pharmacy for Injection & Med Tray', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          dispatchNurseDelivery('med');
        });
        makeBtn('Send Nurse for Korean Sikpan Meal Tray', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          dispatchNurseDelivery('meal');
        });
        makeBtn('Hold Oral Medicine Cup & Water', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          if (window.CrownCommands && typeof window.CrownCommands.holdMedicineCup === 'function') {
            window.CrownCommands.holdMedicineCup();
          }
          toast('Holding Oral Medicine Cup & Water in hand!');
        });
      }

      if (/pharmacist/i.test(act.id || '') || /pharmacy/i.test(act.roleLabel || '')) {
        makeBtn('Dispense Cough Rx Bag & Discharge Outpatient (+₡135)', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          runOutpatientRxDischarge('patient-cough-rx');
        });
      }
      if (act.hospitalFloor === '9F' || /midwife/i.test(act.id || '')) {
        makeBtn('Assist 9F Labour & Delivery / Ultrasound', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          runMaternitySequence('delivery');
        });
      }
      if (act.hospitalFloor === '4F' || act.role === 'surgeon') {
        makeBtn('Join Surgical Team Procedure', 'activity', function () {
          if (typeof closeConv === 'function') closeConv();
          runSurgicalProcedure(act.hospitalFloor === 'GF' ? 'gf_or' : '4f_or3');
        });
      }
    }

    if (isTraineeOrFaculty) {
      makeBtn('Start Medical Student OSCE Exam', 'activity', function () {
        if (typeof closeConv === 'function') closeConv();
        openHospitalPanel('osce');
      });
    }
  }

  // =========================================================================
  // RESPONSIVE MOBILE-FIRST HOSPITAL ROUNDS & OSCE PANEL (Redmi 13 Pro Plus Safe)
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('crown-hosp-gp-styles')) return;
    const st = document.createElement('style');
    st.id = 'crown-hosp-gp-styles';
    st.textContent = [
      '#crown-hosp-proc-dock{position:fixed;top:calc(env(safe-area-inset-top,0px) + 54px);left:50%;transform:translateX(-50%);z-index:1100;width:min(92vw,390px);background:rgba(15,23,42,0.94);color:#f8fafc;border:1px solid rgba(56,189,248,0.45);border-radius:14px;padding:10px 12px;display:none;box-shadow:0 10px 28px rgba(0,0,0,0.45);font-family:system-ui,-apple-system,sans-serif}',
      '#crown-hosp-proc-dock.open{display:flex;align-items:center;gap:10px}',
      '.ch-dock-main{flex:1;min-width:0}',
      '.ch-dock-title{font-size:13px;font-weight:700;color:#e0f2fe;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.ch-dock-sub{font-size:11px;color:#cbd5e1;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.ch-dock-bar{height:5px;background:rgba(255,255,255,0.14);border-radius:99px;overflow:hidden;margin-top:6px}',
      '.ch-dock-fill{height:100%;width:0%;background:#38bdf8;transition:width 0.18s linear}',
      '.ch-dock-cancel{min-width:44px;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid rgba(248,113,113,0.5);background:rgba(185,28,28,0.85);color:#fff;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}',
      '#crown-hosp-modal-bg{position:fixed;inset:0;z-index:1250;background:rgba(8,14,24,0.82);display:none;align-items:flex-end;justify-content:center;padding:12px;box-sizing:border-box}',
      '#crown-hosp-modal-bg.open{display:flex}',
      '@media(min-width:600px){#crown-hosp-modal-bg{align-items:center}}',
      '.ch-modal{width:min(100%,520px);max-height:84vh;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.28);border-radius:18px;display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}',
      '.ch-modal-hd{padding:14px 16px;border-bottom:1px solid rgba(148,163,184,0.2);display:flex;align-items:center;justify-content:space-between;gap:8px}',
      '.ch-modal-title{font-size:16px;font-weight:700;color:#f8fafc;margin:0}',
      '.ch-close-btn{min-width:44px;min-height:44px;border-radius:10px;border:1px solid rgba(148,163,184,0.3);background:#1e293b;color:#f8fafc;font-size:16px;font-weight:700;cursor:pointer}',
      '.ch-tabs{display:flex;gap:6px;padding:10px 14px 8px;border-bottom:1px solid rgba(148,163,184,0.16);overflow-x:auto}',
      '.ch-tab{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.25);background:#1e293b;color:#cbd5e1;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}',
      '.ch-tab.active{background:#0284c7;color:#ffffff;border-color:#38bdf8}',
      '.ch-body{padding:12px 14px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:10px}',
      '.ch-card{background:#1e293b;border:1px solid rgba(148,163,184,0.2);border-radius:12px;padding:12px}',
      '.ch-card-hd{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}',
      '.ch-card-name{font-size:14px;font-weight:700;color:#f8fafc}',
      '.ch-card-meta{font-size:12px;color:#94a3b8;font-variant-numeric:tabular-nums;margin-top:2px}',
      '.ch-vitals{font-size:12px;color:#7dd3fc;font-variant-numeric:tabular-nums;margin-top:6px}',
      '.ch-btn-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
      '.ch-act-btn{min-height:44px;padding:8px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.4);background:#0f172a;color:#e0f2fe;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;flex:1 1 auto}',
      '.ch-act-btn.primary{background:#0284c7;color:#fff;border-color:#38bdf8}',
      '.ch-act-btn.alert{background:#991b1b;color:#fff;border-color:#f87171}',
    ].join('\n');
    document.head.appendChild(st);
  }

  function ensureUI() {
    injectStyles();
    if (!procDockEl) {
      procDockEl = document.createElement('div');
      procDockEl.id = 'crown-hosp-proc-dock';
      procDockEl.innerHTML =
        '<div class="ch-dock-main">' +
        '<div class="ch-dock-title" id="ch-dock-t"></div>' +
        '<div class="ch-dock-sub" id="ch-dock-s"></div>' +
        '<div class="ch-dock-bar"><div class="ch-dock-fill" id="ch-dock-f"></div></div>' +
        '</div>' +
        '<button type="button" class="ch-dock-cancel" id="ch-dock-x">Stop</button>';
      document.body.appendChild(procDockEl);
      procDockTitle = document.getElementById('ch-dock-t');
      procDockSub = document.getElementById('ch-dock-s');
      procDockFill = document.getElementById('ch-dock-f');
      document.getElementById('ch-dock-x').addEventListener('click', function () {
        cancelSequence(false);
        toast('Clinical procedure stopped.');
      });
    }

    if (!panelOverlay) {
      panelOverlay = document.createElement('div');
      panelOverlay.id = 'crown-hosp-modal-bg';
      panelOverlay.innerHTML =
        '<div class="ch-modal" role="dialog" aria-label="Seoul Royal Clinical Rounds">' +
        '<div class="ch-modal-hd">' +
        '<h3 class="ch-modal-title">Seoul Royal Clinical Rounds</h3>' +
        '<button type="button" class="ch-close-btn" id="ch-modal-close">✕</button>' +
        '</div>' +
        '<div class="ch-tabs" id="ch-modal-tabs"></div>' +
        '<div class="ch-body" id="ch-modal-body"></div>' +
        '</div>';
      document.body.appendChild(panelOverlay);
      document.getElementById('ch-modal-close').addEventListener('click', closeHospitalPanel);
      panelOverlay.addEventListener('click', function (ev) {
        if (ev.target === panelOverlay) closeHospitalPanel();
      });
    }
  }

  function updateProcDockUI() {
    if (!procDockEl) return;
    if (!seqState) {
      procDockEl.classList.remove('open');
      return;
    }
    const curStep = seqState.steps[seqState.stepIdx] || {};
    procDockTitle.textContent = seqState.title;
    procDockSub.textContent = curStep.label || 'In Progress';
    const pct = Math.min(100, Math.round((seqState.elapsed / Math.max(0.5, seqState.totalDur)) * 100));
    procDockFill.style.width = pct + '%';
    procDockEl.classList.add('open');
  }

  let currentModalTab = 'patients';
  let activeOsceState = { caseIdx: 0, stage: 0, score: 0, feedback: '' };

  function renderPanelBody() {
    if (!panelOverlay) return;
    const tabsEl = document.getElementById('ch-modal-tabs');
    const bodyEl = document.getElementById('ch-modal-body');
    tabsEl.innerHTML = '';
    bodyEl.innerHTML = '';

    const tabs = [
      { id: 'patients', label: 'Patients & Rounds' },
      { id: 'journeys', label: 'Scenarios & Triage' },
      { id: 'specialty', label: 'Specialty Ops' },
      { id: 'wheelchairs', label: 'Wheelchairs' },
      { id: 'osce', label: 'Med OSCE' },
    ];

    tabs.forEach(function (tb) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ch-tab' + (currentModalTab === tb.id ? ' active' : '');
      b.textContent = tb.label;
      b.addEventListener('click', function () {
        currentModalTab = tb.id;
        renderPanelBody();
      });
      tabsEl.appendChild(b);
    });

    if (currentModalTab === 'journeys') {
      const journeyList = [
        {
          title: 'Full Emergency Journey: ER -> 4F OR Surgery -> PACU -> 6F Ward + Rounds',
          sub: 'Paramedic arrival -> ER team assembly -> 4F OR-3 operation -> PACU -> 6F Suite -> Surgeon visit, IV hand shot & Korean meal tray (+₡320)',
          cls: 'alert',
          run: function () { runFullEmergencyJourney(); },
        },
        {
          title: 'Outpatient Cough Exam -> Pharmacy Rx Bag -> Discharge Home',
          sub: 'Examine coughing patient Min-a -> Pharmacist dispenses cough syrup bag -> Patient walks out carrying Rx bag (+₡135)',
          cls: 'primary',
          run: function () { runOutpatientRxDischarge('patient-cough-rx'); },
        },
        {
          title: 'Send Nurse to Pharmacy for Injection & Med Tray (Visible Carry)',
          sub: 'Nurse walks to GF Main Pharmacy counter, collects stocked stainless tray & delivers bedside (+₡110)',
          cls: '',
          run: function () { dispatchNurseDelivery('med'); },
        },
        {
          title: 'Send Dietary Nurse for Korean Sikpan Meal Tray',
          sub: 'Nurse picks up hot doenjang soup & bulgogi sikpan tray from Cafeteria/Kitchen for patients (+₡95)',
          cls: '',
          run: function () { dispatchNurseDelivery('meal'); },
        },
      ];
      journeyList.forEach(function (j) {
        const card = document.createElement('div');
        card.className = 'ch-card';
        card.innerHTML = '<div class="ch-card-name">' + j.title + '</div><div class="ch-card-meta">' + j.sub + '</div>';
        const row = document.createElement('div');
        row.className = 'ch-btn-row';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ch-act-btn' + (j.cls ? ' ' + j.cls : '');
        btn.textContent = 'Launch Scenario';
        btn.addEventListener('click', function () { closeHospitalPanel(); j.run(); });
        row.appendChild(btn);
        card.appendChild(row);
        bodyEl.appendChild(card);
      });

      // Triage Routing Card for Waiting Outpatients
      const triageTargets = [
        { id: 'patient-er-wait', label: 'Citizen Claire (Atrium Triage)' },
        { id: 'patient-er-pain', label: 'Patient So-hee (ER Pain Triage)' },
        { id: 'patient-cough-rx', label: 'Outpatient Min-a (Cough)' },
      ];
      triageTargets.forEach(function (t) {
        const tCard = document.createElement('div');
        tCard.className = 'ch-card';
        tCard.innerHTML = '<div class="ch-card-name">Triage Route: ' + t.label + '</div><div class="ch-card-meta">Send patient directly to the next clinical department after triage</div>';
        const tRow = document.createElement('div');
        tRow.className = 'ch-btn-row';
        [
          { k: 'er', n: 'GF ER Bay' },
          { k: 'clinic2f', n: '2F Clinic' },
          { k: 'lab3f', n: '3F MRI/Lab' },
          { k: 'or', n: '4F OR' },
          { k: 'ward', n: '6F Ward' },
          { k: 'pharmacy', n: 'Pharmacy Rx' },
        ].forEach(function (dest) {
          const db = document.createElement('button');
          db.type = 'button';
          db.className = 'ch-act-btn';
          db.textContent = dest.n;
          db.addEventListener('click', function () {
            closeHospitalPanel();
            triageRoutePatient(t.id, dest.k);
          });
          tRow.appendChild(db);
        });
        tCard.appendChild(tRow);
        bodyEl.appendChild(tCard);
      });
    } else if (currentModalTab === 'patients') {
      INITIAL_PATIENTS.forEach(function (base) {
        const rec = ensurePatientRecord(base.id);
        const card = document.createElement('div');
        card.className = 'ch-card';
        card.innerHTML =
          '<div class="ch-card-hd"><div>' +
          '<div class="ch-card-name">' + rec.name + '</div>' +
          '<div class="ch-card-meta">' + rec.dept + ' · ' + rec.status + '</div>' +
          '</div></div>' +
          '<div class="ch-card-meta" style="margin-top:6px;color:#e2e8f0">' + rec.complaint + '</div>' +
          '<div class="ch-vitals">HR ' + rec.hr + ' · BP ' + rec.bp + ' · SpO2 ' + rec.spo2 + '% · ' + rec.temp.toFixed(1) + '°C</div>';

        const row = document.createElement('div');
        row.className = 'ch-btn-row';
        const btnExam = document.createElement('button');
        btnExam.type = 'button';
        btnExam.className = 'ch-act-btn primary';
        btnExam.textContent = 'Doctor Exam';
        btnExam.addEventListener('click', function () { closeHospitalPanel(); runDoctorExam(rec.id); });

        const btnArmShot = document.createElement('button');
        btnArmShot.type = 'button';
        btnArmShot.className = 'ch-act-btn';
        btnArmShot.textContent = 'Arm Shot';
        btnArmShot.addEventListener('click', function () { closeHospitalPanel(); runTargetedInjection(rec.id, 'arm'); });

        const btnHandIv = document.createElement('button');
        btnHandIv.type = 'button';
        btnHandIv.className = 'ch-act-btn';
        btnHandIv.textContent = 'Hand IV Shot';
        btnHandIv.addEventListener('click', function () { closeHospitalPanel(); runTargetedInjection(rec.id, 'hand'); });

        const btnBed = document.createElement('button');
        btnBed.type = 'button';
        btnBed.className = 'ch-act-btn';
        btnBed.textContent = 'Put in Bed';
        btnBed.addEventListener('click', function () {
          closeHospitalPanel();
          admitPatientToBed(rec.id, rec.bedId);
        });

        const btnVisit = document.createElement('button');
        btnVisit.type = 'button';
        btnVisit.className = 'ch-act-btn';
        btnVisit.textContent = 'Go to Bedside';
        btnVisit.addEventListener('click', function () {
          closeHospitalPanel();
          gotoHospitalFloor(rec.floorKey, rec.examStand.x, rec.examStand.z, rec.examStand.y, rec.examStand.yaw);
        });
        row.append(btnExam, btnArmShot, btnHandIv, btnBed, btnVisit);
        card.appendChild(row);
        bodyEl.appendChild(card);
      });
    } else if (currentModalTab === 'specialty') {
      const ops = [
        { title: 'Code Blue Resuscitation (GF ER)', sub: 'AMBU airway + CPR compressions + twin-paddle AED shock (+₡220)', cls: 'alert', run: function () { runCodeBlueSequence('patient-ward-1'); } },
        { title: '4F OR-3 Surgical Team Operation', sub: 'Surgeon + Scrub Nurse instrument pass + Anesthesia telemetry (+₡260)', cls: 'primary', run: function () { runSurgicalProcedure('4f_or3'); } },
        { title: '9F LDR Active Labour & Delivery', sub: 'Expectant Mother Ji-eun CTG, coached pushing, delivery & newborn feed (+₡240)', cls: 'primary', run: function () { runMaternitySequence('delivery'); } },
        { title: '9F Prenatal OB-GYN Ultrasound', sub: 'Scan Expectant Mother Ha-na at 9F Prenatal Station (+₡155)', cls: '', run: function () { runMaternitySequence('prenatal'); } },
        { title: '9F Nursery Newborn APGAR & Feed', sub: 'Cradle newborn bundle & warm bottle feeding (+₡165)', cls: '', run: function () { runMaternitySequence('feed_baby'); } },
        { title: '5F Critical Care ICU Monitoring', sub: 'Ventilator calibration, IV titration & lung check (+₡170)', cls: '', run: function () { runIcuProcedure(); } },
        { title: '2F Phlebotomy Blood Draw', sub: 'Venipuncture draw sent up pneumatic tube to 3F Lab (+₡95)', cls: '', run: function () { runDiagnosticLab('blood_draw'); } },
        { title: '3F Pathology PCR & MRI Diagnostics', sub: 'Automated PCR centrifuge & microscopy verification (+₡130)', cls: '', run: function () { runDiagnosticLab('pcr_lab'); } },
        { title: 'GF Main Pharmacy Rx Dispense', sub: 'Verify Rx order, count medication & hand off paper Rx bag (+₡85)', cls: '', run: function () { runPharmacyDispense('patient-er-wait'); } },
        { title: 'B8 Rehab Parallel-Bar Gait Training', sub: 'Coordinated physiotherapist spotting & patient gait strides (+₡150)', cls: '', run: function () { runPhysioSession('gait'); } },
        { title: 'B8 Rehab Seated Knee ROM Therapy', sub: 'Seated quad extension physiotherapy (+₡135)', cls: '', run: function () { runPhysioSession('rom'); } },
      ];
      ops.forEach(function (op) {
        const card = document.createElement('div');
        card.className = 'ch-card';
        card.innerHTML = '<div class="ch-card-name">' + op.title + '</div><div class="ch-card-meta">' + op.sub + '</div>';
        const row = document.createElement('div');
        row.className = 'ch-btn-row';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ch-act-btn' + (op.cls ? ' ' + op.cls : '');
        btn.textContent = 'Start Procedure';
        btn.addEventListener('click', function () {
          closeHospitalPanel();
          op.run();
        });
        row.appendChild(btn);
        card.appendChild(row);
        bodyEl.appendChild(card);
      });
    } else if (currentModalTab === 'wheelchairs') {
      wheelchairs.forEach(function (wc) {
        const card = document.createElement('div');
        card.className = 'ch-card';
        const occText = wc.occupantNpc ? ('Seated: ' + wc.occupantNpc.name) : 'Available';
        card.innerHTML = '<div class="ch-card-name">' + wc.label + '</div><div class="ch-card-meta">' + wc.floorKey + ' · ' + occText + '</div>';
        const row = document.createElement('div');
        row.className = 'ch-btn-row';

        const bPush = document.createElement('button');
        bPush.type = 'button';
        bPush.className = 'ch-act-btn primary';
        bPush.textContent = 'Push Patient';
        bPush.addEventListener('click', function () {
          closeHospitalPanel();
          gotoHospitalFloor(wc.floorKey, wc.x, wc.z - 1.1, wc.y, 0);
          boardWheelchair(wc, 'push');
        });

        const bSelf = document.createElement('button');
        bSelf.type = 'button';
        bSelf.className = 'ch-act-btn';
        bSelf.textContent = 'Wheel Self';
        bSelf.addEventListener('click', function () {
          closeHospitalPanel();
          gotoHospitalFloor(wc.floorKey, wc.x, wc.z - 1.1, wc.y, 0);
          boardWheelchair(wc, 'self');
        });

        row.append(bPush, bSelf);
        if (wc.occupantNpc) {
          const bPutBed = document.createElement('button');
          bPutBed.type = 'button';
          bPutBed.className = 'ch-act-btn primary';
          bPutBed.textContent = 'Put in Bed';
          bPutBed.addEventListener('click', function () {
            closeHospitalPanel();
            admitPatientToBed(wc.occupantNpc);
          });
          const bDisch = document.createElement('button');
          bDisch.type = 'button';
          bDisch.className = 'ch-act-btn';
          bDisch.textContent = 'Discharge (+₡160)';
          bDisch.addEventListener('click', function () {
            closeHospitalPanel();
            transferPatientOutOfWheelchair(wc, true);
          });
          row.append(bPutBed, bDisch);
        }
        card.appendChild(row);
        bodyEl.appendChild(card);
      });
    } else if (currentModalTab === 'osce') {
      const simCard = document.createElement('div');
      simCard.className = 'ch-card';
      simCard.innerHTML =
        '<div class="ch-card-name">B5 / 13F Manikin CPR Simulation Drill</div>' +
        '<div class="ch-card-meta">Hands-on 3D resuscitation drill on training manikin (+₡110, +40 XP)</div>';
      const simRow = document.createElement('div');
      simRow.className = 'ch-btn-row';
      const simBtn = document.createElement('button');
      simBtn.type = 'button';
      simBtn.className = 'ch-act-btn primary';
      simBtn.textContent = 'Run Manikin CPR Drill';
      simBtn.addEventListener('click', function () { closeHospitalPanel(); runManikinSimDrill(); });
      simRow.appendChild(simBtn);
      simCard.appendChild(simRow);
      bodyEl.appendChild(simCard);

      const cs = OSCE_CASES[activeOsceState.caseIdx % OSCE_CASES.length];
      const osceCard = document.createElement('div');
      osceCard.className = 'ch-card';
      osceCard.innerHTML =
        '<div class="ch-card-name">' + cs.title + '</div>' +
        '<div class="ch-card-meta" style="color:#e2e8f0;margin-top:6px">' + cs.vignette + '</div>';

      if (activeOsceState.feedback) {
        const fb = document.createElement('div');
        fb.className = 'ch-vitals';
        fb.textContent = activeOsceState.feedback;
        osceCard.appendChild(fb);
      }

      if (activeOsceState.stage >= 3) {
        const res = document.createElement('div');
        res.className = 'ch-card-meta';
        res.style.marginTop = '8px';
        res.style.color = '#86efac';
        res.textContent = 'OSCE Final Score: ' + activeOsceState.score + ' / 100';
        osceCard.appendChild(res);

        const rRow = document.createElement('div');
        rRow.className = 'ch-btn-row';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'ch-act-btn primary';
        nextBtn.textContent = 'Next Clinical Case';
        nextBtn.addEventListener('click', function () {
          activeOsceState = { caseIdx: (activeOsceState.caseIdx + 1) % OSCE_CASES.length, stage: 0, score: 0, feedback: '' };
          renderPanelBody();
        });
        rRow.appendChild(nextBtn);
        osceCard.appendChild(rRow);
      } else {
        const stepTitle = activeOsceState.stage === 0 ? 'Step 1 · Priority Examination' : (activeOsceState.stage === 1 ? 'Step 2 · Primary Diagnosis' : 'Step 3 · Immediate Treatment');
        const list = activeOsceState.stage === 0 ? cs.examChoices : (activeOsceState.stage === 1 ? cs.dxChoices : cs.txChoices);
        const hdr = document.createElement('div');
        hdr.className = 'ch-card-meta';
        hdr.style.marginTop = '10px';
        hdr.textContent = stepTitle;
        osceCard.appendChild(hdr);

        const cRow = document.createElement('div');
        cRow.className = 'ch-btn-row';
        list.forEach(function (ch) {
          const cb = document.createElement('button');
          cb.type = 'button';
          cb.className = 'ch-act-btn';
          cb.textContent = ch.label;
          cb.addEventListener('click', function () {
            activeOsceState.score += ch.score;
            activeOsceState.feedback = ch.note;
            activeOsceState.stage += 1;
            if (activeOsceState.stage === 3) {
              const rwd = Math.max(40, Math.round(activeOsceState.score * 1.4));
              rewardClinicalCare(rwd, Math.round(activeOsceState.score * 0.45), 'OSCE Case Exam');
              toast('OSCE Graded: ' + activeOsceState.score + '/100 (+₡' + rwd + ')');
            }
            renderPanelBody();
          });
          cRow.appendChild(cb);
        });
        osceCard.appendChild(cRow);
      }
      bodyEl.appendChild(osceCard);
    }
  }

  function openHospitalPanel(initialTab) {
    ensureUI();
    if (initialTab) currentModalTab = initialTab;
    renderPanelBody();
    panelOverlay.classList.add('open');
  }

  function closeHospitalPanel() {
    if (panelOverlay) panelOverlay.classList.remove('open');
  }

  function init(initCtx) {
    ctx = initCtx || {};
    if (initialized) return;
    initialized = true;
    INITIAL_PATIENTS.forEach(function (p) { ensurePatientRecord(p.id); });
    ensureUI();
    buildWheelchairs();
    registerClinicalSpots();
  }

  window.CrownHospitalGameplay = {
    init: init,
    update: update,
    stepActor: stepActor,
    openPanel: openHospitalPanel,
    closePanel: closeHospitalPanel,
    renderDialogueOptions: renderDialogueOptions,
    decorateSpotActions: decorateSpotActions,
    runDoctorExam: runDoctorExam,
    runTargetedInjection: runTargetedInjection,
    runNurseCare: runNurseCare,
    runCodeBlue: runCodeBlueSequence,
    runSurgery: runSurgicalProcedure,
    runMaternity: runMaternitySequence,
    runIcu: runIcuProcedure,
    runDiagnosticLab: runDiagnosticLab,
    runPharmacyDispense: runPharmacyDispense,
    runOutpatientRxDischarge: runOutpatientRxDischarge,
    runFullEmergencyJourney: runFullEmergencyJourney,
    dispatchNurseDelivery: dispatchNurseDelivery,
    triageRoutePatient: triageRoutePatient,
    transferBedPatientToWheelchair: transferBedPatientToWheelchair,
    runPhysio: runPhysioSession,
    runManikinSim: runManikinSimDrill,
    boardWheelchair: boardWheelchair,
    transferPatient: transferPatientOutOfWheelchair,
    admitPatientToBed: admitPatientToBed,
    getBeds: function () { return HOSPITAL_BEDS; },
    getWheelchairs: function () { return wheelchairs; },
    getPatients: function () { return INITIAL_PATIENTS.map(function (p) { return ensurePatientRecord(p.id); }); },
  };
})();
