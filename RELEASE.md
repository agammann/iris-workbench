# Release 1.0.12

The [v1.0.12 source archive](https://github.com/agammann/iris-workbench/releases/tag/v1.0.12) lets you page back past oversized log lines without seeing fragments. The log reader reports malformed source entries and damaged gzip archives.

## Historical 1.0.11 delivery

# Release 1.0.11

The [v1.0.11 source archive](https://github.com/agammann/iris-workbench/releases/tag/v1.0.11) limits fictional Logs searches to visible timeline values. If the API specification is missing, the server CLI prints the command to fetch it. The editor keeps fields declared alongside `allOf` and resolves each component once. The Community image and API specification pins are unchanged.

## Historical 1.0.10 delivery

# Release 1.0.10

The [v1.0.10 source archive](https://github.com/agammann/iris-workbench/releases/tag/v1.0.10) updates sample log inspection and first-run guidance. Fresh setup uses the official InterSystems IRIS Community 2026.2 image refresh 38 because the v1.0.9 digest is unavailable. The platform version remains `2026.2.0.221.0com`. Existing configured instances are unchanged.

## Historical 1.0.9 delivery

# Release 1.0.9

Fresh local setup now uses the current InterSystems IRIS Community 2026.2 image index pinned by digest. The v1.0.8 pin is no longer available from the vendor registry. The replacement reports the same IRIS Community `2026.2.0.221.0com` platform version. Windows local verification exercised fresh setup, configured sign-in, authenticated reads, runtime logs and sign-out against its Linux amd64 image. The [v1.0.9 source archive](https://github.com/agammann/iris-workbench/releases/tag/v1.0.9) records the replacement pin. Existing configured instances are unchanged; follow the [upgrade and recovery instructions](README.md#upgrade-recovery-and-support).

## Historical 1.0.8 delivery

# Release 1.0.8

Fresh local setup uses the verified InterSystems IRIS Community 2026.2 Build 221 image digest. The previous pin could no longer be pulled by CI. Linux amd64 live verification exercised fresh setup, configured sign-in, authenticated reads, runtime logs and sign-out. The [v1.0.8 source archive](https://github.com/agammann/iris-workbench/releases/tag/v1.0.8) records the new pin in its manifest. Follow the [upgrade and recovery instructions](README.md#upgrade-recovery-and-support) to reuse a configured instance.

## Historical 1.0.7 delivery

[Release 1.0.7](https://github.com/agammann/iris-workbench/releases/tag/v1.0.7) repaired the static preview's session bootstrap and made its fictional-only capability explicit. Static builds with that change omit IRIS sign-in forms and live management controls. The release patched Vite to 6.4.6 for the upstream development-server advisory.

The November 19 full dependency audit reported zero advisories after GitHub withdrew the Picomatch advisory. The static Site identity was unverified. [Advisory record](https://github.com/advisories/GHSA-fc5q-39xc-vjpf)

The [Open Exchange listing](https://openexchange.intersystems.com/package/IRIS-Workbench) showed version 1.0.5 in its catalog metadata and 1.0.6 in its embedded README when checked on November 17, 2026. It links to the project demonstration. The versioned downloads are on GitHub.

## Historical 1.0.6 delivery

# Release 1.0.6

This release requires operator confirmation for configured sign-in and limits plain HTTP IRIS origins to numeric loopback. Manual sign-in and existing private connection files remain supported. Its source includes the 1.0.4 private-state protections and the 1.0.5 recording guard; the historical screencast continues to identify 1.0.3.

## Historical 1.0.5 delivery

# Release 1.0.5

This source release carries strict verification of the disposable demonstration service response before any included screencast clip, screenshot or QA summary is assembled. The QA summary stores only the fixed values already checked against the live instance. Disposable IRIS CI creates, enables, checks and removes the demonstration service without recording or publishing a video.

The local operator portal and the private-state protections from 1.0.4 are unchanged. Use the v1.0.5 source ZIP linked from the README. The Linux and Windows source-consumer checks and the pinned live IRIS check gate publication. Historical screencast media still identifies the v1.0.3 source; it was not rerun for this release.

# Release 1.0.4

This patch reserves private setup state before Docker starts and publishes complete credentials and connection information exclusively. Existing final files are never overwritten. Windows state directories use a protected DACL for the current account, SYSTEM and Administrators; POSIX directories require current ownership and mode 0700. Partial setup retains recovery credentials and omits the final connection file until every verification succeeds.

Credential and connection reads are bounded regular-file descriptor reads. Explicit existing-instance credential paths remain supported, with their directory permissions under the operator's control. These controls do not isolate hostile processes running as the same account.

Use the v1.0.4 source ZIP linked from the README. Publication requires the Linux/Windows source-consumer matrix and the pinned live IRIS connection check. Historical screencast media continues to identify the released v1.0.3 source.

## Historical 1.0.3 delivery

# Release 1.0.3

This patch rejects direct or enveloped null JSON results from ordinary management reads and asynchronous polling. Workbench returns a protocol error instead of reporting a successful empty result or an unrelated property-access error. Successful empty writes, asynchronous query acceptance and valid empty lists remain supported.

Use the v1.0.3 source ZIP linked from the README. Publication requires the Linux/Windows source-consumer matrix and the pinned live IRIS connection check.

## Historical 1.0.2 delivery

# Release 1.0.2

This patch fixes empty-response validation. Successful writes may return no representation; Workbench preserves their status and polling location without attempting to iterate a null stream. Read and sign-in responses must still contain valid JSON. Sign-in requires nonempty `username` and `serverVersion` strings, and explicit null or empty results cannot create a session or local connection.

Use the v1.0.2 source ZIP linked from the README; v1.0.1 does not contain this validation fix. Publication requires the Linux/Windows source-consumer matrix and the pinned live IRIS connection check.

## Historical 1.0.1 delivery

# Release 1.0.1

This patch release includes the IRIS authentication fixes and corrected setup directions. Empty or HTML authentication failures preserve their HTTP status, fresh setup checks `/api/admin/info` using the generated credential, and the README explains the separate authentication prerequisites for an existing instance.

The v1.0.0 source ZIP is immutable and does not contain these fixes. Use the v1.0.1 source ZIP linked from the README. Its source, extracted consumer and release checks run on Linux and Windows. A separate Linux CI job follows fresh setup against the pinned IRIS container and exercises configured backend sign-in, authenticated reads, runtime logs and signout before publication. This job checks that owned disposable instance; it does not certify every existing IRIS deployment.

## Historical 1.0.0 delivery

# Release 1.0.0

IRIS Workbench v1 is a local operator portal for the digest-pinned IRIS Community 2026.2 Linux container. Windows 11 x64, Node 24.19.0, pnpm 11.19.0 and desktop Chrome/Edge form the verified live configuration. See [installation](README.md), [operations](docs/operations.md) and the dated [verification record](VERIFICATION.md).

The release provides an exact source ZIP, its SHA256 file, a source/configuration manifest and combined checksums. Both Linux and Windows verification must pass before the main-commit publisher uploads and verifies the complete asset set, fixes the tag to that checked commit, then publishes. Published versions are left unchanged; subsequent changes need a new version. Static build output alone cannot operate this Node backend or reach a visitor's local IRIS instance.

The management implementation is retained from 0.1.0. This release adds pinned tooling, the available source-map-js maintenance update, versioned source delivery and explicit newcomer, upgrade, recovery and support instructions. Best-effort review conflict checks, in-memory sessions/history and bounded Linux log reads keep the boundaries described in the README. External provider OAuth authorization, all IRIS editions and remote production compatibility remain outside this release.

## Historical 0.1.0 delivery

# Release 0.1.0

## Delivery state

Version 0.1.0 is implemented and verified on IRIS Community 2026.2 in Linux Docker. The [MIT licensed source](https://github.com/agammann/iris-workbench) is public. Its initial remote source tree exactly matched the reviewed local tree, and [GitHub verification passed](https://github.com/agammann/iris-workbench/actions/runs/34926449233).

The Open Exchange application was saved as IRIS Workbench, version 0.1.0, and sent for approval on September 14, 2026. The account portal confirmed "Sent for approval." Publication is awaiting moderation. Contest registration remains pending participant declarations and competition terms acceptance.

## Release contents

1. React interface based on the selected charcoal and amber design.
2. Local Node backend with server held credentials, permission preserving reads, reviewed writes and stale review rejection.
3. ObjectScript extension for runtime files, log source discovery and system capacity, plus harmless task and REST service classes for verification.
4. Explicitly configured text logs, IRIS rotations, bounded gzip support and older event paging.
5. Pinned Community setup, installer, repeatable REST demonstration, Node tests and Linux log reader tests.
6. English installation and troubleshooting documentation, project rationale, exact log coverage and verification evidence.
7. MIT license and third party notices. The upstream API schema is fetched separately at a pinned commit and verified by checksum.

## Acceptance boundaries

The organizer decides whether the app satisfies the contest's usefulness and complexity criteria. This implementation covers all six named management areas with representative live operations. It does not claim every management endpoint, every optional subsystem or every operating system. OAuth setup is implemented; an external provider authorization flow is outside this management portal release.

The detailed walkthrough satisfies the documented choice of a video demo or detailed app description. No video has been fabricated. Open Exchange publication requires moderation, and contest application requires participant eligibility and agreement to the competition terms.
