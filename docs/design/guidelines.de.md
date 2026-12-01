# Designrichtlinien

[English (maßgeblich)](guidelines.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 1.1 | 2026-12-01 | Deutsch (de) |

Google Material Design 3 ist der genehmigte Designstandard (`DEC-0008`). Die frühere Vorgabe, IBM Plex verbindlich einzusetzen (`DEC-0018`), ist abgelöst. Schriftauswahl, detaillierte Markenidentität und die Umsetzung der Material-Design-3-Komponenten stehen zur Spezifikation und Genehmigung aus. [Offizielle Referenz zu Material Design 3](https://m3.material.io/) · [Entscheidungsregister](../decisions/decision-register.de.md)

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

Wende die Typografierichtlinien von Material Design 3 auf die visuelle Gestaltung von trackdb an. Nutze die Typografieskala und ihre Tokens, um Schriftrollen konsistent anzuwenden und Informationen gut lesbar und schnell erfassbar zu machen. Orientiere dich bei der Schriftauswahl an den Empfehlungen für Schriftfamilien und nutze die Hinweise zur redaktionellen Typografie für redaktionelle Inhalte, wo sie einschlägig sind.

Material Design 3 verwendet Roboto als Standardschrift in seiner Typografieskala und führt Roboto Flex, Roboto Serif und Roboto Mono als weitere Schriftfamilien auf. Noto Sans dient laut Schriftrichtlinie als Fallback für nicht unterstützte Schriftsysteme.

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

### Oberflächenhöhen (Elevation)

Wende die Richtlinien von Material Design 3 an, um Höhenunterschiede zwischen Oberflächen darzustellen. Nutze die Höhenstufen und Tokens, die für die jeweilige Komponente und ihren Zustand vorgesehen sind. Setze Oberflächenfarben und Schatten gemäß den einschlägigen Richtlinien ein, damit die visuelle Hierarchie erkennbar ist.

[Übersicht](https://m3.material.io/styles/elevation/overview) · [Anwendung von Elevation](https://m3.material.io/styles/elevation/applying-elevation) · [Elevation-Tokens](https://m3.material.io/styles/elevation/tokens)

### Abstände (Spacing)

Wende die Abstandsrichtlinien von Material Design 3 an. Nutze die einschlägigen Abstands-Tokens, um Außenabstände, Innenabstände und Zwischenräume einheitlich festzulegen. Nutze Abstände, um zusammengehörige Informationen zu gruppieren und Abschnitte voneinander abzuheben.

[Übersicht](https://m3.material.io/styles/spacing/overview) · [Anwendung von Abständen](https://m3.material.io/styles/spacing/applying-spacing) · [Abstands-Tokens](https://m3.material.io/styles/spacing/tokens)
