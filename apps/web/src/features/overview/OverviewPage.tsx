import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { Badge } from '../../components/ui/Badge.js';
import { Button } from '../../components/ui/Button.js';
import { DataTable, type Column } from '../../components/ui/DataTable.js';
import { useNavigate } from 'react-router-dom';

interface PipelineStage {
  step: string;
  name: string;
  guarantee: string;
  status: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 'STAGE 1',
    name: 'Deterministic Biological Filter',
    guarantee: '100% Rule Enforced (ABO/Rh matrix, 90-day whole blood interval, age 18-65, weight >= 45kg)',
    status: 'ACTIVE'
  },
  {
    step: 'STAGE 2',
    name: 'Spatial PostGIS Boundary',
    guarantee: 'ST_DWithin bounding radius, coordinate cloaking (exact lat/lon never exposed)',
    status: 'ACTIVE'
  },
  {
    step: 'STAGE 3',
    name: 'ML Response Calibration',
    guarantee: 'XGBoost P(response|donor,request,context) in Node API hybrid ranker; fallback on timeout',
    status: 'ACTIVE'
  },
  {
    step: 'STAGE 4',
    name: 'Tiered Top-K Ring-Fenced Dispatch',
    guarantee: 'Top-5 donor alerts per batch, consent-based contact reveal post-acceptance',
    status: 'ACTIVE'
  }
];

const STAGE_COLUMNS: Column<PipelineStage>[] = [
  { key: 'step', header: 'STAGE', render: (r) => <span className="font-mono text-xs">{r.step}</span> },
  { key: 'name', header: 'SYSTEM SUBSYSTEM' },
  { key: 'guarantee', header: 'RESEARCH INVARIANT & CLINICAL BOUNDARY' },
  {
    key: 'status',
    header: 'STATUS',
    align: 'right',
    render: (r) => (
      <Badge variant="info" dot>
        {r.status}
      </Badge>
    )
  }
];

export function OverviewPage(): React.ReactElement {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto py-2">
      {/* Hero Section */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Eyebrow variant="sunset">ACADEMIC RESEARCH PROTOTYPE // SIMULATION RUN</Eyebrow>
          {/* <Badge variant="info" dot>
            HYBRID GEO-ML DISPATCH
          </Badge> */}
        </div>
        <h1 className="text-3xl sm:text-5xl font-normal text-canvas-fg tracking-tight leading-tight">
          AI-Assisted Emergency Blood-Donor Prioritization
        </h1>
        <p className="text-base sm:text-lg text-canvas-muted max-w-3xl leading-relaxed">
          RaktSetu (रक्तसेतु) connects emergency trauma centers with compatible voluntary blood donors in real time.
          By enforcing strict biological rules before applying machine-learning ranking and spatial privacy cloaking,
          it eliminates mass broadcast fatigue and drastically cuts time-to-first-acceptance.
        </p>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button variant="primary" onClick={() => navigate('/hospital')}>
            Hospital Emergency Workspace →
          </Button>
          <Button variant="outline" onClick={() => navigate('/donor')}>
            Donor Hub &amp; Availability
          </Button>
          <Button variant="outline" onClick={() => navigate('/privacy')}>
            Privacy &amp; Data Ethics Policy
          </Button>
        </div>
      </section>

      {/* The 3 Core Pillars */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">SYSTEM ARCHITECTURE</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">The Three-Pillar Architecture</h2>
          <p className="text-xs sm:text-sm text-canvas-muted mt-0.5">
            Decoupled stages ensure medical reality strictly overrides algorithmic optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pillar 1 */}
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-sunset-glow">PILLAR 1</span>
                <Badge variant="info">HARD BOUNDARY</Badge>
              </div>
              <CardTitle className="text-lg">Deterministic Biological Gate</CardTitle>
              <CardDescription>
                Zero tolerance for mismatch risks. Machine learning is strictly prevented from overriding biology.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-2.5 rounded bg-canvas-card border border-canvas-subtle/50 space-y-1">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Guaranteed Invariants:</div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                  <li>Exact ABO/Rh cellular &amp; plasma compatibility</li>
                  <li>Mandatory 90-day cooldown interval (whole blood)</li>
                  <li>Apheresis platelet 14-day interval checks</li>
                  <li>Statutory donor weight (&ge; 45 kg) and age (18–65)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 2 */}
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-breeze-glow">PILLAR 2</span>
                <Badge variant="info">PREDICTIVE ML</Badge>
              </div>
              <CardTitle className="text-lg">Geospatial &amp; ML Prioritization</CardTitle>
              <CardDescription>
                Calibrated XGBoost models predict conditional response probability to minimize time to arrival.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-2.5 rounded bg-canvas-card border border-canvas-subtle/50 space-y-1">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Algorithmic Mechanisms:</div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                  <li>PostGIS spatial GiST index radius filters (5–15 km)</li>
                  <li>Calibrated P(response | donor, request, time)</li>
                  <li>Multi-objective fatigue mitigation ranking</li>
                  <li>Ring-fenced batch escalation (top-5 per tier)</li>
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
                Protects donor safety. Coordinates never leak, and contact details are cloaked until explicit consent.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-canvas-muted space-y-2">
              <div className="p-2.5 rounded bg-canvas-card border border-canvas-subtle/50 space-y-1">
                <div className="font-mono text-canvas-fg text-[11px] font-medium">Privacy Guarantees:</div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                  <li>Exact GPS coordinates never leave the database</li>
                  <li>Distances quantized into privacy bands (&lt;2km, 2–5km)</li>
                  <li>Contact cloaked as anonymous tags until donor accepts</li>
                  <li>Immutable tamper-evident audit logging for all reveals</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works: Step-by-Step Dispatch Flow */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">END-TO-END WORKFLOW</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">How RaktSetu Operates</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-[8px] bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-6 h-6 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              1
            </div>
            <div className="font-medium text-canvas-fg text-sm">Emergency Request Created</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              Hospital enters patient blood group, component type, required units, urgency level, and hospital location.
            </p>
          </div>

          <div className="p-4 rounded-[8px] bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-6 h-6 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              2
            </div>
            <div className="font-medium text-canvas-fg text-sm">Deterministic Hard Filter</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              PostGIS bounds eligible donors within dispatch radius. Ineligible donors or those in 90-day cooldown are strictly excluded.
            </p>
          </div>

          <div className="p-4 rounded-[8px] bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-6 h-6 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              3
            </div>
            <div className="font-medium text-canvas-fg text-sm">Tiered Batch Dispatch</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              The hybrid ranker scores candidates and notifies only the top-5 donors via Web Push/SSE, preventing mass alert fatigue.
            </p>
          </div>

          <div className="p-4 rounded-[8px] bg-canvas-card border border-canvas-subtle space-y-2">
            <div className="w-6 h-6 rounded-full bg-sunset-edge/20 border border-sunset-edge/40 text-sunset-glow flex items-center justify-center font-mono text-xs font-semibold">
              4
            </div>
            <div className="font-medium text-canvas-fg text-sm">Consent &amp; Contact Reveal</div>
            <p className="text-xs text-canvas-muted leading-relaxed">
              Upon explicit donor acceptance, the donor&apos;s phone number is securely revealed to the hospital team for transit coordination.
            </p>
          </div>
        </div>
      </section>

      {/* Role Workspaces */}
      <section className="space-y-4">
        <div>
          <Eyebrow size="sm">SYSTEM USER WORKSPACES</Eyebrow>
          <h2 className="text-2xl font-normal text-canvas-fg tracking-tight">Dedicated Role Portals</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="urgent">FOR VOLUNTEERS</Badge>
              <div className="text-base font-medium text-canvas-fg">Donor Hub &amp; Alerts</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Manage your dispatch availability, configure privacy-preserving approximate location, receive real-time emergency notifications, and inspect statutory cooldown timers.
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
              <Badge variant="urgent">FOR HOSPITALS</Badge>
              <div className="text-base font-medium text-canvas-fg">Hospital Dispatch Radar</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Create emergency blood requests, monitor the real-time candidate matching radar with cloaked candidate ranks, and coordinate transit with responding donors upon acceptance.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/hospital')} className="w-full">
                Open Hospital Portal →
              </Button>
            </div>
          </Card>

          <Card className="p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <Badge variant="urgent">FOR BLOOD BANKS</Badge>
              <div className="text-base font-medium text-canvas-fg">Inventory &amp; Forecasting</div>
              <p className="text-xs text-canvas-muted leading-relaxed">
                Track blood component stock levels, log completed donor transfusions, manage clinical deferrals, and view AI-assisted multi-day component demand forecasts.
              </p>
            </div>
            <div className="pt-4">
              <Button variant="outline" onClick={() => navigate('/blood-bank')} className="w-full">
                Open Blood Bank Portal →
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Research Verification Matrix */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <Eyebrow size="sm">RESEARCH INVARIANTS</Eyebrow>
              <CardTitle>Matching Pipeline Invariants</CardTitle>
            </div>
            <Badge variant="info" dot>
              VERIFIED
            </Badge>
          </div>
          <CardDescription>
            The matching pipeline guarantees that hard biological constraints precede any machine-learning optimization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={STAGE_COLUMNS}
            data={PIPELINE_STAGES}
            keyExtractor={(s) => s.step}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default OverviewPage;
