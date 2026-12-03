/* ==========================================================================
   WG JACKPOWER — Complete Rebranded Catalog, Specs, Global Markets, News & Dealers
   ========================================================================== */

window.WG_DATA = {
  brand: {
    name: 'WG Jackpower',
    shortName: 'WG JACKPOWER',
    tagline: 'Engineered Beyond Durability',
    entities: [
      'WG Jackpower Heavy Machinery Co., Ltd.',
      'WG Jackpower International Trading Co., Ltd.'
    ],
    address: 'No. 88 Jackpower Industrial Park, High-Tech Equipment Zone, Changzhou, Jiangsu, 213104',
    phone: '+86-519-8820-6688',
    whatsapp: '+86-188-6120-9988',
    email: 'sales@wgjackpower.com',
    website: 'www.wgjackpower.com'
  },

  heroSlides: [
    {
      badge: 'ISO 9001 • CE • TÜV RHEINLAND CERTIFIED',
      title: 'ENGINEERED <span>BEYOND</span> DURABILITY',
      desc: 'Heavy-duty hydraulic excavator and skid steer attachments precision-built from Hardox® steel and tier-one hydraulic powertrains for the world’s toughest fleets.',
      ctaPrimary: { label: 'Request Quotation', href: 'contact.html' },
      ctaSecondary: { label: 'Explore 28 Categories', href: 'products.html' },
      image: 'assets/images/hero-excavator.svg',
      telemetry: [
        { val: '1–80T', label: 'Carrier Range' },
        { val: '95+', label: 'Export Countries' },
        { val: '23+ YRS', label: 'Precision R&D' }
      ],
      featuredCard: {
        tag: 'FLAGSHIP BREAKER',
        model: 'JP-HB200',
        name: 'Box-Silenced Quarry Breaker',
        carrier: '26–36 Ton Carrier',
        metricLabel: 'Impact Spec',
        metricVal: '185 Bar • 155 mm Chisel',
        thumb: 'assets/images/series-demolition.svg',
        href: 'product-detail.html?id=jp-hb200'
      }
    },
    {
      badge: 'JP-SV SERIES • HIGH-FREQUENCY VIBRO HAMMERS',
      title: 'PRECISION <span>PILING</span> & HOLE FORMING',
      desc: 'Delivering up to 520 kN centrifugal driving force with 360° rototilt positioning, Japanese Parker motors, and Korean heavy-duty elastomer vibration isolation.',
      ctaPrimary: { label: 'Inspect JP-SV85', href: 'product-detail.html?id=jp-sv85' },
      ctaSecondary: { label: 'Hole Forming Series', href: 'products.html?series=hole-forming' },
      image: 'assets/images/hero-piling.svg',
      telemetry: [
        { val: '2,800 RPM', label: 'Peak Frequency' },
        { val: '360°', label: 'Hydraulic Swivel' },
        { val: '41–52T', label: 'Flagship Carrier' }
      ],
      featuredCard: {
        tag: 'DEEP FOUNDATION',
        model: 'JP-SV85',
        name: 'Vibrating Sheet Pile Driver',
        carrier: '41–52 Ton Carrier',
        metricLabel: 'Centrifugal Force',
        metricVal: '520 kN • ±30° Tilt',
        thumb: 'assets/images/product-pile-driver.svg',
        href: 'product-detail.html?id=jp-sv85'
      }
    },
    {
      badge: 'SEVERE-SERVICE DEMOLITION & QUARRYING',
      title: 'BUILT FOR <span>EXTREME</span> DEMOLITION',
      desc: 'Box-silenced hydraulic breakers, rotating demolition grapples, high-force pulverizers, and jaw crusher buckets engineered to maximize rental fleet ROI.',
      ctaPrimary: { label: 'Demolition Series', href: 'products.html?series=demolition' },
      ctaSecondary: { label: 'Become a Dealer', href: 'service.html' },
      image: 'assets/images/hero-demolition.svg',
      telemetry: [
        { val: 'HARDOX 450', label: 'Wear Armor' },
        { val: '4,250+', label: 'Annual Sets' },
        { val: '100%', label: 'Load Tested' }
      ],
      featuredCard: {
        tag: 'PRIMARY DEMOLITION',
        model: 'JP-DS350',
        name: 'Hydraulic Rebar Pulverizer',
        carrier: '25–38 Ton Carrier',
        metricLabel: 'Operating Pressure',
        metricVal: '350 Bar • Speed Valve',
        thumb: 'assets/images/series-grab.svg',
        href: 'product-detail.html?id=jp-ds350'
      }
    }
  ],

  series: [
    {
      id: 'hole-forming',
      code: 'SERIES 01',
      name: 'Hole Forming Series',
      subtitle: 'Planetary Earth Augers & Hydraulic Vibro Pile Drivers',
      image: 'assets/images/series-hole-forming.svg',
      count: '18 Models'
    },
    {
      id: 'connection',
      code: 'SERIES 02',
      name: 'Connection Series',
      subtitle: 'Hydraulic, Double-Lock & Tilting Quick Hitches',
      image: 'assets/images/series-connection.svg',
      count: '14 Models'
    },
    {
      id: 'grab',
      code: 'SERIES 03',
      name: 'Grab & Clamp Series',
      subtitle: 'Rotating Demolition Grapples, Log & Rock Grabs',
      image: 'assets/images/series-grab.svg',
      count: '16 Models'
    },
    {
      id: 'demolition',
      code: 'SERIES 04',
      name: 'Demolition Series',
      subtitle: 'Box-Silenced Hydraulic Breakers, Shears & Crusher Buckets',
      image: 'assets/images/series-demolition.svg',
      count: '24 Models'
    },
    {
      id: 'excavation',
      code: 'SERIES 05',
      name: 'Excavation Series',
      subtitle: 'Severe-Service Rock, Mud, Tilt & Skeleton Buckets',
      image: 'assets/images/series-excavation.svg',
      count: '22 Models'
    },
    {
      id: 'other',
      code: 'SERIES 06',
      name: 'Other Attachments',
      subtitle: 'Drum Cutters, Vibro Rippers, Compactors & Skid Steer Tools',
      image: 'assets/images/series-other.svg',
      count: '35+ Models'
    }
  ],

  /* Full 28-Category Taxonomy matching reference catalog structure */
  categories: [
    { name: 'Earth Auger', series: 'hole-forming', machine: 'excavator', subs: ['Auger Drive', 'Stump Planer', 'Log Splitter', 'Mixer Bowl'] },
    { name: 'Quick Hitch', series: 'connection', machine: 'excavator', subs: ['Hydraulic Quick Hitch', 'Multi Quick Hitch', 'Tilting Hitch'] },
    { name: 'Hydraulic Breaker', series: 'demolition', machine: 'excavator', subs: ['Box / Silenced Type', 'Side Type', 'Top Type'] },
    { name: 'Hydraulic Breaker Spare Parts', series: 'demolition', machine: 'excavator', subs: [] },
    { name: 'Hydraulic Grapple Series', series: 'grab', machine: 'excavator', subs: ['Wood Type', 'Stone Type', 'Steel Scrap Type', 'Demolition Grapple', 'Log Grapple'] },
    { name: 'Hydraulic Shear / Crusher', series: 'demolition', machine: 'excavator', subs: ['Demolition Shear', 'Demolition Crusher'] },
    { name: 'Pile Breaker', series: 'hole-forming', machine: 'excavator', subs: ['Round Type', 'Square Type'] },
    { name: 'Pile Driver / Vibro Hammer', series: 'hole-forming', machine: 'excavator', subs: [] },
    { name: 'Vibro Ripper', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Excavator Ripper', series: 'excavation', machine: 'excavator', subs: [] },
    { name: 'Excavator Bucket', series: 'excavation', machine: 'excavator', subs: ['Rock Bucket', 'Skeleton Bucket', 'Tilt Mud Bucket', 'Crusher Bucket'] },
    { name: 'Excavator Dredge Pump', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Compaction Wheel', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Hydraulic Compactor', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Long Boom & Arm', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Scrap Magnet', series: 'grab', machine: 'excavator', subs: [] },
    { name: 'Bucket Mixer', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Tree Harvester', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Tree Shear', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Brush Mower', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Hedge Trimmer', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Drum Cutter', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Rock Saw', series: 'demolition', machine: 'excavator', subs: [] },
    { name: 'Hydraulic Pump', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Mini Excavator', series: 'other', machine: 'excavator', subs: [] },
    { name: 'Skid Steer Loader', series: 'other', machine: 'skid-steer', subs: ['Mini Skid Steer', 'Skid Steer'] },
    {
      name: 'Skid Steer Loader Attachments',
      series: 'other',
      machine: 'skid-steer',
      subs: ['Mulcher', 'Pick Up Sweeper', 'Slasher', 'Trencher', '4 in 1 Bucket', 'Bucket Mixer', 'Cultivator', 'Grapple Bucket', 'Grapple Rake', 'Sieve Bucket', 'Snow Bucket', 'Snow Sweeper', 'Standard Bucket', 'Wood Chipper', 'Spreader']
    },
    { name: 'Road Roller & Heavy Equipment', series: 'other', machine: 'other', subs: ['Double Drum Roller', 'Single Drum Roller', 'Backhoe Loader', 'Rotary Drilling Rig'] }
  ],

  products: [
    {
      id: 'jp-sv85',
      model: 'JP-SV85',
      title: 'JP-SV85 41–52 Ton Excavator Hydraulic Vibrating Pile Driver',
      category: 'Pile Driver / Vibro Hammer',
      series: 'hole-forming',
      machine: 'excavator',
      carrier: '41–52 Ton',
      pressure: '280–320 Bar',
      flow: '320–360 L/min',
      weight: '4,250 kg',
      image: 'assets/images/product-pile-driver.svg',
      gallery: ['assets/images/product-pile-driver.svg', 'assets/images/hero-piling.svg', 'assets/images/series-hole-forming.svg', 'assets/images/factory-facility.svg'],
      summary: 'Flagship heavy-class hydraulic vibrating pile driver engineered for sheet piles, H-beams, and tubular steel casings on bridges, marine cofferdams, and deep foundation engineering.'
    },
    {
      id: 'jp-sv70',
      model: 'JP-SV70',
      title: 'JP-SV70 33–42 Ton Excavator Hydraulic Vibro Hammer',
      category: 'Pile Driver / Vibro Hammer',
      series: 'hole-forming',
      machine: 'excavator',
      carrier: '33–42 Ton',
      pressure: '260–300 Bar',
      flow: '280–320 L/min',
      weight: '3,480 kg',
      image: 'assets/images/product-pile-driver.svg',
      gallery: ['assets/images/product-pile-driver.svg', 'assets/images/hero-piling.svg', 'assets/images/series-hole-forming.svg'],
      summary: 'High-centrifugal-force vibro hammer with 360° hydraulic slew rotation and synchronized side-grip clamping for rapid sheet pile extraction and driving.'
    },
    {
      id: 'jp-sv50',
      model: 'JP-SV50',
      title: 'JP-SV50 20–28 Ton Excavator Side-Grip Pile Driver',
      category: 'Pile Driver / Vibro Hammer',
      series: 'hole-forming',
      machine: 'excavator',
      carrier: '20–28 Ton',
      pressure: '240–280 Bar',
      flow: '210–250 L/min',
      weight: '2,380 kg',
      image: 'assets/images/product-pile-driver.svg',
      gallery: ['assets/images/product-pile-driver.svg', 'assets/images/hero-piling.svg'],
      summary: 'Versatile mid-size excavator pile driver favored by European urban contractors for tight headroom foundation shoring and trench sheet piling.'
    },
    {
      id: 'jp-ad15000',
      model: 'JP-AD15000',
      title: 'JP-AD15000 Heavy Planetary Hydraulic Earth Auger Drive',
      category: 'Earth Auger',
      series: 'hole-forming',
      machine: 'excavator',
      carrier: '12–22 Ton',
      pressure: '180–240 Bar',
      flow: '90–160 L/min',
      weight: '385 kg',
      image: 'assets/images/series-hole-forming.svg',
      gallery: ['assets/images/series-hole-forming.svg', 'assets/images/product-pile-driver.svg'],
      summary: 'Non-dislodgement output shaft planetary gearbox with forged tungsten rock flighting for utility poles, solar foundations, and deep fence post boring.'
    },
    {
      id: 'jp-qh30t',
      model: 'JP-QH30T',
      title: 'JP-QH30T Double-Lock 180° Tilting Hydraulic Quick Hitch',
      category: 'Quick Hitch',
      series: 'connection',
      machine: 'excavator',
      carrier: '18–26 Ton',
      pressure: '160–220 Bar',
      flow: '35–55 L/min',
      weight: '540 kg',
      image: 'assets/images/series-connection.svg',
      gallery: ['assets/images/series-connection.svg', 'assets/images/factory-facility.svg'],
      summary: 'Dual-safety spring-locked quick coupler with integrated 2×90° helical tilt actuator—meeting strict EN474 European and AS4772 Australian safety standards.'
    },
    {
      id: 'jp-qh20',
      model: 'JP-QH20',
      title: 'JP-QH20 Multi-Pin Hydraulic Double-Lock Quick Coupler',
      category: 'Quick Hitch',
      series: 'connection',
      machine: 'excavator',
      carrier: '12–18 Ton',
      pressure: '150–210 Bar',
      flow: '25–40 L/min',
      weight: '310 kg',
      image: 'assets/images/series-connection.svg',
      gallery: ['assets/images/series-connection.svg'],
      summary: 'Variable pin-center automatic hydraulic coupler enabling operators to swap buckets, breakers, and grapples from inside the cab in under 20 seconds.'
    },
    {
      id: 'jp-dg30',
      model: 'JP-DG30',
      title: 'JP-DG30 360° Rotating Hydraulic Demolition & Sorting Grapple',
      category: 'Hydraulic Grapple Series',
      series: 'grab',
      machine: 'excavator',
      carrier: '22–32 Ton',
      pressure: '240–300 Bar',
      flow: '110–150 L/min',
      weight: '1,680 kg',
      image: 'assets/images/series-grab.svg',
      gallery: ['assets/images/series-grab.svg', 'assets/images/hero-demolition.svg'],
      summary: 'Hardox 450 perforated sorting shells paired with twin synchronized hydraulic cylinders and an oversized M+S slewing ring for primary and secondary demolition.'
    },
    {
      id: 'jp-lg18',
      model: 'JP-LG18',
      title: 'JP-LG18 Heavy Forestry Log & Timber Rotating Grab',
      category: 'Hydraulic Grapple Series',
      series: 'grab',
      machine: 'excavator',
      carrier: '12–20 Ton',
      pressure: '200–250 Bar',
      flow: '80–120 L/min',
      weight: '920 kg',
      image: 'assets/images/series-grab.svg',
      gallery: ['assets/images/series-grab.svg'],
      summary: 'High-clamping-force interlocking timber tines engineered for rapid forestry forwarding, sawmill feeding, and steep-slope land clearing.'
    },
    {
      id: 'jp-hb200',
      model: 'JP-HB200',
      title: 'JP-HB200 Box-Silenced Heavy Quarry Hydraulic Rock Breaker',
      category: 'Hydraulic Breaker',
      series: 'demolition',
      machine: 'excavator',
      carrier: '26–36 Ton',
      pressure: '160–185 Bar',
      flow: '180–240 L/min',
      weight: '2,650 kg',
      image: 'assets/images/series-demolition.svg',
      gallery: ['assets/images/series-demolition.svg', 'assets/images/hero-excavator.svg'],
      summary: 'Acoustic-damped box housing with nitrogen-assisted piston energy recovery and 155 mm forged alloy moil chisel for continuous hard basalt breaking.'
    },
    {
      id: 'jp-hb140',
      model: 'JP-HB140',
      title: 'JP-HB140 Top-Type Urban Construction Hydraulic Hammer',
      category: 'Hydraulic Breaker',
      series: 'demolition',
      machine: 'excavator',
      carrier: '18–25 Ton',
      pressure: '150–175 Bar',
      flow: '130–170 L/min',
      weight: '1,780 kg',
      image: 'assets/images/series-demolition.svg',
      gallery: ['assets/images/series-demolition.svg', 'assets/images/hero-excavator.svg'],
      summary: 'High blow-rate hydraulic hammer optimized for trenching, concrete road deck breaking, and secondary boulder reduction.'
    },
    {
      id: 'jp-ds350',
      model: 'JP-DS350',
      title: 'JP-DS350 Hydraulic Demolition Crusher & Rebar Pulverizer',
      category: 'Hydraulic Shear / Crusher',
      series: 'demolition',
      machine: 'excavator',
      carrier: '25–38 Ton',
      pressure: '300–350 Bar',
      flow: '220–280 L/min',
      weight: '2,890 kg',
      image: 'assets/images/hero-demolition.svg',
      gallery: ['assets/images/hero-demolition.svg', 'assets/images/series-demolition.svg'],
      summary: 'Speed-valve equipped rotating concrete pulverizer with reversible tungsten blades that shear heavy rebar cleanly while crushing reinforced columns.'
    },
    {
      id: 'jp-rb35',
      model: 'JP-RB35',
      title: 'JP-RB35 Severe-Service Hardox 500 Quarry Rock Bucket',
      category: 'Excavator Bucket',
      series: 'excavation',
      machine: 'excavator',
      carrier: '30–40 Ton',
      pressure: 'Mechanical',
      flow: 'N/A',
      weight: '1,940 kg',
      image: 'assets/images/series-excavation.svg',
      gallery: ['assets/images/series-excavation.svg'],
      summary: 'Double-radius tapered rock bucket armored with Hardox 500 wear strips, forged heel shrouds, and heavy-duty rock penetrator teeth for abrasive granite loading.'
    },
    {
      id: 'jp-cb40',
      model: 'JP-CB40',
      title: 'JP-CB40 Hydraulic Jaw Crusher Bucket for On-Site Recycling',
      category: 'Excavator Bucket',
      series: 'demolition',
      machine: 'excavator',
      carrier: '22–32 Ton',
      pressure: '220–280 Bar',
      flow: '160–200 L/min',
      weight: '2,950 kg',
      image: 'assets/images/news-crusher.svg',
      gallery: ['assets/images/news-crusher.svg', 'assets/images/series-excavation.svg'],
      summary: 'Converts demolition concrete and quarry overburden into graded 15–120 mm reusable road base directly at the job site, slashing haulage costs by up to 65%.'
    },
    {
      id: 'jp-dc400',
      model: 'JP-DC400',
      title: 'JP-DC400 Twin-Drum Hydraulic Rotary Rock Cutter',
      category: 'Drum Cutter',
      series: 'other',
      machine: 'excavator',
      carrier: '22–35 Ton',
      pressure: '280–350 Bar',
      flow: '180–260 L/min',
      weight: '1,620 kg',
      image: 'assets/images/series-other.svg',
      gallery: ['assets/images/series-other.svg'],
      summary: 'Low-vibration, low-noise rotary drum cutter ideal for tunnel profiling, precise utility trenching, underwater dredging, and urban rock excavation.'
    },
    {
      id: 'jp-vr10',
      model: 'JP-VR10',
      title: 'JP-VR10 High-Frequency Hydraulic Vibro Ripper',
      category: 'Vibro Ripper',
      series: 'other',
      machine: 'excavator',
      carrier: '24–35 Ton',
      pressure: '240–290 Bar',
      flow: '180–230 L/min',
      weight: '2,450 kg',
      image: 'assets/images/series-other.svg',
      gallery: ['assets/images/series-other.svg'],
      summary: 'Delivers 3× the productivity of conventional breakers in fractured limestone, shale, and frozen permafrost while operating under 75 dB.'
    },
    {
      id: 'jp-ss41',
      model: 'JP-SS41',
      title: 'JP-SS41 Heavy-Duty Skid Steer 4-in-1 Multi-Purpose Bucket',
      category: 'Skid Steer Loader Attachments',
      series: 'other',
      machine: 'skid-steer',
      carrier: 'Skid Steer 60–110 HP',
      pressure: '180–210 Bar',
      flow: '55–85 L/min',
      weight: '420 kg',
      image: 'assets/images/series-excavation.svg',
      gallery: ['assets/images/series-excavation.svg'],
      summary: 'Universal SAE quick-attach skid steer clamshell bucket combining dozing, grappling, grading, and bottom-dump loading in a single reinforced chassis.'
    },
    {
      id: 'jp-ssmulch',
      model: 'JP-SSM180',
      title: 'JP-SSM180 High-Flow Skid Steer Forestry Drum Mulcher',
      category: 'Skid Steer Loader Attachments',
      series: 'other',
      machine: 'skid-steer',
      carrier: 'Skid Steer 75–120 HP',
      pressure: '220–260 Bar',
      flow: '110–150 L/min',
      weight: '1,080 kg',
      image: 'assets/images/series-other.svg',
      gallery: ['assets/images/series-other.svg'],
      summary: 'Fixed carbide-tooth rotor mulcher engineered to clear dense brush and 200 mm hardwood trees cleanly on right-of-way and land-clearing projects.'
    },
    {
      id: 'jp-hc25',
      model: 'JP-HC25',
      title: 'JP-HC25 Heavy-Duty Excavator Hydraulic Plate Compactor',
      category: 'Hydraulic Compactor',
      series: 'other',
      machine: 'excavator',
      carrier: '18–26 Ton',
      pressure: '160–210 Bar',
      flow: '110–145 L/min',
      weight: '1,120 kg',
      image: 'assets/images/product-pile-driver.svg',
      gallery: ['assets/images/product-pile-driver.svg'],
      summary: 'Delivers 18 tons of impulse compaction force for steep embankment slopes, utility trenches, and bridge abutment backfilling.'
    }
  ],

  /* Full 20-Row Multi-Model Comparison Table (JP-SV30 through JP-SV85) */
  svSpecColumns: ['JP-SV30', 'JP-SV40', 'JP-SV50', 'JP-SV60', 'JP-SV70', 'JP-SV85'],
  svSpecRows: [
    ['Suitable Excavator (Ton)', '12–18', '18–24', '20–28', '28–35', '33–42', '41–52'],
    ['Operating Weight (kg)', '1,480', '1,890', '2,380', '2,860', '3,480', '4,250'],
    ['Working Oil Pressure (Bar)', '210–250', '220–260', '240–280', '250–290', '260–300', '280–320'],
    ['Required Oil Flow (L/min)', '140–170', '175–210', '210–250', '245–285', '280–320', '320–360'],
    ['Eccentric Moment (kg·m)', '2.8', '3.8', '4.8', '6.2', '7.6', '9.4'],
    ['Max Centrifugal Force (kN)', '210', '275', '335', '400', '465', '520'],
    ['Vibration Frequency (rpm)', '2,800', '2,750', '2,700', '2,650', '2,550', '2,450'],
    ['Peak Amplitude (mm)', '7.4', '8.2', '8.8', '9.4', '10.2', '11.0'],
    ['360° Continuous Rotation', 'Standard', 'Standard', 'Standard', 'Standard', 'Standard', 'Standard'],
    ['Hydraulic Tilt Angle (L/R)', '±30°', '±30°', '±30°', '±30°', '±30°', '±30°'],
    ['Side-Grip Clamp Option', 'Available', 'Available', 'Standard', 'Standard', 'Standard', 'Standard'],
    ['Main Clamping Force (kN)', '290', '350', '420', '490', '560', '640'],
    ['Max Pile Length (m)', '6–9', '8–12', '10–14', '12–16', '14–18', '16–22'],
    ['Sheet Pile Compatibility', 'U / Z Type', 'U / Z Type', 'U / Z / H', 'U / Z / H', 'U / Z / H', 'U / Z / H / Pipe'],
    ['Tubular Pipe Diameter (mm)', '150–320', '200–400', '250–500', '300–600', '350–720', '400–900'],
    ['Overall Length (mm)', '1,580', '1,740', '1,920', '2,080', '2,260', '2,480'],
    ['Overall Width (mm)', '820', '880', '950', '1,040', '1,120', '1,240'],
    ['Overall Height (mm)', '1,960', '2,120', '2,280', '2,440', '2,620', '2,840'],
    ['Hydraulic Motor Brand', 'Parker / Rexroth', 'Parker / Rexroth', 'Parker / Rexroth', 'Parker / Rexroth', 'Parker / Rexroth', 'Parker / Rexroth'],
    ['Certification Compliance', 'CE / ISO 9001', 'CE / ISO 9001', 'CE / ISO 9001', 'CE / ISO 9001', 'CE / ISO 9001', 'CE / ISO 9001 / TÜV']
  ],

  svAdvantages: [
    { num: '01', title: 'High-Torque Eccentric Gearbox', desc: 'Precision CNC-ground helical gears housed in spheroidal graphite cast iron with dual-stage oil-bath cooling for continuous 12-hour piling shifts.' },
    { num: '02', title: 'Korean Heavy-Duty Elastomers', desc: 'High-damping natural rubber shock blocks absorb over 94% of upward harmonic vibration, protecting the carrier boom and hydraulic lines.' },
    { num: '03', title: 'Forged Main Clamping Cylinder', desc: 'Pilot-operated check valve locks clamping jaws securely up to 640 kN—preventing pile slippage even under sudden hydraulic pressure drop.' },
    { num: '04', title: '360° Integrated Rototilt Head', desc: 'Full continuous hydraulic slewing paired with ±30° lateral tilt lets operators align sheet piles rapidly on uneven riverbank or bridge slopes.' },
    { num: '05', title: 'Synchronized Side-Grip Jaws', desc: 'Optional side-grip architecture picks up 16-meter piles directly from horizontal stacks without crane assistance, cutting crew costs in half.' },
    { num: '06', title: 'Hardox 500 Replaceable Jaw Teeth', desc: 'Modular serrated tungsten-alloy jaw inserts deliver aggressive grip on steel sheet, H-beam, and circular piles with 15-minute field swap.' }
  ],

  /* 15 Main Customer Distribution Markets (exact parity with reference map) */
  markets: [
    { name: 'United States', x: 19.5, y: 39.5, clients: '215+ Fleet Partners', flagship: 'JP-AD Augers, Skid Steer Tools & Quick Hitches', region: 'North America' },
    { name: 'Canada', x: 18.0, y: 25.0, clients: '94+ Contractors', flagship: 'JP-VR Vibro Rippers & Cold-Weather Breakers', region: 'North America' },
    { name: 'Brazil', x: 31.8, y: 69.0, clients: '68+ Dealers', flagship: 'JP-HB Rock Breakers & Quarry Buckets', region: 'South America' },
    { name: 'Chile', x: 26.8, y: 80.5, clients: '42+ Mining Fleets', flagship: 'JP-HB200 Quarry Breakers & Drum Cutters', region: 'South America' },
    { name: 'Argentina', x: 29.8, y: 83.5, clients: '36+ Infrastructure Partners', flagship: 'JP-SV Pile Drivers & Compactors', region: 'South America' },
    { name: 'France', x: 47.2, y: 34.0, clients: '112+ Rental Giants', flagship: 'JP-CB Crusher Buckets & Tilting Quick Hitches', region: 'Europe' },
    { name: 'Germany', x: 50.8, y: 30.5, clients: '138+ OEM & Rental Fleets', flagship: 'JP-DG Demolition Grapples & EN474 Hitches', region: 'Europe' },
    { name: 'South Africa', x: 54.0, y: 78.5, clients: '54+ Quarry Operators', flagship: 'Severe-Service Hardox 500 Rock Buckets', region: 'Africa' },
    { name: 'Saudi Arabia', x: 60.4, y: 46.5, clients: '88+ Mega-Project Fleets', flagship: 'JP-HB Silenced Breakers & Vibro Rippers', region: 'Middle East' },
    { name: 'United Arab Emirates', x: 63.4, y: 47.0, clients: '76+ Regional Distributors', flagship: 'JP-SV85 Vibro Hammers & Demolition Shears', region: 'Middle East' },
    { name: 'Russia', x: 69.5, y: 22.0, clients: '124+ Heavy Distributors', flagship: 'JP-SV Pile Drivers & Permafrost Vibro Rippers', region: 'CIS' },
    { name: 'Philippines', x: 81.2, y: 53.0, clients: '63+ Coastal Contractors', flagship: 'JP-SV50/SV70 Sheet Pile Drivers', region: 'Asia-Pacific' },
    { name: 'Indonesia', x: 79.8, y: 63.5, clients: '91+ Mining & Forestry Fleets', flagship: 'JP-LG Log Grabs & Rock Breakers', region: 'Asia-Pacific' },
    { name: 'Australia', x: 84.8, y: 77.5, clients: '148+ Dealer Locations', flagship: 'AS4772 Double-Lock Hitches & Earth Augers', region: 'Oceania' },
    { name: 'New Zealand', x: 92.2, y: 84.5, clients: '47+ Forestry & Civil Fleets', flagship: 'Tilting Hitches, Grapples & Drum Cutters', region: 'Oceania' }
  ],

  news: [
    {
      id: 'roi-crusher-buckets',
      category: 'Solutions',
      tag: 'Excavator Bucket',
      date: 'November 18, 2026',
      readTime: '6 min read',
      featured: true,
      image: 'assets/images/news-crusher.svg',
      title: 'The ROI of Durability: Why European Rental Giants Standardize on WG Jackpower Crusher Buckets for Asset Preservation',
      excerpt: 'How on-site jaw crushing with Hardox 500 wear liners reduces haulage emissions by 62% while pushing fleet utilization above 84% across Western Europe.',
      body: [
        'Across France, Germany, and the Benelux region, Tier-1 equipment rental fleets are shifting away from single-use transport of demolition debris toward integrated on-site material recycling. The WG Jackpower JP-CB40 Hydraulic Jaw Crusher Bucket transforms standard 22–32 ton excavators into mobile crushing stations capable of producing calibrated 15–120 mm aggregate directly on site.',
        'Fleet managers evaluating total cost of ownership consistently point to two failure modes in legacy crusher buckets: premature jaw-plate fatigue and hydraulic motor overheating during multi-shift operation. WG Jackpower addressed both at the metallurgical level—forging high-manganese reversible jaw plates paired with a direct-drive axial piston motor and automatic pressure-relief manifold.',
        'Across 14 audited European rental branches in 2026, units equipped with WG Jackpower crusher buckets recorded 38% lower unplanned maintenance downtime and achieved full capital payback within 7.4 months of deployment.'
      ]
    },
    {
      id: 'global-attachment-benchmark',
      category: 'Industry Insights',
      tag: 'Industry Insights',
      date: 'October 29, 2026',
      readTime: '5 min read',
      featured: false,
      image: 'assets/images/news-comparison.svg',
      title: 'Precision Engineering Benchmarks: What Global Attachment Dealers Actually Demand in 2026',
      excerpt: 'Beyond purchase price: why spare-parts interchangeability, EN474/CE documentation, and 48-hour technical telemetry support now decide long-term dealer loyalty.',
      body: [
        'Equipment dealers across North America, Oceania, and Europe no longer judge hydraulic attachment manufacturers purely by ex-works pricing. After surveying 140+ international dealer principals, WG Jackpower identified three decisive partnership criteria: verified metallurgical consistency, zero-delay hydraulic pin customization, and immediate wear-part availability.',
        'Every WG Jackpower attachment leaves our 17,000 ㎡ Changzhou smart facility with serialized ultrasonic weld inspection certificates, full CAD pin-dimension matching from our 2,400+ excavator hitch database, and standardized Parker/Rexroth hydraulic seal kits available worldwide.'
      ]
    },
    {
      id: 'bauma-2026-showcase',
      category: 'Company News',
      tag: 'Company News',
      date: 'October 12, 2026',
      readTime: '4 min read',
      featured: false,
      image: 'assets/images/news-bauma.svg',
      title: 'Beyond Machinery: Global Trust and Record Distributor Partnerships for WG Jackpower at bauma 2026',
      excerpt: 'Over 420 international dealers and fleet directors visited the WG Jackpower pavilion to test the flagship JP-SV85 Vibro Hammer and JP-QH30T Double-Lock Tilting Hitch.',
      body: [
        'At bauma 2026, WG Jackpower unveiled our next-generation Obsidian & Forged Gold attachment lineup—highlighted by live hydraulic demonstrations of the JP-SV85 52-ton class vibrating pile driver and the EN474-certified JP-QH30T 180° tilting quick hitch.',
        'During the four-day exhibition, WG Jackpower signed 19 new regional master distributor agreements spanning Germany, Australia, Saudi Arabia, Brazil, and Canada, expanding our global after-sales service footprint to over 95 countries and regions.'
      ]
    },
    {
      id: 'vibro-hammer-marine-piling',
      category: 'Solutions',
      tag: 'Piling Engineering',
      date: 'September 24, 2026',
      readTime: '5 min read',
      featured: false,
      image: 'assets/images/hero-piling.svg',
      title: 'High-Frequency Sheet Piling in Coastal Clay: Field Telemetry Report from the JP-SV70',
      excerpt: 'Real-world penetration rates and boom vibration isolation metrics recorded across a 1.8 km marine seawall reinforcement project in Southeast Asia.',
      body: [
        'Coastal infrastructure projects pose severe challenges for excavator-mounted vibro hammers due to variable dense sand lenses and strict noise ordinances. Deploying three WG Jackpower JP-SV70 units mounted on 38-ton carriers, contractors achieved an average 14-meter U-type sheet pile drive cycle of just 3.8 minutes.',
        'Accelerometer telemetry confirmed that WG Jackpower’s upgraded Korean elastomer damping array isolated 94.6% of peak harmonic forces from the excavator dipper stick.'
      ]
    },
    {
      id: 'double-lock-hitch-safety',
      category: 'Industry Insights',
      tag: 'Safety Standards',
      date: 'September 05, 2026',
      readTime: '4 min read',
      featured: false,
      image: 'assets/images/series-connection.svg',
      title: 'Understanding ISO 13031 & EN474 Double-Lock Quick Coupler Compliance for Rental Fleets',
      excerpt: 'A practical engineering guide to dual independent mechanical locking mechanisms, front-pin retention, and cab visual verification indicators.',
      body: [
        'Strict job-site safety mandates in Europe, the UK, Australia, and New Zealand now require automatic dual-locking quick couplers capable of retaining both front and rear attachment pins even in the event of complete hydraulic hose rupture.',
        'WG Jackpower’s JP-QH series incorporates an independent spring-actuated front safety knuckle combined with a pilot-checked rear hydraulic wedge—ensuring fail-safe mechanical engagement on every single attachment swap.'
      ]
    },
    {
      id: 'smart-welding-expansion',
      category: 'Company News',
      tag: 'Manufacturing',
      date: 'August 19, 2026',
      readTime: '3 min read',
      featured: false,
      image: 'assets/images/factory-facility.svg',
      title: 'WG Jackpower Commissions Ninth Automated Robotic CNC Welding & Stress-Relief Line',
      excerpt: 'Expanding annual production capacity to 4,250+ heavy hydraulic attachment sets with laser seam tracking and 100% ultrasonic weld verification.',
      body: [
        'To meet accelerating global OEM and distributor demand, WG Jackpower has commissioned our 9th automated production line inside our 17,000 ㎡ Changzhou manufacturing hub.',
        'The new robotic welding cells integrate real-time laser seam tracking and automated post-weld thermal stress relief, boosting structural fatigue life across our rock buckets, demolition grapples, and pile driver frames.'
      ]
    }
  ],

  history: [
    {
      year: '2026',
      title: 'Global Brand Elevation & 9th Smart Production Line',
      desc: 'Launched the next-generation WG Jackpower Obsidian & Forged Gold attachment architecture, expanding to 9 automated robotic welding lines, 1,428+ global clients, and 95+ export markets.'
    },
    {
      year: '2022',
      title: 'High-Tech Enterprise Certification & 20+ Engineering Patents',
      desc: 'Awarded National High-Tech Enterprise status with over 20 granted utility and design patents covering high-frequency vibro hammers, double-lock tilting hitches, and silenced hydraulic breakers.'
    },
    {
      year: '2020',
      title: 'European & Oceania Rental Fleet Expansion',
      desc: 'Achieved full TÜV Rheinland, CE, and ISO 9001 dual-system audits, establishing master distributor warehouses across Germany, France, Australia, and North America.'
    },
    {
      year: '2016',
      title: 'Dedicated 17,000 ㎡ Smart Machinery Park',
      desc: 'Commissioned our purpose-built heavy machinery manufacturing campus featuring 5-axis CNC boring centers, full-load hydraulic test benches, and metallurgical labs.'
    },
    {
      year: '2012',
      title: 'OEM / ODM Global Strategic Partnerships',
      desc: 'Scaled annual capacity past 2,500 attachment sets while supplying precision-engineered OEM quick hitches, augers, and grapples to leading international excavator brands.'
    },
    {
      year: '2009',
      title: 'International Export Division Founded',
      desc: 'Established WG Jackpower International Trading to deliver direct factory engineering, rapid spare-parts logistics, and multilingual dealer support worldwide.'
    },
    {
      year: '2002–2006',
      title: 'Precision Steel & Hydraulic Component Origins',
      desc: 'Founded in 2002 specializing in high-strength precision alloy steel tubing and hydraulic cylinder barrels—laying the metallurgical foundation for our 108-year industrial vision.'
    }
  ],

  dealers: [
    { region: 'Europe', country: 'Germany', company: 'Jackpower Central Europe GmbH', city: 'Munich & Duisburg', specialty: 'Demolition Grapples, EN474 Tilting Hitches, Crusher Buckets', phone: '+49 89 4120 8840' },
    { region: 'Europe', country: 'France', company: 'HexaForce Attachments SAS', city: 'Lyon', specialty: 'Rental Fleet Crusher Buckets & Vibro Hammers', phone: '+33 4 72 88 19 40' },
    { region: 'Europe', country: 'United Kingdom', company: 'TitanGrip Plant Equipment Ltd.', city: 'Birmingham', specialty: 'Double-Lock Quick Couplers & Silenced Breakers', phone: '+44 121 790 4420' },
    { region: 'North America', country: 'United States', company: 'WG Jackpower North America LLC', city: 'Houston, TX & Chicago, IL', specialty: 'Earth Augers, Skid Steer Attachments & Pile Drivers', phone: '+1 (713) 555-0194' },
    { region: 'North America', country: 'Canada', company: 'Boreal Heavy Attachments Inc.', city: 'Edmonton, AB', specialty: 'Permafrost Vibro Rippers & Quarry Buckets', phone: '+1 (780) 555-0148' },
    { region: 'Oceania', country: 'Australia', company: 'Southern Cross Jackpower Pty Ltd', city: 'Brisbane & Perth', specialty: 'AS4772 Double-Lock Hitches, Augers & Rock Buckets', phone: '+61 7 3188 9020' },
    { region: 'Oceania', country: 'New Zealand', company: 'Aotearoa Civil & Forestry Gear', city: 'Auckland', specialty: 'Log Grabs, Tilting Hitches & Drum Cutters', phone: '+64 9 884 2190' },
    { region: 'Asia', country: 'United Arab Emirates', company: 'Gulf Jackpower Equipment Trading', city: 'Dubai (Jebel Ali)', specialty: 'Mega-Project Hydraulic Breakers & Pile Drivers', phone: '+971 4 881 6200' },
    { region: 'Asia', country: 'Indonesia', company: 'PT Nusantara Jackpower Heavy', city: 'Jakarta & Balikpapan', specialty: 'Mining Rock Breakers & Forestry Grapples', phone: '+62 21 5088 3310' },
    { region: 'Asia', country: 'Philippines', company: 'Pacific Rim Piling Solutions', city: 'Manila', specialty: 'JP-SV50/SV70 Marine Sheet Pile Drivers', phone: '+63 2 8540 7720' },
    { region: 'South America', country: 'Brazil', company: 'Jackpower Brasil Maquinas Ltda', city: 'São Paulo', specialty: 'Quarry Breakers, Pulverizers & Buckets', phone: '+55 11 4040 8820' },
    { region: 'South America', country: 'Chile', company: 'Andes Mining Attachments SpA', city: 'Antofagasta', specialty: 'Severe-Service Hardox Buckets & Drum Cutters', phone: '+56 55 245 9100' },
    { region: 'CIS / Russian Speaking', country: 'Kazakhstan & CIS', company: 'Eurasia Jackpower Machinery', city: 'Almaty', specialty: 'Vibro Hammers, Rippers & Cold-Spec Breakers', phone: '+7 727 345 8810' },
    { region: 'Africa', country: 'South Africa', company: 'Cape Quarry Attachments (Pty) Ltd', city: 'Johannesburg', specialty: 'Hardox 500 Rock Buckets & Silenced Hammers', phone: '+27 11 568 4410' }
  ],

  videos: [
    { id: 'v1', category: 'Pile Driver / Vibro Hammer', duration: '02:48', title: 'JP-SV85 Driving 18m Interlocking Sheet Piles on Coastal Bridge Pier', carrier: '45 Ton Excavator', thumb: 'assets/images/hero-piling.svg', summary: 'Live hydraulic telemetry showcase demonstrating 360° slewing alignment, side-grip pickup, and high-frequency driving in dense coastal clay.' },
    { id: 'v2', category: 'Hydraulic Breaker', duration: '03:15', title: 'JP-HB200 Box-Silenced Breaker Continuous Basalt Quarry Bench Test', carrier: '32 Ton Excavator', thumb: 'assets/images/hero-excavator.svg', summary: 'Full-shift acoustic and impact energy test showing 155 mm alloy moil-point chisel performance and anti-blank-firing protection.' },
    { id: 'v3', category: 'Hydraulic Shear / Crusher', duration: '02:34', title: 'JP-DS350 Primary Concrete Column Demolition & Clean Rebar Separation', carrier: '30 Ton Excavator', thumb: 'assets/images/hero-demolition.svg', summary: 'Rapid cycle time speed-valve pulverization dismantling 600 mm reinforced concrete beams on an urban redevelopment project.' },
    { id: 'v4', category: 'Earth Auger', duration: '01:56', title: 'JP-AD15000 Planetary Auger Drilling 900 mm Solar Farm Foundations', carrier: '18 Ton Excavator', thumb: 'assets/images/series-hole-forming.svg', summary: 'High-torque tungsten-tipped rock auger cutting through compacted limestone strata with zero shaft wobble.' },
    { id: 'v5', category: 'Quick Hitch', duration: '01:42', title: 'JP-QH30T Double-Lock 180° Tilting Quick Hitch Safety Stress Test', carrier: '22 Ton Excavator', thumb: 'assets/images/series-connection.svg', summary: 'Demonstration of EN474 dual independent locking retention during simulated hydraulic hose failure and 90° grading tilt.' },
    { id: 'v6', category: 'Hydraulic Grapple', duration: '02:19', title: 'JP-DG30 Rotating Demolition Grapple Selective Recycling & Timber Sorting', carrier: '26 Ton Excavator', thumb: 'assets/images/series-grab.svg', summary: 'Precision 360° slewing control separating structural steel, masonry, and heavy logs in a European recycling yard.' },
    { id: 'v7', category: 'Excavator Bucket', duration: '02:55', title: 'JP-CB40 Hydraulic Jaw Crusher Bucket Converting Concrete to 40 mm Road Base', carrier: '25 Ton Excavator', thumb: 'assets/images/news-crusher.svg', summary: 'Direct on-site aggregate recycling eliminating dump truck haulage cycles for European rental fleet operators.' },
    { id: 'v8', category: 'Drum Cutter', duration: '02:27', title: 'JP-DC400 Twin-Drum Rotary Rock Cutter Profiling Urban Utility Trench', carrier: '28 Ton Excavator', thumb: 'assets/images/series-other.svg', summary: 'Low-vibration, precision-walled trench excavation adjacent to sensitive municipal infrastructure.' },
    { id: 'v9', category: 'Hydraulic Compactor', duration: '01:50', title: 'JP-HC25 Plate Compactor Slope Embankment & Bridge Abutment Backfill', carrier: '20 Ton Excavator', thumb: 'assets/images/factory-facility.svg', summary: '18-ton impulse compaction force achieving 98% Proctor density in half the passes of walk-behind rollers.' }
  ],

  /* Hitch Size Database Sample (interactive searchable carrier pin dimensions) */
  hitchDatabase: [
    { brand: 'Caterpillar', model: 'CAT 308 / 308E2', weight: '8 Ton', pinDia: '50 mm', dipperWidth: '200 mm', pinCenter: '320 mm', hitchModel: 'JP-QH08' },
    { brand: 'Caterpillar', model: 'CAT 320 / 320D / 320GC', weight: '20–22 Ton', pinDia: '80 mm', dipperWidth: '310 mm', pinCenter: '445 mm', hitchModel: 'JP-QH20 / JP-QH30T' },
    { brand: 'Caterpillar', model: 'CAT 330 / 336', weight: '30–36 Ton', pinDia: '90 / 100 mm', dipperWidth: '385 mm', pinCenter: '510 mm', hitchModel: 'JP-QH35' },
    { brand: 'Komatsu', model: 'PC200-8 / PC210LC-11', weight: '20–22 Ton', pinDia: '80 mm', dipperWidth: '325 mm', pinCenter: '460 mm', hitchModel: 'JP-QH20' },
    { brand: 'Komatsu', model: 'PC300 / PC350LC', weight: '30–36 Ton', pinDia: '90 mm', dipperWidth: '390 mm', pinCenter: '515 mm', hitchModel: 'JP-QH35' },
    { brand: 'Volvo', model: 'EC210 / EC220E', weight: '21–24 Ton', pinDia: '80 mm', dipperWidth: '325 mm', pinCenter: '450 mm', hitchModel: 'JP-QH20 / JP-QH30T' },
    { brand: 'Hitachi', model: 'ZX200 / ZX210LC-6', weight: '20–22 Ton', pinDia: '80 mm', dipperWidth: '312 mm', pinCenter: '445 mm', hitchModel: 'JP-QH20' },
    { brand: 'Hitachi', model: 'ZX350LC / ZX470', weight: '35–47 Ton', pinDia: '100 mm', dipperWidth: '410 mm', pinCenter: '550 mm', hitchModel: 'JP-QH45' },
    { brand: 'SANY', model: 'SY215C / SY245H', weight: '21–25 Ton', pinDia: '80 mm', dipperWidth: '310 mm', pinCenter: '460 mm', hitchModel: 'JP-QH20' },
    { brand: 'Doosan / Develon', model: 'DX225LC / DX300LC', weight: '22–30 Ton', pinDia: '80 / 90 mm', dipperWidth: '335 mm', pinCenter: '462 mm', hitchModel: 'JP-QH25' },
    { brand: 'Kobelco', model: 'SK210LC-10 / SK260', weight: '21–26 Ton', pinDia: '80 mm', dipperWidth: '315 mm', pinCenter: '450 mm', hitchModel: 'JP-QH20' },
    { brand: 'Kubota', model: 'KX080-4 / U55-4', weight: '5.5–8 Ton', pinDia: '45 / 50 mm', dipperWidth: '175 mm', pinCenter: '295 mm', hitchModel: 'JP-QH06 / JP-QH08' }
  ]
};
