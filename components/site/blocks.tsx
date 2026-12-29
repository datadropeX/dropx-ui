'use client';

import * as React from 'react';
import { NavbarMenu } from '@/registry/dropx/blocks/navbar-menu';
import { HeroProduct } from '@/registry/dropx/blocks/hero-product';
import { HeroSignup } from '@/registry/dropx/blocks/hero-signup';
import { LogoCloud } from '@/registry/dropx/blocks/logo-cloud';
import { FeatureBento } from '@/registry/dropx/blocks/feature-bento';
import { FeatureTabs } from '@/registry/dropx/blocks/feature-tabs';
import { HowItWorks } from '@/registry/dropx/blocks/how-it-works';
import { StatsRow } from '@/registry/dropx/blocks/stats-row';
import { PricingToggle } from '@/registry/dropx/blocks/pricing-toggle';
import { PricingCompare } from '@/registry/dropx/blocks/pricing-compare';
import { TestimonialsGrid } from '@/registry/dropx/blocks/testimonials-grid';
import { FaqSplit } from '@/registry/dropx/blocks/faq-split';
import { ContactForm } from '@/registry/dropx/blocks/contact-form';
import { CtaPanel } from '@/registry/dropx/blocks/cta-panel';
import { FooterNewsletter } from '@/registry/dropx/blocks/footer-newsletter';
import { ProductGrid } from '@/registry/dropx/blocks/product-grid';
import { ProductDetail } from '@/registry/dropx/blocks/product-detail';
import { CheckoutSummary } from '@/registry/dropx/blocks/checkout-summary';
import { OrderTracking } from '@/registry/dropx/blocks/order-tracking';
import { DashboardShell } from '@/registry/dropx/blocks/dashboard-shell';
import { OrdersTable } from '@/registry/dropx/blocks/orders-table';
import { BookingSlots } from '@/registry/dropx/blocks/booking-slots';
import { CommandPalette, CommandPanel } from '@/registry/dropx/blocks/command-palette';
import { Invoice } from '@/registry/dropx/blocks/invoice';
import { BillingPlan } from '@/registry/dropx/blocks/billing-plan';
import { SignInSplit } from '@/registry/dropx/blocks/sign-in-split';
import { TeamMembers } from '@/registry/dropx/blocks/team-members';
import { SettingsProfile } from '@/registry/dropx/blocks/settings-profile';
import { HeroBeauty } from '@/registry/dropx/blocks/hero-beauty';
import { HeroObservatory } from '@/registry/dropx/blocks/hero-observatory';
import { HeroSerum } from '@/registry/dropx/blocks/hero-serum';
import { HeroSpa } from '@/registry/dropx/blocks/hero-spa';
import { HeroDental } from '@/registry/dropx/blocks/hero-dental';
import { HeroPlanet } from '@/registry/dropx/blocks/hero-planet';
import { HeroHarbor } from '@/registry/dropx/blocks/hero-harbor';
import { HeroFabric } from '@/registry/dropx/blocks/hero-fabric';
import { ShopBento } from '@/registry/dropx/blocks/shop-bento';
import { PricingMembership } from '@/registry/dropx/blocks/pricing-membership';
import { FooterHills } from '@/registry/dropx/blocks/footer-hills';
import { HeroRestaurant } from '@/registry/dropx/blocks/hero-restaurant';
import { TableBooking } from '@/registry/dropx/blocks/table-booking';
import { FoodMenu } from '@/registry/dropx/blocks/food-menu';
import { HeroEstate } from '@/registry/dropx/blocks/hero-estate';
import { PropertyMap } from '@/registry/dropx/blocks/property-map';
import { HotelRooms } from '@/registry/dropx/blocks/hotel-rooms';
import { GymClasses } from '@/registry/dropx/blocks/gym-classes';
import { CoursePage } from '@/registry/dropx/blocks/course-page';
import { EventSeats } from '@/registry/dropx/blocks/event-seats';
import { PosCounter } from '@/registry/dropx/blocks/pos-counter';
import { BlogArticle } from '@/registry/dropx/blocks/blog-article';

// A header needs a page under it, or there is nothing to open over.
function NavbarDemo() {
  return (
    <div className="min-h-[560px]">
      <NavbarMenu defaultOpen />
      <div aria-hidden className="mx-auto max-w-6xl px-6 pt-16">
        <div className="h-12 w-2/3 rounded-xl bg-muted" />
        <div className="mt-3 h-12 w-1/2 rounded-xl bg-muted" />
        <div className="mt-10 h-72 rounded-3xl bg-muted" />
      </div>
    </div>
  );
}

function CommandDemo() {
  return (
    <div className="grid justify-items-center gap-6 bg-muted px-4 py-12">
      <CommandPalette />
      <CommandPanel />
    </div>
  );
}

export const blocks: Record<string, React.ComponentType> = {
  'navbar-menu': NavbarDemo,
  'hero-product': HeroProduct,
  'hero-signup': HeroSignup,
  'logo-cloud': LogoCloud,
  'feature-bento': FeatureBento,
  'feature-tabs': FeatureTabs,
  'how-it-works': HowItWorks,
  'stats-row': StatsRow,
  'pricing-toggle': PricingToggle,
  'pricing-compare': PricingCompare,
  'testimonials-grid': TestimonialsGrid,
  'faq-split': FaqSplit,
  'contact-form': ContactForm,
  'cta-panel': CtaPanel,
  'footer-newsletter': FooterNewsletter,
  'product-grid': ProductGrid,
  'product-detail': ProductDetail,
  'checkout-summary': CheckoutSummary,
  'order-tracking': OrderTracking,
  'dashboard-shell': DashboardShell,
  'orders-table': OrdersTable,
  'booking-slots': BookingSlots,
  'command-palette': CommandDemo,
  'invoice': Invoice,
  'billing-plan': BillingPlan,
  'sign-in-split': SignInSplit,
  'team-members': TeamMembers,
  'settings-profile': SettingsProfile,
  'hero-beauty': HeroBeauty,
  'hero-observatory': HeroObservatory,
  'hero-serum': HeroSerum,
  'hero-spa': HeroSpa,
  'hero-dental': HeroDental,
  'hero-planet': HeroPlanet,
  'hero-harbor': HeroHarbor,
  'hero-fabric': HeroFabric,
  'shop-bento': ShopBento,
  'pricing-membership': PricingMembership,
  'footer-hills': FooterHills,
  'hero-restaurant': HeroRestaurant,
  'table-booking': TableBooking,
  'food-menu': FoodMenu,
  'hero-estate': HeroEstate,
  'property-map': PropertyMap,
  'hotel-rooms': HotelRooms,
  'gym-classes': GymClasses,
  'course-page': CoursePage,
  'event-seats': EventSeats,
  'pos-counter': PosCounter,
  'blog-article': BlogArticle,
};

type Edit = { props: Record<string, string>; color?: { name: string; value: string } };

export function BlockView({ name }: { name: string }) {
  const C = blocks[name] as React.ComponentType<Record<string, unknown>> | undefined;
  const [edit, setEdit] = React.useState<Edit | null>(null);
  React.useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === 'dxui-theme') document.documentElement.classList.toggle('dark', e.newValue === 'dark');
    };
    // The block's page sends new words and a colour while someone types.
    const read = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data && 'dropx' in Object(e.data)) setEdit(e.data.dropx);
    };
    window.addEventListener('storage', sync);
    window.addEventListener('message', read);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('message', read);
    };
  }, []);
  if (!C) return null;
  return (
    <>
      {edit?.color && <style>{`body section{${edit.color.name}:${edit.color.value} !important}`}</style>}
      <C {...edit?.props} />
    </>
  );
}
