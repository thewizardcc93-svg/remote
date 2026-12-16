# NexVision – Integrationsvertrag (Entwurf)

Stand: 2026-12-16. Remote 7.7. Keine Änderung an TV-Systemdiensten.

## Identitäten
- Home: `NexVisionH.NexHome` (in Remote vorhanden; beibehalten).
- IPTV: Remote enthält mehrere Kandidaten; tatsächliche installierte ID am TV bestätigen.
- UltimatiumTube: Remote-Kandidat `U1tmTube55.UltimatiumTube`; Start am TV bestätigen.
- Galerie, Kalender, Trailer: installierte IDs am TV erfassen, nicht raten.
- HDMI1: bestehende Home-Zuordnung erhalten; Remote separat testen.

## Kommunikation
Remote verwendet Samsung WSS Port 8002 und den Kanal `com.nexvision.app` mit `nv.cmd`, `nv.state`, `nv.apps` und weiteren IPTV-Ereignissen. Gegenstellen und Versionskompatibilität sind nicht geprüft. Neue Nachrichten nur rückwärtskompatibel ergänzen; keine automatische Wiederholung von nicht-idempotenten Steuerbefehlen. Keine Zugangsdaten in Repository oder Logs. Lokale Kopplung pro iPhone beibehalten.

## Abnahme
1. Remote 7.6 als Rückfallstand: Commit `2cafdc0b9fc8795d93a73ec8733c434267140181`.
2. Remote 7.7: Layout auf beiden iPhones, Kopplung, Wiederverbindung, Grundsteuerung, App-Starts, HDMI1, Audio, Hue testen.
3. WGT-Quellstände und IDs vor Änderungen prüfen; Signatur und Installation separat verifizieren.
4. Vetro-Autostart, OLED-Pflege, Energieverwaltung unverändert lassen. Keine Aussage über deren Laufzeitverhalten ohne Gerätetest.
