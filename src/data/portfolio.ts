// Public website copy shared by React and the portfolio assistant.

export const questions = [
  ['How much will my project cost?', 'It depends on what you need and what’s already built. After our call, I’ll outline the first milestone and give you a written estimate. If you have a budget in mind, we can prioritize what fits.'],
  ['How long will it take?', 'A small fix and a new product follow different timelines. Share your target date and I’ll tell you when I can start, what I can deliver by then and what could wait.'],
  ['Can you work on my existing app?', 'Yes. I’ll review how your app works and how you deploy it. Then I can fix a bug, add a feature or connect a new service alongside your team.'],
  ['I only have an idea. Where do we start?', 'Tell me who you want to help and what they’re trying to do. We’ll pick one task to build and test with them first. A rough sketch or a few sentences are enough.'],
  ['Will I own the source code?', 'Yes. We’ll put ownership and handover terms in the proposal. You’ll get the source code and setup instructions. Third-party tools and libraries keep their own licenses.'],
  ['Do you offer support after launch?', 'Yes. We can agree on a separate plan for maintenance, fixes and updates. If your team will take over, I’ll walk them through the code and deployment process.'],
  ['How will we stay in touch?', 'You’ll work directly with me. We’ll choose a channel and update schedule together. At each milestone, I’ll show you what’s working and ask for feedback.'],
  ['What happens on the free call?', 'We’ll spend 30 minutes on Google Meet discussing your goals, what’s in place and what’s getting in the way. I’ll suggest a first step. There’s no obligation to hire me.'],
]

export const steps = [
  {
    label: 'Discovery', title: 'What’s taking up your time?',
    text: 'Walk me through your idea or show me where your team gets stuck. We’ll decide what to tackle first and whether I can help.',
    outcome: 'A free 30-minute call and a clear next step',
  },
  {
    label: 'Planning', title: 'Agree on scope and cost.',
    text: 'I’ll break the work into milestones and explain what each one costs. You can adjust the priorities before we start.',
    outcome: 'A written proposal with costs and delivery dates',
  },
  {
    label: 'Development', title: 'Try the product as I build it.',
    text: 'At each milestone, I’ll show you what works. Your team can try it with a real task and give feedback before I move on.',
    outcome: 'Working demos and regular progress updates',
  },
  {
    label: 'Launch', title: 'Go live with a handover.',
    text: 'I’ll deploy the app, test the main workflow and show your team how to run it. We can also agree on ongoing support.',
    outcome: 'Source code, setup notes and a walkthrough',
  },
] as const

export const services = [
  {
    label: 'I want to launch a product', scene: 'launch', short: 'Launch a product',
    title: 'Get your first version into customers’ hands.',
    detail: 'We’ll pick the one thing your customers need most. I’ll build it, put it online and help you test it with real users.',
    link: 'See what I built for BrainUp', panel: 'story',
  },
  {
    label: 'My app needs fixing or improving', scene: 'fix', short: 'Improve an app',
    title: 'Fix what’s getting in your customers’ way.',
    detail: 'Show me where people get stuck. I’ll trace the issue, make the change and test the release against the parts your team relies on.',
    link: 'Describe the issue', panel: 'brief',
  },
  {
    label: 'My team repeats the same tasks', scene: 'automate', short: 'Automate tasks',
    title: 'Stop entering the same data twice.',
    detail: 'I’ll connect your tools so information moves between them automatically. For BrainUp, that meant turning invoices into accounting exports.',
    link: 'See the invoice workflow', panel: 'story',
  },
  {
    label: 'We answer the same questions every day', scene: 'support', short: 'AI support',
    title: 'Give customers faster answers on WhatsApp.',
    detail: 'An AI assistant checks your catalog and order data to answer routine questions. Your team can take over the same chat whenever needed.',
    link: 'Watch the Atlas Home demo', panel: 'demo',
  },
] as const

export const projectCopy = [
  {
    name: 'Docomptia', label: 'BrainUp · Client project', panel: 'story',
    title: 'From invoice to accounting export, without retyping.',
    text: 'BrainUp needed a way to process supplier invoices. I built a workspace that reads each document, flags entries for review and prepares the accounting export.',
    stack: ['React', 'Spring Boot', 'Docker'],
  },
  {
    name: 'Atlas Home', label: 'WhatsApp AI · Product demo', panel: 'demo',
    title: 'Support in three languages, in one WhatsApp chat.',
    text: 'Shoppers can check stock and track orders in English, French or Arabic. When they ask for a person, the AI pauses and an agent picks up with the full conversation.',
    stack: ['Next.js', 'Supabase', 'n8n'],
  },
] as const

export const about = {
  name: 'Nacer Er-Ragragy',
  experience: 'At STMicroelectronics, I worked on frontend development, backend services and CI/CD as a full-stack engineer. At LesFurets, I kept live services running on Google Cloud. Today, I build and maintain BrainUp’s invoice platform.',
  location: 'Paris, France',
  languages: 'English, French and Arabic',
  degree: 'Double degree in Computer Engineering and Web & Mobile Engineering',
}
