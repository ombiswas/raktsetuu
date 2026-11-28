import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';

export function OverviewPage(): React.ReactElement {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto py-4">
      {/* Hero Section */}
      <section className="flex flex-col gap-4 text-left">
        <div className="flex items-center gap-2">
          <Badge variant="info" dot>
            REAL-TIME BLOOD COORDINATION
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-5xl font-normal text-canvas-fg tracking-tight leading-tight">
          AI-Assisted Emergency Blood-Donor Prioritization
        </h1>
        <p className="text-base sm:text-lg text-canvas-muted max-w-3xl leading-relaxed">
          RaktSetu connects trauma hospitals and blood banks with compatible, nearby voluntary blood donors in real time.
          By enforcing strict biological rules before predictive ranking and spatial privacy cloaking, it eliminates mass
          alert fatigue and drastically cuts time-to-first-acceptance.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button variant="primary" onClick={() => navigate('/login')}>
            Sign In to Portal →
          </Button>
          <Button variant="outline" onClick={() => navigate('/hospital')}>
            Hospital Dispatch
          </Button>
          <Button variant="outline" onClick={() => navigate('/donor')}>
            Donor Hub
          </Button>
          <Button variant="outline" onClick={() => navigate('/blood-bank')}>
            Blood Bank
          </Button>
        </div>
      </section>

      {/* The 3 Core Pillars */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">CORE PILLARS</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">Three-Pillar Architecture</h2>
          <p className="text-xs sm:text-sm text-canvas-muted mt-0.5">
            Strict separation of clinical rules, machine learning prioritization, and donor privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pillar 1 */}
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-sunset-glow">PILLAR 1</span>
                <Badge variant="info">CLINICAL SAFETY</Badge>
              </div>
              <CardTitle className="text-lg">Deterministic Biological Filter</CardTitle>
              <CardDescription>
                Zero-tolerance safety gate. Biological compatibility and medical recovery rules are verified before dispatch.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-3 rounded-lg bg-canvas-card border border-canvas-subtle/50 space-y-1.5">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Enforced Invariants:</div>
                <ul className="list-disc list-inside space-y-1 text-[11px]">
                  <li>Exact ABO/Rh cellular and plasma compatibility matrix</li>
                  <li>Mandatory 90-day cooldown interval between whole blood donations</li>
                  <li>Statutory donor weight (&ge; 45 kg) and age (18–65) verification</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 2 */}
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-breeze-glow">PILLAR 2</span>
                <Badge variant="info">INTELLIGENT RANKING</Badge>
              </div>
              <CardTitle className="text-lg">Spatial PostGIS Boundary</CardTitle>
              <CardDescription>
                Geodesic proximity and calibrated response modeling to minimize arrival time without donor alert fatigue.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-3 rounded-lg bg-canvas-card border border-canvas-subtle/50 space-y-1.5">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Algorithmic Capabilities:</div>
                <ul className="list-disc list-inside space-y-1 text-[11px]">
                  <li>PostGIS spatial GiST indexing radius bounds (5–15 km)</li>
                  <li>Calibrated response probability estimation</li>
                  <li>Tiered concentric ring dispatch (notifies top 5 candidates per batch)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 3 */}
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-breeze-glow">PILLAR 3</span>
                <Badge variant="info">ZERO-KNOWLEDGE</Badge>
              </div>
              <CardTitle className="text-lg">Zero-Knowledge Spatial Privacy</CardTitle>
              <CardDescription>
                Donor locations and phone numbers remain strictly cloaked until explicit voluntary consent.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-3 rounded-lg bg-canvas-card border border-canvas-subtle/50 space-y-1.5">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Privacy Guarantees:</div>
                <ul className="list-disc list-inside space-y-1 text-[11px]">
                  <li>Exact GPS coordinates never leave the secure database</li>
                  <li>Distances quantized into approximate bands (&lt;2 km, 2–5 km)</li>
                  <li>Phone numbers disclosed only to the hospital upon donor acceptance</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Role Workspaces */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">DEDICATED PORTALS</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">System Access by Role</h2>
          <p className="text-xs sm:text-sm text-canvas-muted mt-0.5">
            Role-gated workspaces tailored for donors, emergency hospitals, blood banks, and administrators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="neutral">DONOR</Badge>
              <div className="text-base font-medium text-canvas-fg">Donor Hub</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Set dispatch availability, receive real-time emergency alerts, and confirm life-saving donations.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/donor')} className="w-full">
                Open Donor Hub →
              </Button>
            </div>
          </Card>

          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="urgent">HOSPITAL</Badge>
              <div className="text-base font-medium text-canvas-fg">Hospital Dispatch</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Create emergency blood requests, track matching radar candidates, and coordinate arrival.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/hospital')} className="w-full">
                Hospital Portal →
              </Button>
            </div>
          </Card>

          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="info">BLOOD BANK</Badge>
              <div className="text-base font-medium text-canvas-fg">Blood Bank</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Manage component inventory, record completed transfusions, and forecast multi-day demand.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/blood-bank')} className="w-full">
                Blood Bank Portal →
              </Button>
            </div>
          </Card>

          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="neutral">ADMIN</Badge>
              <div className="text-base font-medium text-canvas-fg">Admin Console</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Review hospital verification queues, inspect cryptographic audit trails, and oversee system metrics.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/admin')} className="w-full">
                Admin Console →
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* How It Works Workflow */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">WORKFLOW</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">How Dispatch Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-7 h-7 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              1
            </div>
            <div className="font-medium text-canvas-fg text-sm">Emergency Request Created</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              Hospital specifies patient blood group, component type, required units, and urgency level.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-7 h-7 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              2
            </div>
            <div className="font-medium text-canvas-fg text-sm">Deterministic Safety Gate</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              Biological compatibility, statutory 90-day cooldown, and PostGIS radius filters prune ineligible candidates.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-7 h-7 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              3
            </div>
            <div className="font-medium text-canvas-fg text-sm">Targeted Ring Dispatch</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              The priority engine notifies the top 5 ranked nearby donors via Web Push/SSE, mitigating alert fatigue.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-7 h-7 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              4
            </div>
            <div className="font-medium text-canvas-fg text-sm">Consent &amp; Fulfillment</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              Upon donor acceptance, contact details are securely shared with hospital staff for transit coordination.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OverviewPage;
