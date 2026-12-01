# Design guidelines

[Deutsch](guidelines.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.1 | 2026-12-01 | English (en), authoritative |

Google Material Design 3 is the approved design standard (`DEC-0008`). The former IBM Plex typeface mandate (`DEC-0018`) is superseded. Typeface selection, detailed brand identity, and Material Design 3 component implementation remain open for specification and approval. [Official Material Design 3 reference](https://m3.material.io/) · [Decision register](../decisions/decision-register.md)

## Communication and visual design

Use the applicable [Material Design 3 Foundations](https://m3.material.io/foundations/) as the basis and guidelines for trackdb’s communication and visual design. Apply Accessibility to make information and controls usable across devices and abilities, Content design to keep language short, direct, clear and inclusive, and Layout to adapt the interface and give information visual priority. Apply the other Foundations, including Interaction states, where relevant.

Keep the visual design restrained and use hierarchy to help people find, understand and act on information.

Follow the approved standard and applicable design specifications. Preserve and improve semantic HTML, keyboard navigation, focus management, accessible forms and status messages, screen reader compatibility, responsive layouts, and color contrast. Verify before claiming full accessibility or design compliance.

### Material Design 3 Foundations by topic

- **Accessibility.** [Principles](https://m3.material.io/foundations/overview/principles) · [Designing](https://m3.material.io/foundations/designing/overview) · [Writing and text](https://m3.material.io/foundations/writing/best-practices)
- **Content design.** [Content design overview](https://m3.material.io/foundations/content-design/overview) · [Alt text](https://m3.material.io/foundations/content-design/alt-text) · [Global writing](https://m3.material.io/foundations/content-design/global-writing/overview) · [Notifications](https://m3.material.io/foundations/content-design/notifications) · [UX writing best practices](https://m3.material.io/foundations/content-design/style-guide/ux-writing-best-practices)
- **Interaction.** [Gestures](https://m3.material.io/foundations/interaction/gestures) · [Inputs](https://m3.material.io/foundations/interaction/inputs) · [Selection](https://m3.material.io/foundations/interaction/selection) · [States](https://m3.material.io/foundations/interaction/states/overview)
- **Layout.** [Layout overview](https://m3.material.io/foundations/layout/layout-overview/overview) · [Scaffold](https://m3.material.io/foundations/layout/scaffold/overview) · [Grids and spacing](https://m3.material.io/foundations/layout/grids-spacing/overview) · [Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview) · [Bidirectionality and RTL](https://m3.material.io/foundations/layout/bidirectionality-rtl) · [Canonical examples](https://m3.material.io/foundations/layout/canonical-examples/overview)
- **Usability.** [Usability overview](https://m3.material.io/foundations/usability/overview)

### Wordmark and brand symbol

Use both the trackdb wordmark and a brand symbol from launch. Their final artwork requires approval.

### Typography

Apply the Material Design 3 typography guidelines to trackdb’s visual design. Use the type scale and its tokens to assign roles consistently and make information easy to read and scan. Use the font guidance when evaluating typefaces and the editorial treatments for editorial content where applicable.

Material Design 3 uses Roboto as the default in its type scale and lists Roboto Flex, Roboto Serif, and Roboto Mono as additional typefaces. Its font guidance also lists Noto Sans as a fallback for unsupported writing systems.

[Overview](https://m3.material.io/styles/typography/overview) · [Fonts](https://m3.material.io/styles/typography/fonts) · [Type scale and tokens](https://m3.material.io/styles/typography/type-scale-tokens) · [Applying type](https://m3.material.io/styles/typography/applying-type) · [Editorial treatments](https://m3.material.io/styles/typography/editorial-treatments)

### Icons

Follow the [Material Design 3 icon guidelines](https://m3.material.io/styles/icons/overview). Use icons from the Material Icons collection in the [Google Fonts icon catalog](https://fonts.google.com/icons). When the collection has no suitable icon, design the custom icon according to the same Material Design 3 guidelines.

### Color

Follow the Material Design 3 color guidelines. Use a static color scheme with predefined values for Material color roles and their corresponding content colors. Apply the relevant contrast guidance to these pairings. Build the static scheme from the following base colors. Derive and verify the full set of Material color roles and their contrast pairings from these inputs.

| Role | Color | RGB | HEX |
| --- | --- | --- | --- |
| Primary | Black | `0, 0, 0` | `#000000` |
| Secondary | Red | `227, 0, 15` | `#E3000F` |
| Tertiary | Blue | `131, 192, 234` | `#83C0EA` |

[Color system](https://m3.material.io/styles/color/system/overview) · [Color roles](https://m3.material.io/styles/color/roles) · [Choosing a scheme](https://m3.material.io/styles/color/choosing-a-scheme) · [Static baseline](https://m3.material.io/styles/color/static/baseline) · [Dynamic color sources](https://m3.material.io/styles/color/dynamic/choosing-a-source) · [Advanced color customization](https://m3.material.io/styles/color/advanced/overview) · [Color resources](https://m3.material.io/styles/color/resources)

### Elevation

Apply the Material Design 3 elevation guidelines to convey the relative height of surfaces. Use the elevation levels and tokens specified for the relevant component and state. Use surface colors and shadows according to the applicable guidance to make the hierarchy clear.

[Elevation overview](https://m3.material.io/styles/elevation/overview) · [Applying elevation](https://m3.material.io/styles/elevation/applying-elevation) · [Elevation tokens](https://m3.material.io/styles/elevation/tokens)

### Spacing

Apply the Material Design 3 spacing guidelines. Use the applicable spacing tokens to set margins, padding, and gaps consistently. Use spacing to group related information and distinguish sections.

[Spacing overview](https://m3.material.io/styles/spacing/overview) · [Applying spacing](https://m3.material.io/styles/spacing/applying-spacing) · [Spacing tokens](https://m3.material.io/styles/spacing/tokens)
