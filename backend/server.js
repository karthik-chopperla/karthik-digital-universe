
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { PROFILE, PLANET_INFO, ACHIEVEMENTS } from "../src/data/portfolioData.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: true,
  })
);

app.use(express.json());

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Chiranjeevi Karthik Portfolio AI Backend is running!"
  });
});

// Portfolio Assistant
function getPortfolioAnswer(message) {
  const question = message.toLowerCase();

  // Greetings
  const greetingPatterns = [
    "good morning",
    "good afternoon",
    "good evening",
  ];

  const isGreeting =
    greetingPatterns.some((greeting) => question.includes(greeting)) ||
    /^(hello|hi|hey)(\s|!|$)/.test(question.trim());

  if (isGreeting) {
    return {
      answer: "Hello! Welcome to Chiranjeevi Karthik Chopperla's digital universe. I can tell you about his skills, education, projects, experience, certifications or contact details.",
      planet: "sun"
    };
  }

  // YouTube
  if (
    question.includes("youtube") ||
    question.includes("growwise") ||
    question.includes("channel")
  ) {
    return {
      answer: `Chiranjeevi Karthik runs Growwise, a YouTube channel about AI, technology and geopolitics. The channel has more than ${PROFILE.youtubeViews} views. YouTube: ${PROFILE.youtube}`,
      planet: "saturn"
    };
  }

  // n8n automation
  if (
    question.includes("n8n") ||
    (
      question.includes("automation") &&
      (
        question.includes("workflow") ||
        question.includes("n8n") ||
        question.includes("mirai")
      )
    )
  ) {
    return {
      answer: "Chiranjeevi worked on n8n workflow automation at Mirai School of Technology. He engineered automation workflows for cross-team processes and deployed AI agents integrated with live APIs.",
      planet: "mars"
    };
  }

  // Name
  if (
    question.includes("what is your name") ||
    question.includes("who are you") ||
    question.includes("your name")
  ) {
    return {
      answer: `My name is ${PROFILE.name}.`,
      planet: "sun"
    };
  }

  // Neural Network From Scratch project details
  if (
    question.includes("neural network") ||
    question.includes("handwritten digit") ||
    question.includes("nerual") ||
    question.includes("tensorflow") ||
    question.includes("pytorch") ||
    question.includes("test accuracy") ||
    question.includes("trainable parameters") ||
    question.includes("which dataset") ||
    question.includes("dataset did") ||
    question.includes("optimization algorithm") ||
    question.includes("optimizer") ||
    question.includes("adam") ||
    question.includes("interactive visualization") ||
    question.includes("source code") ||
    question.includes("github repository")
  ) {
    const neuralNetwork = PLANET_INFO.earth.projects.find((project) =>
      project.title === "Neural Network From Scratch"
    );

    if (
      question.includes("tell me about") ||
      question.includes("project details") ||
      question.includes("describe")
    ) {
      if (neuralNetwork) {
        return {
          answer: `${neuralNetwork.title}: ${neuralNetwork.description} Test accuracy: ${neuralNetwork.accuracy}. It uses a 64 → 32 → 16 → 10 architecture with 2,778 trainable parameters and the Adam optimizer. Technologies: ${neuralNetwork.tech.join(", ")}. Source code: https://github.com/karthik-chopperla/Nerual`,
          planet: "earth"
        };
      }
    }

    if (
      question.includes("architecture") ||
      question.includes("how does") ||
      question.includes("parameters")
    ) {
      return {
        answer: "The Neural Network From Scratch project uses a 64 → 32 → 16 → 10 fully connected architecture. It contains 2,778 trainable parameters: 2,720 weights and 58 biases.",
        planet: "earth"
      };
    }

    if (
      question.includes("tensorflow") ||
      question.includes("pytorch") ||
      question.includes("without framework") ||
      question.includes("from scratch")
    ) {
      return {
        answer: "It is implemented from scratch with Python and NumPy rather than TensorFlow or PyTorch. The forward propagation, ReLU and Softmax activations, cross-entropy loss, backpropagation and Adam updates are implemented directly.",
        planet: "earth"
      };
    }

    if (
      question.includes("accuracy") ||
      question.includes("performance") ||
      question.includes("correct predictions")
    ) {
      return {
        answer: "The Neural Network From Scratch project achieved 97.78% test accuracy, with 352 correct predictions out of 360 test images.",
        planet: "earth"
      };
    }

    if (
      question.includes("dataset") ||
      question.includes("data used")
    ) {
      return {
        answer: "The project uses the handwritten digits dataset distributed through Scikit-learn, based on the UCI Optical Recognition of Handwritten Digits dataset.",
        planet: "earth"
      };
    }

    if (
      question.includes("optimizer") ||
      question.includes("optimization") ||
      question.includes("adam")
    ) {
      return {
        answer: "The project uses the Adam optimizer with forward propagation, backpropagation and cross-entropy loss.",
        planet: "earth"
      };
    }

    if (
      question.includes("interactive") ||
      question.includes("visual") ||
      question.includes("draw") ||
      question.includes("explore")
    ) {
      return {
        answer: "The interactive browser visualization lets users draw digits, observe live predictions and probability scores, explore neuron activations and network connections, inspect output weights, replay training checkpoints, and navigate held-out test examples.",
        planet: "earth"
      };
    }

    if (
      question.includes("source") ||
      question.includes("github") ||
      question.includes("repository") ||
      question.includes("code")
    ) {
      return {
        answer: "The source code is available at https://github.com/karthik-chopperla/Nerual",
        planet: "earth"
      };
    }

    if (neuralNetwork) {
      return {
        answer: `${neuralNetwork.title}: ${neuralNetwork.description} Test accuracy: ${neuralNetwork.accuracy}. Technologies: ${neuralNetwork.tech.join(", ")}. Source code: https://github.com/karthik-chopperla/Nerual`,
        planet: "earth"
      };
    }
  }

  // Individual project lookup
  const projectNames = PLANET_INFO.earth.projects.filter((project) =>
    question.includes(project.title.toLowerCase())
  );

  if (projectNames.length === 1) {
    const project = projectNames[0];

    return {
      answer: `${project.title}: ${project.description}${project.live ? ` Live link: ${project.live}` : ""} Technologies: ${project.tech.join(", ")}.`,
      planet: "earth"
    };
  }

  // Previous project phrase
  if (
    question.includes("previous project") ||
    question.includes("first project") ||
    (question.includes("more") && question.includes("project"))
  ) {
    const project = PLANET_INFO.earth.projects[0];

    if (project) {
      return {
        answer: `${project.title}: ${project.description}${project.live ? ` Live link: ${project.live}` : ""} Technologies: ${project.tech.join(", ")}.`,
        planet: "earth"
      };
    }
  }

  // Private or unavailable personal information
  const unavailablePersonalPatterns = [
    "age",
    "date of birth",
    "phone",
    "phone number",
    "mobile",
    "whatsapp",
    "address",
    "home address",
    "password",
  ];

  if (
    unavailablePersonalPatterns.some((pattern) =>
      question.includes(pattern)
    )
  ) {
    return {
      answer: "That personal information is not available in this portfolio.",
      planet: "neptune"
    };
  }

  // Skills
  if (question.includes("skill") || question.includes("technology") || question.includes("tech stack")) {
    return {
      answer: `Chiranjeevi Karthik's main technologies include: ${PLANET_INFO.mercury.skills.join(", ")}.`,
      planet: "mercury"
    };
  }

  // Projects
  if (question.includes("project") || question.includes("work")) {
    const projects = PLANET_INFO.earth.projects;

    const details = projects.map(project =>
      `${project.title}: ${project.description}${project.live ? ` Live link: ${project.live}` : ""}`
    ).join("\n\n");

    return {
      answer: `Here are Chiranjeevi Karthik's listed projects:\n\n${details}`,
      planet: "earth"
    };
  }

  // Education
  if (question.includes("education") || question.includes("college") || question.includes("cgpa") || question.includes("study")) {
    const education = PLANET_INFO.venus.entries;

    const details = education.map(item =>
      `${item.level} - ${item.place} (${item.year}) ${item.highlight || ""}`
    ).join("\n");

    return {
      answer: `Chiranjeevi Karthik's education details:\n${details}`,
      planet: "venus"
    };
  }

  // Internship
  if (
    question.includes("internship") ||
    question.includes("experience") ||
    question.includes("leadership") ||
    question.includes("professional background") ||
    question.includes("where has he worked")
  ) {
    return {
      answer: "Chiranjeevi Karthik Chopperla has experience across AI automation, content creation, business operations, and student leadership. He worked as an intern at Mirai School of Technology, where he developed n8n automation workflows and AI agents integrated with live APIs. He also runs Growwise, a technology-focused YouTube channel with more than 113,700 views. His other experiences include Google Student Ambassador, E-Cell IIT Bombay Campus Ambassador, Internshala Student Ambassador, and supporting operations at his family's retail business.",
      planet: "mars"
    };
  }

  // Certifications
  if (question.includes("certificate") || question.includes("certification") || question.includes("achievement")) {
    return {
      answer: `Chiranjeevi Karthik's certifications:\n${PLANET_INFO.jupiter.items.join("\n")}\n\nAchievements:\n${ACHIEVEMENTS.map((item) => `${item.title} — ${item.detail}, ${item.organization}`).join("\n")}`,
      planet: "jupiter"
    };
  }

  // About
  if (question.includes("about") || question.includes("who is") || question.includes("profile")) {
    return {
      answer: `${PROFILE.name} is a ${PROFILE.title} based in ${PROFILE.location}. ${PROFILE.summary}`,
      planet: "uranus"
    };
  }

  // Contact
  if (question.includes("contact") || question.includes("email") || question.includes("linkedin") || question.includes("github")) {
    return {
      answer: `You can connect with Chiranjeevi Karthik through:\nEmail: ${PROFILE.email}\nLinkedIn: ${PROFILE.linkedin}\nYouTube: ${PROFILE.youtube}`,
      planet: "neptune"
    };
  }

  return {
    answer: "I can help you explore Chiranjeevi Karthik's portfolio. Ask me about his skills, education, projects, experience, certifications or contact details.",
    planet: null
  };
}

// Chat API
app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      success: false,
      message: "Please enter a question."
    });
  }

  const result = getPortfolioAnswer(message);

  res.json({
    success: true,
    reply: result.answer,
    suggestedPlanet: result.planet
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
  });
}

export default app;
