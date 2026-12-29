'use client';

import type { ComponentType } from 'react';
import * as accordion from './accordion';
import * as alert from './alert';
import * as avatar from './avatar';
import * as badge from './badge';
import * as breadcrumb from './breadcrumb';
import * as button from './button';
import * as card from './card';
import * as checkbox from './checkbox';
import * as dialog from './dialog';
import * as dropdownMenu from './dropdown-menu';
import * as input from './input';
import * as kbd from './kbd';
import * as label from './label';
import * as datePicker from './date-picker';
import * as fileUpload from './file-upload';
import * as numberInput from './number-input';
import * as pagination from './pagination';
import * as popover from './popover';
import * as progress from './progress';
import * as radioGroup from './radio-group';
import * as select from './select';
import * as separator from './separator';
import * as sheet from './sheet';
import * as skeleton from './skeleton';
import * as slider from './slider';
import * as switchExamples from './switch';
import * as table from './table';
import * as tabs from './tabs';
import * as textarea from './textarea';
import * as tiltCard from './tilt-card';
import * as toast from './toast';
import * as tooltip from './tooltip';
import * as lens from './lens';
import * as motionButton from './motion-button';
import * as actionButton from './action-button';
import * as holdButton from './hold-button';
import * as slideButton from './slide-button';
import * as motionField from './motion-field';
import * as passwordField from './password-field';
import * as codeInput from './code-input';
import * as rollingNumber from './rolling-number';
import * as globe from './globe';
import * as animatedBeam from './animated-beam';
import * as dock from './dock';
import * as textReveal from './text-reveal';
import * as enter from './enter';
import * as meshGradient from './mesh-gradient';
import * as shaderCanvas from './shader-canvas';
import * as glassNav from './glass-nav';
import * as spotlight from './spotlight';

const examples: Record<string, Record<string, ComponentType>> = {
  accordion,
  alert,
  avatar,
  badge,
  breadcrumb,
  button,
  card,
  checkbox,
  dialog,
  'dropdown-menu': dropdownMenu,
  input,
  kbd,
  label,
  'number-input': numberInput,
  'date-picker': datePicker,
  'file-upload': fileUpload,
  pagination,
  popover,
  progress,
  'radio-group': radioGroup,
  select,
  separator,
  sheet,
  skeleton,
  slider,
  'switch': switchExamples,
  table,
  tabs,
  textarea,
  'tilt-card': tiltCard,
  toast,
  tooltip,
  lens,
  'motion-button': motionButton,
  'action-button': actionButton,
  'hold-button': holdButton,
  'slide-button': slideButton,
  'motion-field': motionField,
  'password-field': passwordField,
  'code-input': codeInput,
  'rolling-number': rollingNumber,
  globe,
  'animated-beam': animatedBeam,
  dock,
  'text-reveal': textReveal,
  enter,
  'mesh-gradient': meshGradient,
  'shader-canvas': shaderCanvas,
  'glass-nav': glassNav,
  spotlight,
};

/** Renders one example by component slug and function name. */
export function Example({ slug, name }: { slug: string; name: string }) {
  const Component = examples[slug]?.[name];
  return Component ? <Component /> : null;
}
