
import { PLANET_INFO, PROFILE, ACHIEVEMENTS } from "./portfolioData";

// Turns written text into text that text-to-speech reads naturally.
export function speakable(text = "") {
  return String(text ?? "")
    .replace(/\s*\(([^)]*)\)/g, (_, inner) =>
      /^[A-Z]{2,6}$/.test(inner) ? "" : ` ${inner}`
    )
    .replace(/(\w)–(\w)/g, "$1 to $2")
    .replace(/\s–\s/g, ", ")
    .replace(/Class XII\b/g, "Class twelve")
    .replace(/Class X\b/g, "Class ten")
    .replace(/Pvt\. Ltd\./g, "Private Limited")
    .replace(/\b(LLM|BTECH|RCEE|AI|ML|IT)\b/g, (m) =>
      m.split("").join(" ")
    )
    .replace(/\bAPIs\b/g, "A P Is")
    .replace(/\bAPI\b/g, "A P I")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// One sentence: text is shown in the caption, say is what voice reads.
const S = (text, say) => ({
  text,
  say: say ?? speakable(text),
});

const sentencesOf = (paragraph = "") =>
  String(paragraph ?? "").split(/(?<=[.!?])\s+/).filter(Boolean);

const joinList = (items = []) =>
  items.length <= 1
    ? items[0] ?? ""
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const spell = (value = "") => String(value).split("").join(" ");

const ORDINALS = ["First", "Second", "Third", "Fourth", "Fifth"];

const builders = {
  sun: () => [
    S("Welcome to the digital universe of Chiranjeevi Karthik Chopperla."),
    S(
      "Chiranjeevi Karthik Chopperla is an AI/ML and Full-Stack Engineer based in Eluru, Andhra Pradesh, India."
    ),
    S(
      "He specializes in building AI-powered solutions, automating workflows with n8n, and developing end-to-end web applications, mobile apps, and custom software."
    ),
    S("Every planet in this universe holds one part of the professional profile."),
    S("Click any planet to explore it."),
  ],

  mercury: () => {
    const info = PLANET_INFO.mercury;
    return [
      S("Mercury. Technical Skills."),
      S(`A toolkit of ${info.skills.length} technologies.`),
      ...PLANET_INFO.mercury.skills.reduce((result, skill, i) => {
        if (i % 8 === 0) result.push(S(`${joinList(PLANET_INFO.mercury.skills.slice(i, i + 8))}.`));
        return result;
      }, []),
    ];
  },

  venus: () => {
    const info = PLANET_INFO.venus;
    const out = [S("Venus. Education.")];

    info.entries.forEach((e) => {
      out.push(S(`${e.level}, ${e.place}, ${e.year}.`));
      if (e.highlight) out.push(S(`${e.highlight}.`));
    });

    return out;
  },

  earth: () => {
    const info = PLANET_INFO.earth;
    const out = [
      S("Earth. Projects."),
      S(`There are ${info.projects.length} listed projects and solutions.`),
      S("Another project is Neural Network From Scratch, a handwritten digit recognition system developed using Python and NumPy."),
      S("Instead of relying on frameworks like TensorFlow or PyTorch, I implemented the neural network's learning process from the ground up, including forward propagation, backpropagation, and the Adam optimizer."),
      S("The network achieved 97.78 percent accuracy on the test dataset."),
      S("I also developed an interactive browser-based visualization where users can draw digits and explore neuron activations, network connections, and training progress."),
    ];

    info.projects
      .filter((p) => p.title !== "Neural Network From Scratch")
      .forEach((p, i) => {
      out.push(S(`${ORDINALS[i + 1] ?? "Next"} project: ${p.title}.`));
      sentencesOf(p.description).forEach((line) => out.push(S(line)));
      out.push(S(`Built with ${joinList(p.tech)}.`));
    });

    return out;
  },

  mars: () => {
    const info = PLANET_INFO.mars;

    return [
      S("Mars. Professional Experience."),
      S("Chiranjeevi's professional journey includes experience in AI and automation, software development, entrepreneurship initiatives, content creation, and community leadership."),
      S("He began creating technology-focused content through Growwise, a YouTube channel that has reached more than 113,700 views."),
      S("At Mirai School of Technology, he worked on n8n automation workflows and AI agents integrated with live APIs, helping reduce manual effort by 30 percent."),
      S("He also participated in campus outreach and entrepreneurship initiatives through E-Cell IIT Bombay and Internshala."),
      S("Alongside his technology journey, he has supported his family's retail business for more than ten years, gaining practical experience in inventory management, billing, and supplier coordination."),
      S("Explore the timeline to learn more about each role and his contributions."),
    ];
  },

  jupiter: () => {
    const info = PLANET_INFO.jupiter;

    return [
      S("Jupiter. Certifications and Achievements."),
      S(`${info.items.length} certifications are stored here.`),
      ...info.items.map((item) =>
        S(item.endsWith(".") ? item : `${item}.`)
      ),
      S("Achievements."),
      ...ACHIEVEMENTS.map((item) =>
        S(`${item.title}. ${item.detail}. ${item.organization}.`)
      ),
    ];
  },

  saturn: () => {
    const info = PLANET_INFO.saturn;

    return [
      S("Saturn. Beyond Engineering."),
      S("Use the ring tabs to explore content, leadership, entrepreneurship and operations."),
      ...info.categories.map((c) =>
        S(`${c.name}: ${joinList(c.items)}.`)
      ),
    ];
  },

  uranus: () => [
    S("Uranus. Professional Profile."),
    ...sentencesOf(PLANET_INFO.uranus.summary).map((line) => S(line)),
  ],

  neptune: () => {
    const email = PROFILE.email || "";
    const emailSay = email
      .replace("@", " at ")
      .replace(/\./g, " dot ")
      .replace(/\d+/g, (m) => ` ${spell(m)} `);

    return [
      S("Neptune. Contact."),
      S(`Based in ${PROFILE.location}.`),
      S(`Email: ${email}`, `Email: ${emailSay}.`),
      S(`LinkedIn: ${PROFILE.linkedin}.`),
      S(`YouTube: Growwise. ${PROFILE.youtube}.`),
      S(
        "LinkedIn and YouTube links are available in the panel. A replacement resume may be added when it is supplied."
      ),
    ];
  },
};

const cache = {};

export function getScript(id) {
  const key = builders[id] ? id : "sun";

  if (!cache[key]) {
    cache[key] = {
      id: key,
      sentences: builders[key](),
    };
  }

  return cache[key];
}
