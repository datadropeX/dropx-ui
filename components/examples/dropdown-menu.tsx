'use client';

import * as React from 'react';
import {
  Coupon,
  Logout,
  MoreHorizontal,
  Package,
  Plus,
  Settings,
  Share,
  Sort,
  Trash,
  UserAdd,
  UserCircle,
} from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/registry/dropx/ui/dropdown-menu';

/** Icon and second line: Explain what each choice does, right in the menu. */
export function DropdownMenuRich() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="brand"><Plus /> Create</Button></DropdownMenuTrigger>
      <DropdownMenuContent variant="bezel" size="lg" sideOffset={14} className="w-72">
        <DropdownMenuItem icon={<Package />} description="With photos, price and stock">Product</DropdownMenuItem>
        <DropdownMenuItem icon={<Coupon />} description="A code for your customers">Coupon</DropdownMenuItem>
        <DropdownMenuItem icon={<UserAdd />} description="Let someone help you sell">Team member</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Pick one: A radio group for settings like order or theme. This one uses the glass look. */
export function DropdownMenuRadio() {
  const [sort, setSort] = React.useState('Newest first');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline"><Sort /> {sort}</Button></DropdownMenuTrigger>
      <DropdownMenuContent variant="glass">
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="Newest first">Newest first</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="Price, low to high">Price, low to high</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="Most sold">Most sold</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Account menu: onSelect runs for mouse, touch and keyboard. */
export function DropdownMenuAccount() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Nusrat Jahan</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>nusrat@shop.com</DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => console.log('profile')}><UserCircle /> Profile</DropdownMenuItem>
        <DropdownMenuItem><Settings /> Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem><Logout /> Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Checkboxes: preventDefault in onSelect keeps the menu open while people tick. */
export function DropdownMenuCheckboxes() {
  const columns = ['Customer', 'Phone', 'Area', 'Total'];
  const [shown, setShown] = React.useState(['Customer', 'Total']);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Columns, {shown.length} on</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {columns.map((column) => (
          <DropdownMenuCheckboxItem
            key={column}
            checked={shown.includes(column)}
            onCheckedChange={(on) => setShown(on ? [...shown, column] : shown.filter((c) => c !== column))}
            onSelect={(event) => event.preventDefault()}
          >
            {column}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Submenu: Keep it to one level. The right arrow key opens it. */
export function DropdownMenuSubmenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Product actions"><MoreHorizontal /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger><Share /> Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
            <DropdownMenuItem>WhatsApp</DropdownMenuItem>
            <DropdownMenuItem>Messenger</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem variant="destructive"><Trash /> Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
