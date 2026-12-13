// Everything the site says about Ak lives in this file and in data/projects.ts,
// so updating the portfolio is an edit here, not a hunt through components.
//
// Lines marked TODO(Ak) are placeholders for facts that are not in the repos yet.
// Any line that starts with "[" is a placeholder and is hidden on the page
// until it is filled in.

export const profile = {
  name: "Ak David",
  fullName: "David Akinwumi",
  role: "Full-Stack Developer",
  location: "Lagos, Nigeria",
  email: "akdavid4real@gmail.com",
  phone: "+234 810 086 5582",
  whatsapp: "2348100865582",
  // TODO(Ak): put your CV in /public (e.g. /public/ak-david-cv.pdf) and set the path here.
  // The "Download CV" buttons stay hidden while this is empty.
  cvUrl: "",
  socials: {
    github: "https://github.com/akdavid4real",
    linkedin: "https://www.linkedin.com/in/david-akinwumi-tech/",
    x: "https://x.com/ak_david_",
  },
  current: {
    title: "Full-Stack Developer",
    company: "NactiveHealth",
    companyUrl: "https://nactivehealth.com/",
  },
  // Year Ak started building for clients; the "years shipping" counter is worked out from it.
  startedYear: 2023,
  headline:
    "I design the data model, write the API, wire up the payments and ship the interface. Health, education and commerce products built for how people in Nigeria actually pay, connect and work.",
  about: [
    "I'm a full-stack developer in Lagos. Since February 2026 I've been building NactiveHealth, a digital health platform for Nigeria. Before that I shipped production systems for schools, a church, a registration agency and a handful of small businesses.",
    "I work across the stack in TypeScript, from Next.js on the front to Node.js and Express behind it, and I write Java with Spring Boot when a service wants stricter structure. MongoDB or PostgreSQL underneath, depending on the shape of the data.",
    "The parts I care most about are the ones users never see: payment webhooks that can't double-charge, roles that can't leak data across accounts, and money stored in kobo so the totals always add up.",
  ],
}

// The "How I build" section. Each entry is backed by code in a public repo;
// the snippets are that code with parts cut out (marked with ...), not rewrites.
export interface Practice {
  id: string
  title: string
  summary: string
  points: string[]
  source: { label: string; href: string }
  file: string
  language: "ts" | "js" | "java"
  code: string
}

export const practices: Practice[] = [
  {
    id: "payments",
    title: "Payments that can't double-charge",
    summary:
      "Paystack retries webhooks, and the browser verifies the same payment at the same time. CLEOHN's checkout survives both.",
    points: [
      "HMAC-SHA512 signature check with a timing-safe compare",
      "Order flips to paid in one guarded update, so stock drops exactly once",
      "Reconcile script for payments Paystack confirmed but we missed",
    ],
    source: { label: "CLEOHN", href: "https://github.com/akdavid4real/CLEOHN" },
    file: "app/api/webhooks/paystack/route.ts",
    language: "ts",
    code: `// Paystack retries webhooks, so handlers must be idempotent and must never
// downgrade an order that has already been marked as paid.
async function markOrderPaidAndDecrementStock(orderId: string): Promise<boolean> {
  const updated = await db
    .update(orders)
    .set({ status: "processing", paymentStatus: "paid" })
    .where(and(eq(orders.id, orderId), ne(orders.paymentStatus, "paid")))
    .returning({ id: orders.id });

  if (updated.length === 0) {
    return false;
  }

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));

  for (const item of items) {
    if (item.productId) {
      await db
        .update(products)
        .set({ stock: sql\`GREATEST(COALESCE(\${products.stock}, 0) - \${item.quantity}, 0)\` })
        .where(eq(products.id, item.productId));
    }
  }

  return true;
}`,
  },
  {
    id: "roles",
    title: "Access control by role",
    summary:
      "QuickBite has four kinds of user on one API. Every endpoint says who may call it, and owners can only touch their own restaurant.",
    points: [
      "Customers, restaurant owners, riders and admins on one Spring Boot API",
      "Method-level rules with an ownership check, not just a role check",
      "Same idea in EduFlow: separate admin, teacher and parent portals",
    ],
    source: { label: "QuickBite", href: "https://github.com/akdavid4real/quickbite" },
    file: "controller/MenuController.java",
    language: "java",
    code: `@RestController
@RequestMapping("/api/menu")
public class MenuController {

    @PostMapping("/{restaurantId}")
    @PreAuthorize("hasRole('RESTAURANT_OWNER') and @providerAccess.canOperate(authentication.name)")
    public ResponseEntity<APIResponse<MenuItemResponse>> addMenuItem(
            @PathVariable Long restaurantId,
            @Valid @RequestBody MenuItemRequest menuItemRequest,
            @AuthenticationPrincipal UserDetails userDetails) {
        MenuItemResponse menuItemResponse =
                menuItemService.addMenuItem(restaurantId, menuItemRequest, userDetails.getUsername());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(APIResponse.success("Menu item added successfully", menuItemResponse));
    }
}

// CartController.java
@PostMapping("/add")
@PreAuthorize("hasRole('CUSTOMER')")
public ResponseEntity<APIResponse<CartResponse>> addItemToCart(...) { ... }`,
  },
  {
    id: "money",
    title: "Money maths that adds up",
    summary:
      "SplitEasy settles group expenses in naira with the fewest possible transfers. Amounts live in kobo and the ledger has to balance to zero.",
    points: [
      "Integer kobo everywhere, no floating-point naira",
      "Refuses to settle a ledger that doesn't sum to zero",
      "Exact search for the minimum number of transfers, with pruning",
    ],
    source: { label: "SplitEasy", href: "https://github.com/akdavid4real/SplitEasy" },
    file: "backend/src/services/debt-simplifier.js",
    language: "js",
    code: `function validateBalances(balances) {
  if (!Array.isArray(balances)) {
    throw new AppError("Balances must be an array", 500, "INVALID_BALANCES");
  }

  const total = balances.reduce((sum, item) => sum + Number(item.amountMinor || 0), 0);
  if (total !== 0) {
    throw new AppError("Balances do not add up to zero", 500, "UNBALANCED_LEDGER", { totalMinor: total });
  }
}

function exactSimplify(accounts) {
  const amounts = accounts.map((account) => account.amountMinor);
  let bestKnown = Number.POSITIVE_INFINITY;

  function search(start, transfers) {
    while (start < amounts.length && amounts[start] === 0) start += 1;
    if (start === amounts.length) {
      bestKnown = Math.min(bestKnown, transfers.length);
      return transfers.slice();
    }
    if (transfers.length >= bestKnown) return null;
    // ...settle against each account with the opposite sign, then backtrack
  }
}`,
  },
  {
    id: "ai",
    title: "AI features, with the keys kept server-side",
    summary:
      "EduFlow writes report-card remarks with Gemini. The assistant on this site runs the same way: the browser never sees the API key.",
    points: [
      "Gemini behind a Next.js route handler, key only in server env",
      "History trimmed and cleaned before it goes to the model",
      "Grounded on this site's own project data, not made-up claims",
    ],
    source: { label: "This site", href: "https://github.com/akdavid4real/ak-david-portfolio" },
    file: "app/api/chat/route.ts",
    language: "ts",
    code: `const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY
if (!apiKey) {
  return NextResponse.json({ error: "The chat isn't set up yet." }, { status: 503 })
}

// Keep the request small: last 12 turns, each capped in length.
const recent = messages
  .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
  .slice(-12)
  .map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content.slice(0, 2000) }],
  }))

// Gemini needs the history to open with a user turn.
while (recent.length > 0 && recent[0].role === "model") recent.shift()

const response = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/\${GEMINI_MODEL}:generateContent\`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
  body: JSON.stringify({
    systemInstruction: { parts: [{ text: buildPortfolioContext() }] },
    contents: recent,
  }),
})`,
  },
]

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native (Expo)"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Spring Boot (Java)", "REST APIs", "Socket.io"],
  },
  {
    group: "Data",
    items: ["MongoDB", "PostgreSQL", "SQLite / Turso", "Prisma", "Drizzle ORM"],
  },
  {
    group: "Integrations",
    items: ["Paystack", "Cloudinary", "Gemini AI", "Vercel", "Git & GitHub"],
  },
]

export interface ExperienceItem {
  title: string
  company: string
  location: string
  period: string
  current?: boolean
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    title: profile.current.title,
    company: profile.current.company,
    location: "Lagos, Nigeria",
    period: "Feb 2026 to Present",
    current: true,
    points: [
      "Full-stack developer on a platform where patients in Nigeria find verified doctors, book appointments, hold video consultations and manage their health records.",
      // TODO(Ak): replace with one thing you built or shipped there, ideally with a number
      // (users, doctors onboarded, response time, features shipped).
      "[One thing you built there, with a number if you have one]",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "DevSocial",
    location: "Remote",
    // TODO(Ak): confirm this is still ongoing, or give an end date.
    period: "Aug 2024 to Present",
    points: [
      "Lead development of a social platform for developers with live chat, feeds and an XP system.",
      "Rebuilt the API in Spring Boot for version 2, with a React and Vite frontend.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "The Nest Church",
    location: "Lagos, Nigeria",
    period: "Jun 2024 to Aug 2024",
    points: [
      "Built and deployed the church's management system: events, content and member-facing pages.",
      "Wrote the Express and MongoDB API behind it and the responsive Next.js frontend.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Educeptis",
    location: "Lagos, Nigeria",
    period: "Jan 2024 to May 2024",
    points: [
      "Built dashboards, form workflows and backend APIs for an education platform.",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Self-employed",
    location: "Lagos, Nigeria",
    period: "2023 to early 2024",
    points: [
      "Designed and built websites and landing pages for small businesses with React, Node.js and MongoDB.",
    ],
  },
]
