import * as React from 'react';
import { ArrowUpRight, Chat, Mail, Phone, type DropXIcon } from 'dropx-icons/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/dropx/ui/accordion';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type FaqSplitProps = {
  className?: string;
  title?: string;
  questions?: { question: string; answer: string }[];
  contacts?: { label: string; value: string; href: string; icon: DropXIcon }[];
};

const defaultQuestions = [
  { question: 'Do I need a business licence to start?', answer: 'No. You can sell and take cash on delivery right away. Card payments need a business licence, and we help you with the form.' },
  { question: 'When does the money reach my bank?', answer: 'Sales from one day are sent the next working morning. You see each transfer, with the orders in it, under Payments.' },
  { question: 'What happens when a customer returns something?', answer: 'Mark the order as returned. The stock goes back up and the refund goes to the same wallet or card the customer paid with.' },
  { question: 'Can I bring my old products and customers?', answer: 'Yes. Upload a spreadsheet, or send us a photo of your notebook and we type it in for you. It takes about a day.' },
  { question: 'What if I stop paying?', answer: 'Your shop moves to the free plan. Nothing is deleted, and you can download your orders and customers whenever you like.' },
];

const defaultContacts = [
  { label: 'Call', value: '9 AM to 11 PM', href: 'tel:+442079460123', icon: Phone },
  { label: 'WhatsApp', value: 'Answers in about 5 minutes', href: '#whatsapp', icon: Chat },
  { label: 'Email', value: 'help@shopfront.example', href: 'mailto:help@shopfront.example', icon: Mail },
];

/** Questions on one side, and real ways to reach a person on the other. */
export function FaqSplit({ className, title = 'Questions shops ask us first', questions = defaultQuestions, contacts = defaultContacts }: FaqSplitProps) {
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
          <p className="mt-8 font-medium">Not here? Ask a person.</p>
          <ul className="mt-3 border-t">
            {contacts.map(({ label, value, href, icon: Icon }, i) => (
              <Enter as="li" key={label} from="left" index={i}>
                <a href={href} className="group flex items-center gap-3.5 border-b py-4 outline-none focus-visible:bg-muted">
                  <Icon size={20} className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  <span className="flex-1"><span className="block font-medium">{label}</span><span className="text-sm text-muted-foreground">{value}</span></span>
                  <ArrowUpRight size={17} className="opacity-40 transition-opacity group-hover:opacity-100" />
                </a>
              </Enter>
            ))}
          </ul>
        </div>
        <Accordion type="single" collapsible defaultValue="0" className="border-t">
          {questions.map(({ question, answer }, i) => (
            <Enter key={question} index={i} delay={0.1} className="border-b last:border-b-0"><AccordionItem value={String(i)}>
              <AccordionTrigger className="py-5 text-lg">{question}</AccordionTrigger>
              <AccordionContent className="max-w-xl pb-6 text-base">{answer}</AccordionContent>
            </AccordionItem></Enter>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
