# Designrichtlinien

[English (maßgeblich)](guidelines.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 1.1 | 2026-12-01 | Deutsch (de) |

Google Material Design 3 ist der genehmigte Designstandard (`DEC-0008`). Die frühere Vorgabe, IBM Plex verbindlich einzusetzen (`DEC-0018`), ist abgelöst. Die [Markenidentität](../product/brand.de.md) enthält die freigegebene Positionierung und die Werte. Die Umsetzung der Material-Design-3-Komponenten steht zur Spezifikation und Genehmigung aus. [Offizielle Referenz zu Material Design 3](https://m3.material.io/) · [Entscheidungsregister](../decisions/decision-register.de.md)

## Kommunikation und visuelle Gestaltung

Die einschlägigen [Foundations von Material Design 3](https://m3.material.io/foundations/) sind Grundlage und Richtlinie für die Kommunikation und visuelle Gestaltung von trackdb. Accessibility leitet die zugängliche Gestaltung von Informationen und Bedienelementen für unterschiedliche Endgeräte und Fähigkeiten. Content Design leitet kurze, direkte, verständliche und inklusive Texte. Layout leitet die Anpassung der Oberfläche an den verfügbaren Platz und stellt Informationen in den Vordergrund. Wende die übrigen Foundations, darunter Interaktionszustände, an, wo sie relevant sind.

Gestalte dezent und nutze die visuelle Hierarchie, damit Menschen Informationen finden, verstehen und danach handeln können.

Befolge den genehmigten Standard und die einschlägigen Designspezifikationen. Erhalte und verbessere semantisches HTML, Tastaturnavigation, Fokussteuerung, barrierefreie Formulare und Statusmeldungen, Screenreader-Kompatibilität, responsive Layouts und Farbkontraste. Prüfe die Einhaltung, bevor du vollständige Barrierefreiheit oder Designkonformität angibst.

### Material Design 3 Foundations im Detail

- **Barrierefreiheit.** [Grundsätze](https://m3.material.io/foundations/overview/principles) · [Gestaltung](https://m3.material.io/foundations/designing/overview) · [Schreiben und Text](https://m3.material.io/foundations/writing/best-practices)
- **Content Design.** [Übersicht](https://m3.material.io/foundations/content-design/overview) · [Alternativtexte](https://m3.material.io/foundations/content-design/alt-text) · [Schreiben für ein internationales Publikum](https://m3.material.io/foundations/content-design/global-writing/overview) · [Benachrichtigungen](https://m3.material.io/foundations/content-design/notifications) · [Empfehlungen für UX-Texte](https://m3.material.io/foundations/content-design/style-guide/ux-writing-best-practices)
- **Interaktion.** [Gesten](https://m3.material.io/foundations/interaction/gestures) · [Eingabemethoden](https://m3.material.io/foundations/interaction/inputs) · [Auswahl](https://m3.material.io/foundations/interaction/selection) · [Interaktionszustände](https://m3.material.io/foundations/interaction/states/overview)
- **Layout.** [Layoutübersicht](https://m3.material.io/foundations/layout/layout-overview/overview) · [Grundstruktur](https://m3.material.io/foundations/layout/scaffold/overview) · [Raster und Abstände](https://m3.material.io/foundations/layout/grids-spacing/overview) · [Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview) · [Bidirektionalität und RTL](https://m3.material.io/foundations/layout/bidirectionality-rtl) · [Kanonische Layoutbeispiele](https://m3.material.io/foundations/layout/canonical-examples/overview)
- **Gebrauchstauglichkeit.** [Übersicht](https://m3.material.io/foundations/usability/overview)

### Schriftzug und Bildzeichen

Verwende den Schriftzug trackdb und ein Bildzeichen von Anfang an. Die endgültige Gestaltung beider Elemente braucht eine Freigabe.

### Typografie

Wende die Typografierichtlinien von Material Design 3 auf die visuelle Gestaltung von trackdb an. Nutze die Typografieskala und ihre Tokens, um Schriftrollen konsistent anzuwenden und Informationen gut lesbar und schnell erfassbar zu machen. Verwende für trackdb die vier unten aufgeführten Schriftfamilien und berücksichtige die Hinweise zur redaktionellen Typografie, wo sie einschlägig sind.

Die Schriftfamilien für trackdb sind Roboto, Roboto Flex, Roboto Serif und Roboto Mono. Roboto ist die Standardschrift der Typografieskala von Material Design 3. Die konkreten Einsatzbereiche der vier Schriftfamilien für trackdb sind noch zu definieren.

[Übersicht](https://m3.material.io/styles/typography/overview) · [Schriftfamilien](https://m3.material.io/styles/typography/fonts) · [Typografieskala und Tokens](https://m3.material.io/styles/typography/type-scale-tokens) · [Anwendung der Typografie](https://m3.material.io/styles/typography/applying-type) · [Redaktionelle Typografie](https://m3.material.io/styles/typography/editorial-treatments)

### Icons

Befolge die [Icon-Richtlinien von Material Design 3](https://m3.material.io/styles/icons/overview). Verwende Icons aus der Sammlung Material Icons im [Icon-Katalog von Google Fonts](https://fonts.google.com/icons). Fehlt ein passendes Icon in der Sammlung, gestalte ein eigenes Icon nach denselben Richtlinien von Material Design 3.

### Farbe

Befolge die Farbrichtlinien von Material Design 3. Verwende ein statisches Farbschema mit festgelegten Werten für die Material-Farbrollen und die zugehörigen Inhaltsfarben. Beachte für diese Paare die einschlägigen Kontrastvorgaben. Baue das statische Farbschema auf den folgenden Basisfarben auf. Leite daraus die vollständigen Material-Farbrollen ab und prüfe die Kontraste der zugehörigen Farbpaare.

| Rolle | Farbe | RGB | HEX |
| --- | --- | --- | --- |
| Primär | Schwarz | `0, 0, 0` | `#000000` |
| Sekundär | Rot | `227, 0, 15` | `#E3000F` |
| Tertiär | Blau | `131, 192, 234` | `#83C0EA` |

[Farbsystem](https://m3.material.io/styles/color/system/overview) · [Farbrollen](https://m3.material.io/styles/color/roles) · [Auswahl eines Farbschemas](https://m3.material.io/styles/color/choosing-a-scheme) · [Statisches Basisschema](https://m3.material.io/styles/color/static/baseline) · [Quellen für dynamische Farben](https://m3.material.io/styles/color/dynamic/choosing-a-source) · [Erweiterte Farbanpassung](https://m3.material.io/styles/color/advanced/overview) · [Ressourcen zur Farbgestaltung](https://m3.material.io/styles/color/resources)

#### Statische Farbpalette

**Status** Angenommen. Die helle und die dunkle Spalte definieren zwei feste Varianten. Ob die Anwendung beide Varianten anbietet, ist offen.

##### Ableitung

Berechne die sRGB-Werte vorab mit den [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) 0.3.0. Verwende deren Material-3-Rollenzuordnung mit `DynamicScheme`, der Variante `TONAL_SPOT`, Standardkontrast (`0`) und den folgenden angepassten HCT-Tonpaletten.

- Primär und Neutral verwenden eine aus Schwarz abgeleitete unbunte Palette (Chroma 0).
- Sekundär und Tertiär übernehmen Farbton und Chroma der exakten roten und blauen Basisfarbe.
- Die Neutralvariante übernimmt den blauen Farbton mit Chroma 8 für einen leichten kühlen Stich. Die Fehlerrollen verwenden die Standard-Fehlerpalette des Werkzeugs (Farbton 25, Chroma 84).

Die Basisfarben sind die Eingaben für die Tonpaletten. Verwende für Bedienelemente und die dazugehörigen Vordergrundfarben die folgenden Rollenwerte. Setze bei Fehlern die `error`-Rollen mit einem eindeutigen Hinweistext ein, da Sekundärrot und Fehlerrot ähnlich wirken können. Verwende `outline` für Abgrenzungen, die Informationen vermitteln, und `outline-variant` für dekorative Trennlinien.

##### Akzent- und Fehlerrollen

| Rolle | Hell | Dunkel |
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

##### Oberflächen, Konturen und ergänzende Rollen

| Rolle | Hell | Dunkel |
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

##### Feste Akzentrollen

| Rolle | Fester Wert |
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

##### Kontrastprüfung

Je Variante wurden 72 Textfarbpaare mit der [Kontrastberechnung nach WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) geprüft. Dazu zählen die vorgesehenen Vordergrund-Hintergrund-Paare und die Primär-, Sekundär-, Tertiär- und Fehlerrollen auf den acht Hauptoberflächen. Der niedrigste Textkontrast liegt bei 4,62:1 in der hellen und 5,01:1 in der dunklen Variante. Für `outline` auf diesen Flächen liegt das Minimum bei 3,20:1 beziehungsweise 3,63:1. Die Prüfung umfasst deckende Rollenfarben. Prüfe die tatsächlichen Komponentenzustände, Überlagerungen und Interaktionen im Browser.

### Oberflächenhöhen (Elevation)

Wende die Richtlinien von Material Design 3 an, um Höhenunterschiede zwischen Oberflächen darzustellen. Nutze die Höhenstufen und Tokens, die für die jeweilige Komponente und ihren Zustand vorgesehen sind. Setze Oberflächenfarben und Schatten gemäß den einschlägigen Richtlinien ein, damit die visuelle Hierarchie erkennbar ist.

[Übersicht](https://m3.material.io/styles/elevation/overview) · [Anwendung von Elevation](https://m3.material.io/styles/elevation/applying-elevation) · [Elevation-Tokens](https://m3.material.io/styles/elevation/tokens)

### Abstände (Spacing)

Wende die Abstandsrichtlinien von Material Design 3 an. Nutze die einschlägigen Abstands-Tokens, um Außenabstände, Innenabstände und Zwischenräume einheitlich festzulegen. Nutze Abstände, um zusammengehörige Informationen zu gruppieren und Abschnitte voneinander abzuheben.

[Übersicht](https://m3.material.io/styles/spacing/overview) · [Anwendung von Abständen](https://m3.material.io/styles/spacing/applying-spacing) · [Abstands-Tokens](https://m3.material.io/styles/spacing/tokens)
