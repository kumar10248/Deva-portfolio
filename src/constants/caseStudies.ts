import type { CaseStudy } from "@/types/products";

/**
 * Every technical statement here comes from the project's public source code,
 * its README, the résumé, or details confirmed by the author. Leave a section
 * out rather than filling it with assumptions.
 */

export const karyoflow: CaseStudy = {
  problem: [
    "Team work tends to scatter: tasks in one tool, meeting notes in another, attendance in a spreadsheet. Nobody has one place that answers what needs doing next.",
    "Karyoflow brings projects, tasks, meetings and attendance into a single workspace, and keeps everyone's view current as work changes.",
  ],
  role: [
    "Karyoflow is my own SaaS product. I build the application and run its deployment.",
  ],
  architecture: {
    summary:
      "A React client talks to an Express API over HTTP and holds a Socket.IO connection for live updates. MongoDB stores application data.",
    nodes: [
      { name: "React client", detail: "Boards, calendar, notifications" },
      { name: "Node.js + Express", detail: "REST API and Socket.IO server" },
      { name: "MongoDB", detail: "Application data" },
    ],
    note: "The application runs in Docker on a Contabo VPS and is deployed through a self-hosted Coolify instance.",
  },
  implementation: [
    {
      title: "Task management",
      body: "Tasks carry assignees, deadlines, priorities and status. The same work can be viewed on a Kanban board or a calendar, with search and filters across it.",
    },
    {
      title: "Real-time updates",
      body: "Socket.IO pushes task changes, new assignments and notifications to connected team members, so boards stay current without a page refresh.",
    },
    {
      title: "Collaboration on the task itself",
      body: "Comments and file attachments live on the task, which keeps the discussion next to the work it is about.",
    },
    {
      title: "Deployment",
      body: "Services are containerised with Docker. Coolify handles builds and releases on a VPS that I manage.",
    },
  ],
  decisions: [
    {
      choice: "Self-hosted Coolify on a VPS instead of a managed platform",
      tradeoff:
        "I control the server and the whole deployment path. In exchange, updates, backups and server health are my responsibility.",
    },
    {
      choice: "Socket.IO alongside a REST API",
      tradeoff:
        "Users see changes as they happen. The server has to hold long-lived connections, which suits a persistent Node.js process better than short-lived functions.",
    },
  ],
  results: ["Publicly launched on December 12, 2026."],
};

export const propfirmspromo: CaseStudy = {
  problem: [
    "Proprietary trading firms sell evaluation challenges with different account sizes, fees, profit splits, payout speeds and drawdown rules. Comparing them means opening many sites, and discount codes found elsewhere often go stale.",
    "PropFirmsPromo puts firms, their terms and current offers in one place, so a trader can compare before paying for a challenge.",
  ],
  role: [
    "I worked on the platform's comparison and discovery features, its responsive interface, and the Clerk authentication integration.",
  ],
  implementation: [
    {
      title: "Firm comparison",
      body: "A side-by-side view lines up account size, challenge price, profit split, payout speed and drawdown limits for each firm.",
    },
    {
      title: "Offers and discovery",
      body: "Visitors can search by firm, account size or price, and browse by category such as forex, crypto, futures or most affordable. Offers show the discount and its code together.",
    },
    {
      title: "Application structure",
      body: "The site is built with the Next.js App Router, React, TypeScript and Tailwind CSS. Clerk provides sign-in and account management.",
    },
  ],
  decisions: [
    {
      choice: "Clerk for authentication",
      tradeoff:
        "Sign-in and session handling come from a dedicated service rather than custom code. The cost is a dependency on an external provider.",
    },
  ],
};

export const reviewai: CaseStudy = {
  problem: [
    "Code review feedback is most useful when it points at a specific line and says how serious the issue is. A general-purpose chat reply does neither consistently.",
    "ReviewAI turns a model's response into structured review data: line-level comments with severity, category and a suggested fix.",
  ],
  role: [
    "I designed and built the project end to end: the Next.js client, the Express API, the data model and the model integration.",
  ],
  architecture: {
    summary:
      "The client submits code to an Express API. The API authenticates the user, applies rate limits, asks the model for a JSON review, cleans the result and stores it.",
    nodes: [
      { name: "Next.js client", detail: "Monaco editor and diff view" },
      { name: "Express API", detail: "JWT auth and rate limits" },
      { name: "Groq API", detail: "Llama 3.3 70B, JSON output" },
      { name: "Normaliser", detail: "Parses and validates fields" },
      { name: "MongoDB", detail: "Reviews and comments" },
    ],
  },
  implementation: [
    {
      title: "Structured output",
      body: "The prompt asks for one JSON object with a summary, a score, two to six comments and a full corrected version of the code. Each comment has a line number, severity and category.",
    },
    {
      title: "Before and after",
      body: "Monaco's diff editor shows the submitted code next to the corrected version, so a suggestion can be judged in context.",
    },
    {
      title: "Share links",
      body: "A review can be shared through a random token that expires after seven days and can be revoked earlier. The public response leaves out the owner's ID.",
    },
    {
      title: "Access and cost control",
      body: "Reviews are limited to ten per user per hour because every request calls an external model API. Login attempts have a separate limit, and changing a password invalidates older tokens.",
    },
  ],
  challenges: [
    {
      title: "Model output cannot be trusted as-is",
      body: "Responses sometimes arrive with text around the JSON, unknown categories, or an entire fix on one line. The service extracts the JSON, maps unknown values to allowed ones, restores line breaks, and only then writes to the database.",
    },
    {
      title: "Detecting the language",
      body: "When no language is selected, the server scores the code against keyword lists for fifteen languages and adjusts for indentation, braces and semicolons. The user's own choice always wins over the guess.",
    },
  ],
  decisions: [
    {
      choice: "Validate the complete response before saving",
      tradeoff:
        "Stored reviews always have a predictable shape. The user waits for the whole review instead of watching it arrive.",
    },
    {
      choice: "Comments stored separately from reviews",
      tradeoff:
        "The review list stays light and comments can be sorted by line. Deleting a review takes two operations.",
    },
  ],
  results: [
    "Deployed and publicly accessible, with source code on GitHub.",
  ],
};

export const selfHealing: CaseStudy = {
  problem: [
    "On a small Linux server, a crashed service or a full disk usually stays broken until someone notices, logs in and runs the same few commands again.",
    "This project automates that first response. It has to do so carefully, because automation that kills processes and deletes files can cause more damage than the fault it is fixing.",
  ],
  role: [
    "I designed and built the monitoring agent, the backend, the recovery scripts, the safety limits and the dashboard.",
  ],
  architecture: {
    summary:
      "An agent on the host reports metrics every ten seconds. The backend compares them with a policy file, runs a recovery script when a limit is crossed, and records what happened.",
    nodes: [
      { name: "Agent", detail: "CPU, memory, disk, service state" },
      { name: "Express API", detail: "Checks metrics against policy" },
      { name: "Guardrails", detail: "Cooldown, retry limit, allowlist" },
      { name: "Bash scripts", detail: "Restart, terminate, clean up" },
      { name: "PostgreSQL", detail: "Metrics, alerts, actions" },
    ],
    note: "A React dashboard reads current metrics, service status, alerts and recovery history from the same API.",
  },
  implementation: [
    {
      title: "Detection",
      body: "Bash collectors read CPU, memory and disk usage and check services through systemctl. A Node.js agent sends the readings to the backend.",
    },
    {
      title: "Recovery actions",
      body: "Stopped services are restarted and then checked again. CPU above 85% terminates the heaviest unprotected process, memory above 80% clears system caches, and disk above 90% removes old logs and temporary files.",
    },
    {
      title: "Policies as configuration",
      body: "Thresholds, cooldowns and retry limits live in a validated JSON file. If the file is missing or invalid, the backend falls back to safe defaults.",
    },
    {
      title: "History and retention",
      body: "Alerts and recovery actions are kept for 30 days and raw metrics for 24 hours. A scheduled job removes older rows.",
    },
  ],
  challenges: [
    {
      title: "Stopping recovery loops",
      body: "A service that crashes on start would otherwise be restarted forever. After three attempts the system stops, raises a high-severity alert and leaves the problem to a person.",
    },
    {
      title: "Choosing which process to stop",
      body: "The busiest process may be one the server depends on. The script skips a protected list that includes systemd, sshd and dockerd, tries a graceful stop first, and forces termination only if that fails.",
    },
  ],
  decisions: [
    {
      choice: "Fixed rules instead of learned behaviour",
      tradeoff:
        "Every action can be traced to a threshold in a file. The system only handles failures it has a rule for.",
    },
    {
      choice: "A small set of permitted commands",
      tradeoff:
        "The backend cannot be extended to a new action without a code change, which is deliberate for a process with elevated permissions.",
    },
  ],
  results: [
    "In the project's documented test, a stopped nginx service was restarted about three seconds after detection.",
    "In a documented CPU stress test, stopping the runaway process brought usage from 100% to 41%.",
  ],
};

export const collabboard: CaseStudy = {
  problem: [
    "A shared whiteboard only feels shared if other people's strokes and cursors appear immediately, and if the board opens quickly when someone joins.",
    "CollabBoard is a multi-user canvas with live cursors, chat, version history and diagrams generated from a text prompt.",
  ],
  role: [
    "I designed and built the project end to end: the canvas client, the Socket.IO server, persistence and the diagram generator.",
  ],
  architecture: {
    summary:
      "Each board is a Socket.IO room. While people are connected, shapes live in server memory; changes are written to MongoDB in the background.",
    nodes: [
      { name: "Next.js client", detail: "Konva canvas" },
      { name: "Socket.IO server", detail: "Authenticated board rooms" },
      { name: "In-memory board", detail: "Shapes keyed by ID" },
      { name: "MongoDB", detail: "Shapes and snapshots" },
    ],
    note: "A Redis adapter can be attached to share rooms between server instances. Without Redis, the server runs in single-instance mode.",
  },
  implementation: [
    {
      title: "Live editing",
      body: "Shape changes update memory and are broadcast to the room straight away. Changed boards are saved every 15 seconds and again when the last person leaves.",
    },
    {
      title: "Cursors and presence",
      body: "Cursor positions are limited to 20 updates per second per person and never touch the database. Positions that go quiet for 15 seconds are cleaned up.",
    },
    {
      title: "Version history",
      body: "The server keeps up to ten snapshots per board. Restoring one updates everybody in the room.",
    },
    {
      title: "Diagrams from text",
      body: "The language model returns only nodes and connections. The server calculates the positions for flowcharts, entity diagrams and architecture diagrams.",
    },
  ],
  challenges: [
    {
      title: "Boards that took minutes to open",
      body: "The first version stored each board as a serialised Yjs document that had to be loaded and rebuilt on every join. I replaced it with plain JSON behind one indexed query, plus an in-memory copy for active boards.",
    },
    {
      title: "Unreliable AI layouts",
      body: "Coordinates written by a language model are hard to rely on. Limiting the model to structure and calculating the layout in code makes the same graph render the same way each time.",
    },
  ],
  decisions: [
    {
      choice: "Plain JSON shapes instead of a CRDT document",
      tradeoff:
        "Boards load quickly and the data is easy to inspect. If two people edit the same shape at once, the last change wins.",
    },
    {
      choice: "Write to MongoDB in batches",
      tradeoff:
        "Drawing never waits for the database. A server crash could lose up to about 15 seconds of changes.",
    },
  ],
  results: [
    "Deployed and publicly accessible, with source code on GitHub.",
  ],
};
