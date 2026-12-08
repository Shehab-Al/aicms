// Insurance & Takaful Chatbot Evaluation Survey (supervisor's instrument), adapted to AI-CMS.
// Codes, sections and the 5-point scale are unchanged; wording is adjusted only where a feature differs in AI-CMS.

export const SURVEY_A = [
  { code: 'A2', en: 'Type of policy / plan', bm: 'Jenis polisi / pelan', options: [
    ['Motor / General', 'Motor / Am'], ['Medical & Health', 'Perubatan & Kesihatan'], ['Life / Family Takaful', 'Hayat / Takaful Keluarga'],
    ['Travel / Personal Accident', 'Perjalanan / Kemalangan Diri'], ['Not a policyholder yet', 'Belum memegang polisi']] },
  { code: 'A3', en: 'Primary purpose of using the chatbot', bm: 'Tujuan utama menggunakan chatbot', options: [
    ['Check policy coverage / renewal date', 'Semak perlindungan / tarikh pembaharuan polisi'], ['Renew a policy or follow up a claim', 'Memperbaharui polisi atau susulan tuntutan'],
    ['Lodge or track a complaint', 'Membuat atau menjejak aduan'], ['Ask about products or discounts', 'Bertanya tentang produk atau diskaun'], ['General customer support', 'Sokongan pelanggan am']] },
  { code: 'A4', en: 'Frequency of chatbot usage (any insurance chatbot)', bm: 'Kekerapan menggunakan chatbot (mana-mana chatbot insurans)', options: [
    ['First-time user', 'Pengguna kali pertama'], ['Rarely (1–2 times/year)', 'Jarang (1–2 kali/tahun)'], ['Occasionally (3–5 times/year)', 'Kadang-kadang (3–5 kali/tahun)'], ['Frequently (monthly or more)', 'Kerap (bulanan atau lebih)']] },
  { code: 'A5', en: 'Language used during the interaction', bm: 'Bahasa yang digunakan semasa interaksi', options: [
    ['English', 'Bahasa Inggeris'], ['Bahasa Melayu', 'Bahasa Melayu'], ['Mixed (English & Bahasa Melayu)', 'Campuran (Bahasa Inggeris & Bahasa Melayu)'], ['Other', 'Lain-lain']] },
]

export const SURVEY_B = [
  { key: 'ACC', en: 'Policy Accuracy & Information Quality', bm: 'Ketepatan Polisi & Kualiti Maklumat', items: [
    ['ACC1', 'The chatbot provided accurate information about my policy, renewal date and complaint status.', 'Chatbot memberikan maklumat yang tepat tentang polisi, tarikh pembaharuan dan status aduan saya.'],
    ['ACC2', 'The responses given by the chatbot were clear, unambiguous, and easy to understand.', 'Jawapan yang diberikan oleh chatbot jelas, tidak mengelirukan dan mudah difahami.'],
    ['ACC3', 'The chatbot correctly understood insurance/takaful terminology and the local context.', 'Chatbot memahami istilah insurans/takaful dan konteks tempatan dengan betul.'],
    ['ACC4', 'I did not notice contradictory or fabricated (hallucinated) policy details during the chat.', 'Saya tidak perasan sebarang butiran polisi yang bercanggah atau direka (halusinasi) semasa sembang.'],
  ] },
  { key: 'TSK', en: 'Task Completion & Functional Capability', bm: 'Penyelesaian Tugasan & Keupayaan Fungsian', items: [
    ['TSK1', 'The chatbot helped me complete my intended task (e.g. renewal date, complaint status or insurance enquiry) effectively.', 'Chatbot membantu saya menyelesaikan tugasan saya (cth. tarikh pembaharuan, status aduan atau pertanyaan insurans) dengan berkesan.'],
    ['TSK2', 'The step-by-step guidance for submitting a complaint, renewal or claim follow-up (including attaching documents) was straightforward.', 'Panduan langkah demi langkah untuk menghantar aduan, pembaharuan atau susulan tuntutan (termasuk melampirkan dokumen) adalah mudah.'],
    ['TSK3', 'The chatbot provided relevant and personalised answers based on my own policies and complaints.', 'Chatbot memberikan jawapan yang relevan dan khusus berdasarkan polisi dan aduan saya sendiri.'],
    ['TSK4', 'Using the chatbot saved me significant time compared to calling or visiting the CODEX office.', 'Menggunakan chatbot menjimatkan banyak masa berbanding menelefon atau pergi ke pejabat CODEX.'],
  ] },
  { key: 'TRV', en: 'Trust, Data Privacy & Security Compliance', bm: 'Kepercayaan, Privasi Data & Pematuhan Keselamatan', items: [
    ['TRV1', 'I felt confident sharing personal details (e.g. policy number or ticket number) with the chatbot.', 'Saya yakin untuk berkongsi butiran peribadi (cth. nombor polisi atau nombor tiket) dengan chatbot.'],
    ['TRV2', 'The system clearly communicated how my personal and financial data would be protected.', 'Sistem menerangkan dengan jelas bagaimana data peribadi dan kewangan saya dilindungi.'],
    ['TRV3', 'I trust the chatbot to give reliable financial and coverage information without hidden terms.', 'Saya percaya chatbot memberikan maklumat kewangan dan perlindungan yang boleh dipercayai tanpa terma tersembunyi.'],
    ['TRV4', 'The chatbot only disclosed my own policy and complaint details after I had logged in securely.', 'Chatbot hanya mendedahkan butiran polisi dan aduan saya sendiri selepas saya log masuk dengan selamat.'],
  ] },
  { key: 'HUM', en: 'Human Escalation & Empathy', bm: 'Pemindahan kepada Manusia & Empati', items: [
    ['HUM1', 'When my enquiry became too complex, the chatbot offered a smooth transfer to CODEX staff.', 'Apabila pertanyaan saya terlalu rumit, chatbot menawarkan pemindahan yang lancar kepada kakitangan CODEX.'],
    ['HUM2', 'During the handoff to staff, I did not have to repeat information I had already provided.', 'Semasa dipindahkan kepada kakitangan, saya tidak perlu mengulang maklumat yang telah saya berikan.'],
    ['HUM3', 'The chatbot maintained an empathetic, polite, and supportive tone appropriate for stressful situations (e.g. accidents or medical claims).', 'Chatbot mengekalkan nada yang empati, sopan dan menyokong yang sesuai untuk situasi tertekan (cth. kemalangan atau tuntutan perubatan).'],
    ['HUM4', 'The chatbot recognised my frustration or urgency and prioritised connecting me to human assistance.', 'Chatbot menyedari kekecewaan atau keperluan segera saya dan mengutamakan menghubungkan saya dengan bantuan manusia.'],
  ] },
  { key: 'USB', en: 'Usability & Conversational Flow', bm: 'Kebolehgunaan & Aliran Perbualan', items: [
    ['USB1', 'The chatbot interface was intuitive and easy to navigate.', 'Antara muka chatbot intuitif dan mudah digunakan.'],
    ['USB2', 'The chatbot responded promptly without noticeable technical delays.', 'Chatbot memberi respons dengan pantas tanpa kelewatan teknikal yang ketara.'],
    ['USB3', 'The chatbot understood my queries even when I used casual phrasing or mixed languages (e.g. English and Bahasa Melayu).', 'Chatbot memahami pertanyaan saya walaupun saya menggunakan bahasa santai atau bahasa campuran (cth. Bahasa Inggeris dan Bahasa Melayu).'],
    ['USB4', 'Overall, I felt in control of the conversation rather than stuck in repetitive automated loops.', 'Secara keseluruhan, saya berasa mengawal perbualan dan tidak terperangkap dalam jawapan automatik yang berulang.'],
  ] },
  { key: 'SAT', en: 'Overall Satisfaction & Continuance Intention', bm: 'Kepuasan Keseluruhan & Niat Penggunaan Berterusan', items: [
    ['SAT1', 'Overall, I am satisfied with the service quality provided by this chatbot.', 'Secara keseluruhan, saya berpuas hati dengan kualiti perkhidmatan chatbot ini.'],
    ['SAT2', 'I intend to use this chatbot again for future policy, renewal or complaint enquiries.', 'Saya berhasrat menggunakan chatbot ini lagi untuk pertanyaan polisi, pembaharuan atau aduan pada masa hadapan.'],
    ['SAT3', 'I would recommend using this chatbot to other CODEX members.', 'Saya akan mengesyorkan chatbot ini kepada ahli CODEX yang lain.'],
  ] },
]
export const SURVEY_CODES = SURVEY_B.flatMap((g) => g.items.map((i) => i[0]))

export const SURVEY_C = [
  ['C1', 'What specific task or question did the chatbot handle best during your session?', 'Tugasan atau soalan apakah yang paling baik dikendalikan oleh chatbot semasa sesi anda?'],
  ['C2', 'Did you encounter any inaccurate policy details, misunderstandings, or frustrating loops? Please describe briefly.', 'Adakah anda menemui butiran polisi yang tidak tepat, salah faham atau jawapan berulang yang mengecewakan? Sila terangkan secara ringkas.'],
  ['C3', 'What improvements would make you feel more comfortable using a chatbot for insurance claims, renewals or complaints?', 'Apakah penambahbaikan yang akan membuatkan anda lebih selesa menggunakan chatbot untuk tuntutan, pembaharuan atau aduan insurans?'],
]

export const LIKERT = [['Strongly Disagree', 'Sangat Tidak Setuju', 'SD'], ['Disagree', 'Tidak Setuju', 'D'], ['Neutral', 'Neutral', 'N'], ['Agree', 'Setuju', 'A'], ['Strongly Agree', 'Sangat Setuju', 'SA']]

export const constructMeans = (b) => Object.fromEntries(SURVEY_B.map((g) => {
  const v = g.items.map((i) => b?.[i[0]]).filter((x) => typeof x === 'number')
  return [g.key, v.length ? v.reduce((a, c) => a + c, 0) / v.length : null]
}))
