export const NAV = [
  { id: "story", label: "Story" },
  { id: "molecule", label: "Molecule" },
  { id: "mechanism", label: "Mechanism" },
  { id: "compare", label: "Compare" },
  { id: "omez", label: "Omez" },
  { id: "quiz", label: "Quiz" },
];

export const MOLECULE_PARTS = [
  { id: "benzimidazole", name: "Benzimidazole core", tag: "THE ANCHOR", text: "A benzene ring fused to a five-membered imidazole ring. In strong acid the pyridine nitrogen is protonated, which triggers rearrangement around the sulfinyl sulfur and forms the cyclic sulfenamide at C2 — the reactive form that attaches to the pump." },
  { id: "sulfinyl", name: "Sulfinyl bridge (S=O)", tag: "THE TRIGGER", text: "In strong acid the molecule rearranges around this sulfur atom, forming a sulfenamide that bonds to a cysteine on the proton pump. The sulfur is also a chiral centre: omeprazole is a 50/50 mix of two mirror-image forms, and the S-form is sold separately as esomeprazole." },
  { id: "pyridine", name: "Pyridine ring", tag: "THE ACID SENSOR", text: "A weak base (pKa ≈ 4). In the very acidic space of a parietal cell it picks up a proton, becomes charged and gets trapped, so the drug collects exactly where the pumps are." },
  { id: "methoxy", name: "Methoxy & methyl groups", tag: "THE FINE-TUNING", text: "These small groups adjust the electron density of the rings. That changes how basic the molecule is and how quickly it switches on in acid." },
];

export const MOLECULE_FACTS = [
  ["FORMULA", "C₁₇H₁₉N₃O₃S"],
  ["MOLAR MASS", "345.4 g/mol"],
  ["CLASS", "Substituted benzimidazole · PPI"],
  ["FORM", "Racemic prodrug"],
];

export const STAGES = [
  { title: "Swallowed & protected", short: "Swallow", text: "Omeprazole breaks down in acid, so it is given in a delayed-release form: capsules hold enteric-coated pellets, and tablets have a gastro-resistant coating. These pass through the stomach intact and dissolve in the small intestine, where the drug is absorbed.", without: "Without the medicine, nothing changes yet. The stomach's acid pumps run as normal." },
  { title: "Carried in the blood", short: "Travel", text: "The drug travels in the bloodstream to the parietal cells in the stomach lining. It only stays in the blood for about an hour (half-life ≈ 1 h).", without: "Parietal cells keep receiving 'make acid' signals from food, hormones and nerves." },
  { title: "Trapped & activated", short: "Activate", text: "As a weak base, omeprazole collects in the very acidic canaliculus of the parietal cell (pH ≈ 1). There it picks up protons and turns into its active sulfenamide form.", without: "The canaliculus fills with acid as the pumps push hydrogen ions (H⁺) out." },
  { title: "Locks the pump", short: "Bind", text: "The active form makes a covalent disulfide bond with a cysteine on the H⁺/K⁺-ATPase (the proton pump). The pump is switched off for good. Only pumps that are working get locked, which is why the dose is taken 30–60 minutes before a meal.", without: "Every active pump keeps swapping K⁺ in and H⁺ out, the final step of acid secretion." },
  { title: "Less acid, for longer", short: "Result", text: "With pumps locked, far fewer H⁺ ions reach the stomach. Acid only comes back as the cell makes new pumps, so the effect outlasts the drug in the blood. With daily doses the full effect builds over about 3–4 days.", without: "Acid output stays high. Where acid reaches the oesophagus or an ulcer, that means irritation and pain." },
];

export const SUCRALFATE_ROWS = [
  ["Where it acts", "At the proton pumps lining the acid canaliculi of parietal cells, reached via the blood", "On the surface of the ulcer, inside the gut"],
  ["What it does", "Reduces how much acid is made", "Forms a sticky, protective layer over damaged tissue"],
  ["Acid levels", "Lowered at the source", "Not reduced. It needs acid to turn into its paste"],
  ["Absorption", "Absorbed into the bloodstream", "Minimal (about 5%), acts locally"],
  ["Common side effects", "Headache, feeling sick, diarrhoea, stomach pain or constipation", "Constipation is the most common. It contains aluminium"],
  ["Analogy", "Turning down the tap", "Putting a bandage on the wound"],
];

export const PANTO_ROWS = [
  { k: "Drug family", o: "Proton pump inhibitor", p: "Proton pump inhibitor", same: true },
  { k: "Core mechanism", o: "Irreversibly locks the H⁺/K⁺-ATPase", p: "Irreversibly locks the H⁺/K⁺-ATPase", same: true },
  { k: "Chemical scaffold", o: "Benzimidazole + pyridine; methoxy & methyl groups", p: "Benzimidazole + pyridine; difluoromethoxy & two methoxy groups", same: false },
  { k: "Activation in acid", o: "Switches on readily in strong acid", p: "More stable at mild acidity, activates more slowly at pH 3–4", same: false },
  { k: "Binding sites", o: "Cys813 and Cys892", p: "Cys813 and Cys822", same: false },
  { k: "Drug interactions", o: "Stronger CYP2C19 inhibitor; advised against with clopidogrel", p: "Lower potential for CYP2C19 interactions", same: false },
  { k: "First launched", o: "1988 (Sweden) · 1989 (US)", p: "1994 (Germany) · 2000 (US)", same: false },
  { k: "Healing at standard doses", o: "Comparable for most acid conditions", p: "Comparable for most acid conditions", same: true },
];

export const OMEZ_FACTS = [
  ["BRAND", "Omez®"],
  ["MOLECULE", "Omeprazole IP 20 mg"],
  ["DOSAGE FORM", "Capsule containing enteric-coated pellets"],
  ["PACK", "20 capsules per strip (the carton shown holds 20 strips)"],
  ["MANUFACTURER", "Dr. Reddy's Laboratories Ltd."],
  ["STATUS (INDIA)", "Prescription only (Schedule H)"],
];

export const OMEZ_PINS = [
  { x: 24, y: 5, label: "Rx", text: "Prescription medicine: the pharmacist needs a doctor's prescription." },
  { x: 50, y: 15, label: "Generic name", text: "The molecule's name, plus 'IP' (Indian Pharmacopoeia, the quality standard it meets)." },
  { x: 33, y: 30, label: "Brand name", text: "Omez® is Dr. Reddy's name for its omeprazole product, launched in India in 1991." },
  { x: 47, y: 53, label: "Strength & pack", text: "20 mg per capsule, 20 capsules per strip. The carton holds 20 strips." },
  { x: 46, y: 67, label: "Enteric-coated pellets", text: "The coating protects the acid-sensitive molecule from the stomach (stage 01 of the simulation)." },
  { x: 25, y: 78, label: "Schedule H warning", text: "Indian law says this medicine may only be sold on a doctor's prescription." },
];

export const PRICE = { amount: "₹61.00", unit: "listed price per strip of 20 capsules", source: "Apollo Pharmacy", url: "https://www.apollopharmacy.in/medicine/omez-20mg-capsule", checked: "22 December 2026" };

export const QUIZ = [
  { q: "What does omeprazole actually do?", options: ["Neutralises acid that is already in the stomach", "Switches off the proton pumps that make acid", "Coats the stomach lining like a bandage"], answer: 1, why: "It works at the source. Locked pumps can't release H⁺ ions, so less acid is made." },
  { q: "Why is it usually taken 30–60 minutes before breakfast?", options: ["Food destroys the capsule", "It only works while you sleep", "Pumps switch on when you eat, and it can only lock active pumps"], answer: 2, why: "A meal activates the pumps just as the drug arrives, so more pumps get locked." },
  { q: "Which treatment protects an ulcer without reducing acid?", options: ["Sucralfate", "Pantoprazole", "Omeprazole"], answer: 0, why: "Sucralfate forms a protective layer over the ulcer. Both PPIs reduce acid production." },
];

export const SOURCES = [
  { label: "NHS: Omeprazole", url: "https://www.nhs.uk/medicines/omeprazole/" },
  { label: "Shin JM, Sachs G. Pharmacology of proton pump inhibitors. Curr Gastroenterol Rep. 2008", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2855237/" },
  { label: "StatPearls: Omeprazole", url: "https://www.ncbi.nlm.nih.gov/books/NBK539786/" },
  { label: "StatPearls: Pantoprazole", url: "https://www.ncbi.nlm.nih.gov/books/NBK499945/" },
  { label: "StatPearls: Sucralfate", url: "https://www.ncbi.nlm.nih.gov/books/NBK551527/" },
  { label: "PubChem: Omeprazole (CID 4594)", url: "https://pubchem.ncbi.nlm.nih.gov/compound/Omeprazole" },
  { label: "Dr. Reddy's: Our Journey (Omez, 1991)", url: "https://www.drreddys.com/our-journey" },
  { label: "Apollo Pharmacy: Omez 20 mg listing (price checked 22 Dec 2026)", url: "https://www.apollopharmacy.in/medicine/omez-20mg-capsule" },
];

export const asset = (p) => `${process.env.PUBLIC_URL || ""}${p}`;
