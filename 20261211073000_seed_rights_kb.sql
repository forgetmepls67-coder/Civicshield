/*
# Seed rights_kb from the curated CivicShield dataset (idempotent)

1. Purpose
- Loads the 33 verified topics from src/data/rights.ts into rights_kb.
- Preserves all existing topic information: titles, explanations, examples,
  provisions, steps. No provisions or sources invented; source_urls use only the
  project's official-source portals, mapped per category.
2. Review status
- Every row is seeded as 'source_verified' (source-checked by the project team),
  never 'legal_reviewed' — no lawyer review has occurred. review_notes states this
  limitation explicitly on every record.
- State-dependent areas (tenancy, minimum wage rates) get jurisdiction_scope='State'
  with a note; specific states are left null because the dataset covers India generally.
3. Idempotency
- INSERT ... ON CONFLICT (topic_id) DO UPDATE refreshes content while preserving any
  manually advanced verification_status (the update does not touch verification_status,
  last_reviewed_at or review_notes if a reviewer has since changed them — it only
  refreshes content columns). Re-running never duplicates rows.
4. Security
- Runs as service role (migration context); RLS deny-all on rights_kb unchanged.
*/

INSERT INTO rights_kb AS k
  (topic_id, title, category, explanation, example, provisions, steps,
   jurisdiction_scope, applicable_state, source_urls,
   verification_status, review_notes)
SELECT
  r.topic_id, r.title, r.category, r.explanation, r.example, r.provisions, r.steps,
  r.jurisdiction_scope, r.applicable_state, r.source_urls,
  r.verification_status, r.review_notes
FROM jsonb_to_recordset('[
 {
  "topic_id": "right-to-equality",
  "title": "Right to Equality",
  "category": "Fundamental Rights",
  "explanation": "Every person is equal before the law. The State cannot deny any person equality before the law or equal protection of the laws, and no citizen can be discriminated against by the State only on grounds of religion, race, caste, sex or place of birth. Untouchability has been abolished and its practice in any form is forbidden.",
  "example": "A government office rejects your job application only because of your caste or religion, or a public clinic refuses to treat you because of your background. In both situations, the Constitution is on your side.",
  "provisions": [
   "Articles 14 to 18, Constitution of India",
   "Protection of Civil Rights Act, 1955",
   "Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989"
  ],
  "steps": [
   "Keep written proof of what happened — letters, messages, names of officials.",
   "Complain in writing to the senior officer of the department concerned.",
   "For caste-based discrimination, file a complaint at the local police station — registering it is their legal duty.",
   "Approach the District Legal Services Authority (DLSA) in your district court for free legal help."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "right-to-freedom",
  "title": "Right to Freedom",
  "category": "Fundamental Rights",
  "explanation": "Citizens have six freedoms: speech and expression, peaceful assembly, forming associations, moving freely across India, living anywhere in India, and practising any profession, trade or business. No person can be deprived of life or personal liberty except by a fair legal procedure.",
  "example": "You want to hold a peaceful meeting about a local issue, start a small shop, or move to another city for work. These are protected freedoms, subject to reasonable restrictions that the law itself allows.",
  "provisions": [
   "Articles 19, 21 and 22, Constitution of India"
  ],
  "steps": [
   "For public gatherings, follow the local police permission process — it exists to keep everyone safe.",
   "If your liberty is restricted, ask the authority for the reason in writing.",
   "If you are arrested, you must be told the grounds of arrest and can consult a lawyer of your choice."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "right-against-exploitation",
  "title": "Right against Exploitation",
  "category": "Fundamental Rights",
  "explanation": "Human trafficking, forced work (begar) and unpaid labour are prohibited. No child below 14 years can be employed in any factory, mine or other hazardous work.",
  "example": "An employer confiscates your ID documents and forces you to keep working without pay, or a workshop employs a child below 14 in dangerous work. Both are illegal and you can act against them.",
  "provisions": [
   "Articles 23 and 24, Constitution of India",
   "Bonded Labour System (Abolition) Act, 1976",
   "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986"
  ],
  "steps": [
   "Report bonded or forced labour to the local police or the District Collector — vigilance committees exist in every district.",
   "Never hand over your original documents to an employer; if they hold them, report it.",
   "Report child labour on the PENCIL portal (pencil.gov.in) or to the local labour department."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "right-to-education",
  "title": "Right to Education",
  "category": "Fundamental Rights",
  "explanation": "Every child aged 6 to 14 has the right to free and compulsory education in a neighbourhood government school. Private unaided schools must reserve at least 25% of entry-level seats for children from weaker and disadvantaged groups — free of cost to the family.",
  "example": "A school refuses admission to your child for lack of documents beyond what the law allows, or demands fees from an EWS child admitted under the 25% quota. The child cannot be denied the seat.",
  "provisions": [
   "Article 21A, Constitution of India",
   "Right of Children to Free and Compulsory Education (RTE) Act, 2009"
  ],
  "steps": [
   "First raise the issue with the school head in writing.",
   "Complain to the local education officer or the school management committee.",
   "If refused, approach the State Commission for Protection of Child Rights (SCPCR) or NCPCR (ncpcr.gov.in)."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "right-to-constitutional-remedies",
  "title": "Right to Constitutional Remedies",
  "category": "Fundamental Rights",
  "explanation": "If any of your fundamental rights is violated, you can move the Supreme Court or the High Court directly. Dr. B. R. Ambedkar called this article the very \"heart and soul\" of the Constitution, because it makes all other rights enforceable.",
  "example": "Government action has clearly violated your fundamental right and no other remedy has worked. A writ petition (habeas corpus, mandamus, prohibition, certiorari, quo warranto) can be filed in the High Court.",
  "provisions": [
   "Article 32 and Articles 226 to 227, Constitution of India"
  ],
  "steps": [
   "This route usually needs a lawyer — start with free legal aid at your DLSA.",
   "Collect all documents, orders and correspondence that show the violation.",
   "For everyday issues, consumer forums, labour courts and police complaints are faster first steps."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "domestic-violence",
  "title": "Protection from Domestic Violence",
  "category": "Women''s Rights",
  "explanation": "The law protects women against physical, sexual, verbal, emotional and economic abuse by husbands, partners or their relatives. A woman can seek protection orders, the right to stay in the shared household, maintenance and compensation — and she does not need to leave her home to file.",
  "example": "Your husband or in-laws insult, threaten, beat or control your money, or throw you out of the house you live in. You can approach a Protection Officer, Magistrate or police station, and you may keep living in the shared household.",
  "provisions": [
   "Protection of Women from Domestic Violence Act, 2005",
   "Section 85, Bharatiya Nyaya Sanhita, 2023 (cruelty by husband or relatives; formerly Section 498A, IPC)"
  ],
  "steps": [
   "Call the national women helpline 181, or contact the Protection Officer of your district (listed at the District Programme Office / DLSA).",
   "You can file directly before the Magistrate through the Protection Officer, a service provider or privately with a lawyer.",
   "Preserve evidence: medical reports, photographs, messages and names of witnesses.",
   "One Stop Centres (OSC) in every district give free medical, legal and police assistance under one roof."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "posh-workplace",
  "title": "Protection from Sexual Harassment at Workplace",
  "category": "Women''s Rights",
  "explanation": "Every workplace with 10 or more employees must have an Internal Committee to receive complaints of sexual harassment. Workplaces with fewer staff are covered by the Local Committee at the district level. The law covers all women workers — permanent, temporary, contract and even visitors.",
  "example": "A colleague or manager makes unwelcome physical contact, sexual remarks, shows explicit content, or hints that a job benefit depends on sexual favours. You can complain to the Internal (or Local) Committee, and retaliation for complaining is itself illegal.",
  "provisions": [
   "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act)",
   "Vishaka v. State of Rajasthan (1996), Supreme Court of India"
  ],
  "steps": [
   "Write down each incident with dates, times and witnesses.",
   "File a written complaint with the Internal Committee within 3 months (it can extend this).",
   "If there is no committee, complain to the Local Committee at the office of the District Officer / Collector.",
   "Ask for interim relief — such as transferring the respondent, not you, while the inquiry runs."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "free-legal-aid-women",
  "title": "Right to Free Legal Aid",
  "category": "Women''s Rights",
  "explanation": "Every woman is entitled to free legal services in India, regardless of her income. This includes a free lawyer, preparation of documents and court fees exemption, provided through the Legal Services Authorities.",
  "example": "You need to file for maintenance, defend a case, or deal with any legal problem but cannot afford a lawyer. NALSA and your State Legal Services Authority must provide one free of cost.",
  "provisions": [
   "Article 39A, Constitution of India",
   "Legal Services Authorities Act, 1987"
  ],
  "steps": [
   "Visit the District Legal Services Authority (DLSA) office in your district court, or call NALSA helpline 15100.",
   "Carry an ID proof; women do not need to prove income for eligibility.",
   "You can also apply online through NALSA’s legal aid portal (nalsa.gov.in)."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "equal-pay",
  "title": "Right to Equal Pay for Equal Work",
  "category": "Women''s Rights",
  "explanation": "An employer must pay men and women the same wages for the same work or work of a similar nature, and cannot discriminate in recruitment, training, promotion or working conditions on the ground of sex.",
  "example": "You and a male colleague do the same job but your salary or daily wage is lower because you are a woman. That is illegal, and asking about wages to compare is not wrongdoing on your part.",
  "provisions": [
   "Equal Remuneration Act, 1976 (now subsumed under the Code on Wages, 2019)"
  ],
  "steps": [
   "Collect proof: offer letters, payslips, attendance and duty rosters.",
   "Complain to the labour commissioner’s office of your district.",
   "The labour authorities can hear such complaints and pursue recovery of underpaid wages."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "maternity-benefit",
  "title": "Right to Maternity Benefit",
  "category": "Women''s Rights",
  "explanation": "Women working in most establishments are entitled to paid maternity leave of up to 26 weeks for the first two children (12 weeks for later children), plus nursing breaks after returning to work. Establishments with 50 or more employees must provide a crèche facility.",
  "example": "Your employer cuts your salary or threatens to replace you because you are pregnant, or refuses paid leave after childbirth. Both violate the Maternity Benefit Act.",
  "provisions": [
   "Maternity Benefit Act, 1961 (as amended in 2017)"
  ],
  "steps": [
   "Inform your employer in writing about your pregnancy and expected delivery date.",
   "Apply for maternity leave before or after delivery as your workplace rules allow.",
   "If denied, complain to the labour commissioner with your employment proof and correspondence."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "zero-fir",
  "title": "Right to File a Zero FIR",
  "category": "Women''s Rights",
  "explanation": "A woman (and indeed any person) can report a cognizable offence at ANY police station in India, regardless of where the crime happened. That station must register the \"Zero FIR\" and transfer it to the station with jurisdiction. Refusing to register a cognizable offence is itself an offence.",
  "example": "An offence happens while you are travelling, and the police station where you report says \"the crime did not happen in our area\". They must still register your FIR and forward it.",
  "provisions": [
   "Section 154, Code of Criminal Procedure, 1973 (now Section 173, Bharatiya Nagarik Suraksha Sanhita, 2023)",
   "Justice Verma Committee recommendations, 2013"
  ],
  "steps": [
   "Go to the nearest police station and clearly state you want a Zero FIR registered.",
   "Ask for a free copy of the FIR — it is your right.",
   "If refused, complain to the Superintendent of Police or file online at the state police / cybercrime portal."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://ncw.gov.in",
   "https://nalsa.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "six-consumer-rights",
  "title": "The Six Consumer Rights",
  "category": "Consumer Rights",
  "explanation": "Indian law recognises six rights of every consumer: the right to be protected against hazardous goods, to be informed about quality and price, to be assured of choice, to be heard, to seek redressal against unfair practices, and to consumer awareness.",
  "example": "You bought a pressure cooker whose safety failed, or a service was sold with promises that were never kept. These situations fall squarely within the rights the Consumer Protection Act gives you.",
  "provisions": [
   "Section 2(9), Consumer Protection Act, 2019"
  ],
  "steps": [
   "Always keep the bill, warranty card and packaging for as long as the warranty runs.",
   "Complain first to the seller or manufacturer in writing — many disputes end here.",
   "If ignored, use the National Consumer Helpline 1915 or e-Jagriti (e-jagriti.gov.in) to escalate."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://consumerhelpline.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "overcharging-mrp",
  "title": "No Charging Above MRP",
  "category": "Consumer Rights",
  "explanation": "A shop cannot sell a packaged product above its printed Maximum Retail Price. Selling above MRP is an offence under the Legal Metrology framework, and you can insist on a printed bill showing the price you paid.",
  "example": "A shop or vendor demands more than the printed MRP for a bottle or snack, saying \"this is the market rate\". You are entitled to pay only the MRP and to get a bill if you ask.",
  "provisions": [
   "Legal Metrology Act, 2009 and Legal Metrology (Packaged Commodities) Rules, 2011"
  ],
  "steps": [
   "Politely refuse to pay above MRP and ask for the printed price.",
   "Ask for a bill or cash memo — traders must display price lists for many items.",
   "Report overcharging to the local Legal Metrology (Weights and Measures) department or the consumer helpline 1915."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://consumerhelpline.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "defective-product-service",
  "title": "Defective Products and Poor Services",
  "category": "Consumer Rights",
  "explanation": "If a product is defective or a service is deficient, you can claim repair, replacement, refund or compensation through the Consumer Commissions. District Commissions handle claims up to ₹50 lakh, State Commissions up to ₹2 crore, and the National Commission above that.",
  "example": "Your new phone stops working within warranty and the company refuses repair, or a builder delays possession beyond the agreed date. You can file a complaint yourself, without a lawyer, for a small fee.",
  "provisions": [
   "Consumer Protection Act, 2019 (Sections 34 to 38, complaint and procedure)",
   "Consumer Protection (Jurisdiction of the District Commission, the State Commission and the National Commission) Rules, 2021"
  ],
  "steps": [
   "Send a written complaint to the company first and keep proof of sending.",
   "File your complaint within 2 years of the cause of action, on e-Jagriti (e-jagriti.gov.in) or at the Commission in person.",
   "Attach bills, warranty papers, emails and photographs. A lawyer is optional for consumer complaints."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://consumerhelpline.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "ecommerce-complaints",
  "title": "Online Shopping Complaints",
  "category": "Consumer Rights",
  "explanation": "E-commerce platforms are directly covered by consumer law. They must display seller details, prices and return/refund policies, cannot cancel orders after accepting payment without reason, and remain accountable for unfair practices — including dark patterns and fake reviews.",
  "example": "An online order arrives broken, the platform refuses a refund promised in its policy, or a \"discount\" was created by inflating the original price. All of these are actionable complaints.",
  "provisions": [
   "Consumer Protection Act, 2019",
   "Consumer Protection (E-Commerce) Rules, 2020",
   "Guidelines for Prevention and Regulation of Dark Patterns, 2023 (CCPA)"
  ],
  "steps": [
   "Complain through the platform’s helpdesk and save screenshots of the order, payment and chat.",
   "Escalate to the National Consumer Helpline 1915 or file on e-Jagriti if unresolved.",
   "For payment fraud (money actually stolen), first call cyber helpline 1930 immediately."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://consumerhelpline.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "unfair-trade-practice",
  "title": "Unfair Trade Practices and Misleading Advertisements",
  "category": "Consumer Rights",
  "explanation": "False claims about a product, fake discounts, misleading advertisements, hoarding and bundling without consent are \"unfair trade practices\". The Central Consumer Protection Authority (CCPA) can investigate, order recalls, refund and penalise misleading advertisers — including endorsers.",
  "example": "A health product claims to cure a disease it cannot, or a shop advertises a price it never intends to honour to pull you in. You can complain to the CCPA and the Consumer Commission.",
  "provisions": [
   "Sections 2(47) and 21, Consumer Protection Act, 2019 (CCPA powers)"
  ],
  "steps": [
   "Save the advertisement, label or bill that proves the claim.",
   "Complain to the CCPA through the National Consumer Helpline 1915 or the CCPA grievance portal on consumerhelpline.gov.in.",
   "You may also claim compensation for harm caused by a misleading advertisement."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://consumerhelpline.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "online-financial-fraud",
  "title": "Reporting Online Financial Fraud",
  "category": "Cybercrime Awareness",
  "explanation": "If money is stolen through UPI, net banking or a fake app, speed matters most. Report immediately on helpline 1930 or cybercrime.gov.in — banks and platforms can be directed to freeze the stolen money before it is dispersed. This is called acting within the \"golden hour\".",
  "example": "You shared an OTP or clicked a payment link and money left your account within minutes. Call 1930 right away — victims who report within the first hour have the best chance of recovery.",
  "provisions": [
   "Section 66D, Information Technology Act, 2000 (cheating by personation using a computer resource)",
   "Cheating provisions of the Bharatiya Nyaya Sanhita, 2023 (formerly Sections 415–420, IPC)",
   "RBI customer protection circulars on unauthorised transactions (limited customer liability)"
  ],
  "steps": [
   "Call 1930 immediately, then file on cybercrime.gov.in with the transaction ID.",
   "Inform your bank’s fraud desk and ask them to flag the transaction.",
   "Never share OTPs, PINs or CVV — no bank, RBI officer or police ever asks for them."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://cybercrime.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "identity-theft",
  "title": "Identity Theft and Misuse of Your Documents",
  "category": "Cybercrime Awareness",
  "explanation": "Fraudulently using someone’s password, digital signature, Aadhaar or any other unique identification feature is a punishable offence. If someone opens accounts, takes loans or creates profiles in your name, the law treats it as identity theft.",
  "example": "You receive an OTP for a loan you never applied for, or discover a fake social media account using your photos. Report it — misuse of your Aadhaar or PAN is identity theft.",
  "provisions": [
   "Section 66C, Information Technology Act, 2000 (punishment up to 3 years and fine up to ₹1 lakh)",
   "Aadhaar (Targeted Delivery of Financial and Other Subsidies) Act, 2016 — UIDAI grievance process"
  ],
  "steps": [
   "Report on cybercrime.gov.in and at your local police station; keep the complaint number.",
   "For Aadhaar misuse, call UIDAI helpline 1947 or raise a grievance on uidai.gov.in.",
   "For credit misuse, get your credit report and raise a dispute with credit bureaus (CIBIL and others)."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://cybercrime.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "cyber-harassment-women",
  "title": "Cyberstalking and Harassment (Especially of Women)",
  "category": "Cybercrime Awareness",
  "explanation": "Repeated unwanted contact, threats, obscene messages, morphed photos or watching/leaking private images are crimes. Women can complain to any police station, and platforms must respond to takedown requests for intimate images shared without consent.",
  "example": "An ex-partner keeps messaging threats, someone circulates your edited photos, or a stranger sends obscene content despite being blocked. You can act without going to the police station where the perpetrator lives.",
  "provisions": [
   "Sections 66E and 67, Information Technology Act, 2000 (privacy violation; obscene content)",
   "Section 78, Bharatiya Nyaya Sanhita, 2023 (stalking, including cyberstalking; formerly Section 354D, IPC)"
  ],
  "steps": [
   "Do not delete the evidence — take screenshots with dates and usernames.",
   "Report on cybercrime.gov.in — it has a dedicated \"Women/Child related crime\" category with priority handling.",
   "Block and report the account on the platform as well.",
   "You may file the complaint at any police station, or through the National/State Commission for Women."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://cybercrime.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "digital-data-protection",
  "title": "Your Data and Privacy",
  "category": "Cybercrime Awareness",
  "explanation": "The Supreme Court has held that privacy is part of the fundamental right to life and liberty. The Digital Personal Data Protection Act, 2023 gives you the right to know what personal data of yours is being processed, to get it corrected or erased, and to nominate someone to exercise these rights.",
  "example": "An app demands contacts and location it does not need, keeps spamming you after you opt out, or a company leaks your data. You can demand to know how your data is used and ask for correction or erasure.",
  "provisions": [
   "Digital Personal Data Protection Act, 2023",
   "Justice K.S. Puttaswamy v. Union of India (2017), Supreme Court of India"
  ],
  "steps": [
   "Review app permissions on your phone and remove ones the app does not need.",
   "Send a written request to the company’s grievance officer (their details must be on the website/app).",
   "If unresolved, complain to the Data Protection Board once operational, or to sector regulators (RBI/TRAI as applicable)."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://cybercrime.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "cyber-complaint-guide",
  "title": "How to Report Any Cybercrime",
  "category": "Cybercrime Awareness",
  "explanation": "Cybercrime can be reported online from anywhere in India — you do not need to travel. Every district also has a cyber police cell. Complaints about fraud, hacking, fake profiles and harassment all follow the same channel.",
  "example": "You are not sure whether a problem \"counts\" as a cybercrime — hacking of your email, a fake profile, a threatening message or an online scam. All of these can be reported the same way.",
  "provisions": [
   "Information Technology Act, 2000 (Sections 43 to 66F cover most cyber offences)",
   "Bharatiya Nyaya Sanhita, 2023 — offline offences committed online remain punishable"
  ],
  "steps": [
   "Preserve everything: screenshots, URLs, emails, transaction IDs, phone numbers.",
   "File online at cybercrime.gov.in or call 1930 for financial fraud.",
   "Also inform the local police station — they are required to register your complaint.",
   "Follow up with the complaint reference number you receive."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://cybercrime.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "appointment-letter",
  "title": "Right to a Written Appointment Document",
  "category": "Labour Rights",
  "explanation": "Workplace safety and conditions law requires employers to issue a letter of appointment to every employee. A written document protects you when wages are cut, employment is terminated or the employer denies you ever worked there.",
  "example": "Your employer says \"there is no need for papers\" or delays your appointment letter for months. You are entitled to one, and it is your strongest proof of employment.",
  "provisions": [
   "Occupational Safety, Health and Working Conditions Code, 2020 (appointment letter requirement)"
  ],
  "steps": [
   "Ask in writing (email or SMS is fine) for your appointment letter.",
   "Keep your own records meanwhile: ID card, uniform issue slips, attendance photos, salary entries.",
   "If refused, raise it with the labour commissioner’s office for your district."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "timely-wages",
  "title": "Right to Timely Payment of Wages",
  "category": "Labour Rights",
  "explanation": "Wage periods cannot exceed one month, and wages must be paid before a fixed deadline after the wage period ends — the 7th of the next month for most establishments, the 10th where wages are paid through other channels. Unauthorised deductions are illegal.",
  "example": "Your employer holds \"one month salary as deposit\", delays wages for weeks, or deducts money as \"fine\" without authority. All of these violate the Payment of Wages Act.",
  "provisions": [
   "Payment of Wages Act, 1936 (Sections 4 to 7)"
  ],
  "steps": [
   "Demand your wages in writing and keep the reply.",
   "File a claim before the authority under the Payment of Wages Act through the labour commissioner.",
   "Claims are meant to be decided quickly, and delayed wages can attract compensation."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "minimum-wages",
  "title": "Right to Minimum Wages",
  "category": "Labour Rights",
  "explanation": "Both the central and state governments fix minimum rates of wages for scheduled employments. Paying any worker less than the notified minimum wage is illegal, and the worker can claim the difference plus compensation.",
  "example": "You are paid ₹250 for a full day in an employment whose notified minimum wage is higher. You can claim the shortfall from the labour authorities.",
  "provisions": [
   "Minimum Wages Act, 1948",
   "Code on Wages, 2019 (subsumes the Minimum Wages Act as states implement it)"
  ],
  "steps": [
   "Check the notified minimum wage for your employment on the state labour department website or the VCW (wage rate) index of the Labour Bureau.",
   "Complain to the labour inspector or labour commissioner — your identity can be kept confidential on request.",
   "Claims for the shortfall can be filed with the authority appointed under the Act."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "safe-workplace",
  "title": "Right to a Safe Workplace",
  "category": "Labour Rights",
  "explanation": "Employers must provide a safe and healthy workplace: safe machines, ventilation, drinking water, first aid, working hours and rest intervals, and freedom from harassment. Sexual harassment committees are mandatory in every workplace with 10 or more employees.",
  "example": "Your factory has no safety guards on machines, no first aid box, or makes you work 14-hour shifts without overtime. These are violations you can report.",
  "provisions": [
   "Factories Act, 1948",
   "Occupational Safety, Health and Working Conditions Code, 2020",
   "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013"
  ],
  "steps": [
   "Report unsafe conditions to the factory inspectorate or the labour department in writing.",
   "For harassment, file with the Internal Committee (or Local Committee) as described in the Women’s Rights section.",
   "Work-related injuries should be reported immediately and in writing — compensation law (Employees’ Compensation Act, 1923) may apply."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "bonded-labour",
  "title": "Freedom from Bonded and Forced Labour",
  "category": "Labour Rights",
  "explanation": "The bonded labour system is completely abolished. Any agreement where a person works to repay a \"debt\" to a landlord or employer is void. District vigilance committees exist to identify and release bonded labourers and help their rehabilitation.",
  "example": "A family works on a farm or brick kiln for years because a small loan \"keeps growing\", or an employer keeps original documents to force workers to stay. This is bonded labour and it is a crime.",
  "provisions": [
   "Article 23, Constitution of India",
   "Bonded Labour System (Abolition) Act, 1976"
  ],
  "steps": [
   "Report to the District Collector, local police or a civil society organisation working on bonded labour.",
   "Vigilance committees can order release and economic rehabilitation.",
   "Released bonded labourers are entitled to rehabilitation benefits under the central and state schemes."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "gratuity-epf",
  "title": "Right to Gratuity and Provident Fund",
  "category": "Labour Rights",
  "explanation": "Employees with 5 years of continuous service in covered establishments are entitled to gratuity — 15 days’ wages for every completed year. Employees in covered establishments must also be enrolled for EPF, with the employer contributing its share. Both are your money, not favours.",
  "example": "You left a job after 8 years and the employer refuses gratuity, or deducts PF from your salary but never deposits it. You can claim both through the authorities.",
  "provisions": [
   "Payment of Gratuity Act, 1972",
   "Employees’ Provident Funds and Miscellaneous Provisions Act, 1952"
  ],
  "steps": [
   "Apply for gratuity in writing to the employer within the prescribed time after leaving.",
   "For PF, check your passbook on the EPFO member portal (epfindia.gov.in) and raise a claim online.",
   "If refused, complain to the Regional Provident Fund Commissioner or the controlling authority for gratuity (usually the labour commissioner)."
  ],
  "jurisdiction_scope": "Central",
  "applicable_state": null,
  "source_urls": [
   "https://labour.gov.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority."
 },
 {
  "topic_id": "written-rent-agreement",
  "title": "Always Keep a Written Rent Agreement",
  "category": "Tenant and Rental Rights",
  "explanation": "A written agreement protects both sides: rent, deposit, notice period, repairs and responsibilities should all be on paper. Depending on your state, agreements beyond a certain term need registration and stamp duty — an unregistered one can weaken your case.",
  "example": "The landlord suddenly says the rent was \"always different\" or the deposit \"was never two months\". Without a written agreement, proving the real terms becomes very hard.",
  "provisions": [
   "Registration Act, 1908 (registration requirements vary by state and term)",
   "State-specific Rent Control Acts and the Model Tenancy Act, 2019 (where adopted)"
  ],
  "steps": [
   "Insist on a written agreement, even for 11 months, and read it before signing.",
   "Pay rent by traceable means (UPI/bank transfer) or always take signed receipts.",
   "Photograph the property condition when you move in and when you leave."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "security-deposit",
  "title": "Getting Your Security Deposit Back",
  "category": "Tenant and Rental Rights",
  "explanation": "The deposit is your money held as security, not the landlord’s income. The Model Tenancy Act, 2019 — a model law that states may adopt — proposes caps of two months’ rent for homes, but currently the applicable limits and timelines depend on your state’s law. Normal wear and tear cannot be deducted.",
  "example": "You leave the flat clean with nothing broken, but the landlord keeps the deposit claiming \"repainting\" and \"general damage\". Ordinary wear from living there is not damage.",
  "provisions": [
   "Model Tenancy Act, 2019 (Section 11 — deposit limits; a model law adopted state by state)",
   "Applicable state Rent Control Act / tenancy law"
  ],
  "steps": [
   "Before moving out, request an inspection and give a forwarding address in writing.",
   "Send a written demand for the deposit with a deadline and keep proof of delivery.",
   "If refused, file a civil claim in court, or a consumer complaint where a service relationship exists; free legal aid can guide you."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "rent-increase",
  "title": "Rent Increases Must Follow Rules",
  "category": "Tenant and Rental Rights",
  "explanation": "In states with rent control laws, rent increases are capped and cannot be arbitrary. Where the Model Tenancy framework applies, a landlord must give at least three months’ notice before revising rent — it cannot be sprung on the tenant at the end of the month.",
  "example": "The landlord doubles the rent overnight and threatens eviction if you do not pay by tomorrow. In most cases, a notice period applies and sudden demands can be challenged.",
  "provisions": [
   "State Rent Control Acts (e.g. Delhi Rent Act, 1995; Maharashtra Rent Control Act, 1999)",
   "Model Tenancy Act, 2019 (Section 13 — notice for revision, where adopted)"
  ],
  "steps": [
   "Check your agreement for the notice and revision clause.",
   "Reply in writing asking for the legal basis of the increase.",
   "Contact the rent authority of your city (where it exists) or seek free legal advice from DLSA."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "essential-services",
  "title": "Water and Electricity Cannot Be Cut to Force You Out",
  "category": "Tenant and Rental Rights",
  "explanation": "A landlord cannot disconnect water, electricity or other essential services to pressurise a tenant to vacate. Self-help eviction — throwing out belongings, changing locks, or threats — is illegal; eviction must go through the lawful process.",
  "example": "You disagreed with the landlord, and the next morning the water connection is cut or your belongings are on the street. You can approach the rent authority and the police immediately.",
  "provisions": [
   "Model Tenancy Act, 2019 (Sections 23 to 24 — prohibition of essential service cuts and self-help eviction, where adopted)",
   "State Rent Control Acts (penal provisions against service disconnection)"
  ],
  "steps": [
   "Complain immediately to the police (it can amount to criminal intimidation) and to the rent authority.",
   "Document everything: photos of cut lines, thrown belongings, witnesses.",
   "File for restoration of services and damages through the rent authority or court."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "lawful-eviction",
  "title": "Eviction Only Through Legal Process",
  "category": "Tenant and Rental Rights",
  "explanation": "A tenant cannot simply be thrown out. Eviction requires grounds recognised by law — such as non-payment of rent, bona fide need of the landlord, or misuse of the premises — and an order from the rent authority or court. Courts have held that even unauthorised occupants get due process, because shelter is tied to the right to life.",
  "example": "The landlord wants the flat for a relative and demands you vacate \"by next week\". Unless your agreement’s notice period and law are followed, you cannot be forcibly removed.",
  "provisions": [
   "State Rent Control Acts (eviction grounds and procedure)",
   "Olga Tellis v. Bombay Municipal Corporation (1985), Supreme Court of India — eviction requires due process"
  ],
  "steps": [
   "Do not vacate under pressure without checking your agreement and legal notice period.",
   "Respond to any legal notice in writing, within its deadline.",
   "Attend the hearing if the landlord files an eviction case — ignoring it leads to ex-parte orders.",
   "Seek free legal aid at your DLSA if you cannot afford a lawyer."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 },
 {
  "topic_id": "landlord-repairs",
  "title": "Repairs and Tenant Duties",
  "category": "Tenant and Rental Rights",
  "explanation": "Major structural repairs — roof, walls, water supply, wiring — are generally the landlord’s responsibility, while the tenant handles day-to-day upkeep. The exact split should be written in the rent agreement; where the Model Tenancy framework applies, landlords must keep the premises fit for living.",
  "example": "The ceiling leaks in monsoon and the landlord says \"adjust, it happens every year\". Structural neglect that makes the home unliveable can be reported and, in serious cases, is a ground to act legally.",
  "provisions": [
   "State Rent Control Acts (repair obligations)",
   "Model Tenancy Act, 2019 (Sections 15 to 16 — maintenance duties, where adopted)"
  ],
  "steps": [
   "Give the landlord written notice of the problem, with a reasonable deadline and photographs.",
   "Keep the receipts if you repair something the landlord refused to fix — some laws allow adjustment against rent.",
   "For habitability emergencies, contact the municipal authority and take free legal advice."
  ],
  "jurisdiction_scope": "State",
  "applicable_state": null,
  "source_urls": [
   "https://www.indiacode.nic.in"
  ],
  "verification_status": "source_verified",
  "review_notes": "Imported from the CivicShield curated dataset (RAG preparation stage). Content was compiled and source-checked against official Indian government portals by the project team, but has NOT been reviewed by a qualified lawyer. Cite as general awareness material, not as approved legal authority. State-specific: exact rates, caps and procedure vary by state."
 }
]'::jsonb::jsonb) AS r(
  topic_id text, title text, category text, explanation text, example text,
  provisions text[], steps text[], jurisdiction_scope text, applicable_state text,
  source_urls text[], verification_status text, review_notes text
)
ON CONFLICT (topic_id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  explanation = EXCLUDED.explanation,
  example = EXCLUDED.example,
  provisions = EXCLUDED.provisions,
  steps = EXCLUDED.steps,
  jurisdiction_scope = EXCLUDED.jurisdiction_scope,
  applicable_state = EXCLUDED.applicable_state,
  source_urls = EXCLUDED.source_urls,
  review_notes = CASE
    WHEN k.verification_status = 'legal_reviewed' THEN k.review_notes
    ELSE EXCLUDED.review_notes
  END,
  verification_status = CASE
    WHEN k.verification_status = 'legal_reviewed' THEN k.verification_status
    ELSE EXCLUDED.verification_status
  END,
  last_reviewed_at = k.last_reviewed_at;

