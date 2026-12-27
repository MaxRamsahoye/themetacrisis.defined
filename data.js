// The site's content: the groups, the About text, the research
// organisations and every theorist's definitions. Edit them here.
// Fields: a theorist's further definitions are in `also`; `quote`
// marks a definition quoted in its theorist's own words; `source.short` is the
// short title shown beside its numeral; `numeralsOnly` shows numerals alone.
// (width, box and the cycling times were display settings of the earlier
// design, kept at /v1/; this design does not use them.)

var GROUPS = {
  'The Holists': {
    width: '58rem',
    text: 'The Holists treat the metacrisis as <strong>a unified phenomenon that cannot be reduced to any one of its domains</strong>. Rather than locating its cause on either side of the divide between <i>internal</i> and <i>external</i>, they hold the psychological and cultural together with the economic and structural, as integrated aspects of one civilisational whole: the <span class="nowrap">life-world-system</span>.'
  },
  'The Structuralists': {
    text: 'The Structuralists claim that it is political economy and game-theory, institutions and incentives, that are driving global problems. On this model, the metacrisis is primarily a product of <strong>the <i>external</i> dynamics of civilisation</strong>: the economic, technological and geopolitical structures, and the incentives operating them, that generate catastrophic and existential risk. Addressing it means redesigning the world-system that produces it.'
  },
  'The Culturalists': {
    text: 'The Culturalists believe that it is the epistemology, ontology, axiology and phenomenology of modernity that is responsible. On this model, the visible crises are symptoms of a deeper crisis of meaning, perception and understanding in <strong>the <i>inner</i> dimension of civilisation</strong> (our collective consciousness or life-world): the worldviews, forms of attention and psychological schemas through which humans understand themselves, others and the world.'
  }
};

var ABOUT = {
  name: 'About this project',
  slug: 'about',
  width: '57rem',
  text: '<strong><a href="https://maxramsahoye.github.io/themetacrisisdefined/"><i>themetacrisis.defined</i></a></strong> is a central reference site that collates and classifies <strong>definitions from the literature of the theorists who have employed the concept</strong>. Within the space, the term is used in at least three recurring ways, and its exact meaning is still contested. Read side by side, the definitions show where the major theorists converge and where they part: some diagnose the metacrisis as emerging from the <i>external</i> structures of civilisation, some to its <i>inner</i> world, and some unify the two. To proceed, select a name to read a definition of the Metacrisis in its theorist’s own words. This genealogy was curated by <a href="https://maxramsahoye.github.io/max/" target="_blank" rel="noopener">Max Ramsahoye</a><span class="article-mention">, whose accompanying article, <a href="#article"><i>What is the Metacrisis and What Should it Be?</i></a>, sets out the main views of what the metacrisis is and what caused it</span>.',
};

var ORGS = [
  { name: 'Civilization Research Institute', members: ['Daniel Schmachtenberger', 'Zak Stein', 'Joshua Williams', 'Chris Eddy'] },
  { name: 'Institute of Applied Meta-theory', members: ['Nicholas Hedlund'] },
  { name: 'Perspectiva', members: ['Jonathan Rowson'] },
  { name: 'Life Itself', members: ['Rufus Pollock'] }
];

var THINKERS = [
  {
    name: 'Max Ramsahoye',
    url: 'https://maxramsahoye.github.io/max/',  // the name above the title links here
    group: 'The Holists',
    numeralsOnly: true,  // the right menu shows numerals without source titles
    width: '56rem',      // the column, and the text box of I and II alike
    box: '56rem',
    text: '‘The Metacrisis’ is (a conceptual frame for capturing) the <strong>problems</strong> of civilisation considered in totality, the underlying <strong>dynamics</strong> that give rise to them and the narrow set of future <strong>trajectories</strong> ahead. The causal thesis of the metacrisis is that <strong>global crises and catastrophic risks emerge from the prevailing civilisational paradigm:</strong> the interaction of its evolutionary game-theory, political economy and cultural psychology with advanced technology. Whilst the metacrisis has existed in proto-form throughout history, <strong>it is expressed most acutely in our current era of late-stage modernity where it has become existential.</strong>',
    also: [
      {
        source: { title: 'themetacrisis.defined', url: 'https://maxramsahoye.github.io/themetacrisisdefined/', after: '<span class="source-more"><a href="#article">Read the article&nbsp;→</a></span>' },
        width: '56rem',
        text: '<a href="https://maxramsahoye.github.io/civilisationtheory/#metacrisis" target="_blank" rel="noopener">The Metacrisis</a> is (a conceptual frame for capturing) civilisation’s total <strong><a href="https://maxramsahoye.github.io/civilisationtheory/#problem-complex" target="_blank" rel="noopener"><i class="nowrap">problem complex</i></a></strong>, the <strong><a href="https://maxramsahoye.github.io/civilisationtheory/#generative-dynamics" target="_blank" rel="noopener"><i class="nowrap">generative dynamics</i></a></strong> that (re)produce it and the <strong><a href="https://maxramsahoye.github.io/civilisationtheory/#attractor-states" target="_blank" rel="noopener"><i class="nowrap">attractor states</i></a></strong> it vectors towards. It marks the terminal phase in the developmental process of the current <strong><a href="https://globalmaximum.substack.com/p/the-life-world-system-on-the-universal" target="_blank" rel="noopener"><span class="nowrap">life-world-system</span></a></strong>, which is now emergently posing an existential risk to humanity. It is a historical period in which the future of civilisation will be determined: exhibiting concurrent tendencies of collapse and catastrophe, dystopia and suffering, protopia and flourishing. The metacrisis results from a <strong><a href="https://maxramsahoye.github.io/civilisationtheory/#scarcity-rivalry-orientation" target="_blank" rel="noopener">fundamental orientation</a></strong> (separate, rivalrous, instrumentalising) operationalised in dominant <strong>institutional structures</strong> (nation-states, market-capitalism, corporations) and enacted in the dominant <strong><a href="https://www.civilizationresearchinstitute.org/research/reality-check/#:~:text=motivated%20by%20power.-,Nature%20of%20Mind%20and%20Moloch,-The%20nature%20of" target="_blank" rel="noopener">second nature of minds</a></strong> (self-preservation, resource-acquisition, power-seeking).'
      }
    ],
    source: { title: 'themetacrisis.defined', url: 'https://maxramsahoye.github.io/themetacrisisdefined/', after: '<span class="source-more"><a href="#article">Read the article&nbsp;→</a></span>' }
  },
  {
    name: 'Jonah Wilberg',
    quote: true,
    text: '‘Metacrisis’ has emerged in recent years as a new concept for understanding 21st century global challenges. Probably its most well-known proponent is Daniel Schmachtenberger… On his way of presenting it, the concept refers to <strong>the existence of structural root causes or ‘generator functions’ of the many catastrophic and existential risks that humanity currently faces</strong>. While this framing may be the most widely known, there’s a wide range of other perspectives in recent metacrisis discussions – and this has led to confusion about what is meant by the term. … <strong>recent metacrisis framings fall into two main kinds, depending on whether they emphasise ‘inner’ psychological or cultural factors or ‘outer’ economic or structural dynamics.</strong> (… these two approaches complement each other, rather than being in conflict.)',
    width: '56rem',
    // Further definitions by the same theorist go in `also`; they cycle, with
    // a numeral for each in the menu on the right.
    also: [
      {
        text: 'Central to metacrisis theory is the idea that <strong>the main global risks facing humanity have common structural and cultural roots.</strong> Catastrophic risks from AI, great power war and environmental damage, among others, are traced back to economic structures and dangerous system dynamics, as well as the cultural and psychological factors supporting them.',
        source: { title: 'Metacrisis as a Framework for AI Governance', italic: false, url: 'https://forum.effectivealtruism.org/posts/uZHyRMpnKoC24rQDm/metacrisis-as-a-framework-for-ai-governance', after: ' (2025)' }
      }
    ],
    source: { title: 'Metacrisis: an Overview—key perspectives to date, and some open questions', short: 'Metacrisis: an Overview', italic: false, url: 'https://thewiderangle.substack.com/p/metacrisis-an-overview', after: ', <i>The Wider Angle</i> (2025)' }
  },
  {
    name: 'Terry Patten',
    quote: true,
    text: '(The meta-crisis is) a single phenomenon. We may be thinking of it as an ecological crisis; we may be thinking of it as a psychological or spiritual crisis; we may be thinking of it as a cultural crisis and a breakdown of community, family, et cetera; we may be thinking of it as a crisis of government, economics, and finance. And: <strong>it is all these things, but it’s not reducible to any one of them. That’s why it is a meta-crisis.</strong>',
    source: { title: 'Confronting The Meta-Crisis', url: 'https://youtu.be/jHxTvvPZUuI' }
  },
  {
    name: 'Evan Atlas',
    quote: true,
    text: '<strong>A metacrisis is a complex system whose elements are crises, and it exhibits, as a unified whole, its own unique behaviors and properties beyond those found in its elemental crises.</strong> Moreover, it is defined by a state-space that includes both actual and possible crises—where if a metacrisis was a musical instrument, it could simultaneously be emitting the sound of a chord, and have other chords which are silent but present. This means that, as a concept, a metacrisis is both temporal (the actual state of things right now) and atemporal (the constant qualities and possibilities). Every crisis we experience maps one part of the realm of unknown possibilities. When a crisis resolves, it is not gone—it’s imprinted on the metacrisis map….',
    source: { title: 'Metacrisis: A Conceptual History', italic: false, url: 'https://evanatlas.substack.com/p/metacrisis', after: ', <i>Mapping with Atlas</i> (2026)' }
  },
  {
    // Hedlund's Holist definition. His others are under the Culturalists
    // (further down); this entry shares his name but has its own address.
    name: 'Nicholas Hedlund',
    slug: 'nicholas-hedlund-holist',
    quote: true,
    text: 'According to visionary realism’s pandimensional realism, the <strong>underlying generative mechanisms or causal roots of the metacrisis exist, and actualize symptom-events, in all dimensions of social reality</strong>—in the interior-individual (psychological); interior-collective (cultural); exterior-individual (biological); and exterior-collective (socio-ecological) dimensions.',
    source: { title: 'Visionary Realism and The Emergence of a Eudaimonistic Society: Metatheory in A Time of Metacrisis', short: 'Visionary Realism and The Emergence of a Eudaimonistic Society', italic: false, url: 'https://discovery.ucl.ac.uk/id/eprint/10169200/7/Hedlund_10169200_thesis_revised.pdf', after: ', PhD thesis, <i>University College London</i> (2021)' }
  },
  {
    name: 'Daniel Schmachtenberger',
    group: 'The Structuralists',
    quote: true,
    text: 'Our civilization has never been more vast, complicated, obligate, and fragile. This systemic fragility is exacerbated by technological change, geopolitical instability, an ecological crisis, and a reliance on global economic supply chains (among other factors). <strong>These interconnected problems—and the common underlying dynamics that give rise to them—are known collectively as the metacrisis.</strong> The concept of the metacrisis may be seen as a unified theory for making sense of the world as it is now.',
    also: [
      {
        text: 'The polycrisis is a frame that a lot of people have heard that says, rather than just focus on climate change or just coral or just species extinction or just nuclear, we have to focus on all these issues, and we have to recognize that they can inter-effect each other, that one of these issues getting worse can cascade into other ones, and that sometimes the solution to one can make other ones worse… The metacrisis frame—the slight distinction from that terminology from polycrisis—is that we’re not just looking at the many crises and how they can cascade, but that <strong>there are underlying dynamics that give rise to them.</strong>',
        source: { title: 'The Psychological Drivers of the Metacrisis', italic: false, url: 'https://civilizationemerging.com/media/the-psychological-drivers-of-the-metacrisis/', after: ' (2023)' }
      }
    ],
    source: { title: 'The Consilience Project', url: 'https://consilienceproject.org/about-the-project/', after: ' (2021)' }
  },
  {
    name: 'Joshua Williams',
    quote: true,
    text: 'While this concept is partly related to some pre-existing terminology (e.g., polycrisis, meaning crisis), it is also different and original. To me, the significance of the theory is its introduction of <strong>a coherent frame by which we can better understand root causes for the complex array of global catastrophic risks and the prevailing crises that humanity currently faces.</strong> Critically, the Metacrisis theory also calls to our attention a staggering hidden premonition: our civilization structure must drastically change, if we have any hope for the flourishing of life on Earth. To make this change we need to stop searching for bad guys and start stopping bad games.',
    source: { title: 'Introduction to the Metacrisis', italic: false, url: 'https://sites.google.com/view/intro-to-the-metacrisis', after: ', <i>The Stoa</i> (2023)' }
  },
  {
    name: 'Chris Eddy',
    quote: true,
    text: 'You have the risk landscape, which has interdependencies—this is the polycrisis model—and then you have <strong>the underlying structural causes or generative dynamics that give rise to them</strong>, with feedback loops between those processes. That gives you the meta-crisis model as I understand it.',
    source: { title: 'the Integral Altruism events series', italic: false, url: 'https://youtu.be/jRdwNxobdvk?si=wGCrjCX-D5jKOyCc', after: ' (2026)' }
  },
  {
    name: 'Zak Stein',
    group: 'The Culturalists',
    quote: true,
    text: 'There are a large number of crises drawing increasing amounts of public attention, such as the ecological, economic, immigration, geopolitical, and energy crises. But there is also <strong>an invisible crisis unfolding within our own minds and cultures</strong> that is getting much less attention. <strong>This is the metacrisis, which has to do with how humans understand themselves and the world. It is a generalised educational crisis involving a set of related psychological dynamics;</strong> systems and societies are in trouble, but it is the psyche—the human dimension—that is in the direst of straits.',
    also: [
      {
        text: 'Welcome to the metacrisis. This is a generalised educational crisis in which, despite all the concrete problems faced by society, <strong>the most pressing problems are actually ‘in our heads’ (i.e., in our minds and souls, we are in a crisis of the psyche).</strong>',
        source: { title: 'Education is the Metacrisis', italic: false, url: 'https://systems-souls-society.com/education-is-the-metacrisis/', after: ', <i>Perspectiva</i> (2022)' }
      },
      {
        text: 'CosmoErotic Humanism is a philosophical movement aimed at reconstructing the collapse of value at the core of global culture. This movement emerges in response to the metacrisis, <strong>understanding existential and catastrophic risks as rooted not only in failures of economics, governments, and technology, but in failed worldviews.</strong>',
        source: { title: 'First Principles & First Values: Forty-Two Propositions on CosmoErotic Humanism', short: 'First Principles & First Values', url: 'https://www.officeforthefuture.com/sites/officeforthefuture/files/files/2023%2005%2017%20-%20First%20Principles%20and%20first%20values%20of%20evolving%20perennialism_1.pdf', after: ' (2023), David J. Temple (Zak Stein, Ken Wilber and Marc Gafni), <i>Centre for World Philosophy &amp; Religion</i>' }
      }
    ],
    source: { title: 'Education is the Metacrisis', italic: false, url: 'https://systems-souls-society.com/education-is-the-metacrisis/', after: ', <i>Perspectiva</i> (2022)' }
  },
  {
    name: 'Iain McGilchrist',
    quote: true,
    text: 'I believe it is the left hemispheric view of the world, intellectually jejune and morally bankrupt as it is, that has resulted in what has been called the metacrisis: not just the odd crisis here and there, but [extensive list]… <strong>These aspects of the so-called metacrisis have a multitude of proximal causes: economic, political, social, psychological, technological, and so on. But beneath and beyond that, each manifests, within those realms, aspects of the left hemisphere’s dysfunctional view of the world.</strong> The very thing that originates the problem also militates against seeing the problem. Seeing the wider picture—a necessary prelude to understanding—is now increasingly disfavoured, and as a consequence the crises I have referred to are often seen as isolated pieces of bad luck. But they are not: they could have been, and were by some, predicted. <strong>The metacrisis is the predictable outcome of a complete failure to understand what a human being is, what the world is, and what the one has to do with the other.</strong> And all this is the sort of thing the right hemisphere is far better able to understand than the left.',
    width: '58rem',
    source: { title: 'A Revolution in Thought? How Hemisphere Theory Helps us Understand the Metacrisis', italic: false, url: 'https://channelmcgilchrist.com/a-revolution-in-thought-how-hemisphere-theory-helps-us-understand-the-metacrisis/', after: ', <i>Channel McGilchrist</i> (2024)' }
  },
  {
    name: 'Rufus Pollock',
    quote: true,
    text: 'Our world shows signs of multi-systemic breakdown. In this context, polycrisis names an entanglement of interconnected crises that affect one another – ecological, political, cultural, technological. Metacrisis, by contrast, denotes foundational conditions that generate these crises. Just as symptoms signal an underlying illness, polycrisis points to <strong>metacrisis… collective worldviews, particularly within a dominant cultural paradigm of modernity, lie at the root of systemic failures.</strong> Within a metacrisis frame, the deep stories foundational to our modern worldview shape our relationship to self, others and world, in ways that produce dysfunction.',
    also: [
      {
        text: 'Global crises are proliferating. Amid ecological destruction, economic fragility, and escalating AI, the term polycrisis has entered common use to describe this entanglement of failures. But this framing doesn’t reach deeply enough. <strong>Metacrisis draws our attention to the foundational conditions that generate our manifest systemic failures.</strong> Much as symptoms signal an underlying illness, polycrisis points to metacrisis. And treating symptoms alone doesn’t lead to recovery. At the level of global society, the roots of our illness reach all the way down to our way of seeing the world and ourselves. <strong>A growing field of metacrisis thought explores, among other factors, the ways in which particular worldviews ultimately produce and reinforce global catastrophic risk.</strong>',
        source: { title: 'metacrisis.info', url: 'http://metacrisis.info', after: ', <i>Life Itself</i> (2025)' }
      }
    ],
    source: { title: 'From Polycrisis to Metacrisis: A Short Introduction', italic: false, url: 'https://news.lifeitself.org/p/from-polycrisis-to-metacrisis-a-short', after: ', <i>Life Itself</i> (2025)' }
  },
  {
    name: 'Jonathan Rowson',
    quote: true,
    text: 'The metacrisis is the historically specific threat to truth, beauty, and goodness caused by our persistent misunderstanding, misvaluing, and misappropriating of reality. <strong>The metacrisis is the crisis within and between all the world’s major crises,</strong> a root cause that is at once singular and plural, a multi-faceted delusion arising from the spiritual and material exhaustion of modernity that permeates the world’s interrelated challenges and manifests institutionally and culturally to the detriment of life on earth.',
    also: [
      {
        text: '<strong>The reason I think the idea of metacrisis, in particular, is worth fighting for is that it draws attention to interiority (meta as within) and relationality (meta as between) as spiritual features</strong> of what is typically assumed to be a political challenge, while also highlighting that a fixation with crisis may preclude other and better ways of being in the world (meta as beyond). … It is the belief in the real effects of the underlying, overarching, and inherent spiritual quality of the world that makes the idea of metacrisis distinct, because it suggests <strong>there is indeed an underlying cause of the world’s problems, and it is something like a multifaceted delusion: a deep and pervasive misreading of reality.</strong> The point is not that political problems have spiritual roots and therefore spiritual solutions, but that political problems arise in a cultural context with spiritual dimensions, and without attending to them we will continue to flounder.',
        source: { title: 'Prefixing the World', italic: false, url: 'https://perspecteeva.substack.com/p/prefixing-the-world', after: ', <i>Perspectiva</i> (2023)' }
      },
      {
        text: '<strong>The simplest view of the metacrisis then, is that it’s about whatever underlying crisis is driving a multitude of crises,</strong> not just ecological collapse (which is certainly bad enough) but also a range of governance and security issues, alongside global economic instability and inequality within countries, a steep rise in mental health problems and a decline in social trust. It’s as if we have a civilisation-level wicked problem… <strong>This way of seeing the metacrisis – as a descriptor for the pattern that connects various crises –</strong> is perhaps the most conventional use of the term, and it is the premise for Perspectiva’s encapsulation of the scope of our inquiry as ‘systems, souls and society’.',
        source: { title: 'Tasting the Pickle: Ten flavours of meta-crisis and the appetite for a new civilisation', short: 'Tasting the Pickle', italic: false, url: 'https://systems-souls-society.com/tasting-the-pickle-ten-flavours-of-meta-crisis-and-the-appetite-for-a-new-civilisation/', after: ', <i>Perspectiva</i> (2022)' }
      },
      {
        text: '<strong>We have to better understand <i>who</i> and <i>what</i> we are, individually and collectively, in order to be able to fundamentally change <i>how</i> we act.</strong> That conundrum is what is now widely called the meta-crisis lying within, between and beyond the emergency and the crisis. That aspect of our predicament is <strong>socio-emotional, educational, epistemic and spiritual in nature; it is the most subtle in its effects but the roots of our problems,</strong> and the place we are most likely to find enduring political hope.',
        source: { title: 'Tasting the Pickle: Ten flavours of meta-crisis and the appetite for a new civilisation', short: 'Tasting the Pickle', italic: false, url: 'https://systems-souls-society.com/tasting-the-pickle-ten-flavours-of-meta-crisis-and-the-appetite-for-a-new-civilisation/', after: ', <i>Perspectiva</i> (2022)' }
      }
    ],
    source: { title: 'Prefixing the World', italic: false, url: 'https://perspecteeva.substack.com/p/prefixing-the-world', after: ', <i>Perspectiva</i> (2023)' }
  },
  {
    name: 'Nicholas Hedlund',
    quote: true,
    text: '<strong>The deep and complexly interrelated global crises—ecological, technological, political-economic, ethical, existential, and epistemic—and their underlying network of overlapping root causes.</strong> That is, the metacrisis is an emergent metasystem—a higher-order meta-structure or complex totality, that coheres in such a way that is endowed with irreducible causal powers and taxonomic properties. Those emergent powers modify, re-pattern, and determine its lower-order eco-social, ethical, existential, and epistemic components. Simultaneously, <strong>the structure of those lower-order eco-social, ethical, existential, and epistemic components causally codetermine each other, thereby causally codetermining the higher-order totality of the metacrisis</strong>.',
    width: '56rem',
    also: [
      {
        text: 'Our own preferred term for this complex multiplicity is ‘metacrisis’. This is in part because for us it is not just a polycrisis in the sense that it is multifaceted or there are many interconnected objective or ‘exterior’ crises or wicked problems occurring (e.g., political, economic, and ecological). <strong>These interconnected crises are also situated in a(n) (inter)subjective context of ‘interior’ meaning making (semiosis), construal and response that includes philosophical, scientific, religious, existential, worldview, and psychospiritual dimensions</strong> that are essential to include in an adequate understanding of the complex dynamics in play in order to facilitate more effective responses.',
        source: { title: 'Metatheory for the 21st Century: Critical Realism and Integral Theory in Dialogue', short: 'Metatheory for the 21st Century', url: 'https://api.pageplace.de/preview/DT0400.9781317423836_A26311112/preview-9781317423836_A26311112.pdf', after: ' (2015), Mervyn Hartwig, Nicholas Hedlund, Roy Bhaskar and Sean Esbjörn-Hargens' }
      },
      {
        text: 'A factor that distinguishes the metacrisis from the poly-crisis and other similar notions of our predicament is that, while the latter highlights that there are many different crises occurring simultaneously and recognizes that many of these are interconnected, the former goes a step further to draw on insights and distinctions from visionary realism to reveal <strong>the epistemological and ontological, semiotic as well as material, interior as well as exterior, meta-systemic dynamics at play.</strong>',
        source: { title: 'Visionary Realism and The Emergence of a Eudaimonistic Society: Metatheory in A Time of Metacrisis', short: 'Visionary Realism and The Emergence of a Eudaimonistic Society', italic: false, url: 'https://discovery.ucl.ac.uk/id/eprint/10169200/7/Hedlund_10169200_thesis_revised.pdf', after: ', PhD thesis, <i>University College London</i> (2021)' }
      }
    ],
    source: { title: 'Metatheory for the 21st Century: Critical Realism and Integral Theory in Dialogue', short: 'Metatheory for the 21st Century', url: 'https://api.pageplace.de/preview/DT0400.9781317423836_A26311112/preview-9781317423836_A26311112.pdf', after: ' (2015), Mervyn Hartwig, Nicholas Hedlund, Roy Bhaskar and Sean Esbjörn-Hargens' }
  }
];

// Models of the Metacrisis (v1's page of that name).
var MODELS_HTML = "<ul class=\"essay-models\">\n  <li>\n    <p><a class=\"model-name\" href=\"#structuralists\">The Structuralists</a> <span class=\"model-gloss\">(classically materialists)</span>: those who claim that it is political economy and game-theory, institutions and incentives, that are driving global problems. On this model, the metacrisis is primarily a product of the <i>external</i> dynamics of civilisation: the economic, technological and geopolitical structures, and the incentives operating them, that generate catastrophic and existential risk. Addressing it means redesigning the world-system that produces it.</p>\n    <ul>\n      <li><p><span class=\"model-name\">The Civilisational-Materialists</span>: the metacrisis originates with the neolithic revolution, the transition from nomadic hunter-gatherer societies to settled agricultural civilisations, later exacerbated by the industrial and information revolutions.</p></li>\n    </ul>\n  </li>\n  <li>\n    <p><a class=\"model-name\" href=\"#culturalists\">The Culturalists</a> <span class=\"model-gloss\">(classically idealists)</span>: those who believe that it is the epistemology, ontology, axiology and phenomenology of modernity that is responsible. On this model, the visible crises are symptoms of a deeper crisis of meaning, perception and understanding in the <i>inner</i> dimension of civilisation (our collective consciousness or life-world): the worldviews, forms of attention and psychological schemas through which humans understand themselves, others and the world.</p>\n    <ul>\n      <li><p><span class=\"model-name\">The Modernist-Idealists</span>: the metacrisis is a product of modernity, set in motion by the period and thought of the Enlightenment. Locating its causes in recent history and in the realm of ideas, they trace our crises to a cultural paradigm rooted in empiricism, reductionism and rationalism, and to modernity’s core ideological features, such as anthropocentrism, individualism and mechanistic reductionism.</p></li>\n    </ul>\n  </li>\n  <li>\n    <p><a class=\"model-name\" href=\"#holists\">The Holists</a>: those who treat the metacrisis as a unified phenomenon that cannot be reduced to any one of its domains. Rather than locating its cause on either side of the divide between <i>internal</i> and <i>external</i>, they hold the psychological and cultural together with the economic and structural, as integrated aspects of one civilisational whole: the <span class=\"nowrap\">life-world-system</span>.</p>\n  </li>\n</ul>";
