'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Admin, ChartLine, Mail, MoreHorizontal, Package, Refresh, UserAdd, UserRemove, type DropXIcon } from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/registry/dropx/ui/dropdown-menu';
import { Input } from '@/registry/dropx/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/dropx/ui/select';
import { cn } from '@/registry/dropx/lib/utils';

type Member = { email: string; name?: string; role: string; seen?: string; owner?: boolean };
type Role = { id: string; label: string; text: string; icon: DropXIcon };

type TeamMembersProps = {
  className?: string;
  members?: Member[];
  roles?: Role[];
  seats?: number;
  onInvite?: (email: string, role: string) => void;
  onRole?: (email: string, role: string) => void;
  onRemove?: (email: string) => void;
};

const defaultRoles: Role[] = [
  { id: 'admin', label: 'Admin', text: 'Everything except the bills', icon: Admin },
  { id: 'reports', label: 'Reports', text: 'Sees numbers, changes nothing', icon: ChartLine },
  { id: 'packer', label: 'Packer', text: 'Orders and parcels only', icon: Package },
];

const defaultMembers: Member[] = [
  { name: 'Adnan Hossain', email: 'adnan@tara.example', role: 'admin', seen: 'Now', owner: true },
  { name: 'Mitu Akter', email: 'mitu@tara.example', role: 'packer', seen: '12 minutes ago' },
  { name: 'Rafiq Hasan', email: 'rafiq@tara.example', role: 'reports', seen: 'Yesterday' },
  { email: 'sadia@tara.example', role: 'packer' },
];

function RoleSelect({ roles, value, label, onChange }: { roles: Role[]; value: string; label: string; onChange: (role: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger variant="outline" aria-label={label} className="w-32 shrink-0"><SelectValue /></SelectTrigger>
      <SelectContent>{roles.map(({ id, label: name, text, icon: Icon }) => <SelectItem key={id} value={id} icon={<Icon />} description={text}>{name}</SelectItem>)}</SelectContent>
    </Select>
  );
}

/** Invite people, give each one a role, and see who has not joined yet. */
export function TeamMembers({ className, members: start = defaultMembers, roles = defaultRoles, seats = 5, onInvite, onRole, onRemove }: TeamMembersProps) {
  const [members, setMembers] = React.useState(start);
  const [email, setEmail] = React.useState('');
  const [role, setRole] = React.useState(roles[roles.length - 1].id);
  const [error, setError] = React.useState('');
  const left = seats - members.length;

  function invite(event: React.FormEvent) {
    event.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(clean)) return setError('Enter an email like mitu@shop.com');
    if (members.some((member) => member.email === clean)) return setError('This person is already on the list');
    setMembers([...members, { email: clean, role }]);
    setEmail('');
    onInvite?.(clean, role);
  }

  return (
    <section className={cn('bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-2xl font-semibold tracking-tight">Team</h1><p className="mt-1 text-muted-foreground">People only see what their role needs.</p></div>
          <p role="status" className="text-sm text-muted-foreground tabular-nums">{members.length} of {seats} seats used</p>
        </div>

        <form noValidate onSubmit={invite} className="mt-6 rounded-3xl bg-muted p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input type="email" aria-label="Email of the new person" placeholder="Email" startAdornment={<Mail />} aria-invalid={!!error} aria-describedby="team-note" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); }} />
            <div className="flex gap-2"><RoleSelect roles={roles} value={role} label="Role of the new person" onChange={setRole} /><Button type="submit" disabled={left < 1} className="flex-1"><UserAdd /> Invite</Button></div>
          </div>
          <p id="team-note" aria-live="polite" className={cn('mt-2.5 text-sm', error ? 'text-destructive' : 'text-muted-foreground')}>{error || (left < 1 ? 'Every seat is taken. Remove a person or move up a plan.' : 'They get an email with a link that works for 7 days.')}</p>
        </form>

        <ul className="mt-4">
          <AnimatePresence initial={false}>
            {members.map((member) => {
              const name = member.name ?? member.email;
              return (
                <motion.li key={member.email} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden border-b">
                  <div className="flex items-center gap-3.5 py-4">
                    {member.name ? <Avatar ring="none"><AvatarFallback name={member.name} /></Avatar> : <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dashed text-muted-foreground"><Mail size={18} /></span>}
                    <div className="min-w-0 flex-1"><p className="truncate font-medium">{name}</p><p className="truncate text-sm text-muted-foreground">{member.name ? member.email : 'Invited, not joined yet'}</p></div>
                    <span className="hidden w-32 text-sm text-muted-foreground md:block">{member.seen}</span>
                    <div className="flex shrink-0 items-center gap-3.5 md:w-44">{member.owner ? <Badge variant="soft" size="lg">Owner</Badge> : (
                      <>
                        <RoleSelect roles={roles} value={member.role} label={`Role of ${name}`} onChange={(next) => { setMembers(members.map((item) => (item.email === member.email ? { ...item, role: next } : item))); onRole?.(member.email, next); }} />
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`More for ${name}`}><MoreHorizontal /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!member.name && <DropdownMenuItem icon={<Refresh />} onSelect={() => onInvite?.(member.email, member.role)}>Send the invite again</DropdownMenuItem>}
                            <DropdownMenuItem icon={<UserRemove />} variant="destructive" onSelect={() => { setMembers(members.filter((item) => item.email !== member.email)); onRemove?.(member.email); }}>Remove from the team</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </>
                    )}</div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
