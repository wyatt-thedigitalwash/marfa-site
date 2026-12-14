// Marfa theme for the Rivet signup widget (see rivetBase.ts for the token
// list). Values are the original Signup form's, as measured by the evaluation
// harness (client-sites/_rivet-eval, baseline/marfa.json):
//   fields   underline only, 1px cream (2px on error: the palette is two-tone,
//            so an error is a heavier line, not a new color), transparent,
//            49px, Newsreader 16px cream, cream/20 placeholders, no inset
//   layout   1 column, 2 from 768px (first+last, zip+country); email + phone
//            full width; 24px gaps
//   button   full width, cream, black boringSans 14px uppercase 0.18em, 52px,
//            80% opacity on hover
//   consent  cream/65 12px, centered, underlined links, 32px under the button

const CREAM = "var(--color-cream, #E8E3CF)";
const BLACK = "var(--color-black, #211F21)";

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: var(--font-body), serif;
  --dw-font-display: var(--font-display), sans-serif;

  --dw-cols: minmax(0, 1fr);
  --dw-gap-x: 24px;
  --dw-gap-y: 24px;
  --dw-span-email: 1 / -1;
  --dw-span-phone: 1 / -1;

  --dw-field-height: 49px;
  --dw-field-bg: transparent;
  --dw-field-border: ${CREAM};
  --dw-field-border-width: 0 0 1px 0;
  --dw-field-radius: 0;
  --dw-field-pad-x: 0px;
  --dw-field-size: 16px;
  --dw-field-weight: 400;
  --dw-field-text: ${CREAM};
  --dw-placeholder: rgb(232 227 207 / 0.2); /* cream/50 placeholder at opacity-40 in the original */
  --dw-dial-color: rgb(232 227 207 / 0.5);
  --dw-focus-border: ${CREAM};
  --dw-focus-outline: ${CREAM};
  --dw-error: ${CREAM};
  --dw-error-size: 14px;

  --dw-actions-gap: 40px;
  --dw-btn-width: 100%;
  --dw-btn-height: 52px;
  --dw-btn-pad-x: 0px;
  --dw-btn-bg: ${CREAM};
  --dw-btn-fg: ${BLACK};
  --dw-btn-font: var(--dw-font-display);
  --dw-btn-size: 14px;
  --dw-btn-weight: 400;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.18em;
  --dw-btn-hover-opacity: 0.8;

  --dw-fine-gap: 32px;
  --dw-fine-color: rgb(232 227 207 / 0.65);
  --dw-fine-size: 12px;
  --dw-fine-lh: 1.625;
  --dw-fine-align: center;
  --dw-fine-link: inherit;
  --dw-fine-link-hover: ${CREAM};
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;

  --dw-menu-bg: ${BLACK};
  --dw-menu-border: rgb(232 227 207 / 0.3);
  --dw-menu-text: ${CREAM};
  --dw-menu-hover-bg: rgb(232 227 207 / 0.1);

  --dw-subtitle-color: rgb(232 227 207 / 0.75);
  --dw-success-font: var(--dw-font-display);
  --dw-success-size: 20px;
  --dw-success-tracking: 0.2em;
  --dw-success-transform: uppercase;
  --dw-success-color: ${CREAM};
  --dw-success-sub-color: ${CREAM};
  --dw-success-sub-size: 18px;
}
@media (min-width: 768px) {
  :host { --dw-cols: repeat(2, minmax(0, 1fr)); }
}
/* two-tone palette: an error is a heavier cream line, the message cream/75 */
[data-dw=box]:has([aria-invalid=true]) { border-bottom-width: 2px !important; }
[data-dw=field-error] > div { color: rgb(232 227 207 / 0.75) !important; }
`;
