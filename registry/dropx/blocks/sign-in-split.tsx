'use client';

import * as React from 'react';
import { ArrowRight, Mail, OtpCode, Passkey, Quote, Store } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Button } from '@/registry/dropx/ui/button';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import { MotionField } from '@/registry/dropx/ui/motion-field';
import { PasswordField } from '@/registry/dropx/ui/password-field';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type SignInSplitProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  review?: { quote: string; name: string; role: string };
  /** Sign in here. Throw to say that the email or password is wrong. */
  onSignIn?: (details: { email: string; password: string; remember: boolean }) => unknown;
  onOther?: (way: 'passkey' | 'phone') => void;
};

const wait = () => new Promise((done) => setTimeout(done, 1200));

/** A sign-in page: email and password, a passkey or a phone code, with a customer's words beside it. */
export function SignInSplit({
  className,
  brand = 'Shopfront',
  title = 'Welcome back',
  text = 'Sign in to see today’s orders.',
  review = { quote: 'I open it with my first tea. By the time the cup is empty I know what to pack, what to buy and who still owes me.', name: 'Nora Jensen', role: 'Owner, Tara Home' },
  onSignIn = wait,
  onOther,
}: SignInSplitProps) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [remember, setRemember] = React.useState(true);
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});
  const [attempt, setAttempt] = React.useState(0);

  async function signIn() {
    const found = {
      email: /^\S+@\S+\.\S+$/.test(email) ? undefined : 'Enter an email like you@shop.com',
      password: password ? undefined : 'Enter your password',
    };
    setErrors(found);
    setAttempt((n) => n + 1);
    if (found.email || found.password) throw new Error('fields');
    try {
      await onSignIn({ email, password, remember });
    } catch (error) {
      setErrors({ password: 'The email or the password is wrong' });
      setAttempt((n) => n + 1);
      throw error;
    }
  }

  return (
    <div className={cn('grid min-h-[760px] bg-background lg:grid-cols-2', className)}>
      <div className="flex flex-col p-6 sm:p-10">
        <a href="#" className="flex w-fit items-center gap-2.5 font-semibold tracking-tight"><span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Store size={18} /></span> {brand}</a>
        <div className="m-auto w-full max-w-sm py-12">
          <TextReveal as="h1" variant="mask" className="text-3xl font-semibold tracking-tight">{title}</TextReveal>
          <p className="mt-2 text-muted-foreground">{text}</p>
          <form noValidate onSubmit={(event) => event.preventDefault()} className="mt-8 grid gap-4">
            <MotionField label="Email" type="email" autoComplete="email" startAdornment={<Mail />} value={email} onChange={(event) => { setEmail(event.target.value); setErrors({ ...errors, email: undefined }); }} error={errors.email} attempt={attempt} />
            <PasswordField autoComplete="current-password" meter={false} checklist={false} value={password} onValueChange={(value) => { setPassword(value); setErrors({ ...errors, password: undefined }); }} error={errors.password} attempt={attempt} />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2.5"><Checkbox variant="mono" checked={remember} onCheckedChange={(on) => setRemember(on === true)} /> Keep me signed in</label>
              <a href="#forgot" className="font-medium underline-offset-4 hover:underline">Forgot it?</a>
            </div>
            <ActionButton type="submit" size="lg" action={signIn} pendingText="Signing in" successText="You are in" errorText="Check and try again" className="mt-1 w-full">Sign in <ArrowRight /></ActionButton>
          </form>
          <div className="my-6 flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">or</div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button variant="outline" size="lg" className="px-4" onClick={() => onOther?.('passkey')}><Passkey /> Passkey</Button>
            <Button variant="outline" size="lg" className="px-4" onClick={() => onOther?.('phone')}><OtpCode /> Phone code</Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">New here? <a href="#sign-up" className="font-medium text-foreground underline-offset-4 hover:underline">Open a shop</a></p>
      </div>

      <Enter as="figure" from="open" duration={1.2} className="[--muted-foreground:color-mix(in_oklab,var(--foreground)_78%,transparent)] relative isolate m-3 hidden flex-col justify-between rounded-3xl p-10 lg:flex xl:p-14">
        <MeshGradient palette="iris" />
        <Quote size={40} variant="solid" />
        <div>
          <TextReveal as="blockquote" variant="blur" stagger={0.035} delay={0.4} className="text-3xl leading-snug font-medium tracking-tight text-balance">{review.quote}</TextReveal>
          <figcaption className="mt-8 flex items-center gap-3"><Avatar size="lg" ring="none"><AvatarFallback name={review.name} /></Avatar><span><span className="block font-medium">{review.name}</span><span className="text-sm text-muted-foreground">{review.role}</span></span></figcaption>
        </div>
      </Enter>
    </div>
  );
}
