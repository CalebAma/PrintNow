// ===== MOCK DATA =====

const USERS = [
  { id: 'u1', name: 'Kwame Asante', email: 'kwame@ug.edu.gh', password: 'demo123', role: 'student', avatar: 'KA', department: 'Computer Science', studentId: '10812345', joinDate: '2024-01-15' },
  { id: 'u2', name: 'Ama Boateng', email: 'ama@ug.edu.gh', password: 'demo123', role: 'student', avatar: 'AB', department: 'Business Admin', studentId: '10812346', joinDate: '2024-02-03' },
  { id: 'u3', name: 'Kofi Mensah', email: 'kofi@ug.edu.gh', password: 'demo123', role: 'student', avatar: 'KM', department: 'Engineering', studentId: '10812347', joinDate: '2024-01-20' },
  { id: 'u4', name: 'Abena Osei', email: 'abena@ug.edu.gh', password: 'demo123', role: 'student', avatar: 'AO', department: 'Law', studentId: '10812348', joinDate: '2024-03-01' },
  { id: 'op1', name: 'Print Shop Operator', email: 'operator@printnow.gh', password: 'demo123', role: 'operator', avatar: 'OP', department: 'Main Print Shop' },
  { id: 'admin1', name: 'Admin User', email: 'admin@printnow.gh', password: 'demo123', role: 'admin', avatar: 'AD', department: 'System Admin' },
];

const INITIAL_ORDERS = [
  { id: 'ORD-2024-001', userId: 'u1', studentName: 'Kwame Asante', fileName: 'Final_Year_Project.pdf', fileSize: '2.4 MB', pages: 48, copies: 2, color: false, doubleSided: true, binding: 'spiral', paperSize: 'A4', status: 'ready', price: 8.40, createdAt: '2024-12-17T08:30:00Z', estimatedReady: '2024-12-17T10:00:00Z', notes: '' },
  { id: 'ORD-2024-002', userId: 'u2', studentName: 'Ama Boateng', fileName: 'Business_Plan.docx', fileSize: '890 KB', pages: 15, copies: 3, color: true, doubleSided: false, binding: 'staple', paperSize: 'A4', status: 'printing', price: 6.75, createdAt: '2024-12-17T09:00:00Z', estimatedReady: '2024-12-17T10:45:00Z', notes: '' },
  { id: 'ORD-2024-003', userId: 'u3', studentName: 'Kofi Mensah', fileName: 'Engineering_Drawings.pdf', fileSize: '5.1 MB', pages: 8, copies: 1, color: true, doubleSided: false, binding: 'none', paperSize: 'A3', status: 'pending', price: 4.50, createdAt: '2024-12-17T10:00:00Z', estimatedReady: '2024-12-17T11:30:00Z', notes: '' },
  { id: 'ORD-2024-004', userId: 'u1', studentName: 'Kwame Asante', fileName: 'CV_2024.pdf', fileSize: '320 KB', pages: 2, copies: 5, color: false, doubleSided: false, binding: 'none', paperSize: 'A4', status: 'collected', price: 1.50, createdAt: '2024-12-16T14:30:00Z', estimatedReady: '2024-12-16T15:30:00Z', notes: '' },
  { id: 'ORD-2024-005', userId: 'u4', studentName: 'Abena Osei', fileName: 'Case_Study_Analysis.pdf', fileSize: '1.8 MB', pages: 22, copies: 1, color: false, doubleSided: true, binding: 'perfect', paperSize: 'A4', status: 'pending', price: 5.20, createdAt: '2024-12-17T10:45:00Z', estimatedReady: '2024-12-17T12:00:00Z', notes: '' },
];

const INITIAL_NOTIFICATIONS = [
  { id: 'n1', userId: 'u1', orderId: 'ORD-2024-001', message: 'Your order ORD-2024-001 is ready for pickup!', type: 'ready', time: '10:15 AM', read: false },
  { id: 'n2', userId: 'u2', orderId: 'ORD-2024-002', message: 'Printing started for ORD-2024-002', type: 'printing', time: '10:20 AM', read: false },
  { id: 'n3', userId: 'u1', orderId: 'ORD-2024-004', message: 'Order ORD-2024-004 was collected successfully', type: 'collected', time: 'Yesterday', read: true },
];

const REVENUE_DATA = [
  { month: 'Jul', revenue: 1240, orders: 48 },
  { month: 'Aug', revenue: 1890, orders: 73 },
  { month: 'Sep', revenue: 2340, orders: 91 },
  { month: 'Oct', revenue: 2100, orders: 84 },
  { month: 'Nov', revenue: 2780, orders: 108 },
  { month: 'Dec', revenue: 3120, orders: 124 },
];

const PRICING = {
  bw_single: 0.10, bw_double: 0.15, color_single: 0.30, color_double: 0.45,
  binding: { none: 0, staple: 0.50, spiral: 2.00, perfect: 3.50 },
  paper: { A4: 0, A3: 0.05, Letter: 0, Legal: 0.03 },
};

const TESTIMONIALS = [
  { name: 'Yaa Darko', course: 'BSc Computer Science, Year 3', text: 'PrintNow saved me so much time during exam season. No more queuing for 45 minutes just to print lecture notes!', rating: 5, avatar: 'YD' },
  { name: 'Nana Acheampong', course: 'MBA Student', text: 'The spiral binding option is perfect for my business presentations. Quality is excellent and pickup is always on time.', rating: 5, avatar: 'NA' },
  { name: 'Efua Asante', course: 'LLB Law, Year 2', text: 'I upload my case briefs from the library and collect them on my way to lectures. Brilliant service!', rating: 5, avatar: 'EA' },
  { name: 'Kweku Baffoe', course: 'BEng Electrical Engineering', text: 'The A3 color prints for my engineering drawings are crisp and accurate. Highly recommend.', rating: 4, avatar: 'KB' },
];

const FAQ = [
  { q: 'What file formats are supported?', a: "We support PDF, DOCX, and PPTX files. For best results, we recommend PDF to preserve formatting." },
  { q: 'How long does printing take?', a: "Most orders are ready within 30–60 minutes. You'll receive a notification when your order is ready." },
  { q: 'Where do I collect my prints?', a: 'All orders are collected at the Main Print Shop on Level 1, University Square. Scan your QR code at the counter.' },
  { q: 'Can I cancel or edit my order?', a: 'You can cancel an order within 5 minutes of placing it, before it enters the print queue.' },
  { q: 'What payment methods are accepted?', a: 'We accept Mobile Money (MTN, Vodafone, AirtelTigo), debit/credit cards, and campus wallet balance.' },
  { q: 'Is my document kept private?', a: 'All uploaded documents are encrypted in transit and at rest. Files are automatically deleted 7 days after collection.' },
];

function calcPrice(opts) {
  if (!opts.pages) return 0;
  const base = opts.color
    ? (opts.doubleSided ? PRICING.color_double : PRICING.color_single)
    : (opts.doubleSided ? PRICING.bw_double : PRICING.bw_single);
  const effectivePages = opts.doubleSided ? Math.ceil(opts.pages / 2) : opts.pages;
  const paperExtra = PRICING.paper[opts.paperSize] || 0;
  const bindExtra = PRICING.binding[opts.binding] || 0;
  return ((base + paperExtra) * effectivePages + bindExtra) * opts.copies;
}

function fmtDate(iso, withTime = true) {
  const d = new Date(iso);
  const opts = withTime ? { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' } : { day: '2-digit', month: 'short', year: 'numeric' };
  return d.toLocaleString('en-GB', opts);
}

function fileIcon(name) {
  if (name.endsWith('.pdf')) return '📄';
  if (name.endsWith('.docx')) return '📝';
  if (name.endsWith('.pptx')) return '📊';
  return '📁';
}
