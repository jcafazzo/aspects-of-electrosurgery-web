// Glossary of terms: the complete 1998 glossary (movie TERMS), one entry per
// TERMS frame label (A1 ... W1, then L2, I4, C10, C11, D5, A5: 50 entries).
// GENERATED from web/data/TERMS.json + modern/lingo/*.ls by the reference
// author's extraction script; hand edits only where marked.
//
// Fields
//   code    the TERMS frame label (what gGlossaryframe holds; lessons/cases link by it)
//   term    the bold term as shown on the 1998 screen
//   def     the definition, verbatim (encoding fixes: Mac Roman quotes
//           restored, manual line breaks and runs of spaces collapsed), then the
//           agreed spelling-typo fixes of FIXES below applied at load ("molecues"
//           A4, "heamostatis" C9, "tolerence" C6, "dessication" S3, "Also know
//           as" A1, "an large" D3, "in insufflated" L1). `published` = 1998 text.
//   frame   TERMS frame of the label; member = cast member of the definition
//   glyphs  bitmaps the 1998 text used for symbols (R1: the Ohm sign was a
//           19x13 bitmap over a gap in the text; restored here as U+03A9)
//   more    the 1998 "More on topic" button: the movie (and frame) TERMS jumped
//           to (frame script after the entry's highlight loop). null = no button
//           (highlight3 entries). E1 points at "el13", a movie that does not
//           exist on the disc (broken in 1998): exists = false.
//   usedIn  movies whose Lingo sends the learner to this entry
//           (put "<code>" into field "gGlossaryframe") from a LIVE trigger:
//           the handler is reachable from the score and its rollOver sprite
//           channel is used. Copy-pasted dormant handlers (e.g. LEC30-LEC47
//           texthighlight on unused channels 42/43) are excluded.
// V1: the heading "Voltage/Peak Voltage/Volt:" is a separate member (#63)
// over the definition (#82). C11: no colon after the term in the original.
// A3 and A5 are both cast as "a3"; D3 and D5 are two distinct entries
// ("Dispersive/Return Electrode/Pad" and "Dispersive Pad"); I2 exists twice
// in the cast (#65, #69) with identical text (#69 is the one on screen).

export const source = { movie: 'TERMS', title: 'Aspects of Electrosurgery --- Glossary of Terms' };

export const glossary = [
  {"code": "A1", "term": "Active Electrode", "def": "Also know as the electrosurgical scalpel. This handpiece delivers high density current to tissue, resulting in various cutting and coagulation effects.", "frame": 5, "member": 84, "more": {"movie": "CLIN8", "frame": 1, "exists": true}, "usedIn": ["BIO10", "BIO18", "BIO27", "BIO28", "BIO30", "BIO31", "BIO45", "BIO14C", "CLIN4", "CLIN14", "CLIN17", "CLIN28", "CLIN81", "CLIN89", "CLIN99", "LEC29", "LEC31", "URO8", "URO12"]},
  {"code": "A2", "term": "Alternate Site Burn", "def": "an undesired burn produced at a location other than the active or and dispersive electrodes. Generally produced when current is given an alternative path to the dispersive electrode.", "frame": 11, "member": 85, "more": {"movie": "CLIN49", "frame": 1, "exists": true}, "usedIn": ["BIO40", "CLIN50"]},
  {"code": "A3", "term": "Alternating Current (ac)", "def": "a current whose amplitude varies with time, and must be expressed in terms of amplitude and frequency. Typically, an ac current follows a sinusoidal waveform.", "frame": 18, "member": 86, "more": {"movie": "LEC39", "frame": 1, "exists": true}, "usedIn": ["BIO1"]},
  {"code": "A4", "term": "Arc", "def": "current flowing through air at a sufficient intensity to cause ionization of the air molecues, initiating a conduction cascade.", "frame": 24, "member": 87, "more": null, "usedIn": ["BIO17", "BIO25"]},
  {"code": "B1", "term": "Bipolar Electrosurgery", "def": "employs bipolar \"forceps\" electrode, which contains both active and return electrodes at the point of application. Current does not penetrate deeply into tissue, but rather through the grasped tissue. Ideal for small vessel coagulation.", "frame": 32, "member": 88, "more": {"movie": "CLIN17", "frame": 1, "exists": true}, "usedIn": ["CLIN16", "CLIN17", "CLIN33", "CLIN68", "CLIN97", "CLIN99"]},
  {"code": "B2", "term": "Blend", "def": "an electrosurgical effect which gives a level of coagulation with cutting, giving the surgeon a greater degree of control of haemostasis. Term refers to the time when cut and coag waveforms were ‘blended’ by ESUs to produce this effect.", "frame": 38, "member": 89, "more": {"movie": "CLIN12", "frame": 1, "exists": true}, "usedIn": []},
  {"code": "B3", "term": "Buzzing the Hemostat", "def": "a highly discouraged technique in which the hemostat is touched by the active electrode, so that the resultant current flowing from the hemostat will coagulate a vessel. The flow of the current from the hemostat is unpredictable and could result in serious tissue injury outside the surgeon’s field of view.", "frame": 44, "member": 90, "more": {"movie": "CLIN82", "frame": 1, "exists": true}, "usedIn": []},
  {"code": "C1", "term": "Capacitance", "def": "the ability to maintain an electric charge between two electrical conductors that are separated by an insulator.", "frame": 54, "member": 91, "more": {"movie": "LEC44", "frame": 1, "exists": true}, "usedIn": ["CLIN93", "CLIN96", "LEC43", "LEC44", "LEC46", "LEC55"]},
  {"code": "C2", "term": "Capacitive Coupling", "def": "The condition in which high frequency current is induced from a conductor through an insulator and then to another conductor. Under such conditions, current can ‘flow’ from the active electrode through plastic cannulae and/or rubber gloves, and cause injury to the patient or surgeon.", "frame": 60, "member": 92, "more": {"movie": "CLIN87", "frame": 1, "exists": true}, "usedIn": ["CLIN68", "CLIN87"]},
  {"code": "C3", "term": "Carbonization", "def": "the heating of tissue to the point of combustion/charring.", "frame": 66, "member": 93, "more": null, "usedIn": ["BIO21", "BIO24"]},
  {"code": "C4", "term": "Circuit", "def": "a complete electrical path that consists of a voltage source and a resistive element.", "frame": 72, "member": 94, "more": {"movie": "LEC1", "frame": 1, "exists": true}, "usedIn": ["BIO18", "BIO28", "BIO34", "BIO36", "LEC2", "LEC8", "LEC13", "LEC19", "LEC20", "LEC24", "LEC25", "LEC26", "LEC27", "LEC28", "LEC29", "LEC33", "LEC35", "LEC36", "LEC37", "LEC38", "LEC41", "LEC43", "LEC44", "LEC52", "LEC53"]},
  {"code": "C5", "term": "Coagulation", "def": "the denaturation of tissue proteins by thermal damage. Used in surgery to maintain haemostasis, and destroying regions of tissue.", "frame": 78, "member": 95, "more": {"movie": "CLIN5", "frame": 1, "exists": true}, "usedIn": ["BIO4", "BIO5", "BIO6", "BIO7", "BIO9", "BIO12", "BIO26", "BIO47", "BIO9B", "BIO14B", "CLIN1", "CLIN6", "CLIN8", "CLIN11", "CLIN13", "CLIN15", "CLIN96", "LEC28"]},
  {"code": "C6", "term": "Contact Integrity (Return Electrode) Monitor", "def": "an electrical circuit measuring the contact between the patient and the dispersive electrode. If the impedance of the electrode connection is above a tolerence, an alarm will sound and the unit’s output is deactivated.", "frame": 84, "member": 96, "more": {"movie": "CLIN46", "frame": 1, "exists": true}, "usedIn": ["BIO35"]},
  {"code": "C7", "term": "Current/Ampere", "def": "current is defined as the flow of electrons through a point in a circuit. The unit for current is Amperes (Amps or A).", "frame": 90, "member": 97, "more": {"movie": "LEC1", "frame": 1, "exists": true}, "usedIn": ["BIO14", "BIO16", "BIO22", "BIO27", "BIO30", "BIO35", "BIO36", "BIO37", "BIO38", "BIO39", "BIO45", "BIO46", "CLIN11", "CLIN19", "CLIN31", "CLIN39", "CLIN49", "CLIN52", "CLIN53", "CLIN56", "CLIN59", "CLIN61", "CLIN66", "CLIN69", "CLIN77", "CLIN78", "CLIN81", "CLIN88", "CLIN93", "CLIN96", "CLIN98", "LEC2", "LEC5", "LEC6", "LEC9", "LEC12", "LEC13", "LEC14", "LEC15", "LEC16", "LEC17", "LEC18", "LEC19", "LEC20", "LEC21", "LEC22", "LEC23", "LEC24", "LEC25", "LEC26", "LEC27", "LEC28", "LEC29", "LEC30", "LEC31", "LEC32", "LEC33", "LEC35", "LEC36", "LEC37", "LEC38", "LEC40", "LEC41", "LEC43", "LEC44", "LEC48", "LEC50", "LEC51", "LEC52", "LEC53", "LEC54", "LEC55", "LEC56", "URO7", "URO8", "URO11", "URO12"]},
  {"code": "C8", "term": "Current Density", "def": "the amount of current passing through a cross sectional area.", "frame": 96, "member": 98, "more": {"movie": "LEC30", "frame": 1, "exists": true}, "usedIn": ["BIO27", "BIO31", "BIO36", "BIO38", "BIO14B", "CLIN4", "CLIN36", "CLIN50", "LEC30", "LEC31", "LEC32", "LEC42", "URO7"]},
  {"code": "C9", "term": "Cutting", "def": "The rapid heating of tissue cells until the intercellular fluid boils, causing membranes to rupture. Produces a clean cutting effect with little heamostatis", "frame": 102, "member": 99, "more": {"movie": "CLIN1", "frame": 35, "exists": true}, "usedIn": ["BIO3", "BIO5", "BIO6", "BIO7", "BIO12", "BIO17", "BIO21", "BIO22", "BIO24", "BIO25", "BIO26", "BIO47", "CLIN1", "CLIN4", "CLIN8", "CLIN10", "CLIN15", "CLIN25", "CLIN96", "CLIN99", "LEC28"]},
  {"code": "D1", "term": "Desiccation", "def": "direct contact of active electrode to tissue to dehydrate its cells, resulting in a coagulation effect.", "frame": 112, "member": 100, "more": {"movie": "CLIN7", "frame": 1, "exists": true}, "usedIn": ["BIO22", "CLIN4", "CLIN6", "CLIN10", "CLIN15"]},
  {"code": "D2", "term": "Direct Coupling", "def": "the flow of current through the contact of the active electrode with another conductor. This direct coupling is employed when \"buzzing the hemostat\" and may result in unpredictable current flow and injury to the patient and surgeon.", "frame": 118, "member": 101, "more": {"movie": "CLIN81", "frame": 1, "exists": true}, "usedIn": ["CLIN68", "CLIN81", "CLIN83", "CLIN88", "URO12"]},
  {"code": "D3", "term": "Dispersive/Return Electrode/Pad", "def": "an large surface area electrode pad through which current returns from the patient to the ESU. The large surface area minimizes the current density at this point and reducing the risk of a burn injury. For this reason, this pad should be in full and even contact with the patient’s skin.", "frame": 124, "member": 102, "more": {"movie": "CLIN32", "frame": 3, "exists": true}, "usedIn": ["BIO27", "BIO28", "BIO30", "BIO31", "BIO34", "BIO35", "BIO36", "BIO37", "BIO38", "BIO39", "CLIN17", "CLIN19", "CLIN33", "CLIN35", "CLIN36", "CLIN38", "CLIN45", "CLIN47", "CLIN47A", "LEC32", "URO12"]},
  {"code": "D4", "term": "Duty Cycle", "def": "the percentage of time that a sinusoidal output is actually being delivered from the ESU. For cutting, the duty cycle is 100%, whereas for coagulation, it can drop to 6%.", "frame": 130, "member": 103, "more": {"movie": "BIO3", "frame": 1, "exists": true}, "usedIn": ["BIO3", "BIO4", "BIO5", "BIO6", "CLIN13"]},
  {"code": "E1", "term": "Electrosurgery", "def": "the use of high-frequency electrical current to produce various surgical effects. This is accomplished by applying current of high density to tissue causing it to be disrupted in the form of a cut or coagulation effect. The frequency of the current is sufficiently high to avoid neuromuscular stimulation", "frame": 139, "member": 104, "more": {"movie": "EL13", "frame": 1, "exists": false}, "usedIn": ["BIO14", "BIO16", "CLIN52", "CLIN66", "CLIN87", "CLIN93", "CLIN97", "LEC38", "URO2"]},
  {"code": "E2", "term": "Electrode", "def": "a device for the conducting electrical current. In electrosurgery, electrodes are utilized to deliver current both to and from the patient.", "frame": 145, "member": 105, "more": null, "usedIn": ["BIO22", "BIO28", "BIO30", "BIO31", "BIO39", "BIO14B", "CLIN14", "CLIN17", "CLIN28", "CLIN29", "CLIN35", "CLIN39", "CLIN45", "CLIN47", "CLIN56", "CLIN59", "CLIN69", "CLIN70", "CLIN73", "CLIN81", "CLIN83", "CLIN86", "LEC31", "LEC32"]},
  {"code": "E3", "term": "Electrosurgical Unit (ESU)", "def": "The power source of the electrosurgical circuit. The output settings allow for a variety of cutting and coagulation effects. Some units allow both monopolar and bipolar electrosurgery.", "frame": 151, "member": 106, "more": {"movie": "CLIN1", "frame": 1, "exists": true}, "usedIn": ["BIO1", "BIO4", "BIO15", "BIO17", "BIO18", "BIO42", "BIO43", "BIO47", "CLIN1", "CLIN8", "CLIN25", "CLIN26", "CLIN31", "LEC20", "LEC23", "LEC33", "URO2"]},
  {"code": "F1", "term": "Frequency/Hertz", "def": "the number of repetition per second. Frequency is measured in cycles per second or Hertz (Hz). In electrosurgery, high frequency currents are employed so as to avoid neuromuscular stimulation.", "frame": 161, "member": 107, "more": {"movie": "LEC39", "frame": 1, "exists": true}, "usedIn": ["BIO1", "BIO27", "CLIN53", "CLIN56", "CLIN77", "CLIN93", "LEC40", "LEC41", "LEC50", "LEC51", "LEC52", "LEC53", "LEC56", "URO11", "URO12"]},
  {"code": "F2", "term": "Fulguration", "def": "also called \"spray coagulation\" Produces superficial coagulation on tissue surfaces. Achieved by arcs to tissue with a high peak voltage waveform.", "frame": 167, "member": 108, "more": {"movie": "CLIN9", "frame": 1, "exists": true}, "usedIn": ["CLIN6", "CLIN10", "CLIN15", "CLIN96"]},
  {"code": "G1", "term": "Generator", "def": "a source of power. In the case of electrosurgery, the generator is located within the ESU and produces a high frequency current.", "frame": 176, "member": 109, "more": null, "usedIn": ["BIO11", "BIO15", "BIO27", "BIO40"]},
  {"code": "G2", "term": "Ground", "def": "the voltage reference point in a circuit to which all current returns, providing little resistance to the flow of current.", "frame": 182, "member": 110, "more": null, "usedIn": ["BIO40", "BIO44", "BIO45"]},
  {"code": "H1", "term": "Hemostasis", "def": "the cessation of blood loss.", "frame": 193, "member": 111, "more": null, "usedIn": []},
  {"code": "H2", "term": "Holster", "def": "the insulated sheath used to place the active electrode into when not in use. This helps prevent injury to the patient or to the OR staff.", "frame": 199, "member": 112, "more": {"movie": "CLIN28", "frame": 1, "exists": true}, "usedIn": ["CLIN28"]},
  {"code": "I1", "term": "Impedance", "def": "comparable to resistance, it is the property of a material to restrict the flow of current through itself. Impedance differs from resistance in that it is dependent on the frequency of the applied current.", "frame": 209, "member": 68, "more": {"movie": "LEC51", "frame": 1, "exists": true}, "usedIn": ["BIO10", "BIO11", "BIO12", "BIO13", "BIO17", "BIO18", "BIO25", "BIO28", "LEC51", "LEC52"]},
  {"code": "I2", "term": "Insufflation", "def": "the inflation of the abdominal cavity (usually with carbon dioxide gas) during laparoscopic surgery to provide space for visualization and the insertion of instruments.", "frame": 215, "member": 69, "more": null, "usedIn": []},
  {"code": "I3", "term": "Isolated electrosurgical unit/generator", "def": "the output of the ESU is not referenced to ground. This prevents other OR devices from acting as an alternate current path for the electrosurgical current.", "frame": 221, "member": 70, "more": null, "usedIn": []},
  {"code": "L1", "term": "Laparoscopy", "def": "minimally invasive surgery in which visual aids and surgical instruments are inserted through a cannula into the peritoneal region. The abdominal cavity in insufflated to improve visibility.", "frame": 227, "member": 71, "more": {"movie": "CLIN64", "frame": 1, "exists": true}, "usedIn": ["CLIN66", "CLIN68", "CLIN69", "CLIN70", "CLIN71", "CLIN72", "CLIN73", "CLIN75", "CLIN76", "CLIN77", "CLIN78", "CLIN79", "CLIN81", "CLIN82", "CLIN83", "CLIN84", "CLIN85", "CLIN86", "CLIN87", "CLIN88", "CLIN89", "CLIN90", "CLIN91", "CLIN93", "CLIN97", "CLIN98", "CLIN99", "URO8", "URO12"]},
  {"code": "M1", "term": "Monopolar Electrosurgery", "def": "The application of high frequency current to tissue through a single electrode. The current exits the body through a dispersive electrode at a location away from the surgical site.", "frame": 236, "member": 73, "more": {"movie": "CLIN14", "frame": 1, "exists": true}, "usedIn": ["BIO30", "CLIN16", "CLIN68", "CLIN97"]},
  {"code": "P1", "term": "Electrode Site Burn", "def": "a burn caused at a point of high current density between the patient and the dispersive electrode. This high current density is caused by uneven surface contact between the patient and the pad or the pad becoming dislodged from the patient.", "frame": 242, "member": 74, "more": null, "usedIn": []},
  {"code": "P2", "term": "Power/Watt", "def": "power expresses the amount of energy being used/produced per second; thus the unit for power is joules per second, or Watt (W). Power can also be expressed as the product of voltage and current. Therefore, the power setting on an ESU has direct impact on the voltage output of the unit.", "frame": 247, "member": 75, "more": {"movie": "LEC21", "frame": 1, "exists": true}, "usedIn": ["BIO7", "BIO8", "BIO11", "BIO14", "BIO15", "BIO16", "BIO22", "BIO23", "BIO26", "BIO28", "BIO47", "CLIN8", "CLIN10", "CLIN19", "CLIN25", "CLIN31", "LEC21", "LEC22", "LEC24", "LEC33", "URO2", "URO11"]},
  {"code": "P3", "term": "Preferential Flow of Current", "def": "Given multiple paths, current will tend to flow more in those path with less resistance.", "frame": 253, "member": 76, "more": {"movie": "LEC16", "frame": 1, "exists": true}, "usedIn": []},
  {"code": "R1", "term": "Resistance/Ohm", "def": "the property of a material to restrict the flow of current through itself. Resistance is measured as the voltage across the \"resistor\" divided by the current flowing through it. Therefore the unit of measure for resistance is Volts per Amp or Ohms (Ω).", "frame": 262, "member": 77, "glyphs": [{"char": "Ω", "img": "4c2c55a6f12fd88c.png", "w": 19, "h": 13}], "more": {"movie": "LEC25", "frame": 1, "exists": true}, "usedIn": ["BIO12", "BIO35", "BIO36", "LEC10", "LEC12", "LEC14", "LEC15", "LEC16", "LEC17", "LEC18", "LEC43", "LEC44", "LEC51"]},
  {"code": "S1", "term": "“Short”", "def": "occurs when a circuit is coupled to another conductive pathway, resulting in a current flow along this alternate path.", "frame": 270, "member": 78, "more": null, "usedIn": ["URO12"]},
  {"code": "S2", "term": "Sinusoidal (Sine) wave", "def": "a time varying waveform which oscillates symmetrically about zero.", "frame": 276, "member": 79, "more": {"movie": "BIO2", "frame": 1, "exists": true}, "usedIn": ["BIO2", "BIO3", "CLIN13", "LEC39"]},
  {"code": "S3", "term": "Soft Coag", "def": "direct contact of active electrode to tissue to dehydrate its cells, resulting in a coagulation effect. Also known as dessication.", "frame": 282, "member": 80, "more": null, "usedIn": []},
  {"code": "S4", "term": "Spray Coag", "def": "produces superficial coagulation on tissue surfaces. Achieved by arcs to tissue with a high peak voltage waveform. Also known as fulguration.", "frame": 288, "member": 81, "more": {"movie": "CLIN9", "frame": 1, "exists": true}, "usedIn": ["CLIN6", "CLIN90"]},
  {"code": "V1", "term": "Voltage/Peak Voltage/Volt", "def": "a difference in electric potential, between two points, that results in current flow. This difference is described as the amount of work necessary to move a test charge from one point to the other; the unit of measure, therefore, is joules per Coulomb or Volts (V). Peak voltage refers to the maximum absolute amplitude of a time varying voltage signal (as opposed to the peak-to-peak value).", "frame": 296, "member": 82, "more": {"movie": "LEC1", "frame": 1, "exists": true}, "usedIn": ["BIO4", "BIO7", "BIO8", "BIO9", "BIO16", "BIO17", "BIO18", "BIO19", "BIO20", "BIO21", "BIO22", "BIO23", "BIO24", "BIO25", "BIO26", "BIO45", "BIO9B", "CLIN1", "CLIN10", "CLIN29", "CLIN90", "LEC2", "LEC11", "LEC12", "LEC19", "LEC20", "LEC21", "LEC22", "LEC23", "LEC24", "LEC25", "LEC26", "LEC27", "LEC31", "LEC33", "LEC37", "LEC38", "LEC40", "LEC43", "LEC44", "LEC48", "LEC49", "LEC53", "URO2"]},
  {"code": "W1", "term": "Waveform", "def": "a graphical representation of a voltage or current (or other electrical property) magnitude over time. Voltage and current are often referred to as having time-varying waveforms.", "frame": 302, "member": 83, "more": {"movie": "BIO1", "frame": 1, "exists": true}, "usedIn": ["BIO1", "BIO2", "BIO3", "BIO4", "BIO9B", "CLIN1", "CLIN4", "CLIN13", "LEC39"]},
  {"code": "L2", "term": "Leakage Current", "def": "a high frequency current which is induced into other conductors through electric and magnetic fields generated by electrosurgery.", "frame": 315, "member": 72, "more": null, "usedIn": ["BIO44", "BIO45", "BIO46", "CLIN31"]},
  {"code": "I4", "term": "Insulation Failure", "def": "one of three failure modes in laparoscopic electrosurgery. Breaks in the insulation of instruments can allow the flow of alternate current paths that are potential burn hazards.", "frame": 325, "member": 60, "more": null, "usedIn": ["CLIN68", "CLIN70", "CLIN71", "CLIN72", "CLIN73", "CLIN75", "CLIN76", "CLIN78", "CLIN79"]},
  {"code": "C10", "term": "Constant Voltage Electrosurgery", "def": "A feedback system which compensates for the variation in tissue impedance in order to maintain the peak voltage level constant. The result is more consistent cutting and coagulation effects.", "frame": 331, "member": 66, "more": null, "usedIn": []},
  {"code": "C11", "term": "Conventional Electrosurgery", "def": "Classical method of controlling cutting and coagulation effects by adjusting the duty cycle of the output waveform.", "frame": 336, "member": 67, "more": null, "usedIn": ["BIO1", "BIO19"]},
  {"code": "D5", "term": "Dispersive Pad", "def": "an electrode pad through which current returns from the patient to the ESU. This pad should be in full, and evenly distributed contact with the patient’s skin, and far from the surgical site, to provide sufficient reduction of current density---thus reducing the risk of burns.", "frame": 352, "member": 62, "more": {"movie": "CLIN32", "frame": 3, "exists": true}, "usedIn": []},
  {"code": "A5", "term": "Alternate Current Path", "def": "current will always flow along the path of least resistance. If current is presented with an alternate path to ground, then it will take this less resistive path, and could cause a burn at the current-exit point.", "frame": 395, "member": 64, "more": null, "usedIn": []},
];

/** THE place for edits to the 1998 definitions (lessons, cases and the
 *  glossary screen all read `def` from here). Kept minimal by agreement:
 *  encoding (done in the extraction), the restored Ω (R1), and unambiguous
 *  spelling typos only. Capitalisation, punctuation and wording stay as
 *  published (definitions start lower case after the term, as on the 1998
 *  screen; "for the conducting", "active or and dispersive" are left alone).
 *  The 1998 text is kept in `published` on every edited entry. */
export const FIXES = {
  A1: [['Also know as', 'Also known as']],
  A4: [['molecues', 'molecules']],
  C6: [['tolerence', 'tolerance']],
  C9: [['heamostatis', 'haemostasis']],
  D3: [['an large', 'a large']],
  L1: [['cavity in insufflated', 'cavity is insufflated']],
  S3: [['dessication', 'desiccation']],
  D5: [['density---thus', 'density—thus']],
};
for (const e of glossary) {
  for (const [from, to] of FIXES[e.code] || []) {
    if (!e.def.includes(from)) continue;
    e.published ??= e.def;
    e.def = e.def.split(from).join(to);
  }
}

/** Entries keyed by code (upper case). */
export const byCode = Object.fromEntries(glossary.map((e) => [e.code, e]));

/** Look an entry up by TERMS code, case-insensitive (null if unknown). */
export const lookup = (code) => byCode[String(code || '').toUpperCase()] || null;

/** Shape used by lesson modules' `glossary` maps: { code, term, def }. */
export const entryFor = (code) => { const e = lookup(code); return e ? { code: e.code, term: e.term, def: e.def } : null; };

/** Route of an entry in the 2026 app. */
export const glossaryRoute = (code) => `#/glossary/${String(code).toUpperCase()}`;

export default glossary;
