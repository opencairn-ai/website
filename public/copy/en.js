window.CAIRN_COPY = window.CAIRN_COPY || {};
window.CAIRN_COPY.en = {
  meta: {
    title: "OpenCairn: The sovereign, open source AI stack architecture",
    pageTitle: "OpenCairn: {page}",
    description: "An open architecture to run AI models and agents on infrastructure that your organization controls. Components follow clear interface contracts, so you do not depend on one project or vendor. A Mozilla × Mila research collaboration.",
  },

  nav: {
    label: "Pages",
    menu: "Menu",
    hello: "Hello World",
    stack: "The stack",
    recipes: "Model Recipes",
    roadmap: "Roadmap",
  },

  header: {
    languageLabel: "Language",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    contact: "Drop us a line",
    contactUrl: "mailto:bonjourhi@opencairn.ai",
    github: "Contribute on GitHub",
    githubUrl: "https://github.com/opencairn-ai/opencairn-stack",
  },

  intro: {
    goal: "Our goal is to define clear interface contracts between every layer and component of the stack, so that you can:",
    points: [
      {
        title: "Connect components across layers",
        text: "A component that follows the contracts connects to the rest of the stack with minimal custom integration code.",
      },
      {
        title: "Replace a component",
        text: "Use another component that passes the same contract tests. You do not depend on one project or vendor.",
      },
      {
        title: "Start from tested defaults",
        text: "In each layer, our reference implementation uses the open source components with the best contract test results.",
      },
    ],
  },

  hello: {
    title: {
      line: "Introducing the sovereign,",
      mark: "open source AI stack",
    },
    lead: "The models are not the problem. Deploying and running them is.",

    what: {
      title: "OpenCairn is an open source AI stack that your organization deploys and runs on infrastructure it controls",
      stack: "Explore the stack",
    },

    principles: [
      {
        tag: "Transparency",
        name: "Tested open source components",
        text: "We define what each layer must do. Then we test existing open source components against that specification and select the best fit.",
      },
      {
        tag: "Portability",
        name: "Replaceable by contract",
        text: "We publish the interface contracts that each component must satisfy. A component that satisfies them can replace another one without rework.",
      },
      {
        tag: "Sovereignty",
        name: "Your teams keep their tools",
        text: "Your teams keep the chat assistants and coding agents they use today. They connect them to one point of entry, on your organization's compute.",
      },
      {
        tag: "Philosophy",
        name: "Composition, not creation",
        text: "We write the code that connects components, not new components. Where no suitable open source component exists, we publish a specification.",
      },
    ],

    carousel: {
      label: "Our approach to building OpenCairn",
      position: "{index} of {count}: {name}",
    },

    pictures: {
      tests: {
        components: "Open source components",
        tests: "Tests",
        componentA: "Component A",
        componentB: "Component B",
        componentC: "Component C",
        selected: "Selected",
      },
      contract: {
        interface: "Interface",
        contractWord: "contract",
        passed: "Contract tests passed",
      },
      tools: {
        chat: "Chat assistant",
        coding: "Coding agent",
        applications: "Your applications",
        api: "One point of entry",
        cairn: "OpenCairn",
        where: "On your infrastructure",
        local: "Local compute",
        localDetail: "Your GPUs",
        remote: "Remote compute",
        remoteDetail: "Cloud, hosted APIs",
        compute: "Compute for AI models",
      },
      skeleton: {
        component: "Open source component",
        code: "Connection code",
        specification: "Component specification",
      },
    },
  },

  diagram: {
    title: "A reference architecture for self-hosted AI",
    label: "Architecture of the open source AI inference stack",
    heading: "The OpenCairn stack, layer by layer, component by component",
    hint: "Select any box to see what it does.",
    sheet: {
      components: "Components",
      layer: "Part of the layer",
      alsoInLayerOne: "Other component in this layer",
      alsoInLayer: "Other components in this layer",
      appliesTo: "Applies to",
      allLayers: "All layers",
      title: "Description card",
      close: "Close the card",
    },
    crossLabel: "Applies to all layers",
    kinds: {
      boundary: "Boundary",
      layer: "Layer",
      crossCutting: "Cross-cutting layer",
      component: "Component",
      endpoint: "Endpoint",
    },
  },

  stack: {
    local: {
      name: "Client side",
      tooltip: "Above the line: your applications. They are not part of the stack. They connect to the stack through its API endpoint. They can run on user devices, in your products or in the cloud.",
    },
    server: {
      name: "Server side",
      tooltip: "Below the line: the stack. It runs on infrastructure that your organization controls: in-house, at a partner or at a compute provider.",
    },
    localApi: {
      name: "API Endpoint",
      tooltip: "The point where clients connect to the stack.",
    },

    application: {
      name: "Bring-Your-Own Application",
      tooltip: "Applications are not part of the stack. Teams keep their current assistants and agents, or build their own with an SDK. They connect to the stack through its API endpoint.",
    },

    persistence: {
      name: "Persistence",
      tooltip: "Stores your organization’s documents for search, and the long-term memory of your agents.",
      semanticSearch: {
        name: "Semantic Search System",
        tooltip: "Ingests and indexes your documents. It finds relevant content by meaning and by keyword, so models can answer from your documents.",
      },
      agentMemory: {
        name: "Agent Memory System",
        tooltip: "Central memory for agents. It keeps what a user or a team has learned, decided or prefers, across sessions and devices.",
      },
    },

    agentRuntime: {
      name: "Agent Runtime",
      tooltip: "Isolated environments that run agent code and tools.",
      localToolServer: {
        name: "Local Tool Server",
        tooltip: "Runs tools next to the agent, in the runtime: for example, a local execution engine or a web browser.",
      },
      sandbox: {
        name: "Sandbox",
        tooltip: "An isolated environment where agents run code and shell commands to complete tasks.",
      },
    },

    modelAccess: {
      name: "Model Access",
      tooltip: "Connects applications and agents to models: a gateway in front of the model servers.",
      modelGateway: {
        name: "Model Gateway",
        tooltip: "The single entry point to all models. It routes requests, caches responses, applies quotas and gives one API for all model providers.",
      },
      modelServer: {
        name: "Model Server",
        tooltip: "Runs models on your hardware with an inference engine, and serves them through a standard API.",
      },
    },

    toolAccess: {
      name: "Tool Access",
      tooltip: "Connects agents to tools: a gateway in front of the tool servers.",
      toolGateway: {
        name: "Tool Gateway",
        tooltip: "The single entry point to all tools. It collects tool servers in one catalog, controls who can use each tool, injects credentials, and starts or stops tool servers when necessary.",
      },
      toolServer: {
        name: "Tool Server",
        tooltip: "Hosts the tools that agents call remotely: for example, connectors to your APIs and data, or web search.",
      },
    },

    registry: {
      name: "Registry",
      tooltip: "The catalog of approved skills, prompts, models and tools. The stack uses it at deployment and at the start of each session.",
      skillRegistry: {
        name: "Skill Registry",
        tooltip: "Versioned skills: packages of instructions and resources that tell agents how to do specific tasks.",
      },
      promptRegistry: {
        name: "Prompt Registry",
        tooltip: "Versioned, approved prompts and system instructions, shared across teams.",
      },
      modelRegistry: {
        name: "Model Registry",
        tooltip: "Approved models, with their versions, sources and serving settings for your hardware.",
      },
      toolRegistry: {
        name: "Tool Registry",
        tooltip: "Approved tool servers that agents can find and use.",
      },
    },

    security: {
      name: "Security",
      tooltip: "Applies to all layers. It controls access, checks the data that goes in and out of components, and makes sure that registry artifacts are safe.",
      iam: {
        name: "Identity and Access Management",
        tooltip: "Verifies the identity of users and agents, and controls what each one can access.",
      },
      guardrails: {
        name: "Guardrails",
        tooltip: "Checks model and agent inputs and outputs against your policies. It blocks, redacts or flags content that breaks a policy.",
      },
      registryScanners: {
        name: "Registry Scanners",
        tooltip: "Scan models, skills, prompts and tools before they enter a registry, to find tampered or vulnerable artifacts.",
      },
    },

    observability: {
      name: "Observability",
      tooltip: "Applies to all layers. It shows what the stack does, what it costs and how agents get their results.",
      telemetry: {
        name: "Telemetry Collection",
        tooltip: "Collects logs, metrics and traces from all components in one place.",
      },
      costUsage: {
        name: "Cost & Usage Analytics",
        tooltip: "Shows token use and cost by team, model and application, to plan capacity and budgets.",
      },
      agentTracing: {
        name: "Agent Tracing",
        tooltip: "Records each step of an agent run: every model call, tool call and decision.",
      },
    },

    controlPlane: {
      name: "Control Plane",
      tooltip: "Applies to all layers. Operators use it to install, configure, govern and maintain the stack.",
      adminConsole: {
        name: "Admin Console",
        tooltip: "The interface that operators use to run the stack every day.",
      },
      deployment: {
        name: "Deployment & Lifecycle",
        tooltip: "Installs and upgrades the stack, and manages its configuration and the model lifecycle.",
      },
      policyTenancy: {
        name: "Policy & Tenancy",
        tooltip: "Sets defaults for the whole organization and isolates teams or tenants. Each one gets its own models, tools, limits and data boundaries.",
      },
      magicModel: {
        name: "Hardware-to-Model Selector",
        tooltip: "Automatically selects the best model for your hardware, use cases and workloads, and tunes the serving configuration for speed.",
      },
    },
  },

  recipes: {
    title: "Reference recipes for local models",
    lead: "A recipe contains the configuration to serve one model. It uses one model server and runs on one hardware type.",
    limit: "At the moment, the recipes are for single-node setups only.",
    heading: "Find a recipe for your hardware",
    hint: "Select a recipe to see its files.",
    listLabel: "Recipes",
    loading: "Loading the recipes from the stack repository.",
    failed: "This page could not read the recipes from the stack repository. Check your network, then try again.",
    retry: "Try again",
    source: {
      before: "Recipe files come from the",
      repo: "opencairn-stack repository",
    },
    filters: {
      label: "Filters",
      hardware: "Hardware",
      all: "All",
      name: "{name}:",
      model: "Model",
      modelPlaceholder: "Model name",
    },
    columns: {
      model: "Model",
      hardware: "Hardware",
      server: "Model server",
      context: "Context",
      contextDefault: "Default",
      tools: "Tool calling",
      reasoning: "Reasoning",
    },
    columnsShort: {
      server: "Server",
      tools: "Tools",
    },
    hardwareNames: {
      "cpu-any": "CPU",
      "nvidia-any": "NVIDIA GPU",
      "nvidia-dgxa100": "DGX A100",
      "nvidia-gb10": "GB10",
      "nvidia-rtx6000": "RTX 6000",
    },
    serverNames: {
      sglang: "SGLang",
      vllm: "vLLM",
    },
    facts: {
      image: "Model server image",
      context: "{count} tokens",
      contextDefault: "Model server default",
      model: "Model",
      publisher: "Publisher",
      yes: "Yes",
      no: "No",
    },
    where: "{server} on {hardware}",
    empty: "No recipe matches these filters. Remove a filter to see more recipes.",
    noSelection: "Select a recipe to see its configuration.",
    tips: {
      kinds: {
        fact: "Configuration",
      },
      tags: {
        context: "The maximum length of one request, in tokens: the input plus the answer.",
        tools: "The model server returns tool calls in a structured format. Coding tools and agents use them.",
        reasoning: "The model server returns the reasoning of the model apart from its answer.",
      },
    },
    sheet: {
      label: "Selected recipe",
      title: "Configuration card",
      kind: "Recipe",
      close: "Close the card",
      files: "Recipe files",
      filesLoading: "Opening this file.",
      filesFailed: "This page could not open this file. Use the GitHub link above.",
      filesNone: "This recipe has no files.",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Copy failed",
      modelCard: "Model card",
      github: "Open the recipe on GitHub",
      use: {
        title: "Use this recipe",
        clone: "Clone the stack repository.",
        setup: "Run the setup script. It asks for your choices and saves them in the file .env.",
        select: "Set these values in the file .env, or run ./model-selection.sh and select them.",
        start: "Start the stack.",
      },
    },
  },

  roadmap: {
    title: "The roadmap of the stack",
    lead: "What we work on now, what comes next, and where the stack goes after that.",
    heading: "Follow the work on the OpenCairn stack",
    hint: "Select a layer to see it on the stack page.",
    listLabel: "Roadmap items",
    feedback: "Tell us what’s missing",
    filters: {
      label: "Filters",
      workstream: "Workstream",
      when: "When",
      all: "All",
      name: "{name}:",
    },
    columns: {
      item: "Item",
      workstream: "Workstream",
      layer: "Layer",
    },
    empty: "No items at this time.",
    times: {
      now: { name: "Now" },
      next: { name: "Next" },
      later: { name: "Later" },
    },
    layerLink: "See {layer} on the stack page",
    workstreams: {
      deploy: {
        name: "Deploy",
        text: "Install and operate the stack.",
        now: [
          { title: "Single-node deployment", text: "Install the stack on one machine with the setup scripts.", layer: "controlPlane.deployment" },
        ],
        next: [
          { title: "Multi-node components", text: "Spread the stack’s components across several machines with Docker.", layer: "controlPlane.deployment" },
          { title: "Multi-node model serving", text: "Deploy several model servers across several machines with Docker.", layer: "controlPlane.deployment" },
        ],
        later: [
          { title: "Kubernetes", text: "Deploy the stack on a Kubernetes cluster." },
          { title: "Deployment tools", text: "Install, update and provision the stack with Ansible and Terraform." },
          { title: "Distributed models", text: "Split one large model across several machines.", layer: "modelAccess" },
        ],
      },
      features: {
        name: "New features",
        text: "New layers and components.",
        now: [
          { title: "Model gateway", text: "Reach every model through one API, with keys and quotas.", layer: "modelAccess.modelGateway" },
          { title: "Starter recipes", text: "Serve a model on your hardware with a ready-made configuration.", layer: "modelAccess.modelServer" },
          { title: "Basic access and network security", text: "Sign in with SSO, isolate container traffic, and serve over HTTPS.", layer: "security" },
          { title: "Operator console", text: "Monitor and operate the stack from Grafana dashboards.", layer: "controlPlane.adminConsole" },
        ],
        next: [
          { title: "Agent tracing", text: "Follow each agent request through the stack.", layer: "observability.agentTracing" },
          { title: "Model registry", text: "Find and manage the models your stack can serve.", layer: "registry.modelRegistry" },
        ],
        later: [
          { title: "Tool server", text: "Let agents call your APIs, your data and web search.", layer: "toolAccess.toolServer" },
          { title: "Tool gateway", text: "Reach every tool through one catalog, and control who uses each.", layer: "toolAccess.toolGateway" },
          { title: "Guardrails", text: "Check model inputs and outputs against your policies.", layer: "security" },
        ],
      },
      improvements: {
        name: "Improvements",
        text: "Better results from what exists.",
        now: [
          { title: "Contribution guide", text: "Contribute to the stack by following CONTRIBUTING.md." },
        ],
        next: [
          { title: "More recipes", text: "Serve more models on more hardware.", layer: "modelAccess.modelServer" },
        ],
        later: [],
      },
    },
  },

  footer: {
    collaboration: "A research collaboration between {mozilla} and {mila}",
    a: "A",
    role: "Research collaboration",
    report: "Report a vulnerability",
    reportUrl: "mailto:security@opencairn.ai?subject=Vulnerability%20report",
    mozilla: { name: "Mozilla", url: "https://www.mozilla.org/en-US/" },
    mila: { name: "Mila", url: "https://mila.quebec/en" },
  },
};
