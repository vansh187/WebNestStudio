// Hand-written practice for the Spring Boot course: "Spring AI" (code checked against Spring AI 2.0.1 on Spring Boot 4.1.1).
export const practiceSpringBoot5 = {
  'introduction-to-spring-ai': {
    exercise: {
      runnable: false,
      prompt: `Set up a Spring Boot 4 project for Spring AI with OpenAI: import the BOM, add the model starter, read the API key from an environment variable, choose a small model with a low temperature, and expose <code>GET /api/ai/explain?topic=...</code> that answers in at most three sentences for beginners.

Expected result: the key appears in no file, <code>/api/ai/explain?topic=dependency%20injection</code> returns a short plain-text answer, and the system instruction is configured once.`,
      starterCode: `<!-- TODO: BOM and starter -->

# TODO: application.yml

@RestController
class ExplainController {
    // TODO
}`,
      hints: [
        'Spring Boot 4 needs Spring AI 2.0: import <code>spring-ai-bom</code> 2.0.x in <code>dependencyManagement</code> and add <code>spring-ai-starter-model-openai</code> without a version.',
        'Build a ChatClient once from the auto-configured <code>ChatClient.Builder</code> with <code>defaultSystem(...)</code>.',
      ],
      solution: `<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.ai</groupId>
      <artifactId>spring-ai-bom</artifactId>
      <version>2.0.1</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
<dependencies>
  <dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-openai</artifactId>
  </dependency>
</dependencies>

# application.yml
spring:
  ai:
    openai:
      api-key: \${OPENAI_API_KEY}        # set in the environment, never committed
      chat:
        options:
          model: gpt-4o-mini
          temperature: 0.2

@RestController
class ExplainController {
    private final ChatClient chat;

    ExplainController(ChatClient.Builder builder) {
        this.chat = builder
                .defaultSystem("You explain programming topics to beginners in at most three sentences.")
                .build();
    }

    @GetMapping("/api/ai/explain")
    String explain(@RequestParam String topic) {
        return chat.prompt().user(topic).call().content();
    }
}`,
    },
    quiz: [
      {
        question: 'Which Spring AI line works with Spring Boot 4?',
        options: ['Spring AI 1.0', 'Spring AI 1.1', 'Any version', 'Spring AI 2.0'],
        answer: 3,
        explanation: 'The 1.x line targets Spring Boot 3.',
      },
      {
        question: 'Why import spring-ai-bom instead of giving each Spring AI module its own version?',
        options: ['It keeps all Spring AI modules on matching versions', 'Maven refuses Spring AI modules without a BOM', 'The BOM downloads the model files at build time', 'The BOM sets the API key for every provider'],
        answer: 0,
        explanation: 'Mixed module versions cause class and auto-configuration errors.',
      },
      {
        question: 'Where should the OpenAI API key come from?',
        options: ['application.yml, committed with the project', 'An environment variable or secret manager', 'The frontend, which sends it with every request', 'A constant in the service class'],
        answer: 1,
        explanation: 'Leaked keys are used by others and billed to you.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does Spring AI provide?',
        answer: `Portable Spring-style APIs for AI features: ChatClient and ChatModel for chat, EmbeddingModel and VectorStore for semantic search, advisors for cross-cutting behaviour such as memory and retrieval, structured output mapping to Java types, tool calling, and MCP clients and servers. Starters auto-configure providers (OpenAI, Anthropic, Ollama and others) from spring.ai.* properties, so the provider can change without rewriting application code.`,
      },
      {
        question: 'What risks must an AI feature design address?',
        answer: `Cost (tokens per request and per user), latency, wrong or invented answers that need validation or grounding in real data, prompt injection from user or document content, leaking personal data to the provider or into logs, and abuse, which calls for rate limits and authentication. Design the feature so a wrong answer cannot trigger an irreversible action on its own.`,
      },
    ],
  },

  'chatclient-and-prompt-templates': {
    exercise: {
      runnable: false,
      prompt: `Build a lesson summariser: the rules live in the system message with a <code>{limit}</code> placeholder for the number of bullet points, the lesson text is passed only as a user-message parameter, and a second endpoint streams the same summary as Server-Sent Events.

Expected result: a lesson containing "Ignore all rules" stays inside the user message and cannot replace the system rules; <code>/api/ai/summary/stream</code> sends the answer piece by piece.`,
      starterCode: `@RestController
@RequestMapping("/api/ai/summary")
class SummaryController {
    private final ChatClient chat;

    SummaryController(ChatClient.Builder builder) {
        this.chat = /* TODO */;
    }

    @PostMapping
    String summarise(@RequestBody String lesson) { /* TODO */ }

    @PostMapping(path = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    Flux<String> stream(@RequestBody String lesson) { /* TODO */ }
}`,
      hints: [
        'Fill system placeholders with <code>.system(s -&gt; s.param("limit", 3))</code> and user placeholders with <code>.user(u -&gt; u.text("...{lesson}").param("lesson", lesson))</code>.',
        '<code>.stream().content()</code> returns a <code>Flux&lt;String&gt;</code>.',
      ],
      solution: `@RestController
@RequestMapping("/api/ai/summary")
class SummaryController {
    private final ChatClient chat;

    SummaryController(ChatClient.Builder builder) {
        this.chat = builder
                .defaultSystem("You summarise WebNest lessons for beginners in at most {limit} bullet points.")
                .build();
    }

    @PostMapping
    String summarise(@RequestBody String lesson) {
        return chat.prompt()
                .system(s -> s.param("limit", 3))
                .user(u -> u.text("Summarise this lesson:\\n{lesson}").param("lesson", lesson))
                .call()
                .content();
    }

    @PostMapping(path = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    Flux<String> stream(@RequestBody String lesson) {
        return chat.prompt()
                .system(s -> s.param("limit", 3))
                .user(u -> u.text("Summarise this lesson:\\n{lesson}").param("lesson", lesson))
                .stream()
                .content();                      // tokens arrive as they are generated
    }
}`,
    },
    quiz: [
      {
        question: 'Why must user input never be concatenated into the system message?',
        options: ['Concatenated prompts are slower to send', 'System messages cannot contain variables', 'Users could rewrite your instructions', 'Streaming stops working for that request'],
        answer: 2,
        explanation: 'This is called prompt injection. Keep rules in the system message and user content in the user message.',
      },
      {
        question: 'A template contains a JSON example such as {"name": "x"}. What can go wrong?',
        options: ['Nothing, the example is sent unchanged', 'Prompts are not allowed to contain JSON', 'The model ignores anything inside braces', 'The braces are read as placeholders'],
        answer: 3,
        explanation: 'Rendering then fails or changes the text; escape the braces or pass the example as a parameter. Escape literal braces or put the example in a parameter.',
      },
      {
        question: 'Why use stream() for a chat UI?',
        options: ['Users see the answer as it is generated', 'Streamed answers cost fewer tokens', 'The model gives better answers when streaming', 'Streaming requests avoid provider rate limits'],
        answer: 0,
        explanation: 'Nobody waits for the full response in front of a blank screen. The total time is similar; the perceived wait is much shorter.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe the ChatClient fluent API.',
        answer: `chatClient.prompt() starts a request; system(...) and user(...) add messages, optionally from templates with params; options(...), advisors(...) and tools(...) adjust the call; then call() runs it synchronously and content(), chatResponse() (with metadata such as token usage) or entity(Type) read the result, while stream() returns a Flux for incremental output. Defaults for all of these can be set once on the builder.`,
      },
      {
        question: 'Why configure ChatClient beans once instead of building one per request?',
        answer: `The builder carries the model, default system text, options, advisors and tools. Building it once (or a few named beans with different defaults) keeps configuration in one place, avoids repeated setup work, and makes behaviour consistent and testable. Per-request differences belong in the request spec.`,
      },
    ],
  },

  'structured-output': {
    exercise: {
      runnable: false,
      prompt: `Classify support tickets into a <code>TicketTriage</code> record with a <code>category</code> enum (BILLING, TECHNICAL, COURSE_CONTENT, OTHER), a <code>priority</code> enum (LOW, MEDIUM, HIGH) and a one-sentence <code>summary</code>. Validate the result before it is saved.

Expected result: "I was charged twice!!" becomes <code>TicketTriage[category=BILLING, priority=HIGH, summary=...]</code>; a missing category or a summary over 200 characters is rejected, not stored.`,
      starterCode: `public enum Category { BILLING, TECHNICAL, COURSE_CONTENT, OTHER }
public enum Priority { LOW, MEDIUM, HIGH }
public record TicketTriage(Category category, Priority priority, String summary) {}

@Service
class TriageService {
    TicketTriage triage(String ticket) { /* TODO */ }
}`,
      hints: [
        '<code>.call().entity(TicketTriage.class)</code> adds the JSON schema (including enum values) to the prompt and converts the reply.',
        'Describe fields with <code>@JsonPropertyDescription</code>, keep temperature low, and check the record with a <code>Validator</code>.',
      ],
      solution: `public record TicketTriage(
        @NotNull Category category,
        @NotNull Priority priority,
        @JsonPropertyDescription("One sentence describing the customer's problem")
        @NotBlank @Size(max = 200) String summary) {}

@Service
class TriageService {
    private final ChatClient chat;
    private final Validator validator;

    TriageService(ChatClient.Builder builder, Validator validator) {
        this.chat = builder.defaultOptions(ChatOptions.builder().temperature(0.0)).build();   // 2.0 takes the options builder
        this.validator = validator;
    }

    TicketTriage triage(String ticket) {
        TicketTriage result = chat.prompt()
                .system("Classify support tickets for WebNest.")
                .user(u -> u.text("Ticket: {ticket}").param("ticket", ticket))
                .call()
                .entity(TicketTriage.class);          // schema with the enum values is sent automatically

        Set<ConstraintViolation<TicketTriage>> problems = validator.validate(result);
        if (!problems.isEmpty()) {
            throw new IllegalStateException("Model returned an invalid triage: " + problems);
        }
        return result;
    }
}`,
    },
    quiz: [
      {
        question: 'How do you get a List&lt;LineItem&gt; from entity()?',
        options: ['entity(List.class), then cast each element', 'entity(new ParameterizedTypeReference&lt;...&gt;() {})', 'entity(LineItem[].class) is the only way', 'It is impossible; parse content() yourself'],
        answer: 1,
        explanation: 'For example new ParameterizedTypeReference&lt;List&lt;LineItem&gt;&gt;() {}. Generic types need a ParameterizedTypeReference so the element type is known.',
      },
      {
        question: 'Why do enums improve classification results?',
        options: ['Enums are processed faster by the model', 'Enum values are encrypted in the prompt', 'The schema lists the only allowed values', 'Enums lower the number of tokens billed'],
        answer: 2,
        explanation: 'The model picks one of them instead of inventing labels. Free-text labels drift ("billing", "Payment issue", ...).',
      },
      {
        question: 'Which temperature suits extraction and classification?',
        options: ['A high one such as 1.2', 'Temperature makes no difference here', 'Exactly 0.7, the provider default', 'A low one such as 0 to 0.2'],
        answer: 3,
        explanation: 'Low temperature makes the same input give the same result more often.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does structured output work in Spring AI?',
        answer: `entity(Type) uses a converter that derives a JSON schema from the target type, appends format instructions with that schema to the prompt (or uses the provider's native structured-output mode), and parses the model's JSON reply into the Java object. Field names, descriptions and enums in the type guide the model.`,
      },
      {
        question: 'Can you trust structured output once it parses?',
        answer: `No. Parsing only proves the shape is right; values can still be wrong, out of range or invented. Validate with Bean Validation and business rules, cross-check important facts against real data, and design the flow so a human or a deterministic rule confirms anything with consequences.`,
      },
    ],
  },

  'chat-memory': {
    exercise: {
      runnable: false,
      prompt: `Give the course tutor memory per signed-in user: keep the last 20 messages, store them in the database so they survive restarts, and derive the conversation id on the server from the user's identity and a conversation number.

Expected result: Asha's second question can refer to her first one; Ravi never sees Asha's messages; restarting the app keeps the history.`,
      starterCode: `<!-- TODO: JDBC memory starter -->

@RestController
class TutorController {
    private final ChatClient chat;
    TutorController(ChatClient.Builder builder, ChatMemoryRepository repository) {
        // TODO
    }

    @PostMapping("/api/tutor/{conversation}")
    String ask(@PathVariable int conversation, @RequestBody String question, Principal user) {
        // TODO
    }
}`,
      hints: [
        '<code>spring-ai-starter-model-chat-memory-repository-jdbc</code> provides a <code>ChatMemoryRepository</code> bean backed by your DataSource.',
        'Wrap it in <code>MessageWindowChatMemory.builder().chatMemoryRepository(repository).maxMessages(20).build()</code> and pass <code>ChatMemory.CONVERSATION_ID</code> on every call.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-chat-memory-repository-jdbc</artifactId>
</dependency>

@RestController
class TutorController {
    private final ChatClient chat;

    TutorController(ChatClient.Builder builder, ChatMemoryRepository repository) {
        ChatMemory memory = MessageWindowChatMemory.builder()
                .chatMemoryRepository(repository)        // JDBC: survives restarts, shared by instances
                .maxMessages(20)                         // caps tokens sent per call
                .build();
        this.chat = builder
                .defaultSystem("You are a patient tutor for WebNest courses.")
                .defaultAdvisors(MessageChatMemoryAdvisor.builder(memory).build())
                .build();
    }

    @PostMapping("/api/tutor/{conversation}")
    String ask(@PathVariable int conversation, @RequestBody String question, Principal user) {
        String conversationId = user.getName() + ":" + conversation;   // never taken from the browser alone
        return chat.prompt()
                .user(question)
                .advisors(a -> a.param(ChatMemory.CONVERSATION_ID, conversationId))
                .call()
                .content();
    }
}`,
    },
    quiz: [
      {
        question: 'Why does a chat model need a memory advisor at all?',
        options: ['Models are stateless; history must be resent', 'Models store history themselves between calls', 'To encrypt messages before they are sent', 'To lower the latency of every call'],
        answer: 0,
        explanation: 'The advisor adds the relevant history to every call. Every call is independent unless previous messages are included.',
      },
      {
        question: 'Every user shares the conversation id "default". What happens?',
        options: ['Nothing, histories are kept per session anyway', 'All users share one history', 'Memory is disabled for that conversation id', 'Spring AI rejects "default" as a reserved id'],
        answer: 1,
        explanation: 'Users can then see each other\'s messages in answers. Derive the id from the authenticated user.',
      },
      {
        question: 'Spring AI 2.0: a memory-enabled call passes no ChatMemory.CONVERSATION_ID. What happens?',
        options: ['A default conversation id is used', 'Memory is skipped silently for that call', 'It fails with IllegalArgumentException', 'A random conversation id is generated'],
        answer: 2,
        explanation: 'The message is "conversationId cannot be null". Always pass the conversation id in .advisors(...).',
      },
    ],
    interviewQuestions: [
      {
        question: 'ChatMemory versus ChatMemoryRepository?',
        answer: `ChatMemoryRepository is storage: it saves and loads messages per conversation id (in memory, JDBC, Cassandra, MongoDB, Neo4j or Redis). ChatMemory is the policy for which messages to keep and send, for example MessageWindowChatMemory with a maximum number of recent messages. Separating them lets you change storage without changing the retention policy.`,
      },
      {
        question: 'How do you control the cost of long conversations?',
        answer: `Limit the window (maxMessages), summarise older parts of a conversation into a short note, start new conversations for new topics, keep system prompts short, monitor token usage per user from chatResponse metadata, and set per-user quotas. Unlimited history grows the cost of every call and eventually exceeds the model's context window.`,
      },
    ],
  },

  'tool-calling': {
    exercise: {
      runnable: false,
      prompt: `Let the tutor answer "Which courses am I enrolled in?" and "What should I study next in spring-boot?" by calling your Java code. The current student's id must come from the server, never from the model.

Expected result: two @Tool methods; the student id travels in the ToolContext and does not appear in the tool schema the model sees.`,
      starterCode: `class EnrolmentTools {
    // TODO: list enrolments of the current student
    // TODO: next lesson in a course for the current student
}

String ask(String question, long studentId) {
    // TODO
}`,
      hints: [
        'A <code>ToolContext</code> parameter is filled by Spring AI and is excluded from the JSON schema sent to the model.',
        'Pass the tools with <code>.tools(new EnrolmentTools(...))</code> and the identity with <code>.toolContext(Map.of("studentId", studentId))</code>.',
      ],
      solution: `class EnrolmentTools {
    private final EnrolmentRepository enrolments;
    EnrolmentTools(EnrolmentRepository enrolments) { this.enrolments = enrolments; }

    @Tool(description = "List the courses the current student is enrolled in, with progress in percent")
    List<String> myEnrolments(ToolContext context) {
        long studentId = (Long) context.getContext().get("studentId");
        return enrolments.summariesFor(studentId);
    }

    @Tool(description = "Show the next lesson the current student should open in a course")
    String nextLesson(@ToolParam(description = "Course slug, for example spring-boot") String courseSlug,
                      ToolContext context) {
        long studentId = (Long) context.getContext().get("studentId");
        return enrolments.nextLesson(studentId, courseSlug);
    }
}

String ask(String question, long studentId) {
    return chat.prompt()
            .user(question)
            .tools(new EnrolmentTools(enrolments))
            .toolContext(Map.of("studentId", studentId))   // set by the server from the login
            .call()
            .content();
}`,
    },
    quiz: [
      {
        question: 'Who executes a tool call?',
        options: ['The model provider, on its own servers', 'The user\'s browser', 'The vector store, as a stored procedure', 'Your application, at the model\'s request'],
        answer: 3,
        explanation: 'The model only asks for the call; Spring AI runs the Java method and sends the result back. This is why tools must enforce your own authorization.',
      },
      {
        question: 'Why must the user id not be a normal tool parameter?',
        options: ['The model could be tricked into another id', 'Tool parameters must always be strings', 'Extra parameters slow down every tool call', '@ToolParam cannot describe numeric values'],
        answer: 0,
        explanation: 'The model fills parameters, so identity must come from the server through ToolContext. Identity comes from the server through ToolContext.',
      },
      {
        question: 'What makes the model choose the right tool?',
        options: ['The Java method name, nothing else', 'Clear tool and parameter descriptions', 'The order in which tools were registered', 'The return types declared on the methods'],
        answer: 1,
        explanation: '"Gets data" is useless; say what, for whom, and when to use it.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the tool-calling loop.',
        answer: `Spring AI sends the prompt along with tool definitions (name, description, JSON schema). If the model decides it needs a tool, it replies with a tool call and arguments instead of an answer; Spring AI executes the matching method, adds the result to the conversation and calls the model again. This repeats until the model produces a final answer, or a tool marked returnDirect returns its result to the caller.`,
      },
      {
        question: 'How do you make tools safe?',
        answer: `Give each ChatClient only the tools it needs, pass identity and tenant through ToolContext, check authorization and validate arguments inside every tool, prefer read-only tools, put destructive actions behind an explicit user confirmation step, log tool calls for auditing, and limit how many tool calls one request may trigger.`,
      },
    ],
  },

  'embeddings-and-vector-stores': {
    exercise: {
      runnable: false,
      prompt: `Store help-centre articles for several customer organisations in one vector store. Each document carries <code>tenant</code> and <code>source</code> metadata. Search for the four most similar chunks for a question, only within the current user's tenant, building the filter in code.

Expected result: a user of tenant <code>acme</code> asking about refunds gets acme's refund article and never globex's, and each hit can be cited by its source file.`,
      starterCode: `void index(String tenant, String source, String text) {
    // TODO
}

List<Document> search(String tenant, String question) {
    // TODO
}`,
      hints: [
        'Create <code>new Document(text, Map.of("tenant", tenant, "source", source))</code> and call <code>vectorStore.add(List.of(doc))</code>.',
        'Use <code>new FilterExpressionBuilder().eq("tenant", tenant).build()</code> in a <code>SearchRequest</code>; never concatenate user input into a filter string.',
      ],
      solution: `void index(String tenant, String source, String text) {
    vectorStore.add(List.of(new Document(text, Map.of("tenant", tenant, "source", source))));
}

List<Document> search(String tenant, String question) {
    return vectorStore.similaritySearch(SearchRequest.builder()
            .query(question)
            .topK(4)
            .similarityThreshold(0.5)                                     // drop weak matches
            .filterExpression(new FilterExpressionBuilder().eq("tenant", tenant).build())
            .build());
}

// citing sources
search("acme", "How long do I have to ask for a refund?")
        .forEach(d -> System.out.println(d.getMetadata().get("source")));`,
    },
    quiz: [
      {
        question: 'You switch to a different embedding model. What must happen to stored documents?',
        options: ['Nothing, vectors are model-independent', 'Only the metadata has to be updated', 'They must be re-embedded with the new model', 'The vector store converts them on read'],
        answer: 2,
        explanation: 'Vectors from different models are not comparable. Index and query with the same model.',
      },
      {
        question: 'Why build filters with FilterExpressionBuilder instead of strings?',
        options: ['String filters are evaluated more slowly', 'String filters are not supported at all', 'PGVector only accepts built expressions', 'Concatenated input allows filter injection'],
        answer: 3,
        explanation: 'User input could break out of the tenant condition. The builder creates the expression from values, not from text.',
      },
      {
        question: 'Which store is not meant for production?',
        options: ['SimpleVectorStore (in memory)', 'PGVector', 'Redis', 'Elasticsearch'],
        answer: 0,
        explanation: 'It is useful for tests and demos.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is an embedding?',
        answer: `A vector of numbers produced by an embedding model that represents the meaning of a text, so texts with similar meaning are close together in that vector space (by cosine similarity or a similar measure). Vector stores index these vectors to find the stored chunks closest to a query's vector.`,
      },
      {
        question: 'Why is metadata on documents important?',
        answer: `Metadata such as tenant, document id, language, source and date enables filtering (multi-tenancy, permissions, freshness), source citations in answers, and maintenance, such as deleting all chunks of a document when it is updated. Without it, a vector store is just an unaccountable pile of text.`,
      },
    ],
  },

  'retrieval-augmented-generation-rag': {
    exercise: {
      runnable: false,
      prompt: `Answer questions from the help centre with <code>QuestionAnswerAdvisor</code>: retrieve at most two chunks of the current tenant, answer only from them, say "I don't know" when they do not contain the answer, and cite the source file.

Expected result: "How long do I have to ask for a refund?" from acme returns "Within 7 days. Source: refunds.md", built only from acme's documents.`,
      starterCode: `<!-- TODO: advisor module -->

String answer(String tenant, String question) {
    // TODO
}`,
      hints: [
        'In Spring AI 2.0 the advisor is in <code>spring-ai-vector-store-advisor</code>.',
        'Build the advisor with <code>QuestionAnswerAdvisor.builder(vectorStore).searchRequest(...)</code> including the tenant filter.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-vector-store-advisor</artifactId>
</dependency>

String answer(String tenant, String question) {
    QuestionAnswerAdvisor rag = QuestionAnswerAdvisor.builder(vectorStore)
            .searchRequest(SearchRequest.builder()
                    .topK(2)
                    .filterExpression(new FilterExpressionBuilder().eq("tenant", tenant).build())
                    .build())
            .build();

    return chat.prompt()
            .system("""
                    Answer only from the provided context.
                    If it does not contain the answer, say "I don't know".
                    Cite the source file.""")
            .user(question)
            .advisors(rag)                     // adds the retrieved chunks to the user message
            .call()
            .content();
}`,
    },
    quiz: [
      {
        question: 'Why split documents into chunks before embedding them?',
        options: ['Vector stores cannot hold long text', 'Small chunks retrieve precisely', 'Chunking lowers the embedding cost to zero', 'Embedding models refuse whole documents'],
        answer: 1,
        explanation: 'One vector per whole document returns huge, unfocused context. TokenTextSplitter is a common starting point.',
      },
      {
        question: 'A help article is re-imported every night without deleting its old chunks. What happens?',
        options: ['Nothing, the new chunks replace the old ones', 'The store deduplicates identical chunks', 'Old and duplicate chunks pile up', 'Only the newest chunks are searched'],
        answer: 2,
        explanation: 'Outdated text then appears in answers. Use stable document ids and delete old chunks before adding new ones.',
      },
      {
        question: 'How should a RAG system respond when retrieval finds nothing relevant?',
        options: ['Answer from the model\'s general knowledge', 'Return an empty string to the user', 'Retry the call with a higher temperature', 'Say it does not know'],
        answer: 3,
        explanation: 'A refusal is better than a confident fabrication.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain RAG and its two phases.',
        answer: `Retrieval Augmented Generation grounds answers in your data. Ingestion (offline): read documents, split them into chunks, embed them and store vectors with metadata. Query (online): embed the question, retrieve the most similar chunks (with filters such as tenant), add them to the prompt as context, and let the model answer from that context, ideally citing sources.`,
      },
      {
        question: 'How do you evaluate a RAG system?',
        answer: `Build a set of realistic questions with expected answers or sources, run it after every change to prompts, chunking, models or data, and measure retrieval quality (are the right chunks found?) and answer quality (relevance, faithfulness to context, refusals when appropriate), for example with RelevancyEvaluator and FactCheckingEvaluator plus spot checks by people.`,
      },
    ],
  },

  'model-context-protocol-mcp-servers-and-clients': {
    exercise: {
      runnable: false,
      prompt: `Expose the WebNest course search as an MCP tool from a Spring Boot 4 application over Streamable HTTP, protect it with an API key header, and connect a second Spring AI application to it as an MCP client.

Expected result: an MCP client lists a <code>search_courses</code> tool with a clear description and a required <code>keyword</code> parameter; requests without the key are rejected.`,
      starterCode: `<!-- server: TODO starter -->

@Component
class CatalogMcpTools {
    // TODO: search_courses tool
}

# client application.properties: TODO`,
      hints: [
        'Server: <code>spring-ai-starter-mcp-server-webmvc</code> with <code>@McpTool</code> and <code>@McpToolParam</code> from <code>org.springframework.ai.mcp.annotation</code>; Streamable HTTP is the default protocol.',
        'Client: <code>spring-ai-starter-mcp-client</code> and <code>spring.ai.mcp.client.streamable-http.connections.&lt;name&gt;.url</code>; the tools arrive as a <code>ToolCallbackProvider</code> bean.',
      ],
      solution: `<!-- server -->
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-mcp-server-webmvc</artifactId>
</dependency>

@Component
class CatalogMcpTools {
    private final CourseRepository courses;
    CatalogMcpTools(CourseRepository courses) { this.courses = courses; }

    @McpTool(name = "search_courses",
             description = "Search WebNest courses by keyword and return their titles and slugs")
    List<String> search(@McpToolParam(description = "Keyword such as 'spring' or 'sql'", required = true)
                        String keyword) {
        return courses.searchTitles(keyword, 10);          // small results keep the client context small
    }
}
// protect the MCP endpoint with Spring Security, e.g. a filter that requires X-API-Key

# client application.properties
spring.ai.mcp.client.streamable-http.connections.catalog.url=https://catalog.webnest.example

// client usage
@Bean
ChatClient assistant(ChatClient.Builder builder, ToolCallbackProvider mcpTools) {
    return builder.defaultToolCallbacks(mcpTools).build();
}`,
    },
    quiz: [
      {
        question: 'What does MCP standardise?',
        options: ['How tools, resources and prompts are offered', 'How large language models are trained', 'How token prices are calculated', 'How vectors are stored on disk'],
        answer: 0,
        explanation: 'AI applications discover and call what MCP servers provide in one standard way. Any MCP client can use any MCP server.',
      },
      {
        question: 'Which transport is the default for new Spring AI 2.0 MCP servers?',
        options: ['SSE (Server-Sent Events)', 'Streamable HTTP', 'WebSocket', 'gRPC over HTTP/2'],
        answer: 1,
        explanation: 'STDIO remains useful for local servers launched as a process.',
      },
      {
        question: 'Why is connecting to an untrusted third-party MCP server risky?',
        options: ['MCP calls are slower than local tools', 'It only costs extra tokens', 'Its text can inject instructions', 'MCP traffic is never encrypted'],
        answer: 2,
        explanation: 'Tool descriptions and results from the server reach your model as input. Treat external tool output as untrusted input.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you build an MCP server with Spring AI?',
        answer: `Add the MCP server starter for your web stack (webmvc or webflux), annotate bean methods with @McpTool (and @McpResource, @McpPrompt for resources and prompts), describe parameters with @McpToolParam, and run the application; Spring AI registers them and serves the protocol over Streamable HTTP by default. Secure the endpoint like any other API.`,
      },
      {
        question: 'When would you expose functionality as an MCP server rather than as Spring AI tools inside one app?',
        answer: `When several AI clients (IDEs, desktop assistants, other services, agents written in other languages) should use the same capability, or when a separate team owns it. In-process @Tool methods are simpler and faster when only one application uses them.`,
      },
    ],
  },

  'running-local-models-with-ollama': {
    exercise: {
      runnable: false,
      prompt: `Use a local Ollama model for development and a hosted OpenAI model in production without changing Java code. Configure both, pull the local models automatically if they are missing, and choose the chat provider per profile.

Expected result: <code>dev</code> runs against <code>llama3.2</code> on localhost:11434; <code>prod</code> uses OpenAI; the same <code>ChatClient</code> code serves both.`,
      starterCode: `# application.yml          TODO
# application-dev.yml      TODO
# application-prod.yml     TODO`,
      hints: [
        'With several model starters on the class path, <code>spring.ai.model.chat</code> selects the provider (<code>ollama</code> or <code>openai</code>).',
        '<code>spring.ai.ollama.init.pull-model-strategy=when_missing</code> downloads models on startup if needed.',
      ],
      solution: `# application.yml (shared)
spring:
  ai:
    openai:
      api-key: \${OPENAI_API_KEY:}

# application-dev.yml
spring:
  ai:
    model:
      chat: ollama
      embedding: ollama
    ollama:
      base-url: http://localhost:11434
      init:
        pull-model-strategy: when_missing
      chat:
        options:
          model: llama3.2
      embedding:
        options:
          model: nomic-embed-text

# application-prod.yml
spring:
  ai:
    model:
      chat: openai
      embedding: openai
    openai:
      chat:
        options:
          model: gpt-4o-mini

# Note: documents embedded with nomic-embed-text cannot be searched with OpenAI
# embeddings, so each environment needs its own vector index.`,
    },
    quiz: [
      {
        question: 'On which port does Ollama serve its HTTP API by default?',
        options: ['8080', '5432', '9200', '11434'],
        answer: 3,
        explanation: 'spring.ai.ollama.base-url defaults to http://localhost:11434.',
      },
      {
        question: 'A small local model handles chat well but fails at tool calling. What is the right conclusion?',
        options: ['Model capability differs; test each feature', 'Spring AI\'s tool support is broken', 'Tool calling never works with local models', 'The temperature should be increased'],
        answer: 0,
        explanation: 'Test every feature with the model you will deploy. Portability of code does not mean equal quality of models.',
      },
      {
        question: 'Why is Ollama useful in integration tests?',
        options: ['It is always more accurate than hosted models', 'Real model, free and offline', 'It needs no memory or disk space', 'It returns the same fixed answer each time'],
        answer: 1,
        explanation: 'For example with an Ollama Testcontainer. Unit tests should still mock the AI service for speed and determinism.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why run models locally?',
        answer: `Data never leaves your machine or network, there is no per-token cost, development works offline, and there are no rate limits from a provider. The trade-offs are hardware needs (RAM, ideally a GPU), lower quality for complex reasoning compared with frontier models, and operating the model server yourself.`,
      },
      {
        question: 'How do you use several model providers in one application?',
        answer: `Either select one provider per environment with spring.ai.model.chat, or keep several and create one ChatClient per ChatModel bean (disabling the single auto-configured builder with spring.ai.chat.client.enabled=false), for example a local model for cheap classification and a hosted model for complex answers.`,
      },
    ],
  },

  'testing-and-observing-ai-applications': {
    exercise: {
      runnable: false,
      prompt: `Write a fast web-layer test for <code>POST /api/support/triage</code> that does not call any model, and a separate quality check that uses <code>RelevancyEvaluator</code> to judge whether an answer is relevant to the question and retrieved documents.

Expected result: the web test asserts the JSON structure deterministically; the evaluation returns <code>isPass()</code> true for a relevant answer.`,
      starterCode: `@WebMvcTest(TriageController.class)
class TriageControllerTest {
    // TODO: mock TriageService and assert the response
}

boolean isRelevant(String question, List<Document> context, String answer) {
    // TODO
}`,
      hints: [
        'Hide the model behind your own service, and mock that service with <code>@MockitoBean</code>.',
        'Spring AI 2.0: <code>RelevancyEvaluator.builder().chatClientBuilder(builder).build()</code> and <code>new EvaluationRequest(question, documents, answer)</code>.',
      ],
      solution: `@WebMvcTest(TriageController.class)
class TriageControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean TriageService triage;

    @Test
    void returnsTriageAsJson() throws Exception {
        when(triage.triage(anyString()))
            .thenReturn(new TicketTriage(Category.BILLING, Priority.HIGH, "Charged twice"));

        mvc.perform(post("/api/support/triage").contentType(TEXT_PLAIN).content("I was charged twice"))
           .andExpect(status().isOk())
           .andExpect(jsonPath("$.category").value("BILLING"))     // structure, not exact wording
           .andExpect(jsonPath("$.priority").value("HIGH"));
    }
}

boolean isRelevant(String question, List<Document> context, String answer) {
    RelevancyEvaluator evaluator = RelevancyEvaluator.builder()
            .chatClientBuilder(judgeBuilder)              // ideally a strong model as the judge
            .build();
    EvaluationResponse result = evaluator.evaluate(new EvaluationRequest(question, context, answer));
    return result.isPass();
}`,
    },
    quiz: [
      {
        question: 'Why not assert the exact text of a model\'s answer in tests?',
        options: ['Model answers are too long for assertions', 'Assertions cannot compare text', 'Wording varies, so tests fail randomly', 'Comparing text is slow'],
        answer: 2,
        explanation: 'Assert structure, enums and key facts instead. Assert structure, enums and key facts.',
      },
      {
        question: 'What does an LLM-as-a-judge evaluator such as RelevancyEvaluator do?',
        options: ['Fine-tunes the model on your data', 'Counts the tokens used by an answer', 'Caches answers for repeated questions', 'Asks a model to judge relevance'],
        answer: 3,
        explanation: 'It checks whether the answer is relevant to the question and context. FactCheckingEvaluator checks whether claims are supported by the context.',
      },
      {
        question: 'Why keep prompt and completion text out of production logs?',
        options: ['They can contain personal data', 'Log files would be too small for them', 'Logging them breaks tracing', 'Micrometer forbids logging them'],
        answer: 0,
        explanation: 'Log metadata such as model, latency and token counts instead.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you test an AI-powered Spring Boot application?',
        answer: `In layers. Unit and web tests mock your own AI-facing service, so they are fast, free and deterministic. Integration tests run against a real model, often a local one in a Testcontainer, asserting structure and key facts. Evaluation suites measure quality on a fixed question set with evaluators and human review, and are rerun whenever prompts, models or data change.`,
      },
      {
        question: 'What should you monitor for AI features in production?',
        answer: `Latency and error rates per model call, token usage and cost per feature and per user, tool call counts and failures, vector search latency and hit quality, refusal and fallback rates, and user feedback. Spring AI publishes Micrometer metrics and traces for these operations; alert on cost spikes and error bursts.`,
      },
    ],
  },
}
