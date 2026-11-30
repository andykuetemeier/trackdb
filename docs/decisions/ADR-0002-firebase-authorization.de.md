# ADR-0002 · Firebase-Identität und ressourcenbezogene Rechte

[English (maßgeblich)](ADR-0002-firebase-authorization.md)

Angenommen · 2026-11-30

## Kontext

trackdb benötigt unabhängig zuweisbare Moderations- und Administrationsrollen sowie streckenspezifische Bearbeitungsrechte. Manche privilegierten Vorgänge erfordern vertrauenswürdige Durchsetzung und zusätzliche administrative Schutzmaßnahmen.

## Entscheidung

Nutze Firebase Authentication und stabile UIDs für Identitäten, Custom Claims für globale Rollen und Firestore für ressourcenbezogene Rechte. Setze Datenbankzugriffe mit Firestore Security Rules nach dem Prinzip der geringsten Rechte durch. Nutze vertrauenswürdige Serverlogik für Vorgänge, die sich mit den Regeln nicht sicher durchsetzen lassen. Wende die freigegebenen Vorgaben zu E-Mail-Verifizierung, MFA und erneuter Authentifizierung an.

## Auswirkungen

Das Berechtigungskonzept muss mehrere oder keine bearbeitungsberechtigten Personen je Strecke unterstützen und vorhandene Datensätze bei der Migration berücksichtigen. Berechtigungsschema, MFA-Umsetzung und Wiederherstellung des administrativen Zugriffs werden noch spezifiziert.

Freigabequelle · “06 · System Architecture”, §§ 9.4–9.5 (`DB-07`, `SEC-01`–`SEC-10`).

[Systemarchitektur](../architecture/overview.de.md) · [Entscheidungsregister](decision-register.de.md#dec-0026)
