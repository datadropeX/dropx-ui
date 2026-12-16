import * as React from 'react';
import { ArrowRight, Quote } from 'dropx-icons/react';
import { Avatar, AvatarFallback, AvatarImage } from '@/registry/dropx/ui/avatar';
import { cn } from '@/registry/dropx/lib/utils';

type Review = { quote: string; name: string; role: string; photo?: string };

type TestimonialsGridProps = {
  className?: string;
  title?: string;
  main?: Review & { results: { value: string; label: string }[]; href: string };
  reviews?: Review[];
};

const defaultMain: NonNullable<TestimonialsGridProps['main']> = {
  quote: 'We used to copy every order from Messenger into a notebook. Now it arrives packed and labelled, and I go home at seven.',
  name: 'Nusrat Jahan',
  role: 'Owner, Tara Home',
  results: [{ value: '3 hours', label: 'saved each day' }, { value: '41%', label: 'fewer returns' }],
  href: '#story',
};

const defaultReviews: Review[] = [
  { quote: 'Setup took one evening. The first order came the next morning.', name: 'Tanvir Ahmed', role: 'Owner, Megh Bags' },
  { quote: 'Customers stopped calling to ask where their parcel is. The SMS tells them.', name: 'Mitu Akter', role: 'Support, Upohar' },
  { quote: 'The cash report fixed a mess we had for two years. It took a week.', name: 'Imran Hossain', role: 'Accounts, Nodi Mart' },
];

function Person({ name, role, photo }: Review) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar ring="none">{photo && <AvatarImage src={photo} alt="" />}<AvatarFallback name={name} /></Avatar>
      <span className="text-sm"><span className="block font-medium">{name}</span><span className="text-muted-foreground">{role}</span></span>
    </figcaption>
  );
}

/** One customer story with its results, and three short ones beside it. */
export function TestimonialsGrid({ className, title = 'Shop owners, in their words', main = defaultMain, reviews = defaultReviews }: TestimonialsGridProps) {
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-10 grid gap-x-14 gap-y-4 lg:grid-cols-[1.35fr_1fr]">
          <figure className="flex flex-col rounded-3xl bg-muted p-7 sm:p-10">
            <Quote size={34} variant="solid" />
            <blockquote className="mt-6 text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[2rem]">{main.quote}</blockquote>
            <div className="mt-8 mb-10"><Person {...main} /></div>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-t border-foreground/10 pt-6">
              <dl className="flex gap-10">
                {main.results.map(({ value, label }) => (
                  <div key={label} className="flex flex-col-reverse"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="text-2xl font-semibold tracking-tight">{value}</dd></div>
                ))}
              </dl>
              <a href={main.href} className="group flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">Read the story <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></a>
            </div>
          </figure>
          <div className="grid divide-y">
            {reviews.map((review) => (
              <figure key={review.name} className="flex flex-col justify-center gap-5 py-7">
                <blockquote className="text-lg leading-relaxed">{review.quote}</blockquote>
                <Person {...review} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
