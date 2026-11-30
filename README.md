<p align="center">
  <img src="https://raw.githubusercontent.com/r0r0x-xx/r0r0x-xx/main/assets/enlace.svg" alt="A telecommand travels from the ground station to the spacecraft, and the sensor catches it" width="100%">
</p>

<p align="center">
  <b>English</b> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://starsec.io"><img src="https://img.shields.io/badge/starsec.io-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="starsec.io"></a>
  <a href="https://starsec.io/en/blog"><img src="https://img.shields.io/badge/writeups-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="writeups"></a>
  <a href="https://badge.starsec.io"><img src="https://img.shields.io/badge/credentials-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="credentials"></a>
</p>

---

I break space systems and then write the detection for what I broke.

Satellites, ground stations and the link between them. Everything I run happens on
hardware I own, inside ranges I control, with the radio path conducted and attenuated
on the bench. Nothing points at third-party spacecraft and nothing radiates into
shared spectrum.

## Published findings

| | What it is | Where |
|---|---|---|
| **CVE-2026-79954** | SDLS authentication downgrade in an open-source flight security library. The uplink fails open in the layer that exists to protect it | [write-up](https://starsec.io/en/blog/cve-2026-79954-cryptolib-sdls-downgrade) |
| **CVE-2026-92167** | Memory disclosure in a mission-control telemetry parser. The downlink leaks ground-segment memory. Fixed in 7.4.0 | [GHSA-g7jg-9chv-jq9j](https://github.com/advisories/GHSA-g7jg-9chv-jq9j) |

Two published. The rest are in coordinated disclosure and are not listed here until
their advisory is out.

Both were found by reading the source and the standard, certified offline against the
real library, and then executed over a real satellite communication link between a
ground station and a platform I own.

## What I build

| | |
|---|---|
| **PWNSAT** | A vulnerable-by-design satellite platform, its C3 console, and the attack catalogue that runs against it |
| **PWNCUBE** | A CubeSat-class target board for hands-on work, used in training and in the virtual audit exercise |
| **Space IDS** | The sensor that watches the link. Every attack in the catalogue has a rule, tagged with its SPARTA technique |
| **AE-10 lab** | Three containers on the student's own machine: virtual FlatSat, sensor and console. [`starsec1/AE-10_ESP`](https://github.com/starsec1/AE-10_ESP) |

The rule is the same everywhere: an exploit ships with the control that closes it.
A catalogue of attacks with no detections is a party trick.

## Writing

<!-- feed:start -->

- [Installing NOS3, the open satellite simulator, and what you get when it starts](https://starsec.io/en/blog/install-nos3-satellite-simulator) <sub>Oct 2026</sub>
- [The four segments of a space mission, and why attackers go through the ground](https://starsec.io/en/blog/space-mission-segments-attack-surface) <sub>Oct 2026</sub>
- [CVE-2026-79954: radio telecommand injection through an SDLS authentication downgrade in NASA CryptoLib](https://starsec.io/en/blog/cve-2026-79954-cryptolib-sdls-downgrade) <sub>Sep 2026</sub>

<!-- feed:end -->

## Talks

| | |
|---|---|
| **CODE BLUE 2026**, Tokyo | Two talks and two hands-on workshops in the satellite village, November 17 and 18 |
| **DragonJar** | Satellite security, in Spanish |

## Elsewhere

Aerospace cybersecurity training in Spanish and English at **[starsec.io](https://starsec.io)**,
with labs that run on your own machine and stay yours. Every attack it teaches is paired
with the defensive half.

<sub>All radio-frequency work is simulated, conducted, or passive-receive only.</sub>
