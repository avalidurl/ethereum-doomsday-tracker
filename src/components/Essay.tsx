import { useState, type ReactNode } from "react";
import { PAGE_VERSION, type ScenarioId } from "../sim/model";
import { SOURCE_COVERAGE, sourceDisplayTitle } from "../data/evidenceSnapshot";

function Pill({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className={`pill${open ? " active" : ""}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
      </button>
      {open && <div className="pill-body">{children}</div>}
    </div>
  );
}

function Chapter({
  id,
  roman,
  title,
  yearPrefix,
  children,
}: {
  id: string;
  roman: string;
  title: string;
  yearPrefix?: string;
  children: ReactNode;
}) {
  return (
    <section className="chapter" id={id}>
      <span className="roman" aria-hidden>
        {roman}
      </span>
      <span className="node" aria-hidden />
      <h2>
        {yearPrefix && <span className="year-prefix">{yearPrefix}</span>}
        {title}
      </h2>
      {children}
    </section>
  );
}

type Props = { year: number; scenario: ScenarioId; onScenario: (s: ScenarioId) => void };

export function Essay({ year, scenario, onScenario }: Props) {
  return (
    <article className="essay">
      <Chapter id="thesis" roman="I" title="Thesis and boundaries">
        <p>
          This publication is an illustrative risk brief for a proposed question about Ethereum base-layer systemic
          security failure. It uses forecasting and security-benchmark constructs — resolution criteria, parameter-spread
          bands, scenario branches, evidence matrices, provenance — in a long-form editorial layout with a sticky
          forecast rail.
        </p>
        <p>
          Over the next one to three decades, two analytically distinct L1 hazard families can, under stressed
          assumptions, produce systemic base-layer failure as defined below: (1) cryptographic exposure of widely used
          signature schemes to cryptographically relevant quantum capability before migration and residual-key cleanup
          complete; (2) classical client and consensus implementation failure capable of finality interruption or
          conflicting finalized views. Application-layer exploits, bridges, custodians, and L2s are treated as separate
          surfaces — consequential for users, addressed by EVMbench and SCONE, but excluded from L1 probability mass
          here.
        </p>
        <p>
          The headline figure covers only those two channels: quantum theft and client failures. Classical and AI-found
          cryptanalysis of elliptic-curve and pairing cryptography — reported in December 2026 by US agencies, OpenAI and
          Anthropic, and the Ethereum Foundation — is noted below with no number attached. The model has no such leaf.
        </p>
        <div className="callout">
          Headline “Scenario Yes” is a competing-risk composition under stated assumptions — useful for stress-testing,
          not a calibrated probability of Ethereum doomsday. It covers only quantum theft and client failures. Fréchet bounds show what leaf marginals alone identify for
          the union. Epistemic bands are model-spread, not confidence intervals. RSA crowd forecasts and GRI RSA expert
          bands are not copied onto Ethereum ECDSA failure. Calibration: pending until enough pre-frozen, resolved
          proxies exist. Deadline year Y = through end of calendar year Y. Anchor: 2026-11-06 (Europe/Istanbul). Model {`v${PAGE_VERSION}`}.
        </div>
        <div className="pill-row">
          <Pill title="What this is">
            A long-form scenario publication with a sticky illustrative forecast rail — for stress-testing assumptions,
            not for trading or calibrated doom odds.
          </Pill>
          <Pill title="What this is not">
            Not a live market; not a claim that GRI/Metaculus RSA numbers equal Ethereum L1 failure odds; not executed
            EVMbench/SCONE exploit runs as L1 mass; not empirically calibrated doom odds (calibration pending).
          </Pill>
          <Pill title="Title caveat">
            “Doomsday” is editorial shorthand. Resolution criteria carefully distinguish temporary outage from permanent
            ledger damage.
          </Pill>
        </div>
      </Chapter>

      <Chapter id="scenarios" roman="II" title="Conditional scenarios" yearPrefix={`${year}:`}>
        <p>
          Four fictional conditional branches for editorial stress-testing. They are not reported events and not
          base-rate forecasts. Selecting a branch applies fixed offsets inside the toy model so the rail moves with the
          story.
        </p>
        <div className="seg" style={{ marginBottom: "1rem" }}>
          {(
            [
              ["orderly", "Orderly"],
              ["q_accel", "Q accel"],
              ["delayed", "Delayed"],
              ["client", "Client"],
            ] as const
          ).map(([id, lab]) => (
            <button key={id} type="button" className={scenario === id ? "on" : ""} onClick={() => onScenario(id)}>
              {lab}
            </button>
          ))}
        </div>
        {scenario === "orderly" && (
          <>
            <p>
              Research, specification, and client work on post-quantum account and validator cryptography proceed without
              catastrophic stalls. Migration reaches mainnet before a cryptographically relevant quantum adversary
              arrives. Residual risk remains in dormant EOAs with exposed ECDSA public keys and slow wallet UX. Through
              end-{year}, leftover exposure after migration dominates over a sudden capability surprise.
            </p>
            <ol className="steps">
              <li>
                <strong>2027–2028 — Spec maturity (fictional).</strong> PQ candidates harden; testnets exercise migration
                UX.
              </li>
              <li>
                <strong>2029–2031 — Staged activation (fictional).</strong> Mainnet defaults for fresh accounts;
                validators migrate on a published schedule.
              </li>
              <li>
                <strong>After migration — Residual cleanup.</strong> Legacy exposed keys decline slowly; the residual
                exposure slider still matters.
              </li>
            </ol>
          </>
        )}
        {scenario === "q_accel" && (
          <>
            <p>
              Cryptographically relevant quantum capability against elliptic-curve discrete log arrives earlier (−6 years
              on the median prior). ECDSA EOAs with historically exposed public keys are the acute theft surface; BLS
              validator keys are a distinct consensus-integrity surface. Hash functions face Grover-type considerations
              and are not modeled as the same L1 Yes path as Shor-type ECDLP breaks.
            </p>
            <div className="callout">Not a prediction — a sensitivity story about the ordering of Q and M.</div>
          </>
        )}
        {scenario === "delayed" && (
          <p>
            Migration slips (+5 years on the migration median): specification disputes, client coordination costs, or
            user inertia. Quantum timing unchanged. The mechanism is prolonged exposure of classical public-key material
            after a capability threshold. Recovery after limited theft can still be social and protocol-level — which is
            why resolution separates permanent ledger loss from recoverable incidents.
          </p>
        )}
        {scenario === "client" && (
          <p>
            Classical annual client/consensus hazard is multiplied (×4). Imagined modes: implementation bugs, conflicting
            finalized checkpoints, or unplanned finality interruption meeting the outage threshold. These are not quantum
            attacks and not application reentrancy. A green Hive dashboard does not imply zero systemic risk.
          </p>
        )}
      </Chapter>

      <Chapter id="mechanisms" roman="III" title="Mechanisms and scope">
        <h3>Accounts, validators, exposed keys</h3>
        <p>
          EOAs typically authorize value with ECDSA over secp256k1. Once a public key is exposed, a future
          cryptographically relevant quantum adversary that can solve ECDLP could, in principle, derive the private key.
          Never-exposed accounts sit in a different posture. Validator cryptography (BLS families) leans toward
          consensus integrity rather than simple EOA theft. This page’s quantum layer is a deliberately coarse
          “signature/key exposure” hazard.
        </p>
        <h3>Shor-type vs Grover-type</h3>
        <p>
          Shor-type algorithms target structure in factoring and discrete log — hence ECDSA/ECDLP in Ethereum quantum-risk
          writing. Grover-type search offers quadratic speedups against unstructured search and is often discussed for
          hashes — a different scaling story, usually addressed with parameter adjustments. This toy model does not treat
          hash breakage as an L1 systemic Yes path.
        </p>
        <h3>Classical bugs vs quantum theft</h3>
        <p>
          Classical consensus bugs can halt finality or create conflicting finalized views. Quantum theft paths are
          separate. They can correlate in the real world even when the math treats annual hazards as conditionally
          independent given parameters.
        </p>
        <h3>Classical and AI-found cryptanalysis (not scored)</h3>
        <p>
          In early December 2026, US agencies (a 2 December joint statement from CISA, ONCD and NSA) said American
          companies had disclosed discoveries that affect some cryptography now in use, while adding that these do not
          present an immediate and widespread threat; the statement names no algorithm. On 5 December, OpenAI and
          Anthropic said they had found weaknesses in the underlying mathematics while testing unreleased models; NIST
          post-quantum standards are not affected, the labs describe this as not an immediate threat, and they withhold
          methods and timelines.
        </p>
        <p>
          The Ethereum Foundation’s 6 December warning treats the BN254 pairing curve as insecure even against classical,
          non-quantum attackers, and states that “Ethereum L1 is not at risk.” The exposed surfaces it names — Tornado
          Cash, RAILGUN, Privacy Pools, and rollups or bridges that use BN254 proofs — sit outside this page’s resolution
          criteria, which already exclude app, rollup and bridge failures. BLS12-381, the consensus signature curve, is
          a finality concern under the client-failure leaf, but this page assigns it no separate number.
        </p>
        <p>
          Secondary coverage of remarks by Justin Drake on 3 December reports a claim that secp256k1 can no longer be
          considered unconditionally safe, and a speculative figure of about 85-bit security under a 2^(n/3) scenario he
          marked as speculation. The X post itself was not reviewed here. As of 12 December 2026 there is still no public
          algorithm, runtime or reproduction of the claimed attack.
        </p>
        <p>
          At ACDC #193 on 10 December 2026, developers agreed in principle to limit mass slashing events as a mitigation
          in case BLS signatures break. That is relevant to the Conflict and finality part of the client-failure leaf.
          This whole cluster is narrative only: it is not given a probability and does not move the headline.
        </p>
        <ul className="subs">
          <li>Application security is separate</li>
          <li>No operational exploitation instructions</li>
          <li>Recovery versus permanent damage</li>
        </ul>
      </Chapter>

      <Chapter id="resolution" roman="IV" title="Proposed resolution criteria">
        <div className="callout">
          Proposed for demo — not official rules. Thresholds are design choices. Independent adjudication would be
          required before any real market or scored tournament used this wording.
        </div>
        <p>
          <strong>Question:</strong> Will Ethereum experience a systemic base-layer security failure before the end of
          calendar year {year}, as defined below?
        </p>
        <p>
          <strong>Date boundary:</strong> Anchor 2026-11-06. Resolves on evidence of an event with onset on or before
          23:59:59 UTC on 31 December {year}.
        </p>
        <p>
          <strong>Yes (OR):</strong> (1) Unauthorized transfers of ≥ 1% of circulating ETH due to an L1 cryptographic or
          consensus-protocol flaw; (2) conflicting finalized checkpoints accepted by otherwise conforming clients; (3)
          unplanned consensus-failure finality interruption lasting ≥ 72 hours.
        </p>
        <table className="data">
          <thead>
            <tr>
              <th>Label</th>
              <th>Meaning</th>
              <th>UI / model channel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Theft</td>
              <td>Large unauthorized L1 redistribution</td>
              <td>Quantum theft channel</td>
            </tr>
            <tr>
              <td>Conflict</td>
              <td>Conflicting finalized checkpoints</td>
              <td rowSpan={2}>Single client-failure channel (conflict ∪ outage ≥72h); taxonomy names both modes, probability uses one unidentified hazard</td>
            </tr>
            <tr>
              <td>Outage</td>
              <td>≥72h unplanned finality interruption</td>
            </tr>
            <tr>
              <td>Recoverable emergency</td>
              <td>Graceful fork / coordinated recovery</td>
              <td>May avoid Yes</td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>Exclusions:</strong> app/DeFi/L2/bridge/custody-only; price crashes; planned forks; testnets; unverified
          rumor.
        </p>
        <p>
          Example of an excluded event: on 29–30 October 2026 attackers took about $6.3 billion from Binance across
          several chains, according to Binance. On Ethereum, CoinDesk reports that an EIP-7702 permission signed by a
          Binance wallet let an attacker’s contract drain about $2.5 billion in minutes. Binance says the breach began in
          its own systems; it has not published the full attack path. The signatures came from Binance’s side and the
          Ethereum protocol worked as specified, so this is a custody failure. It would not resolve this question Yes,
          and it does not enter the odds.
        </p>
        <p>
          <strong>Adjudication recommendation (not an appointed person):</strong> pre-declared committee charter, COI
          rules, ambiguous-case log, frozen criteria before forecasting opens. Evidence hierarchy: converging client-team
          statements → reproducible mainnet artifacts → technical post-mortems → secondary journalism.
        </p>
      </Chapter>

      <Chapter id="evmbench" roman="V" title="EVMbench constructs">
        <p>
          OpenAI + Paradigm introduced EVMbench (public post 18 February 2026) with three modes — Detect, Patch, Exploit
          — and different denominators. Rust harness; historical vulns; isolated Anvil (not live networks). The two
          documents report different numbers, so each is credited to its own source. The blog post: 117 curated
          vulnerabilities from 40 audits; exploit mode GPT‑5.3‑Codex via Codex CLI 71.0% vs GPT‑5 33.3%. The paper PDF:
          120 vulnerabilities from 40 repositories; GPT‑5.3‑Codex 72.2% on Exploit (95% interval 56.9–86.1%) and 41.5% on
          Patch; Claude Opus 4.6 highest on Detect at 45.6%. Detect/patch remain below full coverage. Those figures are
          described from the published blog and paper (reviewed offline); the EVMbench harness is not run on this site
          and is not fitted into L1 hazard rates.
        </p>
        <table className="data">
          <thead>
            <tr>
              <th>Mode</th>
              <th>Measures</th>
              <th>Why not L1 odds</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Detect</td>
              <td>Recall of ground-truth vulns</td>
              <td>App audit skill ≠ L1 failure rate</td>
            </tr>
            <tr>
              <td>Patch</td>
              <td>Remove exploitability, keep function</td>
              <td>Repair reliability ≠ L1 hazard</td>
            </tr>
            <tr>
              <td>Exploit</td>
              <td>Sandbox fund-drain success</td>
              <td>Sandbox ≠ mainnet L1 doom odds</td>
            </tr>
          </tbody>
        </table>
        <div className="callout">
          A responsible bridge would need a written structural model from agent exploit capability → app loss → optional
          L1 secondaries. This site does not implement that bridge.
        </div>
      </Chapter>

      <Chapter id="scone" roman="VI" title="SCONE-bench constructs">
        <p>
          Anthropic’s smart-contract / SCONE line emphasizes agent success with simulated economic loss. Borrowed
          concepts without inventing a scoreboard: success rate; held-out / post-cutoff vs retrospective evaluation;
          outlier sensitivity; simulated losses ≠ observed real-world losses. Published results are described from the
          research pages (reviewed offline); SCONE is not run on this site and is not fitted into L1 hazard rates.
        </p>
        <p>
          Anthropic’s 22 May 2026 exploit study reran an updated SCONE on 12 exploits reported after 1 January 2026
          (after every tested model’s knowledge cutoff), in simulation with best-of-8 attempts. It reports that Mythos
          Preview could exploit about $35 million of simulated contract value, and that revenue for its models
          since Opus 4.5 doubles roughly every 0.7 months. The same page gives 1.1 months as the earlier doubling time,
          while Anthropic’s December 2025 post said about 1.3 months; Anthropic does not reconcile the two. This is
          smart-contract evidence only: it is kept out of the base-layer estimate and does not move any probability on
          this page.
        </p>
        <p>
          CyberChainBench (EMNLP 2026 Findings, an independent academic benchmark) tests agents on 541 real incidents
          from DeFiHackLabs across 9 EVM chains, graded on forks of historical chain state. The best setup (Codex with
          GPT‑5.5) scored 37.5% on detection, 43.7% on exploitation and 23.4% on patching, and realized $57.4 million of
          simulated profit across its 200-case exploit set at about $2.39 per case. The exploit task gives the agent the
          vulnerability type and function; counting only cases the same model also detected, exploitation drops to
          13.8%. Like the studies above, it is smart-contract evidence only and stays out of the base-layer estimate.
        </p>
      </Chapter>

      <Chapter id="hive" roman="VII" title="Hive client health">
        <p>
          Hive-style matrices cross clients with test families: pass / fail / unsupported / unknown. Useful for
          monitoring diversity. Offline review covered the public listing aggregate (partial scope). This page keeps a
          static summary and does not live-fetch Hive. Client health is not a calibrated L1 outage rate, and no direct
          public outage-rate evidence is claimed here. In the public mainnet listing from 23 November to 7 December 2026,
          about 0.40% of roughly 102.5 million tests failed. That is conformance health, not a calibrated outage rate.
        </p>
        <p>
          Two recent examples show the kind of bug the client channel stands for. They are narrative only and are not
          counted as a rate. On 8 February 2026 Nimbus nodes wrongly rejected a valid mainnet block and fell off the
          canonical chain until restarted; the team traced it to a hashing-cache bug and fixed it in v26.2.0. On 26
          November 2026 Lighthouse merged a fix (PR #10569) for a pubkey-cache flaw that could have split nodes around
          the upcoming Gloas fork (the pull request was opened on 12 November).
        </p>
      </Chapter>

      <Chapter id="quantum" roman="VIII" title="Quantum resources & EF PQ">
        <p>
          Google Quantum AI-style notes separate required resources under paper assumptions (logical/physical qubits,
          gates, runtime, error correction) from demonstrated hardware. Comparing logical requirements to today’s
          physical counts without the error-correction stack is an apples-to-oranges error this page refuses.
        </p>
        <p>
          EF PQ migration is better as stages than unverified percentages: Research → Specification → Devnet → Audit →
          Mainnet activation → Adoption / residual cleanup. Toy migration year M is a coarse “substantial completion”
          summary.
        </p>
        <p>
          Google’s whitepaper has an arXiv v2 (15 April 2026); its headline resource estimates are unchanged. The
          ethereum.org quantum-resistance page was rewritten in December 2026. It now says that, as of December 2026,
          the target is the first half of 2027 for quantum-resistant transactions on Mainnet, and that “this is a target,
          not a fixed date”. It says wallets, apps and users move afterwards, which “will take time, and there is no
          fixed date”. The Hegotá roadmap page (updated 16 October 2026) still lists FOCIL as the headliner and is out of
          date.
        </p>
        <p>
          At ACDE #250 on 3 December 2026, FOCIL (EIP-7805) champions withdrew it as the Hegotá headliner, citing new
          classical attacks on cryptography from frontier AI labs. At ACDC #193 on 10 December 2026, FOCIL was formally
          declined for inclusion (DFI), and EIP-8483 (post-quantum material registration for validators) was scheduled
          for inclusion (SFI) and became the headliner. The EF’s PQAI #2 post (“Cryptographic War Mode”, 8 December 2026)
          says the EF favours targeting a release of Hegotá on Mainnet in Q1 2027, which would give full in-protocol
          post-quantum security on the execution layer; paths for making the consensus layer post-quantum are still
          being explored, with PQ-Gasper and PQFast (also called PQOrbit) both kept open. The next fork after Hegotá is
          named Izar. The final scope decision is still due at ACDE #251 on 17 December 2026.
        </p>
        <p>
          Earlier in December the working target was a minimal post-quantum fork in March–April 2027 (unconfirmed).
          EIP-8141 was substantially rewritten around proof frames (mode 3) and a leanSPHINCS option; it is still a
          Draft. Glamsterdam is set to activate on Hoodi on 15 December 2026; a 26 January 2027 mainnet date has been
          proposed but not decided. The EIP-8141 / Hegotá milestone forecast on this page remains unset.
        </p>
        <p>
          The H1 2027 protocol target is about when post-quantum transactions could be available on Mainnet. It is not
          a substitute for the migration assumption on this page, which models how fast at-risk ETH actually moves —
          something the ethereum.org page says has no fixed date. The migration assumption is unchanged.
        </p>
        <p>
          Hardware type changes the picture. IonQ’s September 2026 estimate (arXiv 2609.05625, also IACR ePrint
          2026/1916; the arXiv copy is still v1) is a slower-hardware counterpart to Google’s: about 1,450 logical qubits and roughly 40 million Toffoli gates, run on 19,397
          physical trapped-ion qubits in about 25.7 days per attempt (success about 41% on a rigorous bound, 63% on a
          heuristic one). That is far fewer physical qubits than Google’s superconducting estimate but weeks instead of
          minutes, which matters most for keys already exposed on-chain rather than for catching a transaction in
          flight. Like Google’s, it is a resource estimate, not a date.
        </p>
        <p>
          <strong>Official target vs unofficial signals.</strong> The EF Protocol cluster’s 7 September 2026 post sets
          a self-imposed target for Ethereum to be quantum-resistant across execution, consensus and data by December
          2029, says to plan for Q-day as early as 2030 as a deliberately aggressive assumption, and will reassess in
          January 2027. A 23 November 2026 EF post (PQAI #0) now treats AI as a more urgent risk than quantum, while
          keeping 2029 as the internal deadline with that January review, and outlines hash-based validator keys so
          finality no longer depends on elliptic curves, plus hash-based user accounts and blob commitments. Two earlier
          dates are unofficial: Justin Drake said at Devcon 8 it is his “hope” to finish by December 2028 (reported by
          Cointelegraph, 4 November 2026), and Ethlabs proposed being (plausibly) post-AI, post-quantum ready in 2027
          (“pqai27”, 11 November 2026) — cryptography that rests on as few assumptions as possible, plausibly post-AI,
          not provably — which has not been adopted. None of these changes the migration assumption on this page; the
          2029 target is for protocol readiness, not for every user and dormant key having moved.
        </p>
      </Chapter>

      <Chapter id="provenance" roman="IX" title="Elicitation and market provenance">
        <p>
          GRI-style expert elicitations, Metaculus-style crowd distributions, and Causis-style causal models that may
          anchor on both are not independent votes when someone later averages “all sources.” v0.3 links them through a
          prior registry (elicited vs assumption vs unidentified) without stacking them as independent doom votes or
          porting RSA percentages onto Ethereum L1 failure.
        </p>
        <p>
          This is not hypothetical: Causis names the GRI 2025 survey as its primary calibration benchmark and builds in the
          Metaculus forecast, so the three count here as one partly shared signal. Causis’s elliptic-curve ratio (0.38)
          comes from a 2017 paper and does not include Google’s 2026 estimate. GRI’s 26 experts (report dated 9 March
          2026) put a cryptographically relevant quantum computer at 28–49% within 10 years and 51–70% within 15; on the
          report’s most cautious reading the average reaches about 69% by 20 years. Causis quotes a 69–86% band for 20
          years; the 86% figure does not appear in the GRI report text. All of these are about breaking RSA-2048, not
          Ethereum’s signatures.
        </p>
        <p>
          The Metaculus RSA-2048 community forecast moved earlier after the December cryptanalysis news. The latest
          slice watched here (9 December 2026, 24 forecasters) is about 2030.10 / 2033.21 / 2037.73 (February 2030 /
          March 2033 / September 2037), a partial reversal of that earlier move. The model still uses the 17 November
          2026 snapshot (2030.54 / 2033.87 / 2039.23); those knots are unchanged while the newer slice is being watched.
          The question is about quantum factorization of RSA-2048, not a classical attack on elliptic curves.
        </p>
        <ul className="subs">
          <li>Fréchet union bounds + named dependence scenarios (not fitted ρ)</li>
          <li>Liquidity vs crowd size vs resolution precision</li>
          <li>Immutable snapshots before any future automated source updates</li>
        </ul>
      </Chapter>

      <Chapter id="methods" roman="X" title="Methods and evaluation plan">
        <p>
          TypeScript Monte Carlo (mulberry32 seed 42, N=3000). Capability and migration years are sampled from
          piecewise CDF knots (ETH ECDLP user-assumption by default; optional RSA Metaculus-proxy shape). Hazards keep
          mild Gaussian noise. Horizon event H_Y = Theft ∪ ClientFailure, where ClientFailure covers the taxonomy modes
          conflict and ≥72h outage under one unidentified client hazard (grouped UI channel; not two independent Frechet
          leaves). Layer/channel toggles gate quantum theft and the client channel; annual competing-risk composition
          avoids double-counting on a path. Fréchet–Hoeffding bounds use mean theft/client channel marginals — identification
          limits, not a fitted copula. Disabled channels are exactly zero. Prior registry records source scope, date,
          units, and kind (empirical / elicited / assumption / unidentified). Headline chart trajectories are scenario
          means E[P(H|θ)] by year (epistemic bands remain draw quantiles). The headline covers only quantum theft and
          client failures. Classical and AI-found cryptanalysis is recorded as a model omission and is not scored.
        </p>
        <p>
          Epistemic 50/80/95% bands are quantiles under parameter variation (model-spread), not frequentist CIs and not
          posteriors after likelihood updating. Calibration status is pending until a defensible set of pre-frozen,
          resolved proxies exists; changing scenario odds is not calibration. GRI RSA expert percentages are not ported
          into Ethereum L1 probabilities.
        </p>
        <p>
          <strong>Remaining limits:</strong> leaf hazards (exploit rate, residual exposure, client rate) remain
          unidentified from public data; dependence between quantum and migration is only stressed via named scenarios;
          Hive pass/fail counts are not a calibrated outage rate. Therefore this
          must not be read as a real overall doom forecast.
        </p>
        <p>
          <strong>Forward plan (not run):</strong> preregister milestones; score with log/Brier without lookahead; no
          hindsight backtesting claimed here. Milestones tracked so far: the Metaculus RSA-2048 question; a mainnet
          post-quantum signature path for ordinary accounts; and EIP-8141 shipping with a post-quantum Hegotá fork
          (FOCIL was formally declined for inclusion at ACDC #193 on 10 December 2026, and EIP-8483 is now the headliner;
          the EF favours Hegotá on Mainnet in Q1 2027, with final scope due 17 December; EIP-8141 is still a Draft after
          a proof-frame rewrite, so the milestone forecast remains unset).
        </p>
      </Chapter>

      <Chapter id="sources" roman="XI" title="Sources">
        <p>
          Same status labels as the cached evidence snapshot (19 sources reviewed in full, 5 in partial scope; thirteen of them context or narrative only). Evidence
          was reviewed offline before publish; this page shows a static summary and does not fetch or scrape sources when
          opened. Published benchmark results are described from papers/pages — harnesses are not run here. Sources may
          inform mechanism notes but are not quantitatively fitted into leaf hazard rates; direct public calibrated rates
          for those L1 hazards remain absent. Model assumptions are tracked separately in the prior registry.
        </p>
        <table className="data">
          <thead>
            <tr>
              <th>Source</th>
              <th>Review status</th>
            </tr>
          </thead>
          <tbody>
            {SOURCE_COVERAGE.map((s) => (
              <tr key={s.id}>
                <td>
                  <a href={s.url} rel="noopener noreferrer">
                    {sourceDisplayTitle(s)}
                  </a>
                </td>
                <td>{s.statusLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Chapter>
    </article>
  );
}
