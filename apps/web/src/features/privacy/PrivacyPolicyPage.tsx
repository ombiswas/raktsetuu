import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { useNavigate } from 'react-router-dom';

export function PrivacyPolicyPage(): React.ReactElement {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto py-2">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Eyebrow variant="breeze" size="sm">
            DATA ETHICS & VOLUNTEER SAFEGUARDS
          </Eyebrow>
          <Badge variant="success" dot>
            ZERO-KNOWLEDGE ARCHITECTURE
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-normal text-canvas-fg tracking-tight">
          Privacy Policy & Spatial Data Safeguards
        </h1>
        <p className="text-sm text-canvas-muted leading-relaxed">
          RaktSetu is designed from the ground up to protect volunteer blood donors against location tracking,
          identity exposure, and unsolicited contact. This policy outlines our technical and procedural privacy boundaries.
        </p>
      </div>

      {/* Core Privacy Guarantees */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <Eyebrow size="sm" className="mb-1 text-emerald-400">
            LOCATION BOUNDARY
          </Eyebrow>
          <div className="text-lg font-medium text-canvas-fg my-1">Zero Coordinate Leakage</div>
          <p className="text-xs text-canvas-muted">
            Your exact latitude and longitude are never returned in API payloads to hospitals or other users.
          </p>
        </Card>

        <Card className="p-4">
          <Eyebrow size="sm" className="mb-1 text-breeze-glow">
            IDENTITY PROTECTION
          </Eyebrow>
          <div className="text-lg font-medium text-canvas-fg my-1">Consent-Gated Reveal</div>
          <p className="text-xs text-canvas-muted">
            Phone numbers and names remain cloaked as anonymous candidate tokens until you click Accept.
          </p>
        </Card>

        <Card className="p-4">
          <Eyebrow size="sm" className="mb-1 text-sunset-glow">
            AUTONOMOUS CONTROL
          </Eyebrow>
          <div className="text-lg font-medium text-canvas-fg my-1">Full Dispatch Control</div>
          <p className="text-xs text-canvas-muted">
            Pause availability at any time, schedule reactivation, or opt out of notification channels freely.
          </p>
        </Card>
      </div>

      {/* Detailed Policies */}
      <div className="space-y-6">
        {/* Section 1: Geospatial Privacy */}
        <Card>
          <CardHeader>
            <Eyebrow size="sm">PILLAR 1: SPATIAL PRIVACY</Eyebrow>
            <CardTitle>1. Zero-Knowledge Geospatial Privacy & Obfuscation</CardTitle>
            <CardDescription>
              How we calculate emergency transit proximity without disclosing residential addresses.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs sm:text-sm text-canvas-muted leading-relaxed">
            <p>
              When you opt-in to provide approximate location coordinates, they are stored strictly as an internal PostGIS
              geography point within an encrypted database.
            </p>
            <div className="p-3.5 bg-canvas-card border border-canvas-subtle rounded-lg space-y-2 text-xs">
              <div className="font-mono text-canvas-fg font-medium">Technical Spatial Enforcements:</div>
              <ul className="list-disc list-inside space-y-1 text-canvas-muted">
                <li>
                  <strong className="text-canvas-fg font-normal">Server-Side Spatial Computation:</strong> All distance
                  filtering is performed inside PostgreSQL using indexed bounding queries (<code className="font-mono text-canvas-fg">ST_DWithin</code>).
                  Raw coordinates are never transferred to the hospital client application.
                </li>
                <li>
                  <strong className="text-canvas-fg font-normal">Distance Band Quantization:</strong> Physical transit
                  distances are quantized into coarse privacy bands (e.g., &quot;&lt; 2 km&quot;, &quot;2–5 km&quot;, &quot;5–10 km&quot;).
                  This prevents triangulation of your residence or workplace.
                </li>
                <li>
                  <strong className="text-canvas-fg font-normal">Explicit Opt-In Required:</strong> Location collection is
                  never triggered automatically on page load. Coordinates are only saved after explicit, user-initiated consent.
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Contact Cloaking */}
        <Card>
          <CardHeader>
            <Eyebrow size="sm">PILLAR 2: CONTACT CLOAKING</Eyebrow>
            <CardTitle>2. Consent-Based Contact Reveal Protocol</CardTitle>
            <CardDescription>
              Eliminating broadcast spam, public phone lists, and uncoordinated messaging groups.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs sm:text-sm text-canvas-muted leading-relaxed">
            <p>
              Traditional blood requests often post donor names and phone numbers in public WhatsApp groups or mass SMS broadcasts.
              RaktSetu completely abolishes this practice:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-3.5 bg-canvas-card border border-canvas-subtle rounded-lg space-y-1.5 text-xs">
                <span className="font-mono text-sunset-glow text-[11px] block uppercase">Before Acceptance</span>
                <p className="text-canvas-muted">
                  Hospital dispatch boards only see anonymous tags (e.g. &quot;Candidate #1&quot;) and approximate distance.
                  Your name, phone number, and email are completely concealed.
                </p>
              </div>

              <div className="p-3.5 bg-canvas-card border border-canvas-subtle rounded-lg space-y-1.5 text-xs">
                <span className="font-mono text-emerald-400 text-[11px] block uppercase">After Explicit Acceptance</span>
                <p className="text-canvas-muted">
                  Only when you review the request details and click &quot;Accept &amp; Reveal Contact&quot; is your phone number
                  shared with the verified hospital trauma team for transport coordination.
                </p>
              </div>
            </div>
            <p className="text-xs text-canvas-muted pt-1">
              If you decline or let a request expire, your contact details are never shared.
            </p>
          </CardContent>
        </Card>

        {/* Section 3: Health Data & Deterministic Boundaries */}
        <Card>
          <CardHeader>
            <Eyebrow size="sm">PILLAR 3: HEALTH DATA</Eyebrow>
            <CardTitle>3. Medical Eligibility & Statutory Cooldown Records</CardTitle>
            <CardDescription>
              How biological attributes and donation intervals are safely processed.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs sm:text-sm text-canvas-muted leading-relaxed">
            <p>
              We collect minimal clinical attributes required to ensure donor safety and biological compatibility:
            </p>
            <div className="p-3.5 bg-canvas-card border border-canvas-subtle rounded-lg space-y-2 text-xs">
              <ul className="list-disc list-inside space-y-1.5 text-canvas-muted">
                <li>
                  <strong className="text-canvas-fg font-normal">Blood Group (ABO/Rh):</strong> Used solely by the deterministic
                  biological compatibility engine. Immutable after clinical verification.
                </li>
                <li>
                  <strong className="text-canvas-fg font-normal">Body Weight (&ge; 45 kg) &amp; Age (18–65):</strong> Required by
                  national transfusion safety guidelines. Donors outside statutory bounds are excluded automatically.
                </li>
                <li>
                  <strong className="text-canvas-fg font-normal">Donation Interval Tracking:</strong> After donating whole blood,
                  a strict 90-day cooldown period is enforced (14 days for apheresis platelets). During cooldown, you are
                  completely blocked from dispatch alerts to protect your physical health.
                </li>
                <li>
                  <strong className="text-canvas-fg font-normal">Machine Learning Scope Boundary:</strong> Artificial intelligence
                  is strictly prevented from overriding biological or statutory safety limits. ML only ranks eligible donors who
                  have already passed 100% of medical hard filters.
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Notifications & Audit Logging */}
        <Card>
          <CardHeader>
            <Eyebrow size="sm">PILLAR 4: AUDITABILITY & AUTONOMY</Eyebrow>
            <CardTitle>4. Notification Preferences & Immutable Audit Logging</CardTitle>
            <CardDescription>
              Every access to sensitive information is logged in a tamper-evident audit ledger.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs sm:text-sm text-canvas-muted leading-relaxed">
            <p>
              Every critical platform event—including hospital request creation, candidate scoring, alert dispatch, and
              donor contact reveal—writes an immutable record to the system audit ledger with cryptographic timestamps and actor identifiers.
            </p>
            <p>
              You may toggle device Web Push notifications or Server-Sent Events (SSE) at any time through your Donor Hub.
              You may also pause your availability whenever you are traveling, busy, or unwell.
            </p>
          </CardContent>
        </Card>

        {/* Prototype Notice */}
        <div className="p-4 bg-canvas-card border border-canvas-subtle rounded-lg text-xs space-y-2">
          <div className="font-mono text-sunset-glow text-[11px] uppercase tracking-wider">
            Academic Simulation Notice
          </div>
          <p className="text-canvas-muted leading-relaxed">
            RaktSetu is an academic research engineering simulation project. It makes no clinical decisions or operational guarantees.
            All synthetic donor traces and evaluation runs are strictly simulated. In real-world medical emergencies, standard
            transfusion protocols and licensed clinical oversight must be followed.
          </p>
        </div>
      </div>

      {/* Return button */}
      <div className="flex justify-between items-center pt-2">
        <Button variant="outline" onClick={() => navigate(-1)}>
          ← Back to Previous Screen
        </Button>
        <Button variant="primary" onClick={() => navigate('/donor')}>
          Go to Donor Hub
        </Button>
      </div>
    </div>
  );
}

export default PrivacyPolicyPage;

