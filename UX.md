# NIKE STORE — UI/UX DESIGN STANDARDS

**Document:** UI Design Rules and Guidelines  
**Project:** Nike-Inspired E-Commerce Application  
**Frontend:** Next.js + React + TypeScript  
**Styling:** Tailwind CSS  
**Design Approach:** Minimalist, modern, responsive and accessible

---

# 1. DESIGN PHILOSOPHY

The application should provide a clean, premium and consistent shopping experience.

All pages should follow these principles:

1. Consistency — use the same design rules across the application.
2. Hierarchy — important information should be visually prominent.
3. Simplicity — avoid unnecessary visual elements.
4. Readability — text must be easy to read.
5. Responsiveness — every page must work on mobile, tablet and desktop.
6. Accessibility — interfaces should be usable by different users.
7. Reusability — components should share design tokens and styling rules.

---

# 2. TYPOGRAPHY SYSTEM

Typography determines how users understand and navigate the interface.

We will use a consistent font family and type scale.

## 2.1 Recommended Font Families

### Primary Font: Inter

Usage:
- Navigation.
- Paragraphs.
- Product descriptions.
- Forms.
- Buttons.
- Admin dashboard.
- Tables.

### Secondary Font: Montserrat

Usage:
- Large promotional headings.
- Hero headlines.
- Marketing sections.

### Alternative: Geist

Usage:
- A clean modern interface.
- Admin dashboard.
- General application typography.

We should not use too many font families. Two font families are sufficient.

## 2.2 Font Size Scale

Use the following scale as our starting point.

| Element | Desktop | Mobile | Weight |
|---|---:|---:|---|
| Hero heading | 64px | 36px | 800 |
| Page heading | 36px | 28px | 700 |
| Section heading | 28px | 24px | 700 |
| Subheading | 22px | 20px | 600 |
| Card heading | 18px | 18px | 600 |
| Body text | 16px | 16px | 400 |
| Secondary text | 14px | 14px | 400 |
| Small labels | 12px | 12px | 500 |
| Captions | 12px | 12px | 400 |

### Typography Rules

- Avoid using very small text for important information.
- Use 16px as the default body text size.
- Use 14px for secondary information.
- Use 12px only for supporting information and small labels.
- Use bold weights for headings rather than making every element bold.
- Keep paragraph line-height between 1.5 and 1.7.
- Use tighter line-height for large headings.
- Avoid excessive uppercase text.
- Maintain consistent heading hierarchy.

## 2.3 Font Weights

| Weight | Value | Usage |
|---|---:|---|
| Regular | 400 | Paragraphs |
| Medium | 500 | Labels and navigation |
| Semibold | 600 | Card headings and buttons |
| Bold | 700 | Section headings |
| Extra Bold | 800 | Hero headlines |

## 2.4 Line Height

| Element | Recommended line-height |
|---|---|
| Hero headings | 1.0–1.1 |
| Page headings | 1.1–1.2 |
| Section headings | 1.2–1.3 |
| Body text | 1.5–1.7 |
| Small text | 1.4–1.5 |

---

# 3. COLOR SYSTEM

Our brand direction is Nike-inspired.

## 3.1 Primary Colors

| Color | Hex | Purpose |
|---|---|---|
| Black | #111111 | Primary text and buttons |
| White | #FFFFFF | Main background |
| Light Grey | #F5F5F5 | Secondary backgrounds |
| Medium Grey | #757575 | Supporting text |
| Border Grey | #E5E5E5 | Borders and dividers |

## 3.2 Semantic Colors

| Color | Hex | Purpose |
|---|---|---|
| Green | #16A34A | Success |
| Red | #DC2626 | Errors |
| Amber | #D97706 | Warnings |
| Blue | #2563EB | Information |

## 3.3 Color Rules

- Maintain sufficient text/background contrast.
- Use black and white as the main brand colors.
- Avoid introducing too many accent colors.
- Use semantic colors consistently.
- Do not communicate status using color alone; include text or icons.

---

# 4. BUTTON DESIGN SYSTEM

Buttons are among the most important interactive elements.

All buttons must have consistent dimensions, spacing, border radius and interaction states.

## 4.1 Button Sizes

| Button Type | Height | Horizontal Padding | Font Size |
|---|---:|---:|---:|
| Extra Small | 32px | 12px | 12px |
| Small | 36px | 16px | 14px |
| Medium | 44px | 20px | 14px |
| Large | 48px | 24px | 16px |
| Extra Large | 56px | 28px | 16px |

For mobile interfaces, primary buttons should generally have a minimum height of 44px. Aim for a 48px touch target where possible.

## 4.2 Button Variants

### Primary Button

- Black background.
- White text.
- Semibold font.
- Used for important actions.

Examples:
- Add to Cart.
- Checkout.
- Save Product.
- Sign In.

### Secondary Button

- White background.
- Black text.
- Grey border.

Examples:
- Cancel.
- View Details.
- Back.

### Outline Button

- Transparent background.
- Visible border.
- Used for secondary actions.

### Danger Button

- Red styling.
- Used for destructive actions.

Examples:
- Delete Product.
- Remove Item.

### Ghost Button

- Transparent background.
- Minimal styling.
- Used for subtle actions.

## 4.3 Button Interaction States

Every interactive button should have:

- Default state.
- Hover state.
- Active state.
- Focus-visible state.
- Disabled state.
- Loading state where appropriate.

Example Tailwind CSS:

```tsx
<button className="
  h-12
  px-6
  rounded-full
  bg-black
  text-white
  text-base
  font-semibold
  transition-colors
  duration-200
  hover:bg-neutral-800
  active:scale-[0.98]
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-black
  disabled:opacity-50
  disabled:cursor-not-allowed
">
  Add to Cart
</button>
```

---

# 5. INPUT AND FORM DESIGN

All forms should be visually consistent.

## 5.1 Input Dimensions

| Property | Recommended Value |
|---|---|
| Height | 44–48px |
| Font size | 14–16px |
| Border radius | 6–8px |
| Horizontal padding | 12–16px |
| Border | 1px solid #E5E5E5 |
| Label size | 14px |
| Label weight | 500 |

## 5.2 Form Rules

- Every input must have a visible label.
- Placeholders should provide examples, not replace labels.
- Use clear validation messages.
- Display errors close to the relevant input.
- Group related fields.
- Use consistent spacing.
- Mark required fields clearly.
- Provide clear loading and submission feedback.

## 5.3 Form Example

```text
Product Name

[ Enter product name                ]

Price

[ Enter price                       ]

Category

[ Select category                   ]

Description

[ Enter product description         ]
[                                   ]

[          Save Product             ]
```

---

# 6. SPACING SYSTEM

We will use a consistent spacing scale based on 4px.

| Token | Value | Usage |
|---|---:|---|
| 1 | 4px | Tiny gaps |
| 2 | 8px | Small gaps |
| 3 | 12px | Compact spacing |
| 4 | 16px | Default spacing |
| 5 | 20px | Component spacing |
| 6 | 24px | Section spacing |
| 8 | 32px | Larger gaps |
| 10 | 40px | Layout spacing |
| 12 | 48px | Major spacing |
| 16 | 64px | Section separation |
| 20 | 80px | Large section separation |
| 24 | 96px | Hero and page spacing |

## Spacing Rules

- Use 8px or 16px for common component spacing.
- Use 24px between related sections.
- Use larger spacing between unrelated sections.
- Avoid arbitrary margins.
- Maintain consistent container padding.

---

# 7. BORDER RADIUS AND SHADOWS

## 7.1 Border Radius

| Element | Radius |
|---|---:|
| Small badges | 4px |
| Inputs | 6–8px |
| Cards | 8–12px |
| Modals | 12–16px |
| Large containers