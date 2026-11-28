---
title: Prebiotic Molecules in Space
tagline: Simulating how cosmic rays build, and break, the molecules that may lead to life in astrophysical ice.
year: 2026
role: Student researcher
status: Poster, Nov 2026
field: Astrochemistry · UFABC
stack: [Geant4, Geant4-DNA, Python, SPENVIS]
links:
  - label: Read the poster (PT)
    url: /research/poster-prebiotic-molecules.pdf
order: 3
brand:
  bg: '#07081A'
  fg: '#EEF0FF'
  muted: '#9096B8'
  accent: '#7C6CFF'
  font: archivo
  wordmark: Prebiotic Molecules in Space
  art: stars
---

*The formation, destruction and search for prebiotic molecules in space.* Pedro Aquino Silva and Prof. Marcelo Augusto Leigui de Oliveira, Center for Natural and Human Sciences (CCNH), Federal University of ABC. Presented at the XVI UFABC Scientific Initiation Meeting, Santo André, November 2026.

![A simulated proton crossing the ice, drawn by the Geant4 viewer](../../../assets/research/geant4-event.png)

*One real event from the molecular-cloud simulation. A 7.3 MeV proton crosses the ice (blue); the electrons it frees (red) ionize the water. Dots mark where the radicals NH₂· (cyan) and HCO· (yellow) and formamide (pink) formed: 200 molecules in this single event.*

## The question

Molecules like amino acids, sugars and nucleobases are central pieces in understanding the origin of life, and many of them may first form in space. When cosmic rays hit the ice that coats dust grains and icy moons, they set off chemistry that would not happen in gas. The process cuts both ways: the same particles that split water into reactive radicals, opening the way to complex organic molecules, also destroy the molecules already made.

I set out to:

- quantify, by simulation, how complex organic molecules form in astrophysical ice irradiated by energetic particles;
- turn that radiolytic yield into an absolute formation rate, using the particle flux of each environment;
- find out how much the composition of the ice, and not only the dose it receives, decides which molecules form.

## Two environments

- **An interstellar molecular cloud.** The ice mantle of a dust grain at 50 K, with H₂O, CO, CH₄ and NH₃.
- **The surface of Europa,** Jupiter's moon. Ice at 100 K, with H₂O and the CO₂ detected there.

## Method

Each environment is a 5 µm ice film hit head-on by protons. I simulated the energy deposition in Geant4 and coupled it to the Geant4-DNA chemistry module, which follows every species the radiation creates through three stages: physical, physico-chemical and chemical. Geant4-DNA only has low-energy cross sections for water, so the other ice components enter as reservoirs at fixed concentration.

The cosmic-ray spectrum came from ESA's SPENVIS. Protons are about 90% of the incoming particles, so I simulated protons only. Each configuration ran 1,000 events in ten independent batches.

## Results

**Molecular cloud.** Normalized by the local interstellar spectrum, the ice receives 9.7×10⁷ eV per cm³ per second. Half of that energy comes from protons below 51 MeV; GeV protons, though abundant, contribute little. All three predicted organic molecules form, and formamide stands out by almost two orders of magnitude. The ranking does not come from the rate constants, which are equal for the three reactions by construction, but from how available each recombination partner is.

| Species | G (molecules / 100 eV) |
|---|---|
| CH₃· | 0.0225 ± 1.2% |
| NH₂· | 3.5804 ± 0.1% |
| HCO· | 1.0858 ± 0.2% |
| HCONH₂ (formamide) | 0.6202 ± 0.2% |
| H₂CO (formaldehyde) | 0.0150 ± 1.5% |
| HCOOH (formic acid) | 0.0008 ± 6.8% |

**Europa.** Here the attacker is not OH·: CO₂ captures the solvated electron and forms the radical anion CO₂·⁻, which recombines into oxalate and formate. Oxalate grows 45% when CO₂ increases while formate drops 8%, so their ratio measures the local carbon concentration. The H₂O₂ yield rises from 0.7533 in pure water ice to 1.1751 and 1.3690, in the direction and with the concentration dependence measured in the lab by Mamo et al. (2025), though below the roughly sixfold factor they report.

| Species | CO₂ 0.036% (leading hemisphere) | CO₂ 2.5% (chaos terrain) |
|---|---|---|
| C₂O₄²⁻ (oxalate) | 0.3709 ± 0.3% | 0.5378 ± 0.3% |
| HCOO⁻ (formate) | 0.2073 ± 0.4% | 0.1908 ± 0.4% |
| Oxalate / formate | 1.79 | 2.82 |
| H₂O₂ (net) | 1.1751 | 1.3690 |

Converted into absolute rates, this means 1.9×10¹³ formamide molecules per cm³ per year in the molecular cloud, and up to 1.4×10²⁰ oxalate molecules per cm³ per year on Europa, where the ice reaches radiolytic equilibrium within a few years.

## What I concluded

- Molecule formation in ice is limited not by how many precursors there are, but by the chance that they meet.
- The oxalate/formate ratio grows from 1.79 to 2.82 between Europa's leading hemisphere and its chaos terrain: a prediction that observations can test.
- The six orders of magnitude between the two environments come from their radiation fields, not from different chemistry.

Next step: add the destruction channels.

---

Developed in UFABC's *Pesquisando Desde o Primeiro Dia* program ("Research from Day One"), PROPES call 06/2025, as a volunteer.
