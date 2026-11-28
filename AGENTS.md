# Development guidelines

Use standard HTML5, CSS3, and browser JavaScript. Introduce design and functionality in small increments as requested. Keep asset URLs relative to the document or stylesheet that references them so the site works when served from a subdirectory on Nginx.

## Accessibility

- Use semantic HTML, a logical heading order, and native links, buttons, and form controls. Give interactive controls accessible names and associate labels with form inputs.
- Give informative images meaningful alternative text and use empty `alt` attributes for decorative images.
- Check keyboard access, tab order, and visible focus. Aim for WCAG 2.2 AA color contrast and respect reduced-motion preferences when adding animation.

## Responsive design

- Start with narrow screens and expand the layout where the content needs more space. Use flexible sizing and let images scale within their containers.
- Verify layout and readability at narrow and wide viewport sizes and with browser zoom. Check that content wraps without unintended horizontal scrolling.

## Security

- Keep credentials, tokens, and private configuration out of the repository and browser code.
- Treat data from URLs, forms, and remote sources as untrusted. Validate it before use and insert text with `textContent` or DOM methods that keep it separate from HTML markup.

## Commits and documentation

- Keep commits focused and write a short, descriptive subject in the imperative mood, such as `Add keyboard navigation to the character list`. Use the commit body to explain why when the reason needs context.
- Update the README when local development, project structure, or deployment instructions change. Document non-obvious behavior near the code it affects.
- Serve the site locally and verify the behavior affected by each change. Check browser console errors and confirm that assets load using their relative paths.
