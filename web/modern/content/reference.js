// Reference pages of the 2026 edition: the 1998 bibliography (movie BIB1)
// and the 1998 credits (movie CREDITS), verbatim. Used by screens/reference.js.

/* ------------------------------------------------------------------ */
/* Bibliography: BIB1 cast #18 (one 530x3465 scrolling text member,    */
/* heading "Bibliography", subheading "References"). Title: cast #17.  */
/* ------------------------------------------------------------------ */
// One string per reference, in the published order (the list is not strictly
// alphabetical: "R. Haag", "J. Hucke", "LASE Publishing" sit where 1998 put
// them). Edits: encoding only ("OíBanion" -> "O’Banion", "J¸rgen" ->
// "Jürgen", checked against the rendered bitmap); soft line breaks and runs of
// spaces collapsed; Daniell and Duffy, separated by a single line break in the
// member (no blank line), are two references. Spelling kept as published, e.g.
// "endotrachial", "Tracheosectomy", "Gastoscopic", "Elecrosurgery",
// "Monpolar", "Endobrachial", "Eding.", "Opthalmol.", "Kopbayashi",
// "Electode", "experimential", "Eurpoean", "Internationali".
export const bibliography = {
  movie: 'BIB1',
  member: 18,
  title: 'Aspects of Electrosurgery Bibliography',
  heading: 'Bibliography',
  subheading: 'References',
  references: [
    "Aggarwal, A., N. Farber, G. Kotter and M. Dhamee. Electrosurgery-Induced Ventricular Fibrillation During Pacemaker Replacement: A Unique Mechanism. Journal of Clinical Monitoring 1996; 339-342.",
    "Aly, A., M. McIlwain and J. Duncavage. Electrosurgery-induced endotrachial tube ignition during tracheotomy. Ann. Otol. Rhinol. Laryngol. 1991; 100:31-33.",
    "AORN Recommended Practices Committee. Proposed Recommended Practices: Electrosurgery. AORN 1991;53(4):1022-1028.",
    "AORN Recommended Practices Committee. Proposed Recommended Practices: Electrosurgery. AORN 1993; 58(1):131-138.",
    "Baggish, M. and R. Tucker. Tissue actions of bipolar scissors compared with monopolar devices. Fertil. Steril. 1995; 63:422-426.",
    "Bailey, M., H. Bromley, J. Allison, J. Conroy and W. Krzyzaniak. Electrocautery-Induced Airway Fire During Tracheosectomy. Anesth. Analg. 1990; 71:702-704.",
    "Blackwood, W. and S. Silvis. Gastoscopic Electrosurgery. Gastroenterology 1971; 61(3):305-314.",
    "Bordelon, B., K.A. Hobday and J. Hunter. Laser vs Electrosurgery in Laparoscopic Cholecystectomy: A Prospective Randomized Trial. Arch. Surg. 1993; 128:233-236.",
    "Clayman, R., D. Hunter, V. Surya, W. Castaneda-Zuniga, K. Amplatz and P. Lange. Percutaneous Intrarenal Electrosurgery. J. Urol. 1984; 131:864-867.",
    "Colton, J. and G. J. Beekhuis. Use of Elecrosurgery in Blepharoplasty. Arch. Otolaryngol. 1985; 111:441-442.",
    "Conolly, W.B., T. Hunt and J.E. Dunphy. The Place of Electrosurgery in Abdominal Operations. Am. J. Surg. 1969; 118:422-426.",
    "Daniell, J., B. Kurtz and R. Ke. Hysteroscopic Endometrial Ablation Using the Rollerball Electrode. Obstet. Gynecol. 1992; 80(3;1):329-332.",
    "Duffy, S., P. Reid and F. Sharp. In-vivo studies of uterine electrosurgery. British Journal of Obstetrics and Gynaecology 1992; 99:579-582.",
    "ECRI. Monpolar Electrosurgery Safety during Laparoscopy. Health Device 1995; 24(1):6-27.",
    "Garden, J., M.K. O’Banion, L. Shelnitz, K. Pinski, A. Bakus, M. Reichmann and J. Sundberg. Papillomavirus in the Vapor of Carbon Dioxide Laser---Treated Verrucae. JAMA 1988; 259:1199-1202.",
    "Gerasin, V. and B. Shafirovsky. Endobrachial Electrosurgery. Chest 1988; 93(2): 270-274.",
    "Glover, J., P. Bendick and W. Link. The Use of Thermal Knives in Surgery: Electrosurgery, Laser, Plasma Scalpel. Current Problems in Surgery 1978; 15(1):6-17.",
    "R. Haag and A. Cuschieri, Recent Advances in high-frequency electrosurgery: development of automated systems, J.R. Coll. Surg. Eding., 38, December 1993, 354-364",
    "R. Haag, V. Bartel, D. Hellwig, B.L. Bauer and F. Eggers, New Possibilities and Future Developments of Electrosurgery in MIEN, Minimally Invasive Techniques for Neurosurgery, Eds. D. Hellwig, B.L. Bauer, 1998",
    "Hainer, B. Electrosurgery for Cutaneous Lesions. AFP 1991; 44(5Supp):81S-90S.",
    "J. Hucke, R. Haag, The Use of an Automatically Controlled Electro-surgical Unit (ESU) in Gynecological Endoscopy, Gynecologic Endoscopic Surgery, CIC Edizioni Internationali, Rome, 1994",
    "Jürgen Hucke, Reiner Haag, Rudi L. Campo, Filip de Bryne, Documentation of physical parameters of an automatically controlled electrosurgery unit in hysteroscopic surgery, Gynaecological Endoscopy, 1996/5, 107-110",
    "Hunter, J. Exposure, Dissection, and Laser Versus Electrosurgery in Laparoscopic Cholecystectomy. Am. J. Surg. 1993; 165:492-496.",
    "Hurwitz, J., D. Johnson, D. Howarth and Y. Molgat. Experimental treatment of eyelashes with high-frequency radio wave electrosurgery. Can. J. Opthalmol. 1993; 28(2):62-64.",
    "Kaplan, S. and A. Te. Transurethral Electrovapourization of the Prostate: A Novel Method for Treating Men With Benign Prostatic Hyperplasia. Urology 1995; 45(4): 566-572.",
    "Kopbayashi, T. Electrosurgery Using Insulated Needles: Treatment of Telangiectasias. J. Dermatol. Surg. Oncol. 1986; 12(9):936-942",
    "Kluge, T. and S. Ullal. Electrosurgery in Resections of the Liver. Am. J. Surg. 1971; 122:792-796.",
    "Kramolowsky, E. and R. Tucker. The Urological Application of Electrosurgery. J. Urol. 1991; 146:669-674",
    "LaCourse, J., W. T. Miller, M. Vogt and S. Selikowitz. Effect of High Frequency Current on Nerve and Muscle Tissue. IEEE Transactions on Biomedical Engineering 1985; BME-32(1):82-85.",
    "Moak, E. Electrosurgical Unit Safety: The Role of the Preoperative Nurse. AORN 1991; 53(3):744-752.",
    "NDM Corporation. Safer Electrosurgery. Ohio: NDM Corporation, Publication Department, 1979.",
    "Nduka, C., P. Super, J. Monson and A. Darzi. Cause and Prevention of Electrosurgical Injuries in Laparoscopy. J. Am. Coll. Surg. 1994; 179:161-170.",
    "Pearce, J., L. Geddes, J. Van Vleet, K. Foster and J. Allen. Skin burns from electrosurgical current. Medical Instrumentation 1983; 17(3):225-231.",
    "Peterson, J. Application of Electrosurgery in Scalp Reduction: Experience with an Ultrasharp Tungsten Needle Electode. J. Dermatol. Surg. Oncol. 1994; 20:209-212.",
    "Phillips, P., D. Pariser and R. Pariser. Cosmetic Procedures We All Perform. Cutis 1994; 53:187-191.",
    "LASE Publishing. PlumeFacts. 3(1). 1992.",
    "Reyes, R., A. Smith, J. Mascaro and B. Windle. Supplemental Oxygen: Ensuring Its Safe Delivery During Facial Surgery. Plastic and Reconstructive Surgery 1995; 95(5):924-928.",
    "Rohlf, S. Electrosurgical Safety Considerations for Minimally Invasive Surgery. Valleylab Education Department, 1994.",
    "Rubin, J. and E. Miller Jr. Intraoperative Pacemaker Malfunction During Total Hip Arthroplasty. Anesth. Analg. 1995; 80:410-412.",
    "Sawchuk, W., P. Weber, D. Lowy and L. Dzubow. Infectious papillomavirus in the vapor of warts treated with carbon dioxide laser or electrocoagulation: Detection and protection. J. Am. Acad. Dermatol. 1989; 21:41-49.",
    "Schoch, E. Excisional Electrosurgery (Endothermy) in Dermatology. J. Dermatol. Surg. 1976; 2(3):240-242.",
    "Smith, J., J. Topmiller and S. Shulman. Factors Affecting Emission Collection by Surgical Smoke Evacuators. Lasers in Surgery and Medicine 1990; 10:224-233.",
    "Sutedja, G., K. van Kralingen, F. Schramel and P. Postmus. Fibreoptic bronchoscopic electrosurgery under local anaesthesia for rapid palliation in patients with central airway malignancies: a preliminary report. Thorax 1994; 49:1243-1246.",
    "Tomita, Y., S. Mihashi, K. Nagata, S. Ueda, M. Fujiki, M. Hirano and T. Hirohata. Mutagenicity of Smoke Condensates Induced by CO2-Laser Irradiation and Electrocauterization. Mutation Research 1981; 89:145-149.",
    "Tucker, R., C. Sievert, J. Vennes and S. Silvis. Endoscopic radio frequency electrosurgery. Gastrointestinal Endoscopy 1990; 36(4):412-413.",
    "Tucker, R., C. R. Voyles, and S. Silvis. Capacitive Coupled Stray Currents during Laparoscopic and Endoscopic Electrosurgical Procedures. Biomedical Instrumentation & Technology 1992; 26:303-311.",
    "Tucker, R. and C. R. Voyles. Laparoscopic Electrosurgical Complications and their Prevention. AORN 1995; 62(1):51-71.",
    "Voyles, C. R. and R. Tucker. Education and Engineering Solutions for Potential Problems with Laparoscopic Monopolar Electrosurgery. Am. J. Surg. 1992; 164:57-62.",
    "Wallwiener, D., S. Rimbach, M. Menzer, D. Pollmann, G. Bastert and W. Muller. The bipolar Needle electrode in operative laparoscopy. First experimential: technical and clinical results. 2nd Eurpoean Congress in Gynaecological Endoscopy and New Surgical Techniques (Germany). 1993.",
    "Waxman, K., D. Birkett, J. Sackier, J. Este-McDonald and J. Duquette. Clinical and laboratory evaluation of an electrosurgical laparoscopic trocar. Surg. Endosc. 1994; 8:1076-1079.",
    "Wolfe, W., R. Levine, J. Sanfilippo and S. Eggler. A teaching model for endoscopic surgery: hysteroscopy and pelviscopic surgery. Fertil. Steril. 1988; 50(4): 662-664.",
  ],
};

/* ------------------------------------------------------------------ */
/* Credits: CREDITS.mp4 (credits.mov, 216x480, 141 s, silent), a       */
/* rolling-credits video played in the film strip of the CREDITS       */
/* screen. The names exist only as video pixels: transcribed from      */
/* frames sampled every second (ffmpeg), read at 4x, every group seen  */
/* in at least two frames. Lines keep the published line breaks.       */
/* Line kinds: 'name' (large), 'post' (small, same line as the name,   */
/* e.g. ", PEng"), 'line' (small), 'gap' (blank line).                 */
/* Kept as published: "MFA candidiate", "Director,  University of".    */
/* The static screen around it: Toronto Hospital / Department of       */
/* Medical Engineering logo (cast #2), QuickTime + "Made with          */
/* Macromedia" logos (#37), "© 1998 The Toronto Hospital" (#38, bitmap)*/
/* ------------------------------------------------------------------ */
const N = (text, post) => (post ? { kind: 'name', text, post } : { kind: 'name', text });
const L = (text) => ({ kind: 'line', text });
const GAP = { kind: 'gap' };

export const credits = {
  movie: 'CREDITS',
  video: { src: 'CREDITS.mp4', source: 'credits.mov', w: 216, h: 480, dur: 141.067 },
  title: 'Aspects of Electrosurgery',
  groups: [
    { role: 'Narrator', lines: [N('Anthony C. Easty'), L('PhD PEng CCE'), L('Director,'), L('Medical Engineering'), L('The Toronto Hospital,'), L('Ontario Cancer Institute,'), L('Princess Margaret Hospital'), GAP, L('Assistant Professor,'), L('Institute of Biomedical'), L('Engineering,'), L('University of Toronto')] },
    { role: 'Producer', lines: [N('Joseph A. Cafazzo'), L('MHSc PEng'), L('Clinical Engineer,'), L('Medical Engineering'), L('The Toronto Hospital')] },
    { role: 'Editors', lines: [N('Joseph A. Cafazzo'), N('Anthony C. Easty')] },
    { role: ['Graphic Designer', 'and Illustrator'], lines: [N('Ana Rewakowicz'), L('MFA candidiate,'), L('Concordia University,'), L('Montreal')] },
    { role: 'Programming', lines: [N('Frank Kordy')] },
    { role: ['Additional', 'Programming'], lines: [N('Joseph Cafazzo'), N('Sonja Markez'), N('Ana Rewakowicz')] },
    { role: ['Additional Graphics', 'and Illustrations'], lines: [N('Judy Sherwood'), L('Biomedical Communications,'), L('University of Toronto'), GAP, N('David Campbell'), L('Animax Animation'), L('International')] },
    { role: 'Audio/Visual', lines: [N('Joseph A. Cafazzo'), N('Ana Rewakowicz'), N('Frank Kordy')] },
    { role: 'Content Development', lines: [N('Joseph A. Cafazzo'), N('Anthony C. Easty'), N('Miriam McMahon'), N('Somashree Chatterjee'), N('Dominic Fernandes'), N("Kevin O'Grady"), N('Robert Knetsch')] },
    { role: 'Technical Support', lines: [N('Jack Lam', ', PEng'), L('Research Engineer,'), L('Medical Engineering,'), L('The Toronto Hospital')] },
    { role: 'Administrative Support', lines: [N('Katina DiBiase'), N('Faye Kalambaliki'), L('Medical Engineering,'), L('The Toronto Hospital')] },
    { role: 'Clinical Consultants', lines: [N('Petr Kresta', ', MHSc PEng'), L('Director,'), L('Biomedical Engineering'), L('Winnipeg Health Sciences'), GAP, N('Adam Majewski'), L('Senior Technologist,'), L('Medical Engineering'), L('The Toronto Hospital')] },
    { role: 'Education Consultant', lines: [N('Glenn Regehr', ', PhD'), L('Professional Educator,'), L('Centre for Research in'), L('Education,'), L('The Toronto Hospital')] },
    { role: ['Continuing Education', 'Sponsor'], lines: [N('Education Design Inc.'), L('Denver, CO')] },
    { role: ['Continuing Education', 'Review'], lines: [N('Dr. Richard K. Reznick'), L('MD MEd FRCSC FACS'), L('Director,  University of'), L('Toronto Faculty of Medicine'), L('Centre for Research in'), L('Education at'), L('The Toronto Hospital'), GAP, N('Dr. Alan W. Hemming'), L('MD MSc FRCSC'), L('Assistant Professor of'), L('Surgery, University of'), L('Toronto, General Surgery,'), L('The Toronto Hospital'), GAP, N('Dr. Miriam Kim'), L('MD MSc'), L('Neurosurgery Resident,'), L('The Toronto Hospital')] },
    { role: ['Additional Media provided', 'by'], lines: [N('Everest Medical'), L('Minneapolis, Minnesota'), GAP, N('Dr. E.C. Poulin'), L('Surgeon-In-Chief'), L('The Wellesley Central'), L('Hospital, Toronto'), GAP, N('Dr. J. Mamazza'), L('Director, Minimally'), L('Invasive Surgery'), L('The Wellesley Central'), L('Hospital, Toronto')] },
  ],
  // Closing card of the roll (no role heading).
  closing: [N('The Toronto Hospital'), L('200 Elizabeth Street'), L('Toronto, CANADA'), L('http://www.thehosp.org')],
  // The static CREDITS screen (frames 2-6) around the video.
  screen: {
    logo: { img: 'baa301ebe808214d.png', w: 392, h: 138, alt: 'The Toronto Hospital, A University of Toronto Teaching Hospital, Department of Medical Engineering (1998 logo).' },
    badges: { img: 'dcce59bed85685d9.png', w: 248, h: 125, alt: 'QuickTime and "Made with Macromedia" logos.' },
    copyright: '© 1998 The Toronto Hospital',
  },
};

/* ------------------------------------------------------------------ */
/* 2026 edition note (new text; names no individual).                 */
/* ------------------------------------------------------------------ */
export const edition2026 = {
  title: '2026 edition',
  paragraphs: [
    'This preview re-presents the 1998 course Aspects of Electrosurgery with its original narration and video.',
    'The interface is new, and the illustrative imagery is newly generated for this edition. The original text, glossary, bibliography and credits are reproduced as published in 1998.',
  ],
};

export default { bibliography, credits, edition2026 };
