/**
 * Versioned prior / evidence registry.
 * Each parameter links to source scope, date, units, and epistemic kind.
 * Elicited published forecasts ≠ this model's calibration.
 */

export type PriorKind =
  | "empirical"
  | "elicited_published"
  | "user_assumption"
  | "unidentified"
  | "scenario_stress";

export type PriorEntry = {
  id: string;
  label: string;
  units: string;
  kind: PriorKind;
  /** Exact source scope — not a claim the whole paper was used for this number */
  sourceScope: string;
  sourceUrl?: string;
  asOf: string;
  valueSummary: string;
  notes: string;
};

export const REGISTRY_VERSION = "0.3.2";
export const REGISTRY_AS_OF = "2026-12-14";

/** Metaculus 30596 — RSA-2048 factorization by QC (elicited crowd). NOT Ethereum ECDSA. */
export const METACULUS_RSA_KNOTS: { year: number; cdf: number }[] = [
  // Public embed, latest aggregation (from 2026-11-11 20:01 UTC, 21 forecasters), checked 2026-11-17.
  // Previous snapshot (2026-11-06/09): 2030.45 / 2033.68 / 2039.14.
  { year: 2030.54, cdf: 0.1 }, // ~16 Jul 2030
  { year: 2033.87, cdf: 0.5 }, // ~14 Nov 2033 community center
  { year: 2039.23, cdf: 0.9 }, // ~26 Mar 2039
];

/**
 * Default Ethereum ECDLP-capability timeline knots — user assumption.
 * Deliberately distinct from Metaculus RSA; wider / later. Not a port of GRI RSA %.
 */
export const ETH_ECDLP_ASSUMPTION_KNOTS: { year: number; cdf: number }[] = [
  { year: 2032, cdf: 0.1 },
  { year: 2038, cdf: 0.5 },
  { year: 2046, cdf: 0.9 },
];

/** Migration-complete year knots — user assumption informed by EF PQ roadmap existence, not a dated EF commitment. */
export const MIGRATION_ASSUMPTION_KNOTS: { year: number; cdf: number }[] = [
  { year: 2029, cdf: 0.1 },
  { year: 2032, cdf: 0.5 },
  { year: 2038, cdf: 0.9 },
];

export const PRIOR_REGISTRY: PriorEntry[] = [
  {
    id: "metaculus_rsa_2048_date",
    label: "RSA-2048 QC factorization date (crowd)",
    units: "calendar year (date question → Jan 1 of resolve year)",
    kind: "elicited_published",
    sourceScope:
      "Metaculus q30596 resolution criteria + recency-weighted community center/interval from public embed. Model knots = 2026-11-17 snapshot (latest aggregation from 2026-11-11). Not full authenticated API history.",
    sourceUrl: "https://www.metaculus.com/questions/30596/date-of-rsa-2048-quantum-factorization/",
    asOf: "2026-11-17",
    valueSummary:
      "center≈Nov 2033 (2033.87); ~16 Jul 2030–26 Mar 2039; 26 forecasters on the page, 21 in the latest aggregation (2026-11-17 snapshot, still the model knots). Latest watched slice (9 Dec 2026, n=24, not applied): about 2030.10 / 2033.21 / 2037.73, a partial reversal of the post-2 Dec move. Previous knots (2026-11-06/09): Sep 2033; Jun 2030–Feb 2039",
    notes:
      "RSA-2048 ≠ secp256k1 ECDLP. Must not be copied as Ethereum L1 failure probability. Fine print: classical factorization annuls. Knots remain the 2026-11-17 snapshot from v0.3.6 (owner-approved; held in v0.3.7 and v0.3.8); affects the optional RSA-proxy timeline only, not the default ETH-assumption headline. A later 9 Dec 2026 slice (n=24; about 2030.10/2033.21/2037.73) is being watched and was not applied; it partly reverses the sharp move after the December cryptanalysis news.",
  },
  {
    id: "gri_2025_rsa_crqc",
    label: "GRI expert CRQC (RSA-2048 in 24h) likelihood bands",
    units: "probability bands over 10y / 15y horizons",
    kind: "elicited_published",
    sourceScope:
      "GRI Quantum Threat Timeline 2025b (landing dated 9 Mar 2026) executive summary + full report — RSA-2048 focus",
    sourceUrl: "https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/",
    asOf: "2026-11-17",
    valueSummary:
      "28–49% within 10y; 51–70% within 15y (26 experts); full report, cautious reading: average ≈69% by 20y",
    notes:
      "Do not port these RSA percentages onto Ethereum ECDSA L1 doom. Display-only comparison in registry. The ≈69% by 20 years is the report's 'pessimistic' (lowest-compatible) average. Causis quotes a 69–86% 20-year band; the 86% figure was not found in the GRI report text.",
  },
  {
    id: "eth_ecdlp_capability_year",
    label: "Year ECDLP-256 CRQC capability relevant to ETH at-rest risk",
    units: "calendar year",
    kind: "user_assumption",
    sourceScope:
      "User-assumption knots (default 2032/2038/2046). Informed by existence of Google ECDLP resource estimates + Metaculus RSA as related CRQC-era signal — not numerically identified with either.",
    sourceUrl: "https://quantumai.google/static/site-assets/downloads/cryptocurrency-whitepaper.pdf",
    asOf: "2026-11-06",
    valueSummary: "CDF knots 0.1@2032, 0.5@2038, 0.9@2046 (adjustable)",
    notes:
      "Google PDF: ETH threat framed as at-rest (account/admin/code/consensus/DA). Resource estimates ≠ calendar year. arXiv 2603.28846 v2 (15 Apr 2026) keeps the headline estimates (≤1200 logical/≤90M Toffoli or ≤1450/≤70M; <500k physical). Slow-hardware counterpart: IonQ arXiv 2609.05625 (4 Sep 2026; also IACR ePrint 2026/1916; arXiv still v1) — ~1450 logical qubits, ~39–40M Toffoli, 19,397 physical trapped-ion qubits, ~25.7 days per attempt (success 40.7% rigorous / 63% heuristic). Context only; knots unchanged.",
  },
  {
    id: "eth_migration_complete_year",
    label: "Year PQ migration + residual cleanup materially complete",
    units: "calendar year",
    kind: "user_assumption",
    sourceScope:
      "User-assumption knots; EF ethereum.org PQ page ontology (rewritten December 2026: H1 2027 target for PQ transactions on Mainnet, “a target, not a fixed date”; user migration afterwards has no fixed date). Context, not fitted: EF Protocol blog (2026-09-07) targets quantum resistance across execution, consensus and data by Dec 2029 and plans for Q-day as early as 2030; EF PQAI #0 (2026-11-23) treats AI as a more urgent risk than quantum, keeps the 2029 internal deadline and a January review; ACDE #250 (2026-12-03) withdrew FOCIL as Hegotá headliner in favour of a minimal post-quantum fork targeted for Mar–Apr 2027 (unconfirmed); ACDC #193 (2026-12-10) formally declined FOCIL (DFI) and scheduled EIP-8483 (PQ material registration) for inclusion as headliner; EF PQAI #2 (2026-12-08) favours Hegotá on Mainnet in Q1 2027 for execution-layer PQ, consensus-layer path open (PQ-Gasper vs PQFast/PQOrbit); next fork named Izar; final scope due at ACDE #251 on 2026-12-17; unofficial earlier signals: Justin Drake's Dec 2028 hope (Devcon 8, reported 2026-11-04) and the Ethlabs pqai27 proposal (2026-11-11, (plausibly) post-AI / 2027).",
    sourceUrl: "https://ethereum.org/roadmap/security/quantum-resistance/",
    asOf: "2026-11-06",
    valueSummary: "CDF knots 0.1@2029, 0.5@2032, 0.9@2038 (adjustable)",
    notes:
      "Unidentified from public sources; slider remains assumption. The EF Dec 2029 target is a self-imposed planning deadline (reassessed Jan 2027), not a completion date for user migration and residual cleanup. Hegotá re-scope, PQAI #0 and PQAI #2 are context only. The H1 2027 protocol-availability target is not a substitute for these knots, which model how fast at-risk ETH moves. Knots unchanged in v0.3.8 (P4 held).",
  },
  {
    id: "quantum_theft_peak_hazard",
    label: "Peak annual hazard for material L1-relevant quantum theft while exposed",
    units: "probability / year",
    kind: "unidentified",
    sourceScope: "No defensible public frequency series for CRQC-era ETH L1 theft",
    asOf: "2026-11-06",
    valueSummary: "Default 0.08 — restored legacy unidentified assumption; not calibrated",
    notes:
      "EVMbench, SCONE, Anthropic's May 2026 exploit study and CyberChainBench (EMNLP 2026) are smart-contract (app-layer) evidence and excluded from this parameter. The Oct 2026 Binance theft (custody compromise, EIP-7702 delegation) is out of scope by definition.",
  },
  {
    id: "residual_exposure",
    label: "Residual key/TVS exposure after migration milestone",
    units: "fraction",
    kind: "unidentified",
    sourceScope: "Google dormant/at-rest framing qualitative only",
    asOf: "2026-11-06",
    valueSummary: "Default 0.15 — restored legacy unidentified assumption",
    notes: "Point value is an assumption for scenarios; identification bounds via Fréchet on leaves.",
  },
  {
    id: "client_annual_hazard",
    label: "Classical client/consensus annual hazard (conflict∪outage channel)",
    units: "probability / year",
    kind: "unidentified",
    sourceScope:
      "Hive public listing.jsonl is conformance health, not a calibrated finality-failure rate (dossier 2026-11-06; 23 Nov–7 Dec 2026 window: 0.40% fails).",
    sourceUrl: "https://hive.ethpandaops.io/generic/listing.jsonl",
    asOf: "2026-11-06",
    valueSummary: "Default 0.005 — restored legacy unidentified assumption; Hive not used as rate",
    notes:
      "Do not treat Hive fail counts as P(outage). Narrative examples only (not a rate): Nimbus mainnet fork-off 2026-02-08 (fixed in v26.2.0); Lighthouse PR #10569 pre-Gloas pubkey-cache fix (merged 2026-11-26).",
  },
  {
    id: "scenario_client_stress_mult",
    label: "Client-stress scenario hazard multiplier",
    units: "dimensionless",
    kind: "scenario_stress",
    sourceScope: "Named stress only — not empirical",
    asOf: "2026-11-06",
    valueSummary: "×4 under scenario=client",
    notes: "Transparent stress knob, not a silent outcome multiplier on the headline event.",
  },
  {
    id: "causis_cluster",
    label: "Causis CRQC causal model (depends on GRI/Metaculus)",
    units: "structural (anchors in data.json)",
    kind: "elicited_published",
    sourceScope:
      "causis data.json SSOT anchors/baseline + calibration block (retrieved 2026-11-06; unchanged 2026-11-09 and 2026-11-17) — not an independent vote",
    sourceUrl: "https://quantum.causisresearch.com/",
    asOf: "2026-11-17",
    valueSummary: "lreq_logical=6190; anchors N0,R2025,ECC_RATIO=0.38,BT_YEAR,Q0",
    notes:
      "Causis names GRI 2025 as its primary calibration benchmark and builds in the Metaculus crowd (~2033), so GRI, Metaculus and Causis count as one partly shared signal — do not stack them as independent. Its ECC_RATIO=0.38 comes from Roetteler et al. 2017 (~2,330 vs ~6,190 logical qubits); data.json has no entry for Google's 2026 ECDLP estimate.",
  },
  {
    id: "classical_ai_cryptanalysis",
    label: "Classical / AI-found cryptanalysis (narrative only)",
    units: "none — not scored",
    kind: "unidentified",
    sourceScope:
      "CISA/ONCD/NSA joint statement (2026-12-02, full); OpenAI and Anthropic joint statement (2026-12-05, full); EF BN254 warning (2026-12-06, full; “Ethereum L1 is not at risk”); secondary coverage of Justin Drake’s 2026-12-03 remarks (speculative). No public algorithm, runtime or reproduction as of 2026-12-12.",
    sourceUrl: "https://blog.ethereum.org/2026/12/06/bn254-security-warning",
    asOf: "2026-12-07",
    valueSummary: "Not scored — narrative only; no number assigned. Outside H_Y (headline covers only quantum theft and client failures).",
    notes:
      "The model’s Theft leaf is quantum at-rest only, so this channel is a documented structural omission, not a fitted hazard. BN254 exposure is an app, rollup and bridge risk and sits outside the resolution criteria. BLS12-381 is noted under the client/consensus (finality) leaf with no separate number. At ACDC #193 (2026-12-10) developers agreed in principle to limit mass slashing as a mitigation in case BLS breaks — relevant to the Conflict/finality leaf, still no number. Drake’s ~85-bit figure is marked speculative and was read only via secondary coverage.",
  },
];

export function registryById(id: string): PriorEntry | undefined {
  return PRIOR_REGISTRY.find((e) => e.id === id);
}
