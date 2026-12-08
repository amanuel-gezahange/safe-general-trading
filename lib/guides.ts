import { company } from "@/lib/data";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list shown after the paragraphs. */
  list?: string[];
};

export type Guide = {
  slug: string;
  /** Page heading and search title. */
  title: string;
  /** Short label for cards and links. */
  shortTitle: string;
  /** One or two sentences: meta description and card text. */
  description: string;
  /** Search phrases this guide answers (keywords tag). */
  keywords: string[];
  /** ISO dates, shown on the page and in the Article markup. */
  published: string;
  updated: string;
  intro: string[];
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
  /** Product slugs shown as cards under the guide; the guide is linked from those product pages. */
  products: string[];
};

/**
 * Buyer guides. Plain text only.
 * Product figures must match lib/data.ts; statements about how SGT works must
 * match what the rest of the site says. No claims about customs or licensing rules.
 */
export const guides: Guide[] = [
  {
    slug: "how-to-choose-a-chemical-importer-in-ethiopia",
    title: "How to Choose a Chemical Importer in Ethiopia",
    shortTitle: "Choosing a chemical importer",
    description:
      "What to check before you buy from a chemical importer in Ethiopia: batch documents, source, specification, packaging and continuity of supply.",
    keywords: [
      "chemical importer in Ethiopia",
      "chemical importers in Ethiopia",
      "chemical supplier in Addis Ababa",
      "how to choose a chemical supplier",
    ],
    published: "2026-12-07",
    updated: "2026-12-07",
    intro: [
      "For a manufacturer, the raw material decides the product. A drum of surfactant that is weaker than its label, or a bag of alkali that has absorbed moisture, shows up later as a failed batch, a customer complaint or a formula that suddenly needs more material to do the same job.",
      "Most of that risk is settled when you pick the importer. These are the checks that separate a reliable chemical importer in Ethiopia from a trader who is simply reselling whatever arrived.",
    ],
    sections: [
      {
        heading: "1. Ask for the documents that belong to the batch",
        paragraphs: [
          "Every industrial chemical leaves the factory with a Certificate of Analysis (COA): the manufacturer's test results for that specific batch. A serious importer hands it over without being asked twice, and the batch number on the certificate matches the number printed on the drums or bags you receive.",
          "Ask for the Safety Data Sheet (SDS) as well. It tells your staff how to store and handle the material and what to do in an accident.",
        ],
      },
      {
        heading: "2. Find out where the material comes from",
        paragraphs: [
          "Material bought directly from the manufacturer arrives in the manufacturer's own sealed packaging, labelled with the producer's name, the grade, the batch number and the net weight. Material that has been opened, re-packed or relabelled along the way is much harder to trust, because nobody can say what happened to it in between.",
          "A good importer can tell you who made the product and shows you the original labels.",
        ],
      },
      {
        heading: "3. Compare the specification, not only the price",
        paragraphs: [
          "Two offers for the same chemical are rarely the same product. Surfactants are sold by active matter: LABSA at 96% active does more cleaning per kilogram than a lower grade, so the cheaper drum can be the more expensive one once you work out the cost per kilogram of active ingredient.",
          "Put the specification sheets side by side before you compare prices: active content or purity, colour, moisture and the limits on impurities such as iron or chloride.",
        ],
      },
      {
        heading: "4. Check that the packaging suits your plant",
        paragraphs: [
          "Liquids usually come in drums of around 200 kg or in bulk tanks; powders and flakes in 25 kg or 50 kg lined bags. Confirm the pack size, how it will be delivered and whether you can move and store it safely. Moisture-sensitive materials such as caustic soda and soda ash need intact inner liners.",
        ],
      },
      {
        heading: "5. Look at range and continuity",
        paragraphs: [
          "A production line stops when one input runs out. An importer who carries the related materials you use, and who can tell you honestly what is in stock and what is on the water, saves you from chasing several suppliers and from changing formulas when a grade disappears.",
        ],
      },
      {
        heading: "Questions to ask before you order",
        paragraphs: [],
        list: [
          "Who manufactured this batch, and can I see the original label?",
          "Can you send the Certificate of Analysis for the batch I will receive?",
          "What are the active content or purity and the impurity limits?",
          "What pack sizes are available, and how is it delivered?",
          "Is the same grade available for repeat orders?",
        ],
      },
      {
        heading: `How ${company.name} works`,
        paragraphs: [
          `${company.name} is a chemical importer and supplier based in ${company.address.city}. We import directly from verified international manufacturers, supply a Certificate of Analysis with every batch, and test shipments for active content, colour, viscosity and purity before distribution.`,
          "Tell us the product and the quantity you need and we will send the specification and a quotation.",
        ],
      },
    ],
    faq: [
      {
        question: "What documents should a chemical importer provide?",
        answer:
          "At minimum a Certificate of Analysis for the batch you receive, with a batch number that matches the packaging, and the Safety Data Sheet for the product.",
      },
      {
        question: "Why is the cheapest offer not always the cheapest material?",
        answer:
          "Chemicals are sold at different strengths. A grade with lower active content or purity needs more material to do the same job, so compare the cost per kilogram of active ingredient, not the price per drum or bag.",
      },
      {
        question: "Who imports industrial chemicals in Ethiopia?",
        answer: `${company.name} imports industrial chemicals and raw materials directly from verified international manufacturers and supplies them to manufacturers across ${company.address.country} from ${company.address.city}.`,
      },
    ],
    products: ["labsa-96", "sles-70", "caustic-soda-flakes", "soda-ash-light"],
  },
  {
    slug: "detergent-raw-materials-explained",
    title: "Detergent Raw Materials: LABSA, SLES, Caustic Soda and Soda Ash Explained",
    shortTitle: "Detergent raw materials explained",
    description:
      "What LABSA, SLES, caustic soda and soda ash each do in powder and liquid detergents, and which figures to check when buying them in Ethiopia.",
    keywords: [
      "detergent raw materials in Ethiopia",
      "detergent chemicals in Ethiopia",
      "LABSA supplier in Ethiopia",
      "SLES supplier in Ethiopia",
    ],
    published: "2026-12-07",
    updated: "2026-12-07",
    intro: [
      "Almost every laundry powder, dishwashing liquid and multipurpose cleaner is built from the same few raw materials. Knowing what each one does makes it easier to buy the right grade and to see where a formula's cost really sits.",
    ],
    sections: [
      {
        heading: "LABSA: the main cleaning agent",
        paragraphs: [
          "LABSA (linear alkyl benzene sulphonic acid, often just called sulphonic acid) is the primary active ingredient in most detergents. It generates foam and dissolves grease.",
          "LABSA is an acid, so it is neutralised in the formula with an alkali, usually caustic soda or soda ash. The neutralised form is the surfactant that does the cleaning.",
          "What to check: active matter (96% or higher for the standard grade), free oil, free sulfuric acid and colour. Higher active matter means more cleaning power per kilogram.",
        ],
      },
      {
        heading: "SLES: foam and mildness for liquids",
        paragraphs: [
          "SLES (sodium lauryl ether sulfate) gives rich, stable foam and is milder on skin than harsher primary surfactants. It is the backbone of shampoos, liquid hand soaps, body washes and dishwashing liquids, and it thickens easily with salt, which lets a producer set the viscosity of a liquid product.",
          "What to check: active matter (70% is the standard paste), pH of a 1% solution, colour, and the limits on unsulfated matter and sodium sulfate.",
        ],
      },
      {
        heading: "Caustic soda: neutraliser and soap maker",
        paragraphs: [
          "Caustic soda (sodium hydroxide) is a strong base. In detergents it neutralises LABSA and adjusts pH; in soap making it reacts with fats and oils to produce soap. It is sold as flakes or pearls.",
          "What to check: purity (99% for flakes), and low sodium carbonate, chloride and iron. It absorbs moisture from the air, so the bag's inner liner must be intact.",
        ],
      },
      {
        heading: "Soda ash: builder and water softener",
        paragraphs: [
          "Soda ash light (sodium carbonate) softens hard water by removing calcium and magnesium, which lets the surfactant work properly. It also provides alkalinity and bulk in powder detergents.",
          "What to check: total alkali (99.2% as sodium carbonate), chloride, iron and insoluble matter.",
        ],
      },
      {
        heading: "Which materials go into which product",
        paragraphs: [],
        list: [
          "Laundry powder: LABSA, soda ash light, and an alkali to neutralise.",
          "Dishwashing liquid: LABSA and SLES, neutralised with caustic soda, thickened with salt.",
          "Liquid hand soap and shampoo: SLES as the main surfactant.",
          "Laundry and toilet soap bars: caustic soda with fats and oils.",
        ],
      },
      {
        heading: "Buying these materials in Ethiopia",
        paragraphs: [
          `${company.name} imports all four directly from verified international manufacturers and supplies them from ${company.address.city} with a Certificate of Analysis for every batch. Open any product below for its full specification and pack sizes, or request a quotation with the quantities you need.`,
        ],
      },
    ],
    faq: [
      {
        question: "What is the main raw material in detergent?",
        answer:
          "The surfactant. In most powder and liquid detergents that is LABSA, neutralised with an alkali such as caustic soda or soda ash. Liquid products usually add SLES for foam and mildness.",
      },
      {
        question: "What is the difference between LABSA and SLES?",
        answer:
          "LABSA is a strong, economical cleaning agent used as the primary surfactant in detergents; it is an acid and must be neutralised. SLES is milder, foams richly and thickens with salt, so it is used in shampoos, hand soaps and dishwashing liquids.",
      },
      {
        question: "Why is soda ash added to washing powder?",
        answer:
          "It softens hard water so the surfactant can clean effectively, and it adds alkalinity and bulk to the powder.",
      },
    ],
    products: ["labsa-96", "sles-70", "caustic-soda-flakes", "soda-ash-light"],
  },
  {
    slug: "caustic-soda-flakes-grades-packaging-handling",
    title: "Caustic Soda Flakes: Grades, Packaging and Safe Handling",
    shortTitle: "Caustic soda: grades and safe handling",
    description:
      "How to read a caustic soda flakes specification, why the packaging matters, and how to store, dissolve and handle sodium hydroxide safely.",
    keywords: [
      "caustic soda supplier in Ethiopia",
      "caustic soda flakes in Ethiopia",
      "sodium hydroxide supplier in Addis Ababa",
      "caustic soda safe handling",
    ],
    published: "2026-12-07",
    updated: "2026-12-07",
    intro: [
      "Caustic soda (sodium hydroxide, NaOH) is one of the most widely used industrial chemicals: soap makers react it with fats and oils, detergent producers use it to neutralise LABSA, and many plants use it for cleaning and pH control. It is also one of the more hazardous materials on a factory floor, so buying the right grade and handling it properly both matter.",
    ],
    sections: [
      {
        heading: "Flakes or pearls?",
        paragraphs: [
          "Both are solid sodium hydroxide and do the same chemical job. Flakes are the common form for soap and detergent production. Pearls are small beads that flow and dose more easily and dissolve quickly, which suits automated lines.",
        ],
      },
      {
        heading: "Reading the specification",
        paragraphs: [
          "The standard flake grade is 99% sodium hydroxide. The other lines on the specification are impurities, and lower is better:",
        ],
        list: [
          "Sodium carbonate (0.9% or less): forms when caustic soda absorbs carbon dioxide from the air. A high figure means less active material.",
          "Sodium chloride (0.15% or less): salt left from manufacturing.",
          "Iron (0.005% or less): matters for colour, especially in white soap.",
          "Appearance: white, odourless flakes. Grey, damp or caked material has usually been exposed to air.",
        ],
      },
      {
        heading: "Why the packaging matters",
        paragraphs: [
          "Caustic soda pulls moisture and carbon dioxide out of the air. Left exposed it turns sticky, cakes and loses strength. That is why it is packed in 25 kg woven bags with a double inner polyethylene liner. Check that liners are intact on delivery, and reseal any bag you open.",
        ],
      },
      {
        heading: "Storage",
        paragraphs: [],
        list: [
          "Keep bags dry, sealed and off the floor on pallets.",
          "Store away from acids.",
          "Keep away from aluminium, zinc and tin, which caustic soda attacks, releasing flammable hydrogen gas.",
          "Use the oldest stock first.",
        ],
      },
      {
        heading: "Dissolving and handling safely",
        paragraphs: [
          "Caustic soda causes severe burns to skin and eyes, and dissolving it releases a lot of heat. Follow the product's Safety Data Sheet. The basic rules are:",
        ],
        list: [
          "Wear chemical goggles or a face shield, alkali-resistant gloves, an apron and closed boots.",
          "Always add caustic soda slowly to cold water while stirring. Never pour water onto caustic soda: it can boil and spatter violently.",
          "Use steel or suitable plastic vessels, never aluminium.",
          "Work with good ventilation and avoid breathing the dust or mist.",
          "If it touches skin or eyes, rinse immediately with plenty of running water for at least 15 minutes and get medical help.",
        ],
      },
      {
        heading: "Buying caustic soda in Ethiopia",
        paragraphs: [
          `${company.name} imports caustic soda flakes 99% directly from verified international manufacturers and supplies them from ${company.address.city} with a Certificate of Analysis for every batch. For the current price, request a quotation with the quantity you need.`,
        ],
      },
    ],
    faq: [
      {
        question: "Is caustic soda the same as sodium hydroxide?",
        answer:
          "Yes. Caustic soda is the common trade name for sodium hydroxide (NaOH). It is also called lye.",
      },
      {
        question: "Should I add caustic soda to water or water to caustic soda?",
        answer:
          "Always add caustic soda slowly to water while stirring. Adding water to caustic soda can make it boil and spatter.",
      },
      {
        question: "How should caustic soda flakes be stored?",
        answer:
          "In sealed, lined bags, in a dry place, off the floor, away from acids and away from aluminium and zinc.",
      },
    ],
    products: ["caustic-soda-flakes", "caustic-soda-pearls", "soda-ash-light"],
  },
  {
    slug: "how-to-read-a-certificate-of-analysis",
    title: "How to Read a Certificate of Analysis (COA)",
    shortTitle: "Reading a Certificate of Analysis",
    description:
      "A plain guide to the Certificate of Analysis for industrial chemicals: what each part means, how to compare results with limits, and warning signs to look for.",
    keywords: [
      "certificate of analysis chemical",
      "how to read a COA",
      "COA chemical supplier in Ethiopia",
      "chemical quality documents",
    ],
    published: "2026-12-07",
    updated: "2026-12-07",
    intro: [
      "A Certificate of Analysis (COA) is the manufacturer's test report for one specific batch of a chemical. It is the simplest proof that the material you are buying is what the label says, and it takes two minutes to read once you know where to look.",
    ],
    sections: [
      {
        heading: "What a COA contains",
        paragraphs: [],
        list: [
          "Product name and grade, for example LABSA 96%.",
          "Batch or lot number, and the manufacturing date (often an expiry or retest date too).",
          "A table of test parameters: what was measured.",
          "The specification for each parameter: the limit the product must meet.",
          "The result for this batch: what the laboratory actually measured.",
          "The test method, and the name or stamp of the quality control department.",
        ],
      },
      {
        heading: "Reading the table",
        paragraphs: [
          "Each row compares a result with a limit. The symbol tells you which direction is good: \"≥ 96%\" means the result must be 96% or higher; \"≤ 1.5%\" means it must be 1.5% or lower.",
          "Take LABSA 96% as an example. The specification asks for active matter of 96% or more, free oil of 1.5% or less, free sulfuric acid of 1.5% or less, and a colour value of 30 or less. A batch showing 96.4% active matter and 1.1% free oil passes both lines. A batch showing 94% active matter does not, whatever the label says.",
          "Active matter or purity is the line that decides how much work a kilogram of the material does. The impurity lines affect colour, smell, stability and how the material behaves in your process.",
        ],
      },
      {
        heading: "Match the certificate to the delivery",
        paragraphs: [
          "A COA only proves something about the batch it names. Compare the batch number on the certificate with the number printed on the drums or bags you received. If they differ, the certificate belongs to different material.",
        ],
      },
      {
        heading: "COA, SDS and TDS: three different documents",
        paragraphs: [],
        list: [
          "COA (Certificate of Analysis): test results for one batch.",
          "SDS (Safety Data Sheet): hazards, storage, handling and first aid for the product.",
          "TDS (Technical Data Sheet): the general specification and typical uses of the product.",
        ],
      },
      {
        heading: "Warning signs",
        paragraphs: [],
        list: [
          "No batch number or no date.",
          "A batch number that does not match the packaging.",
          "Results that are exactly equal to the limits on every line.",
          "The same certificate supplied for deliveries months apart.",
          "No manufacturer name, or a certificate issued by someone other than the producer with no explanation.",
        ],
      },
      {
        heading: `COAs from ${company.name}`,
        paragraphs: [
          `Every batch ${company.name} supplies comes with a Certificate of Analysis, and shipments are tested for active content, colour, viscosity and purity before distribution. You can ask for the COA when you request a quotation.`,
        ],
      },
    ],
    faq: [
      {
        question: "What is a Certificate of Analysis?",
        answer:
          "A document from the manufacturer's laboratory showing the test results for one specific batch of a chemical, compared against the product's specification.",
      },
      {
        question: "What is the difference between a COA and an SDS?",
        answer:
          "A COA reports the quality test results for a batch. An SDS (Safety Data Sheet) describes the product's hazards and how to store and handle it safely.",
      },
      {
        question: "Do you provide a Certificate of Analysis?",
        answer:
          "Yes. Every batch is supplied with a Certificate of Analysis.",
      },
    ],
    products: ["labsa-96", "sles-70", "glycerin"],
  },
];

export const guidesForProduct = (slug: string) =>
  guides.filter((guide) => guide.products.includes(slug));
