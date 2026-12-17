import React from "react";
import { motion } from "framer-motion";
import {
  SiOpenai,
  SiAnthropic,
  SiHuggingface,
  SiLangchain,
  SiGooglegemini,
  SiPytorch,
  SiOllama,
  SiTensorflow,
} from "react-icons/si";
import { FiLayers } from "react-icons/fi";

const AiExpertise = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const highlights = [
    {
      title: "LLM integration",
      text: "REST and streaming APIs, tool calling, structured outputs, retries, and production-minded error handling.",
    },
    {
      title: "RAG & data",
      text: "Chunking, embeddings, vector search, and wiring retrieval into apps so models use real documents safely.",
    },
    {
      title: "Prompting & quality",
      text: "Clear system prompts, eval patterns, and balancing cost, latency, and accuracy for your use case.",
    },
    {
      title: "Stack awareness",
      text: "Comfortable across major providers, open weights on Hugging Face, local runs with Ollama, and classic ML tooling.",
    },
    {
      title: "Proven in production",
      text: "These are working skills, not just experiments: I apply LLM integrations, retrieval and AI tooling in production products used by real people.",
    },
    {
      title: "Agents & automation",
      text: "I integrate OpenCode and Claude into development workflows, build social-media bots, and automate repetitive tasks and multi-step procedures.",
    },
  ];

  const tiles = [
    { Icon: SiOpenai, name: "OpenAI" },
    { Icon: SiAnthropic, name: "Anthropic Claude" },
    { Icon: SiHuggingface, name: "Hugging Face" },
    { Icon: SiLangchain, name: "LangChain" },
    { Icon: SiGooglegemini, name: "Google Gemini" },
    { Icon: SiPytorch, name: "PyTorch" },
    { Icon: SiOllama, name: "Ollama" },
    { Icon: SiTensorflow, name: "TensorFlow" },
    { Icon: FiLayers, name: "AI frameworks and integration tools" },
  ];

  return (
    <section className="ai-expertise" id="ai">
      <div className="bg-grid"></div>
      <div className="bg-blur bg-blur-2"></div>

      <motion.div
        className="heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>AI & LLMs</span>
        <h2>Large language models & intelligent features</h2>
      </motion.div>

      <motion.div
        className="ai-expertise-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="ai-expertise-lead">
          I design and ship features powered by modern LLMs—chat experiences, agents, retrieval-augmented
          workflows, and integrations alongside familiar full-stack and blockchain work. I focus on clear
          prompts, observable behavior, and patterns that stay maintainable as models and APIs evolve.
        </p>

        <ul className="ai-expertise-highlights">
          {highlights.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              {item.text}
            </li>
          ))}
        </ul>

        <div className="ai-expertise-icon-wrap">
          <motion.div
            className="skills-grid ai-llm-icon-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {tiles.map(({ Icon, name }) => (
              <motion.div className="bars-box compact" variants={fadeIn} key={name}>
                <div className="skill-icon" role="img" aria-label={name}>
                  <Icon aria-hidden="true" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AiExpertise;