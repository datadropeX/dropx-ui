'use client';

import { AiSparkle, Bag, Bank, Chat, Database, DeliveryTruck, Mail, Package, Store, User } from 'dropx-icons/react';
import { Beam, BeamGroup, BeamNode } from '@/registry/dropx/ui/animated-beam';

/** Into one place: Name the nodes, then join them with from and to. No refs needed. */
export function AnimatedBeamHub() {
  return (
    <BeamGroup className="flex w-full max-w-md items-center justify-between py-4">
      <div className="grid gap-8">
        <BeamNode name="web" title="Online store"><Store /></BeamNode>
        <BeamNode name="chat" title="Messenger"><Chat /></BeamNode>
        <BeamNode name="mail" title="Email"><Mail /></BeamNode>
      </div>
      <BeamNode name="shop" variant="brand" title="Your shop" className="size-16 [&_svg]:size-7"><Bag /></BeamNode>
      <BeamNode name="truck" title="Courier"><DeliveryTruck /></BeamNode>
      <Beam from="web" to="shop" bend={-30} />
      <Beam from="chat" to="shop" shape="straight" delay={0.5} />
      <Beam from="mail" to="shop" bend={30} delay={1} />
      <Beam from="shop" to="truck" shape="straight" color="success" delay={1.8} />
    </BeamGroup>
  );
}

/** Steps: shape="step" draws square turns with round corners, like a circuit. */
export function AnimatedBeamSteps() {
  return (
    <BeamGroup className="flex w-full max-w-md items-center justify-between py-2">
      <BeamNode name="order" variant="bezel"><Package /></BeamNode>
      <div className="grid gap-12">
        <BeamNode name="bank"><Bank /></BeamNode>
        <BeamNode name="data"><Database /></BeamNode>
      </div>
      <BeamNode name="done" variant="bezel"><DeliveryTruck /></BeamNode>
      <Beam from="order" to="bank" shape="step" />
      <Beam from="order" to="data" shape="step" color="warning" delay={0.8} />
      <Beam from="bank" to="done" shape="step" delay={2.4} />
      <Beam from="data" to="done" shape="step" color="warning" delay={3.2} />
    </BeamGroup>
  );
}

/** There and back: bothWays sends the light out and home again. dotted makes the line quiet. */
export function AnimatedBeamBothWays() {
  return (
    <BeamGroup className="flex w-full max-w-sm items-center justify-between py-6">
      <BeamNode name="you"><User /></BeamNode>
      <BeamNode name="ai" variant="brand"><AiSparkle /></BeamNode>
      <Beam from="you" to="ai" bothWays dotted bend={28} duration={1.6} />
    </BeamGroup>
  );
}
