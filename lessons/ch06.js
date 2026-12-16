/* Chapter 6 Gravitation: full notes by Cikgu Suhaili (from STPM_2027_GRAVITATION_TEACHERS_VERSION.pptx). */
(function () {
  'use strict';
  const { card, fr, sq, eq, key, def, red, note, tip, ul, steps, fig, two, example, exercises, sim, svg, L, T, P, dot, axes, C, table, sec, h4, pq } = window.PhysiQLessons.H;
  const stpm = (t, q, s) => card(t, q, s).replace('class="ls-ex"', 'class="ls-ex ls-stpm"');
  const G = '6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>';

  const F = {};
  F.pair = () => svg(340, 110, dot(70, 55, 22, '#6A9BE0') + dot(260, 55, 30, '#6A9BE0') + T(70, 60, 'm₁', { b: 1, c: '#fff' }) + T(260, 60, 'm₂', { b: 1, c: '#fff' }) +
    L(92, 55, 150, 55, 'r', 'e', { w: 2.6 }) + L(230, 55, 172, 55, 'r', 'e', { w: 2.6 }) + T(120, 46, 'F₁₂', { fs: 12, it: 1 }) + T(200, 46, 'F₂₁', { fs: 12, it: 1 }) +
    L(70, 98, 260, 98, 'k', 'b', { w: 1.4 }) + T(165, 94, 'r', { it: 1, b: 1 }));
  F.abc = () => svg(360, 120, dot(60, 50, 20, '#3F6AE8') + dot(150, 50, 7, '#3F6AE8') + dot(280, 50, 30, '#3F6AE8') + T(60, 54, 'A', { b: 1, c: '#fff' }) + T(280, 54, 'B', { b: 1, c: '#fff' }) + T(150, 30, 'C', { b: 1 }) +
    T(60, 20, '0.2 kg', { fs: 12 }) + T(150, 18, '0.05 kg', { fs: 12 }) + T(280, 14, '0.3 kg', { fs: 12 }) + L(146, 50, 110, 50, 'r', 'e', { w: 2.4 }) + L(154, 50, 196, 50, 'r', 'e', { w: 2.4 }) +
    L(60, 100, 150, 100, 'k', 'b', { w: 1.2 }) + L(150, 100, 280, 100, 'k', 'b', { w: 1.2 }) + T(105, 96, 'r₁ = 0.10 m', { fs: 11 }) + T(215, 96, 'r₂ = 0.05 m', { fs: 11 }));
  F.gr = () => svg(320, 200, axes(40, 170, 270, 150, 'r', 'g', { noO: 0 }) + P('M40,170 L110,50', 'v', { w: 2.6 }) + P('M110,50 C140,95 180,135 300,158', 'r', { w: 2.6 }) +
    L(110, 50, 110, 170, 's', '', { d: '3 3', w: 1 }) + L(40, 50, 110, 50, 's', '', { d: '3 3', w: 1 }) + T(110, 186, 'R', { it: 1 }) + T(34, 54, 'GM/R²', { fs: 11, a: 'end' }) +
    T(64, 100, 'g ∝ r', { fs: 12, c: C.v, b: 1, a: 'end' }) + T(200, 120, 'g = GM/r²', { fs: 12, c: C.r, b: 1 }) + T(196, 136, '(g ∝ 1/r²)', { fs: 11, c: C.r }));
  F.vr = () => svg(320, 200, L(40, 30, 300, 30, 'k', 'e', { w: 1.6 }) + L(40, 195, 40, 15, 'k', 'e', { w: 1.6 }) + T(306, 34, 'r', { it: 1, a: 'start' }) + T(46, 14, 'V', { it: 1, a: 'start' }) +
    P('M90,175 C110,90 160,55 300,40', 'r', { w: 2.6 }) + L(90, 30, 90, 175, 's', '', { d: '3 3', w: 1 }) + T(90, 22, 'R', { it: 1 }) + L(40, 175, 90, 175, 's', '', { d: '3 3', w: 1 }) + T(34, 179, '−GM/R', { fs: 11, a: 'end' }) +
    T(200, 80, 'V = −GM/r', { fs: 12, c: C.r, b: 1 }) + T(200, 98, 'negative; rises to 0 as r → ∞', { fs: 11, c: C.sub }));
  F.orbit = () => svg(240, 200, `<circle cx="110" cy="100" r="40" fill="#6A9BE0"/><circle cx="110" cy="100" r="85" fill="none" stroke="${C.r}" stroke-dasharray="5 4"/>` + T(110, 104, 'Earth', { fs: 12, c: '#fff', b: 1 }) +
    dot(195, 100, 7, '#E7B54A') + L(110, 100, 188, 100, 'k', '', { w: 1.2 }) + T(150, 94, 'r', { it: 1 }) + L(195, 100, 160, 100, 'v', 'e', { w: 2.4 }) + T(178, 118, 'F', { it: 1, c: C.v, b: 1 }) + L(195, 100, 195, 50, 'r', 'e', { w: 2.4 }) + T(203, 60, 'v', { it: 1, c: C.r, b: 1, a: 'start' }));
  F.three = () => svg(260, 200, L(50, 170, 230, 170, 'k', 'e', { w: 1.2 }) + L(50, 180, 50, 20, 'k', 'e', { w: 1.2 }) + T(236, 174, 'x', { it: 1, a: 'start' }) + T(50, 14, 'y', { it: 1 }) +
    dot(50, 170, 7, '#E33') + dot(170, 170, 10, '#2244DD') + dot(50, 50, 10, '#2244DD') + T(50, 192, 'm₁ = 1 kg (0, 0)', { fs: 11, a: 'start' }) + T(170, 158, 'm₂ = 2 kg (3 m, 0)', { fs: 11 }) + T(64, 46, 'm₃ = 2 kg (0, 4 m)', { fs: 11, a: 'start' }) +
    L(50, 50, 170, 170, 's', '', { d: '3 3', w: 1 }) + T(118, 104, '5 m', { fs: 11, a: 'start' }));

  const S = `
${sec('6-1', '6.1 Newton’s law of universal gravitation', `
${def('Newton’s law of universal gravitation', `Every particle in the universe attracts every other particle with a force that is ${red('directly proportional to the product of their masses')} and ${red('inversely proportional to the square of the distance between their centres')}. The force acts along the line joining the two particles.`)}
${two(key(`<i>F</i> = ${fr('<i>Gm</i><sub>1</sub><i>m</i><sub>2</sub>', '<i>r</i><sup>2</sup>')}`, `<i>G</i> = universal gravitational constant = ${G}`), fig(F.pair()))}
${ul([`<i>F</i><sub>12</sub> = force on object 1 by object 2; <i>F</i><sub>21</sub> = force on object 2 by object 1; |<i>F</i><sub>12</sub>| = |<i>F</i><sub>21</sub>| (an action–reaction pair), even when the masses are different.`, `The gravitational force is always <b>attractive</b> and is a <b>conservative</b> force.`, `The weight of an object on Earth is the gravitational force between the object and the Earth.`, `The gravitational force between the Earth and the Sun provides the centripetal force for the Earth’s orbit.`])}
${example('6.1.1', `Calculate the gravitational force between two bodies of mass 3.0 kg and 2.0 kg whose centres are 50 cm apart.`,
  eq(`<i>F</i> = ${fr('(6.67 × 10<sup>−11</sup>)(3.0)(2.0)', '(0.50)<sup>2</sup>')} = <b>1.60 × 10<sup>−9</sup> N</b>`))}
${example('6.1.2', `Two objects attract each other with a force of 2.5 × 10<sup>−10</sup> N when they are 0.25 m apart. Their total mass is 4.0 kg. Find their individual masses.`,
  steps([`<i>m</i><sub>1</sub><i>m</i><sub>2</sub> = ${fr('<i>Fr</i><sup>2</sup>', '<i>G</i>')} = ${fr('(2.5 × 10<sup>−10</sup>)(0.25)<sup>2</sup>', '6.67 × 10<sup>−11</sup>')} = 0.234; and <i>m</i><sub>1</sub> + <i>m</i><sub>2</sub> = 4.0`, `<i>m</i><sub>1</sub>(4.0 − <i>m</i><sub>1</sub>) = 0.234 ⇒ <i>m</i><sub>1</sub><sup>2</sup> − 4.0<i>m</i><sub>1</sub> + 0.234 = 0`, `<b><i>m</i><sub>1</sub> = 3.9 kg, <i>m</i><sub>2</sub> = 0.1 kg</b>`]))}
${example('6.1.3', `Particles A (0.2 kg) and B (0.3 kg) are 0.15 m apart. A third particle C (0.050 kg) is placed between them on the line joining them. Calculate (a) the gravitational force on C if it is 0.05 m from B, (b) the point on the line where there is no resultant gravitational force on C.`,
  steps([`(a) <i>F</i><sub>CA</sub> = <i>G</i>${fr('(0.05)(0.2)', '(0.10)<sup>2</sup>')} = 6.7 × 10<sup>−11</sup> N; <i>F</i><sub>CB</sub> = <i>G</i>${fr('(0.05)(0.3)', '(0.05)<sup>2</sup>')} = 40.0 × 10<sup>−11</sup> N`, `Net force = <i>F</i><sub>CB</sub> − <i>F</i><sub>CA</sub> = <b>33.3 × 10<sup>−11</sup> N towards B</b>`, `(b) Let C be <i>x</i> from A: <i>G</i>${fr('<i>m</i><sub>C</sub><i>m</i><sub>A</sub>', '<i>x</i><sup>2</sup>')} = <i>G</i>${fr('<i>m</i><sub>C</sub><i>m</i><sub>B</sub>', '(0.15 − <i>x</i>)<sup>2</sup>')} ⇒ ${fr('0.15 − <i>x</i>', '<i>x</i>')} = ${sq(fr('0.3', '0.2'))}`, `<b><i>x</i> = 0.067 m from A</b>`]), fig(F.abc()))}
${exercises('Exercises: Newton’s law of gravitation', [
  { q: `One small ball has mass 0.00150 kg and another 0.870 kg. Their centres are 0.100 m apart. Find the gravitational force each exerts on the other.`, a: `8.70 × 10<sup>−12</sup> N` },
  { q: `Three particles lie on a straight line, far from other objects: A (363 kg), B (517 kg) 0.500 m to the right of A, and C (154 kg) 0.250 m to the right of B. Find the net gravitational force on (a) A, (b) B, (c) C.`, a: `(a) 5.67 × 10<sup>−5</sup> N to the right &nbsp; (b) 3.49 × 10<sup>−5</sup> N to the right &nbsp; (c) 9.16 × 10<sup>−5</sup> N to the left` },
  { q: `The mass of the Earth is 6.0 × 10<sup>24</sup> kg and of the Moon 7.4 × 10<sup>22</sup> kg. Their centres are 3.8 × 10<sup>8</sup> m apart. Find the point on the line between them where the net gravitational force is zero.`, a: `3.42 × 10<sup>8</sup> m from the centre of the Earth` }])}
`)}

${sec('6-2', '6.2 Gravitational field', `
${def('Gravitational field', `is a ${red('region in which an object with mass experiences a force')}.`)}
${def('Gravitational field strength, <i>g</i>', `is the ${red('gravitational force per unit mass')} acting on a small mass (test mass) placed at that point in the field.`)}
${two(key(`<i>g</i> = ${fr('<i>F</i>', '<i>m</i>')} = ${fr('<i>GM</i>', '<i>r</i><sup>2</sup>')}`), ul([`Unit: N kg<sup>−1</sup> (equivalent to m s<sup>−2</sup>).`, `<i>g</i> is a vector, directed towards the centre of the mass <i>M</i>.`, `<i>g</i> is also the <b>acceleration due to gravity</b>.`]))}
${steps([`Gravitational force on mass <i>m</i> at distance <i>r</i> from a planet of mass <i>M</i>: <i>F</i> = ${fr('<i>GMm</i>', '<i>r</i><sup>2</sup>')} <span class="ls-tag">(1)</span>`, `If released, it falls towards the planet with acceleration <i>a</i><sub>g</sub>: <i>F</i> = <i>ma</i><sub>g</sub> <span class="ls-tag">(2)</span>`, `(1) = (2): <i>a</i><sub>g</sub> = ${fr('<i>GM</i>', '<i>r</i><sup>2</sup>')}. At the Earth’s surface (<i>r</i> = <i>R</i><sub>E</sub>): <b><i>g</i> = ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub><sup>2</sup>')}</b>`, `Equivalently, weight <i>mg</i> = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>R</i><sub>E</sub><sup>2</sup>')}, so <i>GM</i><sub>E</sub> = <i>gR</i><sub>E</sub><sup>2</sup>`])}
${example('6.2.1', `Taking the distance from a baseball to the centre of the Earth as the Earth’s radius, 6.38 × 10<sup>6</sup> m, find the mass of the Earth. (<i>g</i> = 9.81 m s<sup>−2</sup>)`,
  eq(`<i>M</i><sub>E</sub> = ${fr('<i>gR</i><sub>E</sub><sup>2</sup>', '<i>G</i>')} = ${fr('(9.81)(6.38 × 10<sup>6</sup>)<sup>2</sup>', '6.67 × 10<sup>−11</sup>')} = <b>5.99 × 10<sup>24</sup> kg</b>`))}
${example('6.2.2', `On a distant planet the acceleration due to gravity is 5.00 m s<sup>−2</sup> and the radius is about 4560 km. Estimate the mass of the planet.`,
  eq(`<i>M</i> = ${fr('<i>gr</i><sup>2</sup>', '<i>G</i>')} = ${fr('(5.00)(4.56 × 10<sup>6</sup>)<sup>2</sup>', '6.67 × 10<sup>−11</sup>')} = <b>1.56 × 10<sup>24</sup> kg</b>`))}
${example('6.2.3', `The Earth is a uniform sphere of radius 6.4 × 10<sup>6</sup> m and mean density 5500 kg m<sup>−3</sup>. Calculate the acceleration due to gravity at its surface.`,
  steps([`<i>M</i> = ρ(${fr('4', '3')}π<i>R</i><sup>3</sup>), so <i>g</i> = ${fr('<i>GM</i>', '<i>R</i><sup>2</sup>')} = ${fr('4', '3')}π<i>G</i>ρ<i>R</i>`, `<i>g</i> = ${fr('4', '3')}π(6.67 × 10<sup>−11</sup>)(5500)(6.4 × 10<sup>6</sup>) = <b>9.83 m s<sup>−2</sup></b>`]))}
${example('6.2.4', `An object weighs 100 N on the Earth’s surface. What does it weigh on the Moon’s surface? (<i>r</i><sub>m</sub> = 0.25<i>r</i><sub>E</sub>, <i>M</i><sub>m</sub> = 0.01<i>M</i><sub>E</sub>)`,
  steps([`<i>W</i><sub>E</sub> = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i><sub>E</sub><sup>2</sup>')} = 100 N`, `<i>W</i><sub>m</sub> = ${fr('<i>G</i>(0.01<i>M</i><sub>E</sub>)<i>m</i>', '(0.25<i>r</i><sub>E</sub>)<sup>2</sup>')} = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i><sub>E</sub><sup>2</sup>')}(${fr('0.01', '(0.25)<sup>2</sup>')}) = 100 × 0.16 = <b>16 N</b>`]))}
${exercises('Exercises: field strength', [
  { q: `The mass of the Earth is about 81 times the mass of the Moon and its radius is four times the Moon’s. Find the acceleration due to gravity on the Moon. (<i>g</i><sub>E</sub> = 9.81 m s<sup>−2</sup>)`, a: `1.94 m s<sup>−2</sup>` },
  { q: `A planet has 1.5 times the radius of the Earth but the same mass. What is the acceleration due to gravity at its surface?`, a: `4.36 m s<sup>−2</sup>` }])}

${h4('Variation of g with distance from the centre of the Earth')}
${two(steps([`<b>On the surface</b> (<i>r</i> = <i>R</i><sub>E</sub>): <i>g</i> = ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub><sup>2</sup>')}, constant if the Earth’s radius is uniform.`, `<b>Above the surface</b> (<i>r</i> &gt; <i>R</i><sub>E</sub>, <i>r</i> = <i>R</i><sub>E</sub> + <i>h</i>): <i>g</i> = ${fr('<i>GM</i>', '<i>r</i><sup>2</sup>')}, so <b><i>g</i> ∝ ${fr('1', '<i>r</i><sup>2</sup>')}</b>; <i>g</i> → 0 as <i>r</i> → ∞.`, `<b>Below the surface</b> (<i>r</i> &lt; <i>R</i><sub>E</sub>), uniform density: only the mass inside radius <i>r</i> counts, <i>M</i> = ρ(${fr('4', '3')}π<i>r</i><sup>3</sup>), so <i>g</i> = <i>G</i>ρ(${fr('4', '3')}π<i>r</i>): <b><i>g</i> ∝ <i>r</i></b>. <i>g</i> decreases linearly with depth.`]), fig(F.gr()))}
${example('6.2.5', `The Earth is a uniform sphere of radius 6.4 × 10<sup>6</sup> m and mass 6.0 × 10<sup>24</sup> kg. Calculate <i>g</i> (i) at the surface, (ii) at a height of 0.5 times its radius above the surface.`,
  steps([`(i) <i>g</i> = ${fr('(6.67 × 10<sup>−11</sup>)(6.0 × 10<sup>24</sup>)', '(6.4 × 10<sup>6</sup>)<sup>2</sup>')} = <b>9.8 N kg<sup>−1</sup></b>`, `(ii) <i>r</i><sub>1</sub> = <i>r</i> + 0.5<i>r</i> = 1.5<i>r</i>; ${fr('<i>g</i><sub>1</sub>', '<i>g</i>')} = (${fr('<i>r</i>', '1.5<i>r</i>')})<sup>2</sup> = 0.444 ⇒ <i>g</i><sub>1</sub> = 0.444 × 9.8 = <b>4.35 N kg<sup>−1</sup></b>`]))}
${h4('Variation of g with latitude')}
${ul([`The Earth spins with angular velocity ω = ${fr('2π', '<i>T</i>')} = 7.27 × 10<sup>−5</sup> rad s<sup>−1</sup> (<i>T</i> = 24 h).`, `A body at latitude λ moves in a circle of radius <i>R</i> cos λ, so part of the gravitational pull provides the centripetal force: <i>g</i><sub>eff</sub> = ${fr('<i>GM</i>', '<i>R</i><sup>2</sup>')} − ω<sup>2</sup><i>R</i> cos<sup>2</sup> λ.`, `At the <b>equator</b> (λ = 0°) <i>g</i> is a minimum; at the <b>poles</b> (λ = 90°, cos λ = 0) <i>g</i> is a maximum.`, `The Earth is also slightly flattened (its radius is larger at the equator), which makes <i>g</i> larger at the poles as well.`])}
${note('STPM: calculations of the variation with latitude are limited to the equator and the poles.')}
${card('Example · g at the equator and at the poles', `Given <i>R</i> = 6.37 × 10<sup>6</sup> m, ω = 7.27 × 10<sup>−5</sup> rad s<sup>−1</sup> and ${fr('<i>GM</i>', '<i>R</i><sup>2</sup>')} = 9.83 N kg<sup>−1</sup>, find <i>g</i> at the poles and at the equator.`,
  steps([`ω<sup>2</sup><i>R</i> = (7.27 × 10<sup>−5</sup>)<sup>2</sup>(6.37 × 10<sup>6</sup>) = 0.0337 m s<sup>−2</sup>`, `Poles: <b><i>g</i> = 9.83 N kg<sup>−1</sup></b>; equator: <b><i>g</i> = 9.83 − 0.034 = 9.80 N kg<sup>−1</sup></b> (a difference of about 0.3%)`]))}
`)}

${sec('6-3', '6.3 Gravitational potential', `
${def('Gravitational potential energy, <i>U</i>', `of a mass <i>m</i> at a point is the ${red('work done by an external force in bringing the mass from infinity to that point')}.`)}
${two(steps([`Bringing <i>m</i> from infinity to <i>r</i>, the external force balances gravity: <i>W</i> = ∫<sub>∞</sub><sup><i>r</i></sup> ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i><sup>2</sup>')} d<i>r</i> (taken towards the Earth)`, `<i>W</i> = −${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i>')} = <i>U</i>`]) + key(`<i>U</i> = −${fr('<i>GMm</i>', '<i>r</i>')}`, 'Unit: J'), fig(F.vr()))}
${ul([`At the Earth’s surface, <i>U</i> = −${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>R</i><sub>E</sub>')}.`, `The <b>minus sign</b> shows that the potential energy at the surface is less than at infinity (where <i>U</i> = 0). A body at infinity would "fall" towards the Earth; a body on the Earth does not "fall" to infinity.`])}
${def('Gravitational potential, <i>V</i>', `at a point is the ${red('gravitational potential energy per unit mass')} of a small test mass placed at that point; equivalently, the work done per unit mass by an external force in bringing a small mass from infinity to that point.`)}
${key(`<i>V</i> = ${fr('<i>U</i>', '<i>m</i>')} = −${fr('<i>GM</i>', '<i>r</i>')}`, 'Unit: J kg<sup>−1</sup>')}
${h4('Variation of V with distance from the Earth')}
${ul([`For <i>r</i> ≥ <i>R</i><sub>E</sub>, <i>V</i> = −<i>GM</i>/<i>r</i>: always negative, and it increases (becomes less negative) as <i>r</i> increases, with <i>V</i> → 0 as <i>r</i> → ∞.`, `<i>V</i> is most negative at the surface: <i>V</i><sub>surface</sub> = −${fr('<i>GM</i>', '<i>R</i><sub>E</sub>')} = −<i>gR</i><sub>E</sub> ≈ −6.3 × 10<sup>7</sup> J kg<sup>−1</sup>.`, `<i>V</i> ∝ 1/<i>r</i> while <i>g</i> ∝ 1/<i>r</i><sup>2</sup>, so <i>V</i> falls off more slowly than <i>g</i>.`])}
${example('6.3.1', `Find the gravitational potential at the surface of the Earth, if the surface field strength is 9.8 N kg<sup>−1</sup> and the mean radius is 6400 km.`,
  eq(`<i>g</i> = ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub><sup>2</sup>')} ⇒ ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub>')} = <i>gR</i><sub>E</sub>; &nbsp; <i>V</i> = −<i>gR</i><sub>E</sub> = −9.8(6.4 × 10<sup>6</sup>) = <b>−6.3 × 10<sup>7</sup> J kg<sup>−1</sup></b>`))}
${example('6.3.2', `A 200 kg satellite orbits at an altitude of 2.00 × 10<sup>6</sup> m. Calculate its gravitational potential energy. (<i>M</i><sub>E</sub> = 6.0 × 10<sup>24</sup> kg, <i>R</i><sub>E</sub> = 6.4 × 10<sup>6</sup> m)`,
  steps([`<i>r</i> = <i>R</i><sub>E</sub> + <i>h</i> = 6.4 × 10<sup>6</sup> + 2.00 × 10<sup>6</sup> = 8.4 × 10<sup>6</sup> m`, `<i>U</i> = −${fr('(6.67 × 10<sup>−11</sup>)(6.0 × 10<sup>24</sup>)(200)', '8.4 × 10<sup>6</sup>')} = <b>−9.53 × 10<sup>9</sup> J</b>`]))}
${example('6.3.3', `Calculate the total gravitational potential energy of the system of three masses shown. (<i>G</i> = 6.7 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>)`,
  steps([`<i>U</i> = <i>U</i><sub>12</sub> + <i>U</i><sub>13</sub> + <i>U</i><sub>23</sub> = −${fr('<i>Gm</i><sub>1</sub><i>m</i><sub>2</sub>', '<i>r</i><sub>12</sub>')} − ${fr('<i>Gm</i><sub>1</sub><i>m</i><sub>3</sub>', '<i>r</i><sub>13</sub>')} − ${fr('<i>Gm</i><sub>2</sub><i>m</i><sub>3</sub>', '<i>r</i><sub>23</sub>')}`, `= −6.7 × 10<sup>−11</sup>[${fr('(1)(2)', '3')} + ${fr('(1)(2)', '4')} + ${fr('(2)(2)', '5')}] = <b>−1.3 × 10<sup>−10</sup> J</b>`]), fig(F.three()))}
${h4('Work done and the change in potential energy')}
${steps([`Work done (by an external force) to move <i>m</i> from <i>r</i><sub>1</sub> to <i>r</i><sub>2</sub> = change in gravitational potential energy: <i>W</i> = <i>U</i><sub>2</sub> − <i>U</i><sub>1</sub> = Δ<i>U</i>`, `<i>W</i> = −${fr('<i>GMm</i>', '<i>r</i><sub>2</sub>')} − (−${fr('<i>GMm</i>', '<i>r</i><sub>1</sub>')}) = <i>m</i>(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>)`])}
${key(`<i>W</i> = Δ<i>U</i> = <i>m</i>Δ<i>V</i>`)}
${example('6.3.4', `The potential energy of an object at A, a distance <i>R</i> from a planet, is −900 J. Calculate (a) the potential energy at B, a distance 3<i>R</i>, (b) Δ<i>U</i> from A to B, (c) Δ<i>U</i> from B to A, (d) the work done to move the object from A to B.`,
  steps([`(a) <i>U</i> ∝ ${fr('1', '<i>r</i>')}: ${fr('<i>U</i><sub>B</sub>', '<i>U</i><sub>A</sub>')} = ${fr('<i>R</i>', '3<i>R</i>')} ⇒ <i>U</i><sub>B</sub> = <b>−300 J</b>`, `(b) Δ<i>U</i><sub>AB</sub> = <i>U</i><sub>B</sub> − <i>U</i><sub>A</sub> = (−300) − (−900) = <b>600 J</b>`, `(c) Δ<i>U</i><sub>BA</sub> = <i>U</i><sub>A</sub> − <i>U</i><sub>B</sub> = <b>−600 J</b>`, `(d) <i>W</i><sub>AB</sub> = Δ<i>U</i><sub>AB</sub> = <b>600 J</b>`]))}
${example('6.3.5', `How much energy is needed to move a 1000 kg object from the Earth’s surface to an altitude of twice the Earth’s radius? (<i>M</i><sub>E</sub> = 6.0 × 10<sup>24</sup> kg, <i>R</i><sub>E</sub> = 6.4 × 10<sup>6</sup> m)`,
  steps([`Altitude 2<i>R</i><sub>E</sub> means <i>r</i> = 3<i>R</i><sub>E</sub> from the centre.`, `<i>W</i> = <i>m</i>(<i>V</i><sub>f</sub> − <i>V</i><sub>i</sub>) = <i>GMm</i>(${fr('1', '<i>R</i><sub>E</sub>')} − ${fr('1', '3<i>R</i><sub>E</sub>')}) = ${fr('2<i>GMm</i>', '3<i>R</i><sub>E</sub>')} = <b>4.17 × 10<sup>10</sup> J</b>`]))}
${h4('ΔU over small distances: U = mgh is a special case')}
${steps([`Move <i>m</i> from the surface (<i>r</i> = <i>R</i><sub>E</sub>) up a height <i>h</i>: Δ<i>U</i> = −${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>R</i><sub>E</sub> + <i>h</i>')} − (−${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>R</i><sub>E</sub>')})`, `= <i>GM</i><sub>E</sub><i>m</i>(${fr('1', '<i>R</i><sub>E</sub>')} − ${fr('1', '<i>R</i><sub>E</sub> + <i>h</i>')}) = <i>GM</i><sub>E</sub><i>m</i> ${fr('<i>h</i>', '<i>R</i><sub>E</sub>(<i>R</i><sub>E</sub> + <i>h</i>)')} = <i>GM</i><sub>E</sub><i>m</i> ${fr('<i>h</i>', '<i>R</i><sub>E</sub><sup>2</sup>(1 + <i>h</i>/<i>R</i><sub>E</sub>)')}`, `If <i>h</i> ≪ <i>R</i><sub>E</sub>, <i>h</i>/<i>R</i><sub>E</sub> ≈ 0: Δ<i>U</i> = ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub><sup>2</sup>')}<i>mh</i> = <b><i>mgh</i></b>, where <i>g</i> = ${fr('<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub><sup>2</sup>')}`])}
${h4('Relationship between g and V')}
${steps([`Move a 1 kg test mass a small distance d<i>r</i> away from <i>M</i>. The gain in potential equals the work done per unit mass against the field: d<i>V</i> = −<i>g</i> d<i>r</i>`])}
${key(`<i>g</i> = −${fr('d<i>V</i>', 'd<i>r</i>')}`, '<i>g</i> is the negative of the gradient of the <i>V</i>–<i>r</i> graph (the potential gradient). Units: J kg<sup>−1</sup> m<sup>−1</sup> = N kg<sup>−1</sup>.')}
${ul([`The minus sign shows that <i>g</i> acts in the direction of <b>decreasing</b> potential, i.e. towards <i>M</i>.`, `Check: <i>V</i> = −${fr('<i>GM</i>', '<i>r</i>')} ⇒ ${fr('d<i>V</i>', 'd<i>r</i>')} = ${fr('<i>GM</i>', '<i>r</i><sup>2</sup>')} ⇒ <i>g</i> = −${fr('<i>GM</i>', '<i>r</i><sup>2</sup>')}: magnitude <i>GM</i>/<i>r</i><sup>2</sup>, directed towards <i>M</i>.`, `Reading <i>g</i> from a <i>V</i>–<i>r</i> graph: <i>g</i> = −${fr('Δ<i>V</i>', 'Δ<i>r</i>')} = −${fr('8.5 × 10<sup>6</sup>', '1.0 × 10<sup>6</sup>')} = −8.5 N kg<sup>−1</sup>, i.e. 8.5 N kg<sup>−1</sup> towards the centre.`])}
`)}

${sec('6-4', '6.4 Satellite motion in a circular orbit', `
${def('Satellite', `is a body ${red('orbiting a larger mass under the influence of its gravitational force')}. Examples: the Moon (of the Earth), communication satellites, the Earth (of the Sun).`)}
${two(steps([`The gravitational attraction provides the centripetal force: <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>`, `${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i><sup>2</sup>')} = ${fr('<i>mv</i><sup>2</sup>', '<i>r</i>')}`]) + key(`Orbital speed, <i>v</i> = ${sq(fr('<i>GM</i><sub>E</sub>', '<i>r</i>'))}`), fig(F.orbit()))}
${ul([`Orbital speed is the speed needed to stay in an orbit of fixed radius.`, `It is <b>independent of the mass</b> of the satellite: a heavy satellite and a light one in the same orbit have the same speed.`])}
${steps([`Period: <i>T</i> = ${fr('2π<i>r</i>', '<i>v</i>')}. Substitute <i>v</i> = ${sq(fr('<i>GM</i><sub>E</sub>', '<i>r</i>'))}:`, `<i>T</i> = ${fr('2π<i>r</i><sup>3/2</sup>', sq('<i>GM</i><sub>E</sub>'))} ⇒ <b><i>T</i><sup>2</sup> = ${fr('4π<sup>2</sup><i>r</i><sup>3</sup>', '<i>GM</i><sub>E</sub>')}</b>`, `Since <i>G</i> and <i>M</i><sub>E</sub> are constant, <b><i>T</i><sup>2</sup> ∝ <i>r</i><sup>3</sup></b> (Kepler’s third law).`])}
${h4('Geosynchronous satellites')}
${ul([`"Geosynchronous" means synchronised with the Earth’s rotation.`, `A <b>geosynchronous orbit</b> has the same rotational period (24 h) and direction as the rotation of the Earth.`, `A geosynchronous satellite whose orbit lies over the equator is a <b>geostationary satellite</b>: it stays above the same point on the Earth, so it is used for communication.`])}
${sim('orbit', 'Satellite orbits: speed, period and escape', 'Choose the orbit radius and launch speed. At exactly √(GM/r) the orbit is a circle; slower gives an ellipse that dips towards the Earth; at √2 times the circular speed the satellite escapes.')}
${example('6.4.1', `A communication satellite orbits the Earth with a period of 24 hours. Find its height above the Earth’s surface. (<i>R</i><sub>E</sub> = 6.4 × 10<sup>6</sup> m, <i>M</i><sub>E</sub> = 6.0 × 10<sup>24</sup> kg, <i>G</i> = ${G})`,
  steps([`<i>T</i> = 24 × 60 × 60 = 86 400 s`, `<i>r</i> = ${'('}${fr('<i>GM</i><sub>E</sub><i>T</i><sup>2</sup>', '4π<sup>2</sup>')})<sup>1/3</sup> = 4.23 × 10<sup>7</sup> m`, `<i>h</i> = 4.23 × 10<sup>7</sup> − 6.4 × 10<sup>6</sup> = <b>3.59 × 10<sup>7</sup> m</b>`]))}
${example('6.4.2', `The Moon takes 27.3 days to orbit the Earth. Calculate its average distance from the Earth. (<i>g</i> = 9.81 N kg<sup>−1</sup>, <i>R</i><sub>E</sub> = 6400 km)`,
  steps([`<i>GM</i><sub>E</sub> = <i>gR</i><sub>E</sub><sup>2</sup>; <i>T</i> = 27.3 × 24 × 3600 = 2.36 × 10<sup>6</sup> s`, `<i>r</i><sup>3</sup> = ${fr('<i>gR</i><sub>E</sub><sup>2</sup><i>T</i><sup>2</sup>', '4π<sup>2</sup>')} ⇒ <b><i>r</i> = 3.8 × 10<sup>8</sup> m</b>`]))}
${example('6.4.3', `A satellite orbits 596 km above the Earth’s surface. Find (a) its speed, (b) its period, (c) its speed and period if it moves to an orbit 400 km above the surface. (<i>R</i><sub>E</sub> = 6.38 × 10<sup>6</sup> m, <i>M</i><sub>E</sub> = 5.98 × 10<sup>24</sup> kg)`,
  steps([`(a) <i>r</i> = 6.38 × 10<sup>6</sup> + 596 × 10<sup>3</sup> = 6.98 × 10<sup>6</sup> m; <i>v</i> = ${sq(fr('<i>GM</i>', '<i>r</i>'))} = <b>7.56 × 10<sup>3</sup> m s<sup>−1</sup></b>`, `(b) <i>T</i> = ${fr('2π<i>r</i>', '<i>v</i>')} = <b>5.80 × 10<sup>3</sup> s</b> (1.61 h)`, `(c) <i>v</i><sup>2</sup><i>r</i> = <i>GM</i> = constant ⇒ <i>v</i><sub>1</sub><sup>2</sup><i>r</i><sub>1</sub> = <i>v</i><sub>2</sub><sup>2</sup><i>r</i><sub>2</sub>, with <i>r</i><sub>2</sub> = 6.78 × 10<sup>6</sup> m`, `(7.56 × 10<sup>3</sup>)<sup>2</sup>(6.98 × 10<sup>6</sup>) = <i>v</i><sub>2</sub><sup>2</sup>(6.78 × 10<sup>6</sup>) ⇒ <b><i>v</i><sub>2</sub> = 7.67 × 10<sup>3</sup> m s<sup>−1</sup></b>; <i>T</i><sub>2</sub> = ${fr('2π<i>r</i><sub>2</sub>', '<i>v</i><sub>2</sub>')} = <b>5554 s (1.54 h)</b>`]))}
${h4('Real satellites above Malaysia')}
${ul([`<b>International Space Station (ISS):</b> a low orbit about 400 km up. It moves at almost 8 km s<sup>−1</sup> and goes round the Earth in about 93 minutes, about 15 times a day.`, `<b>GPS satellites:</b> about 20 200 km up, period 12 hours. The phone in your pocket uses signals from several of them to find your position.`, `<b>Geostationary satellites</b> (e.g. the MEASAT satellites used for satellite TV in Malaysia): a geosynchronous orbit about 35 800 km above the <b>equator</b>, moving west to east. They stay above the same point on the Earth, so a satellite dish can be fixed pointing at one spot in the sky.`, `The higher the orbit, the <b>slower</b> the satellite and the <b>longer</b> its period: <i>v</i> = √(<i>GM</i>/<i>r</i>) and <i>T</i><sup>2</sup> ∝ <i>r</i><sup>3</sup>.`])}
${sim('satlife', 'The ISS, GPS and a geostationary satellite, drawn to scale', 'A view looking down on the North Pole, with the orbits drawn to the correct scale. Speed up time and watch: the ISS races round, a GPS satellite goes round twice a day, and the geostationary satellite stays above Malaysia as the Earth turns.')}
${example('6.4.7', `The International Space Station orbits 400 km above the Earth's surface. Find (a) its orbital speed, (b) its period in minutes, (c) the number of orbits it makes in one day. (<i>R</i><sub>E</sub> = 6.4 × 10<sup>6</sup> m, <i>M</i><sub>E</sub> = 6.0 × 10<sup>24</sup> kg, <i>G</i> = 6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>)`,
  steps([`<i>r</i> = 6.4 × 10<sup>6</sup> + 0.4 × 10<sup>6</sup> = 6.8 × 10<sup>6</sup> m`, `(a) <i>v</i> = ${sq(fr('<i>GM</i><sub>E</sub>', '<i>r</i>'))} = ${sq(fr('(6.67 × 10<sup>−11</sup>)(6.0 × 10<sup>24</sup>)', '6.8 × 10<sup>6</sup>'))} = <b>7.67 × 10<sup>3</sup> m s<sup>−1</sup></b>`, `(b) <i>T</i> = ${fr('2π<i>r</i>', '<i>v</i>')} = ${fr('2π(6.8 × 10<sup>6</sup>)', '7.67 × 10<sup>3</sup>')} = 5.57 × 10<sup>3</sup> s = <b>92.8 min</b>`, `(c) ${fr('24 × 60', '92.8')} = <b>15.5 orbits a day</b>`]))}
${exercises('Exercises: orbits', [
  { q: `The Earth orbits the Sun (mass 2 × 10<sup>30</sup> kg) once a year. Find the distance of the Earth from the Sun.`, a: `1.50 × 10<sup>11</sup> m` },
  { q: `A satellite 36 000 km above the Earth’s surface orbits once in 24 h. Calculate the mass of the Earth.`, a: `6.02 × 10<sup>24</sup> kg` },
  { q: `Satellites A and B are in different circular orbits about the Earth. A’s orbital speed is twice B’s. Find <i>T</i><sub>A</sub>/<i>T</i><sub>B</sub>.`, a: `0.125 (<i>r</i> = <i>GM</i>/<i>v</i><sup>2</sup> and <i>T</i> = 2π<i>r</i>/<i>v</i> = 2π<i>GM</i>/<i>v</i><sup>3</sup>, so <i>T</i> ∝ 1/<i>v</i><sup>3</sup>)` },
  { q: `A satellite orbits an unknown planet at 1.70 × 10<sup>4</sup> m s<sup>−1</sup> with radius 5.25 × 10<sup>6</sup> m. A second satellite orbits the same planet with radius 8.60 × 10<sup>6</sup> m. Find its orbital speed.`, a: `1.33 × 10<sup>4</sup> m s<sup>−1</sup>` }])}
${h4('Energies of a satellite')}
${steps([`Centripetal force = gravitational force: ${fr('<i>mv</i><sup>2</sup>', '<i>r</i>')} = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i><sup>2</sup>')} ⇒ <i>mv</i><sup>2</sup> = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i>')}`, `K.E. = ½<i>mv</i><sup>2</sup> = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '2<i>r</i>')}; &nbsp; P.E. = −${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i>')}`, `Total energy = K.E. + P.E. = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '2<i>r</i>')} − ${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i>')}`])}
${key(`K.E. = ${fr('<i>GMm</i>', '2<i>r</i>')} &nbsp;&nbsp; P.E. = −${fr('<i>GMm</i>', '<i>r</i>')} &nbsp;&nbsp; <i>E</i> = −${fr('<i>GMm</i>', '2<i>r</i>')}`, 'The total energy is negative: the satellite is bound to the Earth.')}
${example('6.4.4', `An astronaut puts a bowling ball of mass 7.20 kg into a circular orbit 350 km above the Earth. Find (a) its K.E., (b) its P.E., (c) its total mechanical energy. (<i>R</i><sub>E</sub> = 6.4 × 10<sup>6</sup> m, <i>M</i><sub>E</sub> = 6 × 10<sup>24</sup> kg)`,
  steps([`<i>r</i> = 6.4 × 10<sup>6</sup> + 0.35 × 10<sup>6</sup> = 6.75 × 10<sup>6</sup> m`, `(a) K.E. = ${fr('<i>GM</i><sub>E</sub><i>m</i>', '2<i>r</i>')} = <b>2.13 × 10<sup>8</sup> J</b>`, `(b) P.E. = −${fr('<i>GM</i><sub>E</sub><i>m</i>', '<i>r</i>')} = <b>−4.27 × 10<sup>8</sup> J</b>`, `(c) <i>E</i> = K.E. + P.E. = <b>−2.13 × 10<sup>8</sup> J</b>`]))}
${h4('Weightlessness')}
${ul([`We judge our weight from the upward push of the floor (the reading on a scale): this is the <b>apparent weight</b>, <i>R</i>. The <b>actual weight</b> is the gravitational force, <i>W</i> = <i>mg</i>.`, `If our feet are completely unsupported (<i>R</i> = 0) we experience <b>weightlessness</b>.`])}
${table(['Lift', 'Newton’s second law', 'Apparent weight'], [['at rest or uniform velocity', '<i>R</i> = <i>mg</i>', 'apparent weight = actual weight'], ['accelerating downward', '<i>ma</i> = <i>mg</i> − <i>R</i>', '<i>R</i> = <i>m</i>(<i>g</i> − <i>a</i>): less; <i>R</i> = 0 when <i>a</i> = <i>g</i> (free fall)'], ['accelerating upward', '<i>ma</i> = <i>R</i> − <i>mg</i>', '<i>R</i> = <i>m</i>(<i>g</i> + <i>a</i>): more']])}
${ul([`An astronaut in an orbiting spacecraft moves with constant speed round the orbit. The only force on him is gravity, which provides the centripetal force: <i>F</i><sub>c</sub> = <i>F</i>, so his acceleration <i>a</i> = <i>g</i>′, the acceleration due to gravity at that height.`, `He and the spacecraft fall freely together, so the walls exert no force on him (<i>R</i> = 0). He experiences <b>apparent weightlessness</b> and floats about in the spacecraft. Gravity has not disappeared.`])}
${example('6.4.5', `A boy of mass 70 kg is in a lift moving upward with acceleration 2 m s<sup>−2</sup>. What is his apparent weight?`,
  eq(`<i>ma</i> = <i>R</i> − <i>mg</i> ⇒ <i>R</i> = <i>m</i>(<i>g</i> + <i>a</i>) = 70(9.81 + 2) = <b>826.7 N</b> (he feels heavier)`))}
${example('6.4.6', `A 70 kg boy weighs himself in a lift descending with acceleration <i>a</i>. His apparent weight is only 600 N. Find <i>a</i>.`,
  eq(`<i>ma</i> = <i>mg</i> − <i>R</i> ⇒ <i>a</i> = ${fr('<i>mg</i> − <i>R</i>', '<i>m</i>')} = ${fr('70(9.81) − 600', '70')} = <b>1.23 m s<sup>−2</sup></b>`))}
<div id="ls-6-4-vid" style="break-inside:avoid;">
<h4 class="ls-h4">Watch: Satellite motion</h4>
<p>A 3D animation of this section: gravity provides the centripetal force, <i>v</i> = √(<i>GM</i>/<i>r</i>) and <i>T</i><sup>2</sup> ∝ <i>r</i><sup>3</sup>, the conditions for a geostationary orbit and its radius (about 4.22 × 10<sup>7</sup> m), and why astronauts in orbit are apparently weightless.</p>
<div class="rl-vid" style="max-width:560px;margin:0 auto;"><button type="button" class="rl-play" data-rl-play="D4JSYZ34Tro" aria-label="Play video: Satellite motion"><img src="https://i.ytimg.com/vi/D4JSYZ34Tro/hqdefault.jpg" alt="" loading="lazy"><span class="rl-pb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>
<div class="rl-vcap"><span>Satellite Motion – Geostationary Orbit and Weightlessness · Cikgu Suhaili</span> <a href="https://www.youtube.com/watch?v=D4JSYZ34Tro" target="_blank" rel="noopener">Open in YouTube ↗</a></div></div>
</div>
`)}

${sec('6-5', '6.5 Escape velocity', `
${def('Escape velocity', `is the ${red('minimum velocity')} a body needs at the surface of a planet to ${red('overcome its gravitational pull and escape completely')} into space.`)}
${steps([`Launch from the surface (A, <i>r</i>) with speed <i>v</i>; at infinity (B) the body only just arrives, so <i>U</i> = 0 and K.E. ≈ 0.`, `Conservation of energy: Σ<i>E</i><sub>A</sub> = Σ<i>E</i><sub>B</sub> ⇒ −${fr('<i>GMm</i>', '<i>r</i>')} + ½<i>mv</i><sup>2</sup> = 0 + 0`, `½<i>mv</i><sup>2</sup> = ${fr('<i>GMm</i>', '<i>r</i>')}`])}
${key(`<i>v</i><sub>e</sub> = ${sq(fr('2<i>GM</i>', '<i>r</i>'))} = ${sq('2<i>gr</i>')}`, 'using <i>g</i> = <i>GM</i>/<i>r</i><sup>2</sup>; independent of the mass of the body')}
${ul([`From the Earth an object needs more than about <b>11.2 km s<sup>−1</sup></b> (40 320 km h<sup>−1</sup>) to escape into space.`, `Gas molecules in air (average speed about 0.5 km s<sup>−1</sup> at s.t.p.; hydrogen about three times faster) are far slower than this, so the Earth keeps its atmosphere.`, `A planet with a small escape velocity may lose its gases into space and have no atmosphere.`])}
${example('6.5.1', `(a) Find the escape velocity for a 5000 kg spacecraft launched from the Earth. (b) Determine its minimum kinetic energy to escape the Earth’s field. (<i>M</i><sub>E</sub> = 5.98 × 10<sup>24</sup> kg, <i>R</i><sub>E</sub> = 6.37 × 10<sup>6</sup> m)`,
  steps([`(a) <i>v</i><sub>e</sub> = ${sq(fr('2(6.67 × 10<sup>−11</sup>)(5.98 × 10<sup>24</sup>)', '6.37 × 10<sup>6</sup>'))} = <b>1.12 × 10<sup>4</sup> m s<sup>−1</sup></b>`, `(b) K.E. = ½<i>mv</i><sub>e</sub><sup>2</sup> = ½(5.00 × 10<sup>3</sup>)(1.12 × 10<sup>4</sup>)<sup>2</sup> = <b>3.14 × 10<sup>11</sup> J</b>`]))}
${example('6.5.2', `The Moon’s radius is 1600 km and its surface field strength is 1.6 N kg<sup>−1</sup>. Calculate the escape velocity from the Moon.`,
  eq(`<i>v</i><sub>e</sub> = ${sq('2<i>gr</i>')} = ${sq('2(1.6)(1.6 × 10<sup>6</sup>)')} = <b>2.3 × 10<sup>3</sup> m s<sup>−1</sup></b>`))}
${example('6.5.3', `The escape velocity from the Earth is 11.2 km s<sup>−1</sup>. Find the escape velocity from a planet with twice the Earth’s mass and three times its radius.`,
  steps([`${fr('<i>v</i>', '<i>v</i><sub>E</sub>')} = ${sq(`(${fr('<i>M</i>', '<i>M</i><sub>E</sub>')})(${fr('<i>R</i><sub>E</sub>', '<i>r</i>')})`)} = ${sq('(2)(⅓)')}`, `<i>v</i> = 11.2 × 0.816 = <b>9.15 km s<sup>−1</sup></b>`]))}
${exercises('Exercises: escape velocity', [
  { q: `Calculate the escape speed from the Earth for a 5000 kg spacecraft, and the kinetic energy it must have at the surface to move infinitely far away. (<i>M</i> = 6.0 × 10<sup>24</sup> kg, <i>R</i> = 6.4 × 10<sup>6</sup> m)`, a: `11.2 km s<sup>−1</sup>; 3.14 × 10<sup>11</sup> J` },
  { q: `A planet has radius 5.0 × 10<sup>5</sup> m and mean density 3.0 × 10<sup>3</sup> kg m<sup>−3</sup>. Calculate the escape velocity from its surface.`, a: `<i>M</i> = ρ(${fr('4', '3')}π<i>R</i><sup>3</sup>) = 1.57 × 10<sup>21</sup> kg; <i>v</i> = ${sq(fr('2<i>GM</i>', '<i>R</i>'))} = 6.5 × 10<sup>2</sup> m s<sup>−1</sup>` }])}
`)}

${sec('6-pyq', 'Past-year STPM questions', `
${stpm('STPM 2021 · Section C Q18(a) and (b)', `(a) State Newton’s law of universal gravitation. (b) Explain the relation between the high-tide phenomenon and the position of the Earth when it lies in line between the Moon and the Sun.`,
  steps([`(a) Every particle of matter in the universe attracts every other particle with a force that is directly proportional to the product of the masses of the particles and inversely proportional to the square of the distance between them.`, `(b) Tides are caused by the gravitational force of the Moon on the Earth’s water. This force is inversely proportional to the square of the Earth–Moon distance, <i>F</i> = <i>Gm</i><sub>E</sub><i>m</i><sub>M</sub>/<i>r</i><sub>EM</sub><sup>2</sup>. When the Sun, Earth and Moon lie in a straight line (new moon or full moon), the pulls of the Moon and the Sun act along the same line and add up, giving the highest high tides and the lowest low tides: <b>spring tides</b>.`]) +
  note(`<b>Examiners’ notes</b>: (a) most candidates could state the law. Common mistakes: writing only "force" instead of gravitational (attractive) force; writing "radius between the two masses" instead of the distance between them. (b) Almost all candidates could not explain high tides and many left it blank. Not accepted: "closer" or "close" distance without relating force to distance; explaining with the Sun’s gravity instead of the Moon’s.`))}
${stpm('STPM 2021 · Section C Q18(c)', `A satellite orbits the Earth in a circular path with a period of 6.2 × 10<sup>3</sup> s. Its mass is 5.5 × 10<sup>3</sup> kg. Determine (i) the radius of the orbit, (ii) the weight of the satellite, (iii) its potential energy.`,
  steps([`(i) ${fr('<i>GMm</i>', '<i>r</i><sup>2</sup>')} = ${fr('4π<sup>2</sup><i>mr</i>', '<i>T</i><sup>2</sup>')} ⇒ <i>r</i><sup>3</sup> = ${fr('<i>GMT</i><sup>2</sup>', '4π<sup>2</sup>')} = 3.877 × 10<sup>20</sup> ⇒ <b><i>r</i> = 7.29 × 10<sup>6</sup> m</b>`, `(ii) <i>W</i> = ${fr('<i>GMm</i>', '<i>r</i><sup>2</sup>')} = <b>4.12 × 10<sup>4</sup> N</b>`, `(iii) <i>U</i> = −${fr('<i>GMm</i>', '<i>r</i>')} = <b>−3.00 × 10<sup>11</sup> J</b>`]))}
${pq('STPM 2021 · Section A Q7', `Two planets A and B have masses <i>M</i><sub>A</sub>, <i>M</i><sub>B</sub> and radii <i>R</i><sub>A</sub>, <i>R</i><sub>B</sub>, with <i>M</i><sub>A</sub> = ¼<i>M</i><sub>B</sub> and escape speeds <i>v</i><sub>A</sub> = ⅓<i>v</i><sub>B</sub>. What is <i>R</i><sub>A</sub>/<i>R</i><sub>B</sub>?`, ['0.19', '0.44', '2.25', '5.33'], 2,
  steps([`<i>v</i> = ${sq(fr('2<i>GM</i>', '<i>R</i>'))} ⇒ <i>R</i> = ${fr('2<i>GM</i>', '<i>v</i><sup>2</sup>')}`, `${fr('<i>R</i><sub>A</sub>', '<i>R</i><sub>B</sub>')} = ${fr('<i>M</i><sub>A</sub>', '<i>M</i><sub>B</sub>')}(${fr('<i>v</i><sub>B</sub>', '<i>v</i><sub>A</sub>')})<sup>2</sup> = ¼(3)<sup>2</sup> = <b>2.25</b>`]))}
${stpm('STPM 2023 · Section C Q19(a) and (b)', `(a) State Newton’s law of universal gravitation. [1] (b) Explain the change in gravitational acceleration when a meteoroid at a distance 3<i>R</i> from the surface of the Earth falls towards the surface, where <i>R</i> is the Earth’s radius. [6]`,
  steps([`(a) The gravitational force between two point masses is directly proportional to the product of their masses and inversely proportional to the square of the distance between them: <i>F</i> = <i>GM</i><sub>1</sub><i>M</i><sub>2</sub>/<i>r</i><sup>2</sup>.`, `(b) Distance from the centre of the Earth: <i>r</i> = <i>R</i> + 3<i>R</i> = 4<i>R</i>, so <i>g</i> = ${fr('<i>GM</i>', '(4<i>R</i>)<sup>2</sup>')} = ${fr('<i>GM</i>', '16<i>R</i><sup>2</sup>')} = ${fr('9.81', '16')} = 0.61 m s<sup>−2</sup>.`, `As the meteoroid falls, <i>r</i> decreases and, since <i>g</i> ∝ 1/<i>r</i><sup>2</sup>, <i>g</i> increases. At the surface <i>r</i> = <i>R</i> and <i>g</i> = 9.81 m s<sup>−2</sup>. The acceleration increases from 0.61 to 9.81 m s<sup>−2</sup>, an increase of 9.20 m s<sup>−2</sup>.`]))}
${stpm('STPM 2023 · Section C Q19(c)', `The Juno satellite is launched from the Earth to Jupiter and begins orbiting Jupiter at a radius of 7.05 × 10<sup>4</sup> km. The mass of Jupiter is 1.90 × 10<sup>27</sup> kg. Determine (i) the escape speed of the satellite from the Earth’s surface, [2] (ii) the distance travelled if it takes 1825 days to reach Jupiter, [2] (iii) the gravitational potential at its orbit, [2] (iv) the gravitational field strength at the satellite due to Jupiter. [2] (<i>M</i><sub>E</sub> = 5.97 × 10<sup>24</sup> kg, <i>R</i><sub>E</sub> = 6.38 × 10<sup>6</sup> m, <i>G</i> = ${G})`,
  steps([`(i) <i>v</i> = ${sq(fr('2<i>GM</i><sub>E</sub>', '<i>R</i><sub>E</sub>'))} = <b>1.12 × 10<sup>4</sup> m s<sup>−1</sup></b>`, `(ii) <i>t</i> = 1825 × 24 × 3600 = 1.58 × 10<sup>8</sup> s; <i>s</i> = <i>vt</i> = (1.12 × 10<sup>4</sup>)(1.58 × 10<sup>8</sup>) = <b>1.76 × 10<sup>12</sup> m</b>`, `(iii) <i>V</i> = −${fr('<i>GM</i><sub>J</sub>', '<i>r</i>')} = <b>−1.80 × 10<sup>9</sup> J kg<sup>−1</sup></b>`, `(iv) <i>g</i> = ${fr('<i>GM</i><sub>J</sub>', '<i>r</i><sup>2</sup>')} = <b>25.5 N kg<sup>−1</sup></b>`]))}
`)}`;

  // ---------- simulation: orbits ----------
  window.PhysiQSims.add('orbit', function (root) {
    const { COL, fmt, clamp, el, slider, button, canvas, text, loop, readouts } = window.PhysiQSims.U;
    const GM = 3.986e14, RE = 6.37e6;
    const S = { h: 2000, f: 1, x: 0, y: 0, vx: 0, vy: 0, trail: [], t: 0, state: 'fly' };
    const ctl = el('div', 'sm-row'); root.appendChild(ctl);
    slider(ctl, 'height above surface', 300, 36000, 100, S.h, 'km', v => { S.h = v; reset(); });
    const sf = slider(ctl, 'launch speed ÷ circular speed', 0.6, 1.5, 0.01, S.f, '×', v => { S.f = v; reset(); });
    const pre = el('div', 'sm-row sm-pre'); root.appendChild(pre);
    [['Circular orbit (1.00×)', 1], ['Too slow (0.85×)', 0.85], ['Ellipse (1.20×)', 1.2], ['Escape (√2 = 1.41×)', Math.SQRT2]].forEach(([n, f]) => button(pre, n, 'sm-chip', () => { S.f = f; sf.set(f); reset(); }));
    const cv = canvas(root);
    const ro = readouts(root);
    function reset() { const r = RE + S.h * 1e3, vc = Math.sqrt(GM / r); S.x = r; S.y = 0; S.vx = 0; S.vy = vc * S.f; S.trail = []; S.t = 0; S.state = 'fly'; }
    function step(dt) {
      for (let i = 0; i < 40; i++) {
        const h = dt / 40, r = Math.hypot(S.x, S.y), a = -GM / (r * r * r);
        S.vx += a * S.x * h; S.vy += a * S.y * h; S.x += S.vx * h; S.y += S.vy * h; S.t += h;
        if (Math.hypot(S.x, S.y) < RE) { S.state = 'crash'; break; }
      }
      if (S.trail.length === 0 || Math.hypot(S.x - S.trail[S.trail.length - 1][0], S.y - S.trail[S.trail.length - 1][1]) > 2e5) S.trail.push([S.x, S.y]);
      if (S.trail.length > 4000) S.trail.shift();
    }
    function draw() {
      const ctx = cv.ctx, { w, h } = cv.size(0.62, 280, 460), r0 = RE + S.h * 1e3, apo = S.f * S.f < 2 ? Math.max(1, S.f * S.f / (2 - S.f * S.f)) : 4, view = r0 * Math.min(4, Math.max(1.25, apo * 1.08)), sc = Math.min(w, h) / 2 / view, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#0E1A2B'; ctx.fillRect(0, 0, w, h);
      ctx.beginPath(); ctx.arc(cx, cy, RE * sc, 0, 7); ctx.fillStyle = '#3A7BD5'; ctx.fill();
      ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(cx, cy, r0 * sc, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#D5DC3B'; ctx.lineWidth = 2; ctx.beginPath(); S.trail.forEach((p, i) => i ? ctx.lineTo(cx + p[0] * sc, cy - p[1] * sc) : ctx.moveTo(cx + p[0] * sc, cy - p[1] * sc)); ctx.stroke();
      if (S.state !== 'crash') { ctx.beginPath(); ctx.arc(cx + S.x * sc, cy - S.y * sc, 6, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
      const r = Math.hypot(S.x, S.y), v = Math.hypot(S.vx, S.vy), E = 0.5 * v * v - GM / r;
      const msg = S.state === 'crash' ? 'Too slow: the satellite falls back to Earth' : (E >= 0 ? 'Total energy ≥ 0: the satellite escapes' : (Math.abs(S.f - 1) < 0.005 ? 'Circular orbit: gravity provides exactly mv²/r' : 'Total energy < 0: an elliptical (bound) orbit'));
      text(ctx, msg, 12, 20, { b: 1, fs: 12, c: '#D5DC3B' });
      const vc = Math.sqrt(GM / r0);
      ro([['orbit radius r', fmt(r0 / 1e6, 2) + ' × 10⁶ m'], ['circular speed √(GM/r)', fmt(vc / 1e3, 2) + ' km/s', 'hl'], ['period 2πr/v', fmt(2 * Math.PI * r0 / vc / 3600, 2) + ' h', 'hl'], ['escape speed √(2GM/r)', fmt(Math.SQRT2 * vc / 1e3, 2) + ' km/s', 'hl'], ['launch speed', fmt(vc * S.f / 1e3, 2) + ' km/s'], ['energy per kg now', fmt(E / 1e6, 1) + ' MJ/kg', E >= 0 ? 'ao' : '']]);
    }
    loop(cv, dt => { if (S.state === 'fly') { const r0 = RE + S.h * 1e3, T = 2 * Math.PI * r0 / Math.sqrt(GM / r0); step(dt * T / 6); if (Math.hypot(S.x, S.y) > (RE + S.h * 1e3) * 12) S.state = 'gone'; } draw(); });
    new ResizeObserver(() => draw()).observe(root);
    reset(); draw(); void clamp;
  });

  window.PhysiQLessons.register('LESSON-6', { html: () => S });
  // ---------- real satellites to scale ----------
  window.PhysiQSims.add('satlife', function (root) {
    const { COL, fmt, el, slider, button, canvas, text, readouts, loop } = window.PhysiQSims.U;
    const GM = 6.67e-11 * 6.0e24, RE = 6.4e6, DAY = 86400;
    const SATS = {
      iss: { n: 'ISS', h: 0.4e6, c: '#C0392B', a0: 2.0 },
      gps: { n: 'GPS satellite', h: 20.2e6, c: '#6A63EC', a0: 4.0 },
      geo: { n: 'Geostationary (MEASAT)', h: 35.9e6, c: '#3E8E1E' }
    };
    Object.values(SATS).forEach(s => { s.r = RE + s.h; s.v = Math.sqrt(GM / s.r); s.T = 2 * Math.PI * s.r / s.v; });
    const MY = 102 * Math.PI / 180, GEO = 91.5 * Math.PI / 180;   // Malaysia ~102°E; MEASAT-3 at 91.5°E
    const S = { sel: 'iss', rate: 10, t: 0, run: true, trail: { iss: [], gps: [] } };
    const pre = el('div', 'sm-row sm-pre'); root.appendChild(pre);
    const chips = Object.entries(SATS).map(([k, o]) => { const b = button(pre, o.n, 'sm-chip' + (k === S.sel ? ' on' : ''), () => { S.sel = k; chips.forEach(x => x.classList.toggle('on', x === b)); }); return b; });
    const ctl = el('div', 'sm-row'); root.appendChild(ctl);
    slider(ctl, 'time speed: 1 second =', 2, 120, 2, S.rate, 'min', x => { S.rate = x; });
    const bar = el('div', 'sm-row sm-bar'); root.appendChild(bar);
    const pb = button(bar, '⏸ Pause', '', () => { S.run = !S.run; pb.textContent = S.run ? '⏸ Pause' : '▶ Play'; });
    button(bar, 'Reset clock', '', () => { S.t = 0; S.trail = { iss: [], gps: [] }; });
    const cv = canvas(root); const ro = readouts(root);
    function frame(dt) {
      if (dt < 0) dt = 0; dt = Math.min(dt, 0.1);
      if (S.run) S.t += dt * S.rate * 60;
      const ctx = cv.ctx, narrow = root.clientWidth < 520, { w, h } = narrow ? cv.size(1.0, 340, 420) : cv.size(0.62, 340, 440); ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0E1526'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { const x = (i * 137.5) % w, y = (i * 61.7 + (i % 7) * 23) % h; ctx.fillStyle = 'rgba(255,255,255,' + (0.25 + (i % 3) * 0.2) + ')'; ctx.fillRect(x, y, 1.4, 1.4); }
      const cx = narrow ? w / 2 : w * 0.42, cy = h / 2, sc = (Math.min(narrow ? w : w * 0.8, h) / 2 - 22) / SATS.geo.r, R = RE * sc;
      const thE = 2 * Math.PI * S.t / DAY;   // Earth's rotation (anticlockwise seen from above the North Pole)
      const P = (r, a) => [cx + r * sc * Math.cos(a), cy - r * sc * Math.sin(a)];
      // orbits
      Object.entries(SATS).forEach(([k, o]) => { ctx.strokeStyle = o.c; ctx.globalAlpha = k === S.sel ? 0.9 : 0.45; ctx.lineWidth = k === S.sel ? 1.6 : 1; ctx.setLineDash(k === 'gps' ? [5, 4] : []); ctx.beginPath(); ctx.arc(cx, cy, o.r * sc, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; });
      // Earth: day side faces the Sun (to the right)
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = '#2E6FB5'; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      [[0.4, 0.62, 0.30, 0.20, 0.5], [1.75, 0.70, 0.22, 0.13, 1.4], [2.6, 0.45, 0.18, 0.28, 0.2], [3.9, 0.66, 0.34, 0.17, 2.2], [5.2, 0.5, 0.16, 0.11, 0.9]].forEach(([a, d, rx, ry, rot]) => { const b = thE + a; ctx.fillStyle = '#4F8F4A'; ctx.beginPath(); ctx.ellipse(cx + R * d * Math.cos(b), cy - R * d * Math.sin(b), R * rx, R * ry, rot - thE, 0, 7); ctx.fill(); });
      ctx.strokeStyle = 'rgba(255,210,63,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(thE + MY), cy - R * Math.sin(thE + MY)); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(cx - R - 1, cy - R - 1, R + 1, 2 * R + 2); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.12, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      const my = [cx + R * Math.cos(thE + MY), cy - R * Math.sin(thE + MY)];
      ctx.beginPath(); ctx.arc(my[0], my[1], 3.6, 0, 7); ctx.fillStyle = '#FFD23F'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke();
      // satellites
      const pos = {
        iss: P(SATS.iss.r, SATS.iss.a0 + 2 * Math.PI * S.t / SATS.iss.T),
        gps: P(SATS.gps.r, SATS.gps.a0 + 2 * Math.PI * S.t / SATS.gps.T),
        geo: P(SATS.geo.r, thE + GEO)
      };
      // line of sight from Malaysia to the geostationary satellite
      ctx.strokeStyle = 'rgba(255,210,63,.55)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(my[0], my[1]); ctx.lineTo(pos.geo[0], pos.geo[1]); ctx.stroke(); ctx.setLineDash([]);
      Object.entries(pos).forEach(([k, p]) => { const o = SATS[k], big = k === S.sel; ctx.fillStyle = o.c; ctx.fillRect(p[0] - (big ? 5 : 3.5), p[1] - (big ? 5 : 3.5), big ? 10 : 7, big ? 10 : 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.strokeRect(p[0] - (big ? 5 : 3.5), p[1] - (big ? 5 : 3.5), big ? 10 : 7, big ? 10 : 7); });
      const lab = (s, p, dx, dy, c, a) => { ctx.font = '600 11.5px Inter, sans-serif'; const tw = ctx.measureText(s).width, x = a === 'right' ? p[0] + dx - tw : p[0] + dx; ctx.fillStyle = 'rgba(14,21,38,.8)'; ctx.fillRect(x - 3, p[1] + dy - 11, tw + 6, 15); text(ctx, s, x, p[1] + dy, { fs: 11.5, b: 1, c }); };
      // ISS label sits outside the crowded inner area, with a leader line
      const ia = Math.atan2(-(pos.iss[1] - cy), pos.iss[0] - cx), lp = [cx + (R + 34) * Math.cos(ia), cy - (R + 34) * Math.sin(ia)];
      ctx.strokeStyle = SATS.iss.c; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pos.iss[0], pos.iss[1]); ctx.lineTo(lp[0], lp[1]); ctx.stroke();
      lab('ISS', lp, Math.cos(ia) < 0 ? -4 : 4, 4, '#FF8A7A', Math.cos(ia) < 0 ? 'right' : 'left');
      lab('GPS', pos.gps, 8, -6, '#B3AEFF'); lab('MEASAT', pos.geo, 8, -6, '#8FD67A');
      lab('Malaysia', my, Math.cos(thE + MY) < 0 ? -8 : 8, Math.sin(thE + MY) > 0 ? -8 : 16, '#FFD23F', Math.cos(thE + MY) < 0 ? 'right' : 'left');
      text(ctx, 'Sun →', w - 10, 18, { a: 'right', fs: 11.5, b: 1, c: '#FFD23F' });
      text(ctx, 'seen from above the North Pole · to scale', 10, h - 10, { fs: 10.5, c: '#B8C0D0' });
      const hh = Math.floor(S.t / 3600), mm = Math.floor((S.t % 3600) / 60);
      text(ctx, `time: ${Math.floor(hh / 24)} d ${hh % 24} h ${String(mm).padStart(2, '0')} min`, 10, 18, { fs: 12, b: 1, c: '#fff' });
      if (!narrow) {
        const tx = w * 0.78, rows = Object.values(SATS);
        text(ctx, 'height', tx, 60, { fs: 10.5, c: '#B8C0D0' }); text(ctx, 'period', tx + 80, 60, { fs: 10.5, c: '#B8C0D0' });
        rows.forEach((o, i) => { const y = 84 + i * 44; text(ctx, o.n.replace(' (MEASAT)', ''), tx, y, { fs: 11.5, b: 1, c: o.c === '#6A63EC' ? '#B3AEFF' : o.c === '#C0392B' ? '#FF8A7A' : '#8FD67A' }); text(ctx, fmt(o.h / 1e3, 0) + ' km', tx, y + 17, { fs: 11, c: '#fff' }); text(ctx, o.T < 7200 ? fmt(o.T / 60, 0) + ' min' : fmt(o.T / 3600, 1) + ' h', tx + 80, y + 17, { fs: 11, c: '#fff' }); });
      }
      const o = SATS[S.sel];
      ro([[o.n + ': height', fmt(o.h / 1e3, 0) + ' km', 'hl'], ['orbit radius r = R + h', fmt(o.r / 1e3, 0) + ' km'], ['speed v = √(GM/r)', fmt(o.v / 1e3, 2) + ' km s⁻¹', 'hl'], ['period T = 2πr/v', o.T < 7200 ? fmt(o.T / 60, 1) + ' min' : fmt(o.T / 3600, 1) + ' h'], ['orbits per day', fmt(DAY / o.T, 1)]]);
    }
    loop(cv, frame);
  });

})();
