import type { ReactNode } from 'react';

export type FaqItem = { question: string; answer: ReactNode };

// Copy supplied by UBORA (Dec 2026). Edit freely — the accordion renders whatever is here.
export const FAQS: FaqItem[] = [
  {
    question: 'What does student sponsorship make possible?',
    answer:
      'Sponsorship helps students in Tanzania receive a Christ-centered education and grow into servant leaders equipped to strengthen their communities. As a sponsor, you become part of that journey through your generosity, prayers, and encouragement.',
  },
  {
    question: 'How much does sponsorship cost?',
    answer:
      'You can become a sponsor for $100 per month. Both options support a student’s education and offer the opportunity to build a meaningful relationship.',
  },
  {
    question: 'What is the difference between being a co-sponsor and a sole sponsor?',
    answer:
      'A co-sponsor shares a student’s sponsorship commitment with another sponsor. A sole sponsor provides the full monthly sponsorship amount for one student. Both can connect with their student through letters, updates, and prayer.',
  },
  {
    question: 'What does my monthly sponsorship gift help cover?',
    answer:
      'Your gift contributes to the school’s operating costs, which provide students with an education, meals, uniforms, academic materials, medical care, and other essential support. Together, these resources help create an environment where students can learn and flourish.',
  },
  {
    question: 'Does my donation go directly to the student I sponsor?',
    answer:
      'Your donation supports your student through the school rather than being given directly to them or their family. Sponsorship gifts contribute to the school’s operating costs, providing the education, meals, materials, and care students receive. Your relationship is with an individual student, while your generosity helps sustain the school community they belong to.',
  },
  {
    question: 'How are students selected for sponsorship?',
    answer:
      'Our social worker conducts home visits and identifies students in the surrounding community to attend the school. Students also complete an assessment before enrollment. This process helps our team understand each student’s family circumstances and educational needs.',
  },
  {
    question: 'Can I choose the student I sponsor?',
    answer:
      'Yes! You can choose from the students currently waiting for a sponsor. You’ll have the opportunity to learn about your student and begin a relationship that can grow over the years.',
  },
  {
    question: 'Will I receive information and updates about my student?',
    answer:
      'We typically send student updates and letters twice a year. Beyond those updates, you can build your relationship through additional letters, coordinated Zoom calls, and opportunities to meet during UBORA trips.',
  },
  {
    question: 'Can I write letters or send a care package to my student?',
    answer:
      'Yes! Letters are a meaningful way to encourage your student, share about your life, and get to know them. There are also opportunities to send care packages with traveling UBORA teams. Our sponsorship team will share deadlines and guidelines for what to include.',
  },
  {
    question: 'Are there opportunities to meet my student or connect over Zoom?',
    answer:
      'Yes! Sponsors can connect with their students through coordinated Zoom calls and may have opportunities to meet them during a UBORA trip to Tanzania. Contact our sponsorship team to learn about upcoming opportunities and arrange a connection.',
  },
  {
    question: 'How can I pray for my student?',
    answer:
      'Pray for your student’s faith, health, family, friendships, and education. As you get to know them through letters and conversations, you can pray more specifically for their hopes, challenges, and next steps.',
  },
  {
    question: 'How long does sponsorship last?',
    answer:
      'Our sponsorship program serves students from K-2 through Form 4. We hope sponsors will walk alongside their students throughout their remaining school years, offering consistent encouragement and support as they grow.',
  },
  {
    question: 'What happens when my student graduates from primary school?',
    answer:
      'Sponsorship continues through Form 4, so primary school graduation does not mark the end of your relationship. You can continue supporting and encouraging your student as they move into secondary school.',
  },
  {
    question: 'Can my family, church group, or business sponsor a student together?',
    answer:
      'Yes! Sponsoring together is a meaningful way to share in a student’s journey. Two people can give separately through our co-sponsor option. For groups larger than two, one person will be charged the monthly sponsorship amount, and your group can coordinate contributions among yourselves.',
  },
  {
    question: 'Can I give quarterly or annually instead of monthly?',
    answer: 'Yes! You can choose to give monthly, quarterly, or annually.',
  },
  {
    question: 'What happens if I need to change or stop my sponsorship?',
    answer:
      'We understand that circumstances change. Please contact our sponsorship team if you need to adjust or end your commitment. Advance notice helps us seek another sponsor and plan for continued support.',
  },
  {
    question: 'Who can I contact with questions about my sponsorship?',
    answer: (
      <>
        We’d love to help! Email our Sponsorship Coordinator, Elizabeth Brewer, at{' '}
        <a href="mailto:lizbrewer@uboratz.org">lizbrewer@uboratz.org</a> with questions about giving, student
        updates, letters, care packages, or opportunities to connect.
      </>
    ),
  },
];
