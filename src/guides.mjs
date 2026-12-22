// The guide pages. Each has an es and an en version.
// [[text]] marks a fact that still has to be confirmed; the build shows it highlighted and lists it.
// {{sh2}}, {{p07}}, {{cost}}, {{reset}}, {{real}} become links in the page's own language.

const SRC = {
  outdoor: 'https://www.outdoorlife.com/gear/best-dry-fire-training-systems/',
  dfm: 'https://ssusa.org/content/review-dryfiremag-trigger-reset-magazine',
  dfmSh2: 'https://www.thefirearmblog.com/blog/shot-2026-dryfiremag-expands-smart-mag-lineup-to-pdp-m-p-shadow-2-44825917',
  cool: 'https://shootingillustrated.com/content/review-cool-fire-trainer',
  coolCz: 'https://ipsc-france.fr/dry-fire-training-cz/?lang=en',
};

const safetyEs = `<h2>Antes de empezar: seguridad</h2>
<ul>
<li>Descarga el arma y revisa la recámara y el cargador, con la vista y con el dedo. Hazlo dos veces.</li>
<li>Saca toda la munición real del cuarto donde entrenas.</li>
<li>Apunta siempre a una dirección segura, aunque el arma esté vacía.</li>
<li>Stillbreak es solo para práctica en seco. Quítalo antes de volver a usar munición real.</li>
</ul>`;
const safetyEn = `<h2>Before you start: safety</h2>
<ul>
<li>Unload the gun and check the chamber and magazine by sight and by touch. Do it twice.</li>
<li>Take all live ammunition out of the room where you train.</li>
<li>Always point in a safe direction, even with an empty gun.</li>
<li>Stillbreak is for dry fire only. Remove it before you go back to live ammunition.</li>
</ul>`;

export const guides = [
  {
    key: 'cost',
    es: {
      slug: 'ahorrar-municion',
      title: 'Cómo practicar tiro gastando menos munición',
      desc: 'Qué puedes entrenar en seco, qué sigue necesitando fuego real y cuánto cuesta cada repetición con Stillbreak.',
      body: `<p class="answer">La forma más económica de practicar más es mover a la práctica en seco todo lo que no necesita un cartucho: el jalón del disparador, el desenfunde, las transiciones y los cambios de cargador. Así reservas la munición real para comprobar recoil y precisión.</p>

<h2>Qué puedes entrenar sin munición</h2>
<ul>
<li>Control del disparador sin mover las miras.</li>
<li>Desenfunde y primera imagen de miras.</li>
<li>Transiciones entre blancos, entradas y salidas de posición.</li>
<li>Cambios de cargador.</li>
</ul>
<p>Lo que sí necesita fuego real es el control del recoil, la recuperación de miras entre disparos y confirmar tus impactos. Lo explicamos en <a href="{{real}}">qué tan realista es la práctica en seco</a>.</p>

<h2>Lo que cuesta cada opción</h2>
<div class="tw"><table>
<thead><tr><th>Opción</th><th>Qué pagas</th><th>Qué obtienes</th></tr></thead>
<tbody>
<tr><td>Tu arma vacía</td><td>Nada</td><td>Práctica en seco básica. Para repetir el jalón corto hay que montar el martillo o ciclar cada vez.</td></tr>
<tr><td>Stillbreak</td><td>$2,250 MXN una vez, más envío</td><td>Jalones cortos seguidos, sin ciclar, en CZ Shadow 2 o CZ P-07.</td></tr>
<tr><td>Fuego real</td><td>[[precio por cartucho 9 mm que quieren usar, con fecha]]</td><td>Recoil e impactos reales.</td></tr>
</tbody></table></div>

<h2>Cuánto cuesta una repetición con Stillbreak</h2>
<p>Stillbreak cuesta $2,250 MXN más envío, menos de lo que cuestan 150 disparos con fuego real. Repartido entre las primeras 10,000 repeticiones, son unos 23 centavos por repetición, sin contar el envío.</p>
<p>Recomendamos cambiar el punto de impacto metálico después de 10,000 usos. El repuesto cuesta $390 MXN, unos 4 centavos por repetición.</p>

<h2>Para calcular tu propio ahorro</h2>
<ol>
<li>Anota cuántos cartuchos disparas al mes y cuánto pagas por cada uno.</li>
<li>Separa los que usas para ejercicios que podrías hacer en seco.</li>
<li>Multiplica esos cartuchos por su precio. Ese es tu ahorro mensual posible.</li>
</ol>

<h2>¿Necesitas un aparato para practicar en seco?</h2>
<p>No. Con tu arma vacía y un lugar seguro ya puedes empezar. Un aparato ayuda cuando quieres varias repeticiones seguidas sin romper el agarre para montar el arma. Lo comparamos en <a href="{{reset}}">cómo practicar en seco sin ciclar</a>.</p>

${safetyEs}`,
    },
    en: {
      slug: 'practice-shooting-for-less',
      title: 'How to practice shooting for less money',
      desc: 'What you can train dry, what still needs live fire, and what each rep costs with Stillbreak.',
      body: `<p class="answer">The cheapest way to practice more is to move everything that doesn't need a cartridge into dry fire: trigger press, draw, transitions and magazine changes. Then save live ammunition for checking recoil and accuracy.</p>

<h2>What you can train without ammunition</h2>
<ul>
<li>Trigger control without moving the sights.</li>
<li>The draw and your first sight picture.</li>
<li>Target transitions, and moving into and out of positions.</li>
<li>Magazine changes.</li>
</ul>
<p>Recoil control, getting the sights back between shots and confirming your hits still need live fire. We cover that in <a href="{{real}}">how realistic dry fire is</a>.</p>

<h2>What each option costs</h2>
<div class="tw"><table>
<thead><tr><th>Option</th><th>What you pay</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>Your own empty gun</td><td>Nothing</td><td>Basic dry fire. To repeat the short trigger press you have to cock the hammer or rack the slide each time.</td></tr>
<tr><td>Stillbreak</td><td>$2,250 MXN once, plus shipping</td><td>Short trigger presses in a row, with no racking, on a CZ Shadow 2 or CZ P-07.</td></tr>
<tr><td>Live fire</td><td>[[price per 9 mm round to use, with its date]]</td><td>Real recoil and real hits.</td></tr>
</tbody></table></div>

<h2>What a rep costs with Stillbreak</h2>
<p>Stillbreak costs $2,250 MXN plus shipping, less than the cost of 150 live rounds. Spread over the first 10,000 reps, that is about 0.23 pesos per rep before shipping.</p>
<p>We recommend replacing the metal impact point after 10,000 uses. A spare costs $390 MXN, about 0.04 pesos per rep.</p>

<h2>Work out your own savings</h2>
<ol>
<li>Write down how many rounds you shoot a month and what you pay for each one.</li>
<li>Set aside the ones you use for drills you could do dry.</li>
<li>Multiply those rounds by their price. That is your possible monthly saving.</li>
</ol>

<h2>Do you need a device to dry fire?</h2>
<p>No. An empty gun and a safe place are enough to start. A device helps when you want several reps in a row without breaking your grip to cock the gun. We compare the options in <a href="{{reset}}">how to dry fire without racking</a>.</p>

${safetyEn}`,
    },
  },
  {
    key: 'reset',
    es: {
      slug: 'practica-en-seco-sin-ciclar',
      title: 'Cómo practicar en seco sin ciclar la corredera',
      desc: 'Cinco formas de repetir el jalón del disparador en seco, y qué cambia en una pistola de doble y simple acción.',
      body: `<p class="answer">En seco, la corredera no se mueve y el martillo no se vuelve a montar solo. En una pistola DA/SA puedes seguir jalando en doble acción. Para repetir el jalón corto tienes que montar el martillo a mano, ciclar la corredera o usar un dispositivo como Stillbreak.</p>

<h2>Por qué hay que volver a montar el arma</h2>
<p>Con fuego real, cada disparo mueve la corredera y deja el martillo montado para el siguiente jalón corto. En seco nada mueve la corredera. Después del primer disparo, el martillo se queda abajo.</p>

<h2>«Mi pistola es DA/SA, ya puedo jalar otra vez»</h2>
<p>Es cierto, pero ese segundo jalón es en doble acción: más largo y más pesado. En una cancha, casi todos tus disparos después del primero son en acción simple. Si en casa solo repites la doble acción, no estás practicando el jalón que más usas al competir.</p>

<h2>Las opciones, comparadas</h2>
<div class="tw"><table>
<thead><tr><th>Opción</th><th>Qué repites</th><th>La desventaja</th></tr></thead>
<tbody>
<tr><td>Jalar en doble acción</td><td>El jalón largo</td><td>No es el jalón corto de tus disparos siguientes.</td></tr>
<tr><td>Montar el martillo con el pulgar</td><td>El jalón corto</td><td>Mueves el agarre entre repeticiones.</td></tr>
<tr><td>Ciclar la corredera</td><td>El jalón corto</td><td>Pierdes el agarre y la imagen de miras.</td></tr>
<tr><td>Cargador con reset, como DryFireMag</td><td>Un jalón con reset que da el cargador</td><td>Depende de tu modelo. <a href="${SRC.dfm}">La reseña de SSUSA</a> cubre pistolas de aguja lanzada. La versión para Shadow 2 <a href="${SRC.dfmSh2}">se anunció en enero de 2026 en US$325</a>, sin fecha de entrega en ese momento.</td></tr>
<tr><td>Stillbreak</td><td>El jalón corto, seguido</td><td>Solo para CZ Shadow 2 y CZ P-07. No funciona en pistolas de acción simple únicamente.</td></tr>
</tbody></table></div>

<h2>Cómo lo resuelve Stillbreak</h2>
<p>Stillbreak se monta en la parte trasera de la corredera. Cuando jalas el disparador, el martillo cae sobre el punto de impacto y se detiene a medio camino, en lugar de llegar hasta el fondo. Desde ahí el disparador hace un reset corto y puedes volver a jalar sin ciclar.</p>
<p>[[si el peso del jalón repetido es igual al de acción simple, o cuánto cambia]]</p>
<p>Incluye dos puntos de impacto. El metálico hace un clic que los timers de última generación detectan. El de goma es silencioso. Tu arma no se modifica.</p>
<div class="row"><a class="btn cu" href="{{sh2}}">Para CZ Shadow 2</a><a class="btn ghost" href="{{p07}}">Para CZ P-07</a></div>

<h2>Preguntas frecuentes</h2>
<h3>¿Funciona con una Shadow 2 de acción simple?</h3>
<p>No. Stillbreak necesita un mecanismo SA/DA.</p>
<h3>¿Puedo usarlo con mira óptica?</h3>
<p>Sí. Es compatible con miras abiertas y con miras ópticas.</p>
<h3>¿Cuándo se puede comprar?</h3>
<p>El lanzamiento en México es el 31 de enero de 2027. Desde otros países puedes registrarte para saber cuándo llega a tu región.</p>

${safetyEs}`,
    },
    en: {
      slug: 'dry-fire-without-racking',
      title: 'How to dry fire without racking the slide',
      desc: 'Five ways to repeat a trigger press in dry fire, and what changes on a double-action/single-action pistol.',
      body: `<p class="answer">In dry fire the slide doesn't move, so nothing cocks the hammer again. On a DA/SA pistol you can keep pressing in double action. To repeat the short press, you have to thumb-cock the hammer, rack the slide, or use a device such as Stillbreak.</p>

<h2>Why the gun has to be reset</h2>
<p>In live fire, every shot moves the slide and leaves the hammer cocked for the next short press. In dry fire nothing moves the slide. After the first shot, the hammer stays down.</p>

<h2>“My pistol is DA/SA, so I can already press again”</h2>
<p>True, but that second press is double action: longer and heavier. On a stage, nearly every shot after your first is single action. If you only repeat double action at home, you aren't practicing the press you use most in a match.</p>

<h2>The options compared</h2>
<div class="tw"><table>
<thead><tr><th>Option</th><th>What you repeat</th><th>The drawback</th></tr></thead>
<tbody>
<tr><td>Press in double action</td><td>The long press</td><td>It isn't the short press of your follow-up shots.</td></tr>
<tr><td>Thumb-cock the hammer</td><td>The short press</td><td>Your grip moves between reps.</td></tr>
<tr><td>Rack the slide</td><td>The short press</td><td>You lose your grip and your sight picture.</td></tr>
<tr><td>Trigger-reset magazine, such as DryFireMag</td><td>A press and reset provided by the magazine</td><td>Depends on your model. <a href="${SRC.dfm}">SSUSA's review</a> covers striker-fired pistols. The Shadow 2 version <a href="${SRC.dfmSh2}">was announced in January 2026 at US$325</a>, with no ship date at the time.</td></tr>
<tr><td>Stillbreak</td><td>The short press, back to back</td><td>Only for the CZ Shadow 2 and CZ P-07. It doesn't work on single-action-only pistols.</td></tr>
</tbody></table></div>

<h2>How Stillbreak solves it</h2>
<p>Stillbreak mounts on the back of the slide. When you press the trigger, the hammer falls onto the impact point and stops partway instead of travelling all the way down. From there the trigger has a short reset and you can press again without racking.</p>
<p>[[whether the repeated press weighs the same as single action, or how much it differs]]</p>
<p>It comes with two impact points. The metal one makes a click that the latest shot timers detect. The rubber one is silent. Your gun is not modified.</p>
<div class="row"><a class="btn cu" href="{{sh2}}">For CZ Shadow 2</a><a class="btn ghost" href="{{p07}}">For CZ P-07</a></div>

<h2>Common questions</h2>
<h3>Does it work on a single-action Shadow 2?</h3>
<p>No. Stillbreak needs an SA/DA action.</p>
<h3>Can I use it with an optic?</h3>
<p>Yes. It works with iron sights and with optical sights.</p>
<h3>When can I buy it?</h3>
<p>It launches in Mexico on January 31, 2027. From other countries, you can sign up to hear when it reaches your region.</p>

${safetyEn}`,
    },
  },
  {
    key: 'real',
    es: {
      slug: 'practica-en-seco-realista',
      title: '¿Qué tan realista es la práctica en seco?',
      desc: 'Qué reproduce la práctica en seco, qué no puede reproducir y cómo se comparan Stillbreak, CoolFire, DryFireMag y SIRT.',
      body: `<p class="answer">La práctica en seco puede parecerse mucho a disparar en el agarre, las miras, el jalón y el movimiento. No reproduce el recoil, el ruido ni el impacto en el blanco. Se siente más real cuando usas tu propia arma, repites el jalón corto sin detenerte y mides el tiempo.</p>

<h2>Qué se parece y qué no</h2>
<div class="tw"><table>
<thead><tr><th>Parte del disparo</th><th>En seco</th></tr></thead>
<tbody>
<tr><td>Agarre, postura e imagen de miras</td><td>Igual, si usas tu propia arma</td></tr>
<tr><td>Desenfunde, transiciones y desplazamientos</td><td>Igual, si tienes espacio</td></tr>
<tr><td>Primer jalón</td><td>Igual</td></tr>
<tr><td>Jalones siguientes</td><td>Solo si el disparador vuelve a quedar en jalón corto</td></tr>
<tr><td>Tiempos entre disparos</td><td>Se pueden medir si el timer detecta el clic</td></tr>
<tr><td>Recoil y recuperación de miras</td><td>No, salvo en parte con sistemas de CO2</td></tr>
<tr><td>Ruido, fogonazo e impactos</td><td>No</td></tr>
</tbody></table></div>

<h2>Cómo hacer que se sienta más real</h2>
<ul>
<li><strong>Usa tu arma de competencia,</strong> con las mismas miras y la misma funda.</li>
<li><strong>Practica secuencias completas.</strong> Desenfunde, dos disparos, transición, dos disparos.</li>
<li><strong>Usa un timer.</strong> La presión del tiempo cambia cómo jalas el disparador.</li>
<li><strong>Sé honesto con las miras.</strong> Si se movieron al jalar, esa repetición fue un mal disparo.</li>
<li><strong>Compruébalo con fuego real.</strong> Lleva los mismos ejercicios al campo de tiro.</li>
</ul>

<h2>Qué aparato ayuda con qué</h2>
<div class="tw"><table>
<thead><tr><th>Sistema</th><th>Qué aporta</th><th>Qué considerar</th></tr></thead>
<tbody>
<tr><td>Stillbreak</td><td>Jalones cortos seguidos en tu propia arma y un clic que el timer detecta</td><td>No simula recoil. Para CZ Shadow 2 y CZ P-07.</td></tr>
<tr><td>CoolFire Trainer</td><td>Recoil con CO2. En <a href="${SRC.cool}">una prueba de Shooting Illustrated</a> movió el soporte cerca de la mitad que un cartucho real.</td><td>Cambias el cañón y el resorte, y hay que recargar CO2. <a href="${SRC.coolCz}">Un tirador de IPSC France</a> pagó poco más de 500 € por el equipo completo con láser.</td></tr>
<tr><td>DryFireMag</td><td>Reset del disparador desde el cargador</td><td>Depende del modelo de tu pistola.</td></tr>
<tr><td>SIRT</td><td><a href="${SRC.outdoor}">Disparador con reset propio</a></td><td>Es una pistola de entrenamiento aparte, no tu arma.</td></tr>
</tbody></table></div>
<p>Si lo que te falta es recoil, un sistema de CO2 se acerca más que Stillbreak. Si lo que te frustra es detenerte a montar el arma entre disparos, eso es lo que Stillbreak resuelve.</p>
<div class="row"><a class="btn cu" href="{{sh2}}">Para CZ Shadow 2</a><a class="btn ghost" href="{{reset}}">Cómo funciona sin ciclar</a></div>

${safetyEs}`,
    },
    en: {
      slug: 'realistic-dry-fire',
      title: 'How realistic is dry fire practice?',
      desc: 'What dry fire reproduces, what it can\'t, and how Stillbreak, CoolFire, DryFireMag and SIRT compare.',
      body: `<p class="answer">Dry fire can be very close to shooting in grip, sights, trigger press and movement. It doesn't reproduce recoil, noise or hits on target. It feels most real when you use your own gun, repeat the short press without stopping, and work against a timer.</p>

<h2>What matches and what doesn't</h2>
<div class="tw"><table>
<thead><tr><th>Part of the shot</th><th>In dry fire</th></tr></thead>
<tbody>
<tr><td>Grip, stance and sight picture</td><td>The same, if you use your own gun</td></tr>
<tr><td>Draw, transitions and movement</td><td>The same, if you have the space</td></tr>
<tr><td>First trigger press</td><td>The same</td></tr>
<tr><td>Follow-up presses</td><td>Only if the trigger returns to a short press</td></tr>
<tr><td>Time between shots</td><td>Measurable if your timer detects the click</td></tr>
<tr><td>Recoil and getting the sights back</td><td>No, except partly with CO2 systems</td></tr>
<tr><td>Noise, flash and hits</td><td>No</td></tr>
</tbody></table></div>

<h2>How to make it feel more real</h2>
<ul>
<li><strong>Use your match gun,</strong> with the same sights and the same holster.</li>
<li><strong>Run whole sequences.</strong> Draw, two shots, transition, two shots.</li>
<li><strong>Use a timer.</strong> Time pressure changes how you press the trigger.</li>
<li><strong>Be honest about the sights.</strong> If they moved as you pressed, that rep was a bad shot.</li>
<li><strong>Check it with live fire.</strong> Take the same drills to the range.</li>
</ul>

<h2>Which device helps with what</h2>
<div class="tw"><table>
<thead><tr><th>System</th><th>What it adds</th><th>What to consider</th></tr></thead>
<tbody>
<tr><td>Stillbreak</td><td>Short presses back to back on your own gun, and a click your timer detects</td><td>No recoil. For the CZ Shadow 2 and CZ P-07.</td></tr>
<tr><td>CoolFire Trainer</td><td>Recoil from CO2. In <a href="${SRC.cool}">a Shooting Illustrated test</a> it moved the rest about half as far as a live round.</td><td>You swap the barrel and spring, and refill the CO2. <a href="${SRC.coolCz}">A shooter at IPSC France</a> paid a little over €500 for the full kit with laser.</td></tr>
<tr><td>DryFireMag</td><td>A trigger reset from the magazine</td><td>Depends on your pistol model.</td></tr>
<tr><td>SIRT</td><td><a href="${SRC.outdoor}">A self-resetting trigger</a></td><td>It is a separate training pistol, not your own gun.</td></tr>
</tbody></table></div>
<p>If recoil is what you're missing, a CO2 system gets closer than Stillbreak does. If stopping to cock the gun between shots is what frustrates you, that is what Stillbreak solves.</p>
<div class="row"><a class="btn cu" href="{{sh2}}">For CZ Shadow 2</a><a class="btn ghost" href="{{reset}}">How it works without racking</a></div>

${safetyEn}`,
    },
  },
];
