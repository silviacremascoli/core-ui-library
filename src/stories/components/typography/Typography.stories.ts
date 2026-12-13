import type { Meta, StoryObj } from '@storybook/html';
import { typographyTemplate } from '../../../twig/Typography';
import type { TypographyArgs } from '../../../components/Typography/Typography.types';
import '../../../components/Typography/Typography.css';

type TypographyStoryArgs = TypographyArgs & { customFontFamily?: string };

const meta: Meta<TypographyStoryArgs> = {
  title: 'Components/Typography/Typography',
  tags: ['autodocs'],
  render: ({ customFontFamily, fontFamily, ...args }) => typographyTemplate({
    ...args,
    fontFamily: fontFamily === 'custom' ? customFontFamily : fontFamily,
  }),
  argTypes: {
    content: {
      description: 'Plain text to display. Twig escapes HTML in this value.',
      control: 'text',
    },
    tag: {
      description: 'Semantic HTML element, independent of the visual variant. By default, display and heading variants use matching headings (display variants render h1), body and subtitle variants use p, and caption and overline use span. Setting a heading tag (h1–h6) also defaults the variant to that heading.',
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div', 'blockquote', 'small', 'strong', 'em'],
    },
    variant: { 
      description: 'Visual text style, including size, default weight, line height, and heading spacing. Defaults to body1, or to the matching heading when tag is h1–h6.',
      control: 'select', 
      options: ['display1', 'display2', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'caption', 'overline']
    },
    align: {
      description: 'Aligns text within its element. When omitted, alignment is inherited.',
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
    },
    weight: {
      description: 'Overrides the variant\'s font weight using the shared normal, medium, bold, or strong token.',
      control: 'select',
      options: ['normal', 'medium', 'bold', 'strong'],
    },
    fontFamily: {
      description: 'Choose a font available in the active theme or select Custom to enter a CSS font-family stack.',
      control: {
        type: 'select',
        labels: {
          text: 'Poppins (text)',
          heading: 'Poppins (heading)',
          custom: 'Custom',
        },
      },
      options: ['text', 'heading', 'custom'],
    },
    customFontFamily: {
      description: 'Custom CSS font-family value, such as Georgia, serif.',
      control: 'text',
      if: { arg: 'fontFamily', eq: 'custom' },
    },
    color: { 
      description: 'Applies a theme text color. When omitted, color is inherited; check contrast against the background.',
      control: 'select', 
      options: ['primary', 'secondary', 'danger', 'success', 'warning', 'info', 'text', 'text-light', 'inverse'] 
    },
    truncate: {
      description: 'Displays overflowing text on one line with an ellipsis. Requires a constrained width and keeps the full text in the DOM.',
      control: 'boolean',
    },
    noWrap: {
      description: 'Keeps text on one line without adding an ellipsis or hiding overflow.',
      control: 'boolean',
    },
    className: {
      description: 'Additional CSS classes applied to the element.',
      control: 'text',
    },
    id: {
      description: 'Unique HTML id for the element, useful for linking or referencing it.',
      control: 'text',
    },
    lang: {
      description: 'Language of the text as a BCP 47 language tag, such as en or fr.',
      control: 'text',
    },
    dir: {
      description: 'Text direction: left-to-right, right-to-left, or automatically determined from the content.',
      control: 'select',
      options: ['ltr', 'rtl', 'auto'],
    },
    ariaLabel: {
      description: 'Sets aria-label to provide an accessible name when the chosen element supports naming.',
      control: 'text',
    },
    ariaDescribedby: {
      description: 'Sets aria-describedby to the space-separated ids of elements that describe this element.',
      control: 'text',
    },
  },
  args: {
    content: 'Hello, World!',
    variant: 'body1',
    align: 'left',
    color: 'text',
    customFontFamily: '',
    truncate: false,
    noWrap: false,
  },
};

export default meta;

type Story = StoryObj<TypographyStoryArgs>;

export const Display1: Story = {
  args: { content: 'Display 1', variant: 'display1' },
  parameters: {
    docs: {
      description: {
        story: 'Hero-scale text (display1 variant), larger than h1. Renders as h1 by default. Use for landing page heroes and major statements.',
      },
    },
  },
};

export const Display2: Story = {
  args: { content: 'Display 2', variant: 'display2' },
  parameters: {
    docs: {
      description: {
        story: 'Second display size (display2 variant), between display1 and h1. Renders as h1 by default.',
      },
    },
  },
};

export const Heading1: Story = {
  args: { content: 'Heading 1', variant: 'h1' },
  parameters: {
    docs: {
      description: {
        story: 'Largest heading (h1 variant). Use for the main title of a page or section. Typically the most prominent text on the page.',
      },
    },
  },
};

export const Heading2: Story = {
  args: { content: 'Heading 2', variant: 'h2' },
  parameters: {
    docs: {
      description: {
        story: 'Second-level heading (h2 variant). Use for section titles or major content divisions within a page.',
      },
    },
  },
};

export const Heading3: Story = {
  args: { content: 'Heading 3', variant: 'h3' },
  parameters: {
    docs: {
      description: {
        story: 'Third-level heading (h3 variant). Use for subsection titles or to introduce groups of related content.',
      },
    },
  },
};

export const SemanticHeading: Story = {
  args: { content: 'A second-level heading styled as a first-level heading', variant: 'h1', tag: 'h2' },
  parameters: {
    docs: {
      description: {
        story: 'Semantic HTML element (h2) with visual styling of h1. Use when you need the visual weight of h1 but the semantic meaning of h2 for proper document structure.',
      },
    },
  },
};

export const BodyText: Story = {
  args: { content: 'This is a paragraph of body text using the body1 variant.', variant: 'body1' },
  parameters: {
    docs: {
      description: {
        story: 'Primary body text (body1 variant). The standard text style for paragraphs, descriptions, and general content.',
      },
    },
  },
};

export const Subtitle: Story = {
  args: { content: 'This is a subtitle', variant: 'subtitle1' },
  parameters: {
    docs: {
      description: {
        story: 'Subtitle text (subtitle1 variant). Slightly larger than body text but less prominent than headings. Use for section introductions or supporting information.',
      },
    },
  },
};

export const Caption: Story = {
  args: { content: 'This is a caption', variant: 'caption' },
  parameters: {
    docs: {
      description: {
        story: 'Caption text for images, figures, or small helper text. The smallest text variant, ideal for annotations and metadata.',
      },
    },
  },
};

export const PrimaryColor: Story = {
  args: { content: 'Primary colored text', color: 'primary' },
  parameters: {
    docs: {
      description: {
        story: 'Text with primary theme color. Use for important links, call-to-action text, or to draw attention to specific content.',
      },
    },
  },
};

export const Centered: Story = {
  args: { content: 'Centered text', align: 'center' },
  parameters: {
    docs: {
      description: {
        story: 'Center-aligned text. Use for headings, captions, or any text that should be visually centered within its container.',
      },
    },
  },
};

export const BoldText: Story = {
  args: { content: 'Bold text', weight: 'bold' },
  parameters: {
    docs: {
      description: {
        story: 'Bold text weight. Use for emphasis, keywords, or to highlight important words within a paragraph.',
      },
    },
  },
};

export const HeadingFont: Story = {
  args: { content: 'Text using the theme heading font', fontFamily: 'heading' },
  parameters: {
    docs: {
      description: {
        story: 'Text using the theme heading font family. Use for headings when you want to differentiate them from body text typography.',
      },
    },
  },
};

export const CustomFont: Story = {
  args: { content: 'Text using a custom font stack', fontFamily: 'custom', customFontFamily: 'Georgia, serif' },
  parameters: {
    docs: {
      description: {
        story: 'Text with a custom font stack. Enter any valid CSS font-family value to use a font not included in the theme.',
      },
    },
  },
};

export const Truncated: Story = { 
  args: { 
    content: 'This is a very long text that should be truncated with ellipsis when it overflows its container.', 
    truncate: true,
  },
  decorators: [(story) => `<div style="max-width: 16rem">${story()}</div>`],
  parameters: {
    docs: {
      description: {
        story: 'Text that truncates with an ellipsis when it overflows its container. The full text remains in the DOM for accessibility and copy-paste.',
      },
    },
  },
};