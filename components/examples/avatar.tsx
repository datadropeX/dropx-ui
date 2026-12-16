'use client';

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@/registry/dropx/ui/avatar';

/** Colour from a name: Pass name and it writes the initials. The same person always gets the same colour. */
export function AvatarNames() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {['Nusrat Jahan', 'Rafi Ahmed', 'Tania Akter', 'Imran Hossain', 'Mitu Das'].map((name) => (
        <Avatar key={name} size="lg"><AvatarFallback name={name} /></Avatar>
      ))}
    </div>
  );
}

/** Rings and shapes: beam is for someone who is live now. Square suits shops and teams. */
export function AvatarRings() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-7">
      <Avatar size="xl" ring="beam"><AvatarFallback name="Nusrat Jahan" /></Avatar>
      <Avatar size="xl" ring="brand"><AvatarFallback name="Rafi Ahmed" /></Avatar>
      <Avatar size="xl" shape="square"><AvatarFallback name="Dhaka Honey" /></Avatar>
      <Avatar size="2xl" shape="square" ring="brand"><AvatarFallback name="Tania Store" /></Avatar>
    </div>
  );
}

/** Photo with a fallback: The initials show while the photo loads, or when it can't. The second one has a broken link. */
export function AvatarPhoto() {
  return (
    <div className="flex gap-4">
      <Avatar size="lg">
        <AvatarImage src="/icon.svg" alt="DropX" />
        <AvatarFallback>DX</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/missing.jpg" alt="Nusrat Jahan" />
        <AvatarFallback>NJ</AvatarFallback>
      </Avatar>
    </div>
  );
}

/** Sizes: From xs for table rows to xl for a profile page. */
export function AvatarSizes() {
  return (
    <div className="flex items-end gap-4">
      <Avatar size="xs"><AvatarFallback>RH</AvatarFallback></Avatar>
      <Avatar size="sm"><AvatarFallback>RH</AvatarFallback></Avatar>
      <Avatar size="md"><AvatarFallback>RH</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>RH</AvatarFallback></Avatar>
      <Avatar size="xl"><AvatarFallback>RH</AvatarFallback></Avatar>
    </div>
  );
}

/** Status: A dot for online, away or offline. Screen readers hear the word. */
export function AvatarStatus() {
  return (
    <div className="flex gap-4">
      <Avatar status="online"><AvatarFallback>SK</AvatarFallback></Avatar>
      <Avatar status="away"><AvatarFallback>TA</AvatarFallback></Avatar>
      <Avatar status="offline"><AvatarFallback>MD</AvatarFallback></Avatar>
    </div>
  );
}

/** Group: max hides the extra people behind a number. */
export function AvatarStack() {
  return (
    <AvatarGroup max={3}>
      {['NJ', 'RH', 'SK', 'TA', 'MD'].map((initials) => (
        <Avatar key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  );
}
