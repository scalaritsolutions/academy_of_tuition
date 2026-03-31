export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  date?: string;
  time?: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'holiday-autumn',
    question: 'Upcoming Holiday Schedule: Autumn Term',
    answer: 'The Academy will be closed for the half-term break from Monday, October 23rd to Friday, October 27th. Regular sessions will resume on Saturday, October 28th.',
    category: 'Holiday',
    date: 'Oct 28, 2023',
    time: '09:00 AM GMT'
  },
  {
    id: 'fees-payment',
    question: 'Tuition Fees & Payments',
    answer: 'Your next installment for the 11+ Mastery course is due by the end of the month. Use our fast-track portal for secure payment.',
    category: 'Finance'
  },
  {
    id: 'enrolment',
    question: 'How do I enrol my child?',
    answer: 'You can start by booking a baseline assessment through our website. Once the assessment is complete, we will provide a bespoke learning plan.',
    category: 'Admissions'
  }
];
