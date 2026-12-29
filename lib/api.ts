/** Props and keyboard help for each component page. Update an entry when you change the component's props. */

/** name, type, default, what it does */
type Prop = [name: string, type: string, fallback: string, text: string];
type Part = { part: string; rest?: string; props: Prop[] };
type Api = { parts: Part[]; keys?: [key: string, action: string][] };

const open: Prop[] = [
  ['open', 'boolean', '', 'Open or closed, when you control it'],
  ['defaultOpen', 'boolean', 'false', 'Starts open'],
  ['onOpenChange', '(open: boolean) => void', '', 'Runs when it opens or closes'],
];
const asChild: Prop[] = [['asChild', 'boolean', 'false', 'Use your own element, such as Button']];
const side = (fallback: string): Prop => ['side', '"top" | "right" | "bottom" | "left"', fallback, 'Preferred side. Flips when there is no room'];
const align: Prop = ['align', '"start" | "center" | "end"', '"center"', 'Position along that side'];
const offset = (fallback: string): Prop => ['sideOffset', 'number', fallback, 'Gap to the trigger in pixels'];
const item: Prop[] = [
  ['value', 'string', 'required', 'Name of this item'],
  ['disabled', 'boolean', 'false', 'Keeps it in view but out of reach'],
];
const field: Prop[] = [
  ['name', 'string', '', 'Field name when a form is sent'],
  ['required', 'boolean', 'false', 'Needs a value before the form can be sent'],
  ['disabled', 'boolean', 'false', 'Blocks changes'],
];
const invalid: Prop = ['aria-invalid', 'boolean', '', 'Shows the error style'];

export const api: Record<string, Api> = {
  button: {
    parts: [{
      part: 'Button', rest: 'button', props: [
        ['variant', '"default" | "brand" | "outline" | "soft" | "tint" | "ghost" | "glass" | "key" | "key-brand" | "sheen" | "beam" | "success" | "destructive" | "link"', '"default"', "The look"],
        ['size', '"sm" | "default" | "lg" | "xl" | "icon" | "icon-sm" | "icon-lg"', '"default"', "Height and padding. The icon sizes are square"],
        ['shape', '"default" | "pill"', '"default"', "pill rounds the ends, or makes an icon button a circle"],
        ['loading', 'boolean', 'false', 'Shows a spinner and blocks presses. Not used with asChild'],
        ['asChild', 'boolean', 'false', 'Gives the style to the child, for example a link'],
      ],
    }],
    keys: [['Enter', 'Presses the button'], ['Space', 'Presses the button']],
  },
  input: {
    parts: [{
      part: 'Input', rest: 'input', props: [
        ['variant', '"inset" | "outline" | "soft" | "raised" | "underline" | "beam"', '"inset"', "The look. beam runs a light round the edge"],
        ['size', '"sm" | "md" | "lg"', '"md"', "Height, padding and text size"],
        ['startAdornment', 'ReactNode', '', 'Icon or text before the value'],
        ['endAdornment', 'ReactNode', '', 'Icon, text or button after the value'],
        invalid,
      ],
    }],
  },
  switch: {
    parts: [{
      part: 'Switch', rest: 'button', props: [
        ['variant', '"brand" | "success" | "mono" | "glow"', '"brand"', "Colour when it is on"],
        ['size', '"sm" | "md" | "lg"', '"md"', "From 20 to 32 pixels high"],
        ['shape', '"pill" | "square"', '"pill"', "Round or square corners"],
        ['onIcon, offIcon', 'ReactNode', '', "Icon in the thumb for each state"],
        ['checked', 'boolean', '', 'On or off, when you control it'],
        ['defaultChecked', 'boolean', 'false', 'Starts on'],
        ['onCheckedChange', '(checked: boolean) => void', '', 'Runs when it is flipped'],
        ...field,
      ],
    }],
    keys: [['Space', 'Flips the switch'], ['Enter', 'Flips the switch']],
  },
  checkbox: {
    parts: [{
      part: 'Checkbox', rest: 'button', props: [
        ['variant', '"brand" | "mono" | "success" | "outline"', '"brand"', "Colour when it is ticked"],
        ['size', '"sm" | "md" | "lg"', '"md"', "16, 20 or 24 pixels"],
        ['shape', '"square" | "circle"', '"square"', "Square or round"],
        ['checked', 'boolean | "indeterminate"', '', 'The state, when you control it'],
        ['defaultChecked', 'boolean | "indeterminate"', 'false', 'The state it starts with'],
        ['onCheckedChange', '(checked: boolean | "indeterminate") => void', '', 'Runs when it is ticked or cleared'],
        invalid,
        ...field,
      ],
    }, { part: 'CheckboxCard', rest: 'button', props: [['checked, defaultChecked, onCheckedChange', 'same as Checkbox', '', 'The whole card is the target. Put the text inside']] }],
    keys: [['Space', 'Ticks or clears the box']],
  },
  label: {
    parts: [{ part: 'Label', rest: 'label', props: [['htmlFor', 'string', '', 'The id of the field it names. Not needed when the field is inside'], ['size', '"sm" | "md" | "lg"', '"md"', "Text size"], ['required', 'boolean', 'false', "Adds a red mark. Set it on the field as well"], ['hint', 'ReactNode', '', "Quiet text or a link at the far end"],] }],
  },
  textarea: {
    parts: [{
      part: 'Textarea', rest: 'textarea', props: [
        ['variant', '"inset" | "outline" | "soft" | "raised" | "underline" | "beam"', '"inset"', "The look. beam runs a light round the edge"],
        ['size', '"sm" | "md" | "lg"', '"md"', "Height, padding and text size"],
        ['actions', 'ReactNode', '', "A bar of buttons inside the field"],
        ['showCount', 'boolean', 'false', 'Shows a live character count. Needs maxLength'],
        ['maxLength', 'number', '', 'The most characters it accepts'],
        invalid,
      ],
    }],
  },
  select: {
    parts: [
      {
        part: 'Select', props: [
          ['value', 'string', '', 'The picked item, when you control it'],
          ['defaultValue', 'string', '', 'The item picked at the start'],
          ['onValueChange', '(value: string) => void', '', 'Runs when an item is picked'],
          ...field,
        ],
      },
      { part: 'SelectTrigger', rest: 'button', props: [['variant', '"raised" | "inset" | "outline" | "soft" | "ghost" | "pill"', '"raised"', "The look. ghost and pill are as wide as their text"], ['size', '"sm" | "md" | "lg"', '"md"', "Height"],] },
      { part: 'SelectValue', props: [['placeholder', 'ReactNode', '', 'Shown until something is picked']] },
      { part: 'SelectItem', props: [...item, ['icon', 'ReactNode', '', "Icon, flag or avatar before the text"], ['description', 'ReactNode', '', "A second line. Shown in the list only"],] },
      { part: 'SelectContent', props: [['position', '"popper" | "item-aligned"', '"popper"', 'Opens under the trigger, or over it with the picked item in place'], offset('6')] },
    ],
    keys: [['Space', 'Opens the list, or picks the item'], ['↑ ↓', 'Moves through the items'], ['A to Z', 'Jumps to an item by its first letters'], ['Esc', 'Closes the list']],
  },
  'radio-group': {
    parts: [
      {
        part: 'RadioGroup', props: [
          ['value', 'string', '', 'The picked option, when you control it'],
          ['defaultValue', 'string', '', 'The option picked at the start'],
          ['onValueChange', '(value: string) => void', '', 'Runs when the choice changes'],
          ...field,
        ],
      },
      { part: 'RadioGroupItem', props: [...item, ['variant', '"brand" | "mono" | "outline"', '"brand"', "Colour when it is picked"], ['size', '"sm" | "md" | "lg"', '"md"', "16, 20 or 24 pixels"],] },
      { part: 'RadioCard, RadioChip', props: item },
      { part: 'RadioSwatch', props: [...item, ['color', 'string', 'required', "Any CSS colour. Name it with aria-label"],] },
    ],
    keys: [['Tab', 'Goes to the picked option'], ['↑ ↓ ← →', 'Moves to the next option and picks it']],
  },
  slider: {
    parts: [{
      part: 'Slider', props: [
        ['variant', '"brand" | "mono" | "success" | "soft"', '"brand"', "Colour of the filled part"],
        ['size', '"sm" | "md" | "lg" | "bar"', '"md"', "Thickness. bar is a thick track with a thin grip"],
        ['marks', '{ value: number; label: string }[]', '', "Words under a horizontal track"],
        ['value', 'number[]', '', 'One number for each thumb, when you control it'],
        ['defaultValue', 'number[]', '[min]', 'Where the thumbs start'],
        ['onValueChange', '(value: number[]) => void', '', 'Runs while dragging'],
        ['onValueCommit', '(value: number[]) => void', '', 'Runs once, when the thumb is let go'],
        ['min, max', 'number', '0, 100', 'The range'],
        ['step', 'number', '1', 'The size of one jump'],
        ['showValue', 'boolean', 'false', 'Shows the value in a bubble while dragging or focused'],
        ['format', '(value: number) => string', 'String', 'Writes the text in the bubble'],
        ['orientation', '"horizontal" | "vertical"', '"horizontal"', 'Direction'],
        ['disabled', 'boolean', 'false', 'Blocks changes'],
      ],
    }],
    keys: [['← →', 'Moves one step'], ['Page Up, Page Down', 'Moves ten steps'], ['Home, End', 'Goes to the lowest or highest value']],
  },
  'date-picker': {
    parts: [
      { part: 'Calendar, DatePicker', props: [['value', 'Date | null', '', 'The day, when you control it. null is empty'], ['defaultValue', 'Date', '', 'The day it starts with'], ['onValueChange', '(day?: Date) => void', '', 'Runs when a day is picked or cleared']] },
      { part: 'RangeCalendar, DateRangePicker', props: [['value', '{ from: Date; to?: Date } | null', '', 'The range, when you control it'], ['defaultValue', '{ from: Date; to?: Date }', '', 'The range it starts with'], ['onValueChange', '(range?: DateRange) => void', '', 'Runs after each press. to is missing until the second one']] },
      { part: 'All four', props: [['min, max', 'Date', '', 'The first and last day that can be picked'], ['isClosed', '(day: Date) => boolean', '', 'Closes a day. A range never runs over a closed day'], ['note', '(day: Date) => ReactNode', '', 'A short line under the number, like a price'], ['months', '1 | 2', '1', 'Months side by side. DateRangePicker shows 2'], ['weekStartsOn', 'number', '0', '0 is Sunday, 1 is Monday'], ['locale', 'string', '"en-US"', 'The language of days and months']] },
      { part: 'DatePicker, DateRangePicker', props: [['placeholder', 'string', '"Pick a day"', 'Shown while it is empty'], ['clearable', 'boolean', 'false', 'Adds a cross that empties the field'], ['format', 'Intl.DateTimeFormatOptions', '', 'How the date is written in the field'], ['align', '"start" | "center" | "end"', '"start"', 'Where the calendar lines up'], ['disabled', 'boolean', 'false', 'Locks the field']] },
    ],
    keys: [['← → ↑ ↓', 'Moves a day or a week'], ['Home, End', 'Goes to the start or end of the week'], ['Page Up, Page Down', 'Moves a month. With Shift, a year'], ['Enter, Space', 'Picks the day'], ['Esc', 'Closes the calendar']],
  },
  'file-upload': {
    parts: [{
      part: 'FileUpload', rest: 'div', props: [
        ['upload', '(file, { onProgress, signal }) => unknown', '', 'Sends one file. Throw to show the error. Without it, files wait in the list'],
        ['onItemsChange', '(items: UploadItem[]) => void', '', 'Runs when the list changes'],
        ['accept', 'string', '', 'Same as on an input, like "image/*,.pdf"'],
        ['maxFiles', 'number', '5', 'The most files in the list'],
        ['maxSize', 'number', '10', 'The biggest file, in megabytes'],
        ['variant', '"box" | "row" | "tiles"', '"box"', "The look. tiles shows pictures in a grid"],
        ['title, hint', 'ReactNode', '', 'Your own words in the drop area'],
        ['name', 'string', '', 'Sends the files with a form'],
      ],
    }],
    keys: [['Enter, Space', 'Opens the file window'], ['Ctrl + V', 'Adds a copied file'], ['Tab', 'Moves to retry and remove']],
  },
  'number-input': {
    parts: [{
      part: 'NumberInput', rest: 'input', props: [
        ['value', 'number', '', 'The number, when you control it'],
        ['defaultValue', 'number', '0', 'The number it starts with'],
        ['onValueChange', '(value: number) => void', '', 'Runs when the number changes'],
        ['min, max', 'number', 'no limit', 'The range'],
        ['step', 'number', '1', 'The size of one press. A whole step allows whole numbers only'],
        ['variant', '"inset" | "outline" | "pill" | "plain"', '"inset"', "The look. plain has no frame"],
        ['size', '"sm" | "md" | "lg"', '"md"', "Height"],
      ],
    }],
    keys: [['↑', 'Adds one step'], ['↓', 'Takes one step away'], ['Enter', 'Applies a typed number']],
  },
  badge: {
    parts: [{
      part: 'Badge', rest: 'span', props: [
        ['variant', '"default" | "brand" | "soft" | "outline" | "accent" | "info" | "success" | "warning" | "destructive" | "success-solid" | "destructive-solid" | "glass" | "beam" | "sheen"', '"soft"', "The look"],
        ['size', '"sm" | "md" | "lg"', '"md"', "Text size and padding"],
        ['shape', '"pill" | "square"', '"pill"', "Round ends or small corners"],
        ['onRemove', '() => void', '', "Adds a cross that calls this. Not used with asChild"],
        ['dot', 'boolean | "pulse"', 'false', 'Adds a status dot. "pulse" keeps it moving'],
        ['asChild', 'boolean', 'false', 'Gives the style to the child, for example a link'],
      ],
    }],
  },
  avatar: {
    parts: [
      {
        part: 'Avatar', rest: 'span', props: [
          ['size', '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"', '"md"', "From 24 to 96 pixels"],
          ['shape', '"circle" | "square"', '"circle"', "square suits shops and teams"],
          ['ring', '"card" | "none" | "brand" | "beam"', '"card"', "The line around it. beam turns, for someone who is live"],
          ['status', '"online" | "away" | "offline"', '', 'Adds a status dot'],
        ],
      },
      { part: 'AvatarImage', rest: 'img', props: [['src, alt', 'string', '', 'The photo, and the name of the person']] },
      { part: 'AvatarFallback', props: [['name', 'string', '', "Writes the initials and picks a colour that stays the same for that name"], ['delayMs', 'number', '', 'Waits before showing, so fast photos do not flash']] },
      { part: 'AvatarGroup', rest: 'div', props: [['max', 'number', '', 'Shows this many, then a count for the rest']] },
    ],
  },
  kbd: { parts: [{ part: 'Kbd', rest: 'kbd', props: [['variant', '"key" | "solid" | "soft" | "outline" | "ghost"', '"key"', "The look. ghost takes the colour around it"], ['size', '"sm" | "md" | "lg"', '"md"', "Height"], ['listen', 'string', '', "A key name such as \"k\" or \"Control\". The cap goes down while that key is held"],] }, { part: 'KbdGroup', rest: 'span', props: [] }] },
  table: {
    parts: [
      { part: 'Table', rest: 'table', props: [['variant', '"framed" | "bezel" | "striped" | "cards" | "plain"', '"framed"', "The shell and the rows"], ['density', '"compact" | "normal" | "roomy"', '"normal"', "Height of the rows"], ['stickyHeader', 'boolean', 'false', "Keeps the header in view. Set a height on containerClassName"], ['containerClassName', 'string', '', "Classes for the box that scrolls"],] },
      { part: 'TableSort', rest: 'th', props: [['direction', '"asc" | "desc"', '', "The order shown now"], ['onSort', '() => void', 'required', "Runs when the header is pressed. Sort the rows yourself"],] },
      { part: 'TableRow', rest: 'tr', props: [['data-state', '"selected"', '', 'Tints the row']] },
      { part: 'TableHeader, TableBody, TableFooter, TableHead, TableCell, TableCaption', rest: 'matching HTML', props: [] },
    ],
  },
  progress: {
    parts: [{
      part: 'Progress', props: [
        ['value', 'number | null', '', 'How far it is. Leave it out for a looping bar'],
        ['max', 'number', '100', 'The value that counts as done'],
        ['variant', '"brand" | "mono" | "success" | "warning" | "destructive"', '"brand"', "Colour of the filled part"],
        ['size', '"sm" | "md" | "lg" | "xl"', '"md"', "Thickness"],
        ['striped', 'boolean', 'false', "Moving stripes, for work that is still going on"],
        ['segments', 'number', '', "Cuts the bar into this many steps"],
      ],
    }, {
      part: 'ProgressRing', props: [
        ['value', 'number', 'required', "How far it is"],
        ['max', 'number', '100', "The value that counts as done"],
        ['variant', '"brand" | "mono" | "success" | "warning" | "destructive"', '"brand"', "Colour of the line"],
        ['size', 'number', '72', "Width in pixels"],
        ['thickness', 'number', '7', "Line width in pixels"],
        ['children', 'ReactNode', '', "What sits in the middle"],
      ],
    }],
  },
  skeleton: { parts: [{ part: 'Skeleton', rest: 'div', props: [['className', 'string', '', 'Sets the size and shape'], ['variant', '"shimmer" | "pulse" | "brand" | "still"', '"shimmer"', "The movement"],] }, { part: 'SkeletonText', rest: 'div', props: [['lines', 'number', '3', "How many lines"],] }] },
  alert: {
    parts: [
      { part: 'Alert', rest: 'div', props: [['variant', '"default" | "brand" | "info" | "success" | "warning" | "destructive"', '"default"', "Colour. Screen readers announce warning and destructive at once"], ['look', '"soft" | "outline" | "raised" | "solid" | "banner"', '"soft"', "How loud it is. banner goes edge to edge"], ['onDismiss', '() => void', '', "Adds a close button that calls this. Hide the alert yourself"],] },
      { part: 'AlertTitle, AlertDescription, AlertActions', rest: 'div', props: [] },
    ],
  },
  toast: {
    parts: [
      {
        part: 'toast()', props: [
          ['title', 'string', 'required', 'The main line. You can also pass only a string'],
          ['description', 'string', '', 'A second, quieter line'],
          ['variant', '"default" | "success" | "warning" | "destructive" | "loading"', '"default"', 'Icon and colour. A loading toast stays until you change it'],
          ['look', '"card" | "glass" | "solid" | "pill"', 'from Toaster', "The shape. pill is one short line"],
          ['timer', 'boolean', 'false', "Shows a line that runs out with the time left"],
          ['action', '{ label: string; onClick: () => void }', '', 'A button inside the toast'],
          ['duration', 'number', '4000', 'Milliseconds before it closes'],
        ],
      },
      {
        part: 'Short forms', props: [
          ['toast.success', '(title, description?) => number', '', 'A success toast. Returns its id'],
          ['toast.error', '(title, description?) => number', '', 'An error toast. Returns its id'],
          ['toast.warning', '(title, description?) => number', '', 'A warning toast. Returns its id'],
          ['toast.promise', '(promise, { loading, success, error }) => promise', '', "One toast that loads, then shows the result"],
          ['toast.update', '(id: number, change) => void', '', "Changes a toast that is on screen"],
          ['toast.dismiss', '(id: number) => void', '', 'Closes one toast'],
        ],
      },
      { part: 'Toaster', props: [['position', '"bottom-right" | "bottom-center" | "bottom-left" | "top-right" | "top-center" | "top-left"', '"bottom-right"', 'Where toasts appear'], ['look', '"card" | "glass" | "solid" | "pill"', '"card"', "The look of every toast"],] },
    ],
    keys: [['F8', 'Moves focus to the toasts'], ['Esc', 'Closes the focused toast']],
  },
  card: {
    parts: [
      { part: 'Card', rest: 'div', props: [['variant', '"default" | "raised" | "bezel" | "beam" | "brand" | "glass" | "inset" | "flat" | "outline"', '"default"', "The surface"], ['size', '"sm" | "md" | "lg"', '"md"', "Padding and gaps"], ['interactive', 'boolean', 'false', "Lifts on hover. Use it when the whole card is a link"], ['spotlight', 'boolean', 'false', "A soft light that follows the pointer"],] },
      { part: 'CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter', rest: 'div', props: [] },
    ],
  },
  separator: {
    parts: [{
      part: 'Separator', props: [
        ['variant', '"line" | "dashed" | "fade" | "groove" | "brand"', '"line"', "The line"],
        ['align', '"start" | "center" | "end"', '"center"', "Where the text sits"],
        ['orientation', '"horizontal" | "vertical"', '"horizontal"', 'Direction'],
        ['children', 'ReactNode', '', 'Text on a horizontal line'],
        ['decorative', 'boolean', 'true', 'Set to false when the line has meaning for screen readers'],
      ],
    }],
  },
  accordion: {
    parts: [
      {
        part: 'Accordion', props: [
          ['type', '"single" | "multiple"', 'required', 'One open item, or several'],
          ['variant', '"plain" | "separated" | "boxed" | "soft" | "bezel"', '"plain"', "How the rows are held"],
          ['indicator', '"plus" | "chevron" | "none"', '"plus"', "The mark on each row"],
          ['indicatorSide', '"start" | "end"', '"end"', "Which side the mark is on"],
          ['collapsible', 'boolean', 'false', 'With type single, lets people close the open item'],
          ['value', 'string | string[]', '', 'What is open, when you control it. A list with type multiple'],
          ['defaultValue', 'string | string[]', '', 'What is open at the start'],
          ['onValueChange', '(value) => void', '', 'Runs when an item opens or closes'],
        ],
      },
      { part: 'AccordionItem', props: item },
    ],
    keys: [['Enter, Space', 'Opens or closes the item'], ['↑ ↓', 'Moves between items'], ['Home, End', 'Goes to the first or last item']],
  },
  'motion-button': {
    parts: [
      {
        part: 'MotionButton', rest: 'button', props: [
          ['effect', '"ripple" | "fill" | "magnet" | "roll" | "spark"', '"ripple"', 'The motion. roll needs plain text inside'],
          ['pull', 'number', '10', 'How far magnet leans, in pixels'],
          ['variant, size, shape', 'see Button', '', 'The same looks as Button'],
          ['loading', 'boolean', 'false', 'Shows a spinner and stops the motion'],
        ],
      },
    ],
  },
  'action-button': {
    parts: [
      {
        part: 'ActionButton', rest: 'button', props: [
          ['action', '() => unknown', '', 'Runs on press. Return a promise to wait for it. Throw to show the error'],
          ['pendingText', 'ReactNode', '"Working"', 'Words while it waits'],
          ['successText', 'ReactNode', '"Done"', 'Words when it worked'],
          ['errorText', 'ReactNode', '"Try again"', 'Words when it failed'],
          ['fold', 'boolean', 'false', 'Becomes a circle while it waits'],
          ['resetAfter', 'number', '2200', 'How long the result stays, in milliseconds'],
          ['state', '"idle" | "pending" | "success" | "error"', '', 'Sets the state yourself'],
          ['onStateChange', '(state) => void', '', 'Called on every change of state'],
          ['variant, size, shape', 'see Button', '', 'The same looks as Button'],
        ],
      },
    ],
  },
  'hold-button': {
    parts: [
      {
        part: 'HoldButton', rest: 'button', props: [
          ['onHold', '() => void', '', 'Runs when the press was held to the end'],
          ['duration', 'number', '1200', 'How long to hold, in milliseconds'],
          ['tone', '"destructive" | "brand" | "success" | "mono"', '"destructive"', 'The colour'],
          ['effect', '"fill" | "ring"', '"fill"', 'fill floods the button, ring runs round its edge'],
          ['doneText', 'ReactNode', '"Done"', 'Words after it is done'],
          ['hint', 'ReactNode', '"Keep holding"', 'Words after a press that was too short'],
          ['size, shape', 'see Button', '', 'The same sizes and shapes as Button'],
        ],
      },
    ],
    keys: [['Space, Enter', 'Hold the key down to confirm']],
  },
  'slide-button': {
    parts: [
      {
        part: 'SlideButton', rest: 'div', props: [
          ['onConfirm', '() => unknown', '', 'Runs at the end of the track. Return a promise to wait for it. Throw to slide back'],
          ['tone', '"brand" | "success" | "destructive" | "mono"', '"brand"', 'The colour'],
          ['size', '"md" | "lg"', '"lg"', 'The height'],
          ['doneText', 'ReactNode', '"Done"', 'Words when it is done'],
          ['resetAfter', 'number', '', 'Goes back to the start after this many milliseconds'],
          ['disabled', 'boolean', 'false', 'Turns it off'],
        ],
      },
    ],
    keys: [['Enter, Space', 'Confirms without a drag']],
  },
  'motion-field': {
    parts: [
      {
        part: 'MotionField', rest: 'input', props: [
          ['label', 'string', 'required', 'Floats up when the field is in use'],
          ['variant', '"box" | "soft" | "line"', '"box"', 'The look'],
          ['hint', 'ReactNode', '', 'Help under the field'],
          ['error', 'ReactNode', '', 'What is wrong. Takes the place of the hint and plays the motion'],
          ['errorMotion', '"shake" | "nod" | "bump" | "none"', '"shake"', 'How the field says no'],
          ['attempt', 'number', '0', 'Change it to play the error motion again'],
          ['valid', 'boolean', 'false', 'Draws a check at the end'],
          ['startAdornment', 'ReactNode', '', 'Icon before the value'],
          ['endAdornment', 'ReactNode', '', 'Button or text after the value'],
        ],
      },
    ],
  },
  'password-field': {
    parts: [
      {
        part: 'PasswordField', rest: 'input', props: [
          ['label', 'string', '"Password"', 'Floats up when the field is in use'],
          ['value, onValueChange', 'string, (value) => void', '', 'Control the value yourself'],
          ['rules', '{ label: string; test: (value: string) => boolean }[]', '4 rules', 'What a good password needs'],
          ['meter', 'boolean', 'true', 'Shows the strength bars'],
          ['checklist', 'boolean', 'true', 'Shows the rules'],
          ['levels', 'string[]', 'Weak, Fair, Good, Strong', 'Words beside the bars'],
          ['error, errorMotion, attempt, hint, variant', 'see Motion Field', '', 'The same as Motion Field'],
        ],
      },
    ],
  },
  'code-input': {
    parts: [
      {
        part: 'CodeInput', rest: 'input', props: [
          ['length', 'number', '6', 'How many characters'],
          ['onComplete', '(code: string) => unknown', '', 'Runs with the full code. Return false, or a promise of false, when it is wrong'],
          ['value, onValueChange', 'string, (value) => void', '', 'Control the value yourself'],
          ['state', '"idle" | "checking" | "success" | "error"', '', 'Sets the state yourself'],
          ['type', '"digits" | "text"', '"digits"', 'text takes letters too, as capitals'],
          ['variant', '"box" | "key" | "line"', '"box"', 'The look of each box'],
          ['size', '"md" | "lg"', '"md"', 'The size of each box'],
          ['group', 'number', '', 'Puts a dash after every so many boxes'],
          ['mask', 'boolean', 'false', 'Shows dots'],
        ],
      },
    ],
    keys: [['0 to 9', 'Fills the next box'], ['Backspace', 'Empties the last box'], ['Ctrl V', 'Pastes the whole code']],
  },
  'rolling-number': {
    parts: [
      {
        part: 'RollingNumber', rest: 'span', props: [
          ['value', 'number', 'required', 'The number to show'],
          ['from', 'number', '', 'Where it starts when it first comes on screen'],
          ['format', 'Intl.NumberFormatOptions', '', 'For currency, percent or a fixed number of digits'],
          ['locale', 'string', '"en-US"', 'Sets digits and commas. "ar-EG" gives Arabic digits'],
          ['prefix, suffix', 'ReactNode', '', 'What stands before and after'],
          ['variant', '"plain" | "tiles"', '"plain"', 'tiles puts each digit on a card'],
          ['tint', 'boolean', 'false', 'Green on the way up, red on the way down'],
        ],
      },
    ],
  },
  lens: {
    parts: [
      {
        part: 'Lens', rest: 'div', props: [
          ['zoom', 'number', '2', 'How much bigger things look'],
          ['size', 'number', '170', 'Width of the lens in pixels'],
          ['variant', '"glass" | "ring" | "bezel" | "plain"', '"glass"', 'The rim of the lens'],
          ['shape', '"circle" | "square"', '"circle"', 'The shape of the lens'],
          ['position', '{ x: number; y: number }', '', 'Fixes the lens in place, in percent. Without it the lens follows the pointer'],
          ['lensClassName', 'string', '', 'Classes for the lens. className styles the whole area'],
        ],
      },
    ],
  },
  globe: {
    parts: [
      {
        part: 'Globe', rest: 'div', props: [
          ['variant', '"soft" | "night" | "clear"', '"soft"', 'The planet under the dots. clear is see-through'],
          ['markers', '{ lat: number; lng: number; label?: ReactNode; size?: number }[]', '[]', 'Dots that pulse, with a name beside them'],
          ['arcs', '{ from: { lat: number; lng: number }; to: { lat: number; lng: number } }[]', '[]', 'Lines of light between two places'],
          ['center', '{ lat: number; lng: number }', '24, 90', 'The place in the middle at the start'],
          ['speed', 'number', '8', 'Degrees it turns each second. 0 holds it still'],
          ['density', '"sm" | "md" | "lg"', '"md"', 'How close the dots sit'],
          ['draggable', 'boolean', 'true', 'Lets people turn it by hand'],
          ['aria-label', 'string', '"Globe"', 'Say what it shows. Screen readers get this in place of the picture'],
        ],
      },
    ],
  },
  'animated-beam': {
    parts: [
      { part: 'BeamGroup', rest: 'div', props: [] },
      {
        part: 'BeamNode', rest: 'div', props: [
          ['name', 'string', 'required', 'What a Beam calls this node'],
          ['variant', '"raised" | "bezel" | "brand" | "plain"', '"raised"', 'The look'],
        ],
      },
      {
        part: 'Beam', props: [
          ['from', 'string', 'required', 'name of the node it leaves'],
          ['to', 'string', 'required', 'name of the node it reaches'],
          ['shape', '"curve" | "straight" | "step"', '"curve"', 'The path'],
          ['bend', 'number', '40', 'How far a curve bows, in pixels. A minus bows the other way'],
          ['color', '"brand" | "success" | "warning" | "mono"', '"brand"', 'Colour of the light'],
          ['duration', 'number', '2.4', 'Seconds for one trip'],
          ['delay', 'number', '0', 'Seconds before the first trip'],
          ['rest', 'number', '0.6', 'Seconds between trips'],
          ['bothWays', 'boolean', 'false', 'The light also comes back'],
          ['dotted', 'boolean', 'false', 'Dots in place of a solid line'],
          ['className', 'string', '', 'Classes for the drawing'],
        ],
      },
    ],
  },
  dock: {
    parts: [
      {
        part: 'Dock', rest: 'div', props: [
          ['variant', '"glass" | "raised" | "bezel" | "plain"', '"glass"', 'The bar'],
          ['items', '"tile" | "key" | "ghost"', '"tile"', 'The look of every item'],
          ['size', 'number', '44', 'Width of an item at rest, in pixels'],
          ['magnify', 'number', '1.6', 'How much an item grows under the pointer. 1 turns it off'],
          ['distance', 'number', '130', 'How far the pointer reaches, in pixels'],
          ['orientation', '"horizontal" | "vertical"', '"horizontal"', 'vertical suits the left edge of a page'],
        ],
      },
      {
        part: 'DockItem', rest: 'button', props: [
          ['label', 'string', 'required', 'Its name, shown on hover and focus and read by screen readers'],
          ['active', 'boolean', 'false', 'A mark for the open page'],
          ['count', 'number', '', 'A small number on the corner'],
          ['asChild', 'boolean', 'false', 'Uses the child as the item, for example a link'],
        ],
      },
      { part: 'DockSeparator', rest: 'div', props: [] },
    ],
    keys: [['Tab', 'Moves to the next item and shows its name'], ['Enter, Space', 'Presses the item']],
  },
  'text-reveal': {
    parts: [
      {
        part: 'TextReveal', rest: 'p', props: [
          ['children', 'string', 'required', 'The text, as plain words'],
          ['as', '"p" | "h1" | "h2" | "h3" | "h4" | "span" | "div" | "blockquote"', '"p"', 'The HTML tag'],
          ['variant', '"rise" | "blur" | "mask" | "flip" | "fade"', '"rise"', 'How each piece arrives'],
          ['by', '"word" | "letter"', '"word"', 'Size of a piece. Joined scripts such as Hindi always go by word'],
          ['trigger', '"view" | "load" | "scroll"', '"view"', 'When it starts. scroll lights the words as the page moves'],
          ['highlight', 'string', '', 'Words to paint in the brand gradient'],
          ['stagger', 'number', '0.06', 'Seconds between pieces. 0.025 for letters'],
          ['duration', 'number', '0.6', 'Seconds one piece takes'],
          ['delay', 'number', '0', 'Seconds before the first piece'],
          ['repeat', 'boolean', 'false', 'Plays again each time it comes back on screen'],
        ],
      },
    ],
  },
  enter: {
    parts: [
      {
        part: 'Enter', rest: 'div', props: [
          ['from', '"below" | "left" | "right" | "depth" | "open" | "pop"', '"below"', 'Where it comes from. depth tips it up, open uncovers it, pop springs it out'],
          ['index', 'number', '0', 'Its place in a row of siblings. Each one waits a little longer'],
          ['stagger', 'number', '0.07', 'Seconds between two siblings'],
          ['duration', 'number', '0.8', 'Seconds it takes'],
          ['delay', 'number', '0', 'Seconds before it starts'],
          ['repeat', 'boolean', 'false', 'Plays again each time it comes back on screen'],
          ['as', '"div" | "span" | "p" | "li" | "article" | "section" | "figure" | "aside" | "nav" | "dl"', '"div"', 'The HTML tag'],
        ],
      },
    ],
  },
  'mesh-gradient': {
    parts: [
      {
        part: 'MeshGradient', rest: 'div', props: [
          ['palette', '"iris" | "dawn" | "tide" | "ink"', '"iris"', 'Five matched colours, with their own set for the dark theme'],
          ['colors', 'string[]', '', 'Your own hex colours, two to six, in place of a palette'],
          ['speed', 'number', '1', 'How fast it drifts. 0 holds it still'],
          ['interactive', 'boolean', 'true', 'One colour leans toward the pointer'],
        ],
      },
    ],
  },
  'shader-canvas': {
    parts: [
      {
        part: 'ShaderCanvas', rest: 'canvas', props: [
          ['fragment', 'string', '', 'GLSL that sets gl_FragColor. It can use v, t, r, s, hash() and noise()'],
          ['image', 'string', '', 'A picture the shader reads with texture2D(s, v). From another address it needs a CORS header'],
          ['uniforms', '() => Record<string, number | [x, y] | [x, y, z]>', '', 'Your own values, read before every frame'],
          ['fps', 'number', '30', 'Frames a second'],
          ['maxWidth', 'number', '1600', 'The widest it draws, in pixels. Lower is lighter'],
          ['redrawKey', 'React.Key', '', 'Change it to draw once more while motion is reduced'],
        ],
      },
    ],
  },
  'glass-nav': {
    parts: [
      {
        part: 'GlassNav', rest: 'header', props: [
          ['brand', 'React.ReactNode', '', 'Your name or logo'],
          ['brandHref', 'string', '"/"', 'Where the name leads'],
          ['links', '{ label: string; href: string }[]', '', 'They move into a menu on phones'],
          ['action', '{ label: string; href: string }', '', 'The button at the end. It stays on phones'],
          ['brandClassName', 'string', '', 'Classes for the name, for example its font'],
        ],
      },
    ],
  },
  spotlight: {
    parts: [
      {
        part: 'Spotlight', rest: 'div', props: [
          ['variant', '"soft" | "grid" | "dots" | "stage"', '"soft"', 'The kind of light'],
          ['size', 'number', '520', 'Width of the light in pixels'],
          ['color', 'string', 'var(--brand)', 'Any CSS colour'],
          ['strength', 'number', '0.5', 'From 0 to 1'],
          ['wander', 'boolean', 'true', 'The light moves by itself until a pointer comes'],
        ],
      },
    ],
  },
  'tilt-card': {
    parts: [
      {
        part: 'TiltCard', rest: 'div', props: [
          ['variant', '"raised" | "bezel" | "glass" | "beam" | "plain"', '"raised"', "The surface"],
          ['maxTilt', 'number', '10', 'Largest tilt in degrees'],
          ['hoverScale', 'number', '1.02', 'Size while the pointer is over it'],
          ['glare', 'boolean | "holo"', 'true', 'Soft light that follows the pointer. "holo" adds rainbow foil'],
          ['perspective', 'number', '1000', 'Camera distance in pixels. Smaller is stronger'],
          ['containerClassName', 'string', '', 'Size and position. className styles the card itself'],
        ],
      },
      { part: 'TiltLayer', props: [['depth', 'number', '30', 'How far it floats above the card, in pixels']] },
    ],
  },
  tabs: {
    parts: [
      {
        part: 'Tabs', props: [
          ['value', 'string', '', 'The open tab, when you control it'],
          ['defaultValue', 'string', '', 'The tab open at the start'],
          ['onValueChange', '(value: string) => void', '', 'Runs when the tab changes'],
          ['orientation', '"horizontal" | "vertical"', '"horizontal"', "vertical puts the tabs beside the content"],
          ['activationMode', '"automatic" | "manual"', '"automatic"', 'Manual waits for Enter before it changes'],
        ],
      },
      { part: 'TabsList', rest: 'div', props: [['variant', '"pill" | "line" | "brand" | "keys" | "soft"', '"pill"', "The look"], ['size', '"sm" | "md" | "lg"', '"md"', "Height"],] },
      { part: 'TabsTrigger', props: item },
      { part: 'TabsContent', props: [['value', 'string', 'required', 'The tab it belongs to']] },
    ],
    keys: [['Tab', 'Goes to the open tab, then to its content'], ['← →', 'Moves between tabs'], ['Home, End', 'Goes to the first or last tab']],
  },
  breadcrumb: {
    parts: [
      { part: 'BreadcrumbList', rest: 'ol', props: [['variant', '"plain" | "boxed" | "quiet" | "pills"', '"plain"', "The look"], ['size', '"sm" | "md" | "lg"', '"md"', "Text size"],] },
      { part: 'BreadcrumbLink', rest: 'a', props: [['asChild', 'boolean', 'false', 'Use the link from your router']] },
      { part: 'BreadcrumbSeparator', rest: 'li', props: [['children', 'ReactNode', '', 'Your own character or icon'], ['mark', '"chevron" | "slash" | "dot"', '"chevron"', "The mark when nothing is inside"],] },
      { part: 'BreadcrumbPage', rest: 'span', props: [] },
    ],
  },
  pagination: {
    parts: [{
      part: 'Pagination', rest: 'nav', props: [
        ['variant', '"soft" | "solid" | "outline" | "pill" | "compact" | "dots"', '"soft"', "The look. compact shows \"3 of 12\""],
        ['size', '"sm" | "md" | "lg"', '"md"', "Button size"],
        ['page', 'number', 'required', 'The current page. Starts at 1'],
        ['total', 'number', 'required', 'How many pages there are'],
        ['onPageChange', '(page: number) => void', 'required', 'Runs when a page is picked'],
        ['siblings', 'number', '1', 'Page numbers on each side of the current one'],
        ['withLabels', 'boolean', 'false', 'Adds the words Previous and Next'],
      ],
    }],
  },
  dialog: {
    parts: [
      { part: 'Dialog', props: open },
      { part: 'DialogTrigger, DialogClose', props: asChild },
      {
        part: 'DialogContent', props: [
          ['variant', '"default" | "bezel" | "glass" | "beam"', '"default"', "The surface"],
          ['size', '"sm" | "md" | "lg" | "xl" | "full"', '"md"', "Width. full fills the screen"],
          ['position', '"center" | "top"', '"center"', "top suits search"],
          ['showClose', 'boolean', 'true', 'Shows the cross in the corner'],
          ['onInteractOutside', '(event) => void', '', 'Call event.preventDefault() to ignore clicks outside'],
        ],
      },
      { part: 'DialogIcon', rest: 'span', props: [['tone', '"brand" | "success" | "warning" | "destructive"', '"brand"', "Colour of the icon"],] },
    ],
    keys: [['Esc', 'Closes the dialog'], ['Tab', 'Moves through the dialog and stays inside it']],
  },
  tooltip: {
    parts: [
      { part: 'Tooltip', props: open },
      { part: 'TooltipTrigger', props: asChild },
      { part: 'TooltipContent', props: [['variant', '"default" | "card" | "brand" | "glass"', '"default"', "The surface"], ['size', '"sm" | "md" | "lg"', '"md"', "Padding and text size"], ['shortcut', 'string', '', "Keys after the text, split by spaces"], ['arrow', 'boolean', 'true', "The small pointer"], side('"top"'), align, offset('6')] },
    ],
    keys: [['Tab', 'Opens it when the trigger gets focus'], ['Esc', 'Closes it']],
  },
  'dropdown-menu': {
    parts: [
      { part: 'DropdownMenu', props: open },
      { part: 'DropdownMenuTrigger', props: asChild },
      { part: 'DropdownMenuContent', props: [['variant', '"default" | "glass" | "bezel"', '"default"', "The surface"], ['size', '"sm" | "md" | "lg"', '"md"', "Height of the items"], side('"bottom"'), align, offset('6')] },
      {
        part: 'DropdownMenuItem', props: [
          ['icon', 'ReactNode', '', "Icon before the text"],
          ['description', 'ReactNode', '', "A second line under the text"],
          ['variant', '"default" | "destructive"', '"default"', 'Red for actions that delete'],
          ['onSelect', '(event: Event) => void', '', 'Runs when picked. Call event.preventDefault() to keep the menu open'],
          ['disabled', 'boolean', 'false', 'Keeps it in view but out of reach'],
        ],
      },
      {
        part: 'DropdownMenuCheckboxItem', props: [
          ['checked', 'boolean | "indeterminate"', 'false', 'Shows the tick'],
          ['onCheckedChange', '(checked: boolean) => void', '', 'Runs when it is ticked or cleared'],
        ],
      },
      { part: 'DropdownMenuRadioGroup', props: [['value', 'string', '', 'The picked item'], ['onValueChange', '(value: string) => void', '', 'Runs when an item is picked']] },
      { part: 'DropdownMenuRadioItem', props: item },
    ],
    keys: [['Enter, Space', 'Opens the menu, or picks the item'], ['↑ ↓', 'Moves through the items'], ['→ ←', 'Opens or closes a submenu'], ['Esc', 'Closes the menu']],
  },
  popover: {
    parts: [
      { part: 'Popover', props: open },
      { part: 'PopoverTrigger, PopoverClose', props: asChild },
      { part: 'PopoverContent', props: [['variant', '"default" | "bezel" | "glass" | "invert"', '"default"', "The surface"], ['size', '"sm" | "md" | "lg" | "auto"', '"md"', "Width. auto fits the content"], side('"bottom"'), align, offset('8'), ['arrow', 'boolean', 'false', 'Adds a small arrow that points at the trigger']] },
      { part: 'PopoverTitle, PopoverDescription', rest: 'p', props: [] },
      { part: 'PopoverAnchor', props: [['asChild', 'boolean', 'false', 'Opens the popover at this element instead of the trigger']] },
    ],
    keys: [['Enter, Space', 'Opens or closes it'], ['Tab', 'Moves through the content'], ['Esc', 'Closes it']],
  },
  sheet: {
    parts: [
      { part: 'Sheet', props: open },
      { part: 'SheetTrigger, SheetClose', props: asChild },
      { part: 'SheetContent', props: [['side', '"right" | "left" | "top" | "bottom"', '"right"', 'The edge it slides in from'], ['variant', '"floating" | "flush" | "glass"', '"floating"', "flush touches the edges of the screen"], ['size', '"sm" | "md" | "lg" | "full"', '"md"', "Width of a left or right sheet"],] },
    ],
    keys: [['Esc', 'Closes the sheet'], ['Tab', 'Moves through the sheet and stays inside it']],
  },
};
