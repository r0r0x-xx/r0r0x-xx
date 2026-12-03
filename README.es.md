<p align="center">
  <img src="https://raw.githubusercontent.com/r0r0x-xx/r0r0x-xx/main/assets/enlace.svg?v=2" alt="Un telecomando viaja de la estacion terrena a la nave y el sensor lo detecta" width="100%">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Español</b>
</p>

<p align="center">
  <a href="https://starsec.io/es"><img src="https://img.shields.io/badge/starsec.io-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="starsec.io"></a>
  <a href="https://starsec.io/es/blog"><img src="https://img.shields.io/badge/art%C3%ADculos-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="articulos"></a>
  <a href="https://badge.starsec.io"><img src="https://img.shields.io/badge/credenciales-0A0A0A?style=for-the-badge&labelColor=0A0A0A" alt="credenciales"></a>
</p>

---

Rompo sistemas espaciales y después escribo la detección de lo que rompí.

Satélites, estaciones terrenas y el enlace entre los dos. Todo lo que corro pasa sobre
hardware propio, dentro de rangos que controlo, con el camino de radio conducido y
atenuado en el banco. Nada apunta a naves de terceros y nada radia al espectro
compartido.

## Hallazgos publicados

| | Qué es | Dónde |
|---|---|---|
| **CVE-2026-79954** | Rebaja de autenticación SDLS en una librería abierta de seguridad de vuelo. El uplink falla abierto en la capa que existe para protegerlo | [artículo](https://starsec.io/es/blog/cve-2026-79954-cryptolib-sdls-downgrade) |
| **CVE-2026-92167** | Filtración de memoria en el parser de telemetría de un control de misión. El downlink entrega memoria del segmento terreno. Corregida en 7.4.0 | [GHSA-g7jg-9chv-jq9j](https://github.com/advisories/GHSA-g7jg-9chv-jq9j) |

Dos publicadas. El resto está en divulgación coordinada y no se lista acá hasta que
salga su advisory.

Las dos se encontraron leyendo el fuente y el estándar, se certificaron offline contra
la librería real, y después se ejecutaron sobre un enlace de comunicación satelital
real entre una estación terrena y una plataforma propias.

## Lo que construyo

| | |
|---|---|
| **PWNSAT** | Una plataforma satelital vulnerable a propósito, su consola C3, y el catálogo de ataques que corre contra ella |
| **PWNCUBE** | Una placa clase CubeSat para trabajo práctico, que se usa en los trainings y en el ejercicio de auditoría virtual |
| **Space IDS** | El sensor que mira el enlace. Cada ataque del catálogo tiene su regla, etiquetada con su técnica de SPARTA |
| **Laboratorio AE-10** | Tres contenedores en la máquina del estudiante: FlatSat virtual, sensor y consola. [`starsec1/AE-10_ESP`](https://github.com/starsec1/AE-10_ESP) |

La regla es la misma en todo: un exploit sale con el control que lo cierra. Un catálogo
de ataques sin detecciones es un truco de salón.

## Artículos

<!-- feed:start -->

- [Cómo instalar NOS3, el simulador satelital abierto, y qué arranca cuando lo corrés](https://starsec.io/es/blog/install-nos3-satellite-simulator) <sub>oct 2026</sub>
- [Los cuatro segmentos de una misión espacial, y por qué el atacante va por tierra](https://starsec.io/es/blog/space-mission-segments-attack-surface) <sub>oct 2026</sub>
- [CVE-2026-79954: inyección de telecomandos por radio vía downgrade de autenticación SDLS en NASA CryptoLib](https://starsec.io/es/blog/cve-2026-79954-cryptolib-sdls-downgrade) <sub>sept 2026</sub>

<!-- feed:end -->

## Charlas

| | |
|---|---|
| **CODE BLUE 2026**, Tokio | Dos charlas y dos talleres prácticos en la villa satelital, 17 y 18 de noviembre |
| **DragonJar** | Seguridad satelital, en español |

## En otra parte

Formación en ciberseguridad aeroespacial en español e inglés en
**[starsec.io](https://starsec.io/es)**, con laboratorios que corren en tu propia máquina
y quedan tuyos. Cada ataque que enseña va con su mitad defensiva.

<sub>Todo el trabajo de radiofrecuencia es simulado, conducido o de recepción pasiva.</sub>
