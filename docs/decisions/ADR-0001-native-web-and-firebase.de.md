# ADR-0001 · Native Webanwendung auf Firebase

[English (maßgeblich)](ADR-0001-native-web-and-firebase.md)

Angenommen · 2026-11-30

## Kontext

trackdb stellt HTML, CSS und ES-Module bereits über Firebase Hosting bereit. Die Anwendung muss durch eine Person wartbar bleiben und die freigegebenen Anforderungen an Material Design 3 erfüllen.

## Entscheidung

Behalte die clientseitige Webarchitektur und Firebase bei. Nutze natives HTML, CSS und JavaScript-Module mit direktem Firebase-SDK-Zugriff, soweit sicher möglich. Stelle Frontend-Framework, Build-Pipeline und eine allgemeine REST- oder GraphQL-Schicht zurück. Nutze Cloud Functions nur für Vorgänge mit notwendiger vertrauenswürdiger serverseitiger Verarbeitung.

## Auswirkungen

Firebase Hosting stellt die Webanwendung weiterhin bereit. Der bestehende Bereitstellungsablauf bleibt nutzbar. Privilegierte Abläufe können nach Prüfung von Bedarf und Kosten sowie nach Freigabe gezielte serverseitige Einstiegspunkte erhalten.

Freigabequelle · “06 · System Architecture”, §§ 9.2–9.3 (`SA-01`–`SA-08`, `FE-01`–`FE-09`).

[Systemarchitektur](../architecture/overview.de.md) · [Entscheidungsregister](decision-register.de.md#dec-0006)
