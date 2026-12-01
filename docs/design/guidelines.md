# Design guidelines

[Deutsch](guidelines.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.1 | 2026-12-01 | English (en), authoritative |

Google Material Design 3 is the approved design standard (`DEC-0008`). The former IBM Plex typeface mandate (`DEC-0018`) is superseded. See the [brand identity](../product/brand.md) for the approved positioning and values. Material Design 3 component implementation remains open for specification and approval. [Official Material Design 3 reference](https://m3.material.io/) · [Decision register](../decisions/decision-register.md)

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

Apply the Material Design 3 typography guidelines to trackdb’s visual design. Use the type scale and its tokens to assign roles consistently and make information easy to read and scan. Use the four typefaces listed below for trackdb and apply its editorial treatments where applicable.

The trackdb typefaces are Roboto, Roboto Flex, Roboto Serif, and Roboto Mono. Roboto is the Material Design 3 type scale default. The project-specific uses of the four typefaces remain to be defined.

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

#### Static palette

**Status** Accepted. The light and dark columns define two fixed variants. Whether to offer both variants in the application is open.

##### Generation

Generate values offline in sRGB using [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) 0.3.0. Use its Material 3 role mappings with `DynamicScheme`, variant `TONAL_SPOT` and standard contrast (`0`), supplying the following custom HCT tonal palettes.

- Primary and neutral use an achromatic palette (chroma 0) derived from black.
- Secondary and tertiary use the hue and chroma of the exact red and blue base colors, respectively.
- Neutral variant uses the blue hue with chroma 8 for a subtle cool tint. Error uses the utility’s default error palette (hue 25, chroma 84).

The base colors are the palette inputs. Use the role values below for UI components and their paired foregrounds. Use `error` roles with explicit feedback text for errors, as secondary red and error red can appear similar. Use `outline` for boundaries that carry information and reserve `outline-variant` for decorative dividers.

##### Accent and error roles

| Role | Light | Dark |
| --- | --- | --- |
| `primary` | `#5E5E5E` | `#C6C6C6` |
| `on-primary` | `#FFFFFF` | `#303030` |
| `primary-container` | `#E2E2E2` | `#474747` |
| `on-primary-container` | `#474747` | `#E2E2E2` |
| `secondary` | `#C0000B` | `#FFB4AA` |
| `on-secondary` | `#FFFFFF` | `#690003` |
| `secondary-container` | `#FFDAD5` | `#930006` |
| `on-secondary-container` | `#930006` | `#FFDAD5` |
| `tertiary` | `#1E648A` | `#91CEF8` |
| `on-tertiary` | `#FFFFFF` | `#00344C` |
| `tertiary-container` | `#C8E6FF` | `#004C6D` |
| `on-tertiary-container` | `#004C6D` | `#C8E6FF` |
| `error` | `#BA1A1A` | `#FFB4AB` |
| `on-error` | `#FFFFFF` | `#690005` |
| `error-container` | `#FFDAD6` | `#93000A` |
| `on-error-container` | `#93000A` | `#FFDAD6` |

##### Surface, outline and supporting roles

| Role | Light | Dark |
| --- | --- | --- |
| `background` | `#F9F9F9` | `#131313` |
| `on-background` | `#1B1B1B` | `#E2E2E2` |
| `surface` | `#F9F9F9` | `#131313` |
| `surface-dim` | `#DADADA` | `#131313` |
| `surface-bright` | `#F9F9F9` | `#393939` |
| `surface-container-lowest` | `#FFFFFF` | `#0E0E0E` |
| `surface-container-low` | `#F3F3F3` | `#1B1B1B` |
| `surface-container` | `#EEEEEE` | `#1F1F1F` |
| `surface-container-high` | `#E8E8E8` | `#2A2A2A` |
| `surface-container-highest` | `#E2E2E2` | `#353535` |
| `on-surface` | `#1B1B1B` | `#E2E2E2` |
| `surface-variant` | `#DDE3EA` | `#41484D` |
| `on-surface-variant` | `#41484D` | `#C1C7CE` |
| `inverse-surface` | `#303030` | `#E2E2E2` |
| `inverse-on-surface` | `#F1F1F1` | `#303030` |
| `outline` | `#71787E` | `#8B9198` |
| `outline-variant` | `#C1C7CE` | `#41484D` |
| `shadow` | `#000000` | `#000000` |
| `scrim` | `#000000` | `#000000` |
| `surface-tint` | `#5E5E5E` | `#C6C6C6` |
| `inverse-primary` | `#C6C6C6` | `#5E5E5E` |

##### Fixed accent roles

| Role | Fixed value |
| --- | --- |
| `primary-fixed` | `#E2E2E2` |
| `primary-fixed-dim` | `#C6C6C6` |
| `on-primary-fixed` | `#1B1B1B` |
| `on-primary-fixed-variant` | `#474747` |
| `secondary-fixed` | `#FFDAD5` |
| `secondary-fixed-dim` | `#FFB4AA` |
| `on-secondary-fixed` | `#410001` |
| `on-secondary-fixed-variant` | `#930006` |
| `tertiary-fixed` | `#C8E6FF` |
| `tertiary-fixed-dim` | `#91CEF8` |
| `on-tertiary-fixed` | `#001E2E` |
| `on-tertiary-fixed-variant` | `#004C6D` |

##### Contrast verification

Checked 72 text pairs per variant using the [WCAG 2.2 contrast calculation](https://www.w3.org/TR/WCAG22/#contrast-minimum): semantic foreground/background pairs and primary, secondary, tertiary and error roles against the eight main surface roles. The lowest text contrast was 4.62:1 in light and 5.01:1 in dark. The lowest `outline` contrast on those surfaces was 3.20:1 in light and 3.63:1 in dark. These checks cover opaque token colors. Verify actual component states, overlays and interactions in the browser.

### Elevation

Apply the Material Design 3 elevation guidelines to convey the relative height of surfaces. Use the elevation levels and tokens specified for the relevant component and state. Use surface colors and shadows according to the applicable guidance to make the hierarchy clear.

[Elevation overview](https://m3.material.io/styles/elevation/overview) · [Applying elevation](https://m3.material.io/styles/elevation/applying-elevation) · [Elevation tokens](https://m3.material.io/styles/elevation/tokens)

### Spacing

Apply the Material Design 3 spacing guidelines. Use the applicable spacing tokens to set margins, padding, and gaps consistently. Use spacing to group related information and distinguish sections.

[Spacing overview](https://m3.material.io/styles/spacing/overview) · [Applying spacing](https://m3.material.io/styles/spacing/applying-spacing) · [Spacing tokens](https://m3.material.io/styles/spacing/tokens)
