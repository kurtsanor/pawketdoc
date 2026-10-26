# PawketDoc Personal Data Breach Procedure (RA 10173)

**Privacy lead:** Shene Andrea Caritativo  
**Privacy contact email:** lr.sacaritativo@mmdc.mcl.edu.ph  
**Applies to:** any loss, unauthorized access, disclosure, alteration, or destruction of personal data (accounts, pet records, uploaded documents, audit logs).

## 1. Detect and report (immediately)
Anyone on the team who suspects a breach emails the privacy lead right away. Record: what happened, when it was found, systems and data involved.

## 2. Contain (within hours)
- Disable affected accounts (admin Disable) and rotate JWT secret, database, Cloudinary and Resend credentials if exposed.
- Revoke affected sharing links and access grants.
- Preserve audit logs and server logs as evidence (do not delete).

## 3. Assess (within 24 hours)
The privacy lead decides: Are personal data involved? Is there a real risk of serious harm to the people affected (identity fraud, exposure of contact or location data)? Note the number and type of affected users.

## 4. Notify (within 72 hours of knowledge)
If the breach involves personal data and poses a real risk of serious harm:
- **National Privacy Commission:** submit a breach notification (privacy.gov.ph) with nature of the breach, data involved, measures taken, and contact person.
- **Affected users:** email them plainly describing what happened, what data was involved, what we did, and what they can do (e.g. change password).
If notification is not required, document the reason for that decision.

## 5. Recover and review (within 2 weeks)
Fix the root cause, restore from clean data, and write a short incident report: timeline, cause, impact, actions, and prevention steps. Keep it with the incident record. Update this procedure if needed.

## Incident log (keep one entry per incident)
| Date found | Description | Data affected | Users affected | NPC notified | Users notified | Closed |
|---|---|---|---|---|---|---|
