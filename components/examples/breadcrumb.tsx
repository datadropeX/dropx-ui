'use client';

import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/dropx/ui/breadcrumb';

/** Variants: Four looks, and three marks between the steps. */
export function BreadcrumbVariants() {
  return (
    <div className="grid gap-6">
      {(['plain', 'boxed', 'quiet', 'pills'] as const).map((variant, i) => (
        <Breadcrumb key={variant} aria-label={`Breadcrumb, ${variant}`}>
          <BreadcrumbList variant={variant}>
            <BreadcrumbItem><BreadcrumbLink href="#">Shop</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator mark={(['chevron', 'chevron', 'slash', 'dot'] as const)[i]} />
            <BreadcrumbItem><BreadcrumbLink href="#">Food</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator mark={(['chevron', 'chevron', 'slash', 'dot'] as const)[i]} />
            <BreadcrumbItem><BreadcrumbPage>Organic honey</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ))}
    </div>
  );
}

/** With your router: asChild keeps fast page changes from Next.js or React Router. */
export function BreadcrumbRouter() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/components/">Components</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/** Long path: Replace the middle steps with an ellipsis. */
export function BreadcrumbLong() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Shop</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#">Honey</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Sundarbans raw</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/** Your own separator: Put any character or icon inside BreadcrumbSeparator. */
export function BreadcrumbCustom() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Orders</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbPage>#1042</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
