/* ==========================================================================
   Knights of the Algorithm — Module content
   All lesson text is original writing by the Knights of the Algorithm team.
   Facts are drawn from the sources listed on references.html.
   ========================================================================== */
window.MODULE_DATA = {

  /* ======================================================================
     MODULE 1 — AI FOUNDATIONS
     ====================================================================== */
  foundations: {
    num: "01",
    title: "AI Foundations",
    region: "Neuralwood Forest",
    land: "Land I",
    story: "Deep in Neuralwood, the trees are wired like a giant brain. Learn how the forest thinks, and you'll understand how every AI works.",
    trial: { name: "Trial of the Tangleroot Treant", intro: "A young tree beside the Elder Oak drank from Glitchmaw's shadow, and its roots knotted into a wild, messy network. \"Untangle it with what you know about how machines learn,\" whispers the Oak, \"and the path to Promptforge Village will open.\"",
      boss: { name: "Tangleroot Treant", miss: "The Treant's roots swat your strike away!", win: "The roots untangle, and the young tree stands calm again. The forest path is open!", lose: "The Treant's roots are still tangled. Study the lessons and try again.",
        taunts: ["My roots learned from muddy data. Can you tell?", "Weights? Biases? I'm all tangled up!", "I memorized every leaf, but I can't recognize a new one!", "More layers, deeper roots... smarter? Not quite.", "I just predict the next leaf. Is that thinking?"] } },
    tagline: "What AI actually is, how machines learn, and what's going on inside a chatbot.",
    outcomes: [
      "Explain the difference between AI, machine learning, and deep learning",
      "Describe the three main ways machines learn",
      "Model how an artificial neuron turns inputs into a decision",
      "Explain why large language models predict words, and why that causes hallucinations",
    ],
    lessons: [
      {
        title: "What Is AI, Really?",
        minutes: 6,
        html: `
          <p><strong>Artificial intelligence (AI)</strong> is the field of building computer systems that perform tasks we normally associate with human thinking: recognizing images, understanding language, making predictions, and making decisions.</p>
          <p>That definition is broad on purpose. A chess engine, the spam filter in your email, the face unlock on a phone, and a chatbot that writes essays are all AI. Some use hand-written rules or search strategies; others <em>learn patterns in data</em> and use those patterns to act.</p>
          <h3>AI, machine learning, and deep learning</h3>
          <p>You'll hear these three terms used as if they mean the same thing. They don't. Think of them as circles inside circles:</p>
          <div class="nested-circles" role="img" aria-label="Diagram: Deep learning sits inside machine learning, which sits inside artificial intelligence.">
            <svg viewBox="0 0 400 300" aria-hidden="true">
              <ellipse cx="200" cy="150" rx="190" ry="140" fill="color-mix(in srgb, var(--mod-foundations) 12%, transparent)" stroke="var(--mod-foundations)" stroke-width="2"/>
              <ellipse cx="200" cy="175" rx="130" ry="100" fill="color-mix(in srgb, var(--brand-2) 14%, transparent)" stroke="var(--brand-2)" stroke-width="2"/>
              <ellipse cx="200" cy="200" rx="70" ry="58" fill="color-mix(in srgb, var(--brand-3) 18%, transparent)" stroke="var(--brand-3)" stroke-width="2"/>
              <text x="200" y="45" text-anchor="middle" fill="currentColor" font-family="Nunito, sans-serif" font-weight="700" font-size="17">Artificial Intelligence</text>
              <text x="200" y="110" text-anchor="middle" fill="currentColor" font-family="Nunito, sans-serif" font-weight="700" font-size="16">Machine Learning</text>
              <text x="200" y="205" text-anchor="middle" fill="currentColor" font-family="Nunito, sans-serif" font-weight="700" font-size="15">Deep Learning</text>
            </svg>
          </div>
          <ul>
            <li><strong>Artificial intelligence</strong> is the whole field, including older "rule-based" systems where humans wrote every rule by hand.</li>
            <li><strong>Machine learning (ML)</strong> is the part of AI where the computer <em>learns the rules itself</em> from examples instead of being told them.</li>
            <li><strong>Deep learning</strong> is a kind of machine learning that uses large <em>neural networks</em> with many layers. It powers today's image generators and chatbots.</li>
          </ul>
          <h3>Narrow AI vs. general AI</h3>
          <p>Many AI systems are examples of <strong>narrow AI</strong>: they are built for specific tasks. Modern general-purpose models can tackle many tasks, but they still have limitations. A model that's great at writing can be terrible at arithmetic. <strong>Artificial general intelligence (AGI)</strong>, meaning a system that can learn and reason across any task as flexibly as a person, is still a research goal and a subject of debate. It is not something you're using in your browser.</p>
          <div class="callout tip"><strong>Myth buster</strong>AI doesn't "understand" the way you do. It's extremely good at spotting statistical patterns. That's powerful, but it's also why it can sound confident and still be wrong.</div>
          <h3>A 70-year story in one paragraph</h3>
          <p>The term "artificial intelligence" was coined for a 1956 summer workshop at Dartmouth College. Early researchers hand-coded logic rules, and progress came in waves of excitement followed by "AI winters" when funding dried up. Three things changed in the 2010s: huge amounts of digital data, powerful graphics processors (GPUs), and better neural-network techniques. That combination led to the deep learning boom, and in 2017 a new design called the <em>transformer</em> made today's large language models possible.</p>`,
        takeaways: [
          "AI is the broad field. Machine learning learns from data. Deep learning uses many-layered neural networks.",
          "Narrow AI is built for specific tasks. Human-level general AI remains a research goal and a subject of debate.",
          "AI recognizes patterns. It does not think or understand like a human.",
        ],
      },
      {
        title: "How Machines Learn",
        minutes: 7,
        activity: "learn-sort",
        html: `
          <p>Traditional programming works like a recipe: a human writes the rules, the computer follows them. Machine learning flips that around. You give the computer <strong>examples</strong>, and it figures out the rules.</p>
          <div class="table-wrap"><table class="compare-table">
            <thead><tr><th scope="col"></th><th scope="col">Traditional programming</th><th scope="col">Machine learning</th></tr></thead>
            <tbody>
              <tr><th scope="row">Input</th><td>Rules + data</td><td>Data + correct answers (or a goal)</td></tr>
              <tr><th scope="row">Output</th><td>Answers</td><td>A <em>model</em>: learned rules that can make new predictions</td></tr>
              <tr><th scope="row">Example</th><td>"If the email contains 'FREE MONEY', mark it spam"</td><td>Show it 100,000 labeled emails and let it learn what spam looks like</td></tr>
            </tbody></table></div>
          <h3>The three main types of learning</h3>
          <p><strong>1. Supervised learning: learning with an answer key.</strong> Every training example comes with a label ("cat" / "not cat", "spam" / "not spam", the sale price of a house). The model makes a guess, compares it to the label, and adjusts itself to be less wrong next time. Most everyday AI works this way.</p>
          <p><strong>2. Unsupervised learning: finding hidden structure.</strong> There are no labels. The model looks for groups and patterns on its own. A streaming service might use it to discover that some viewers cluster around "true-crime documentaries + cooking shows" without anyone defining that group.</p>
          <p><strong>3. Reinforcement learning: learning by trial and error.</strong> An <em>agent</em> takes actions in an environment and gets <em>rewards</em> or <em>penalties</em>. Over many attempts it learns a strategy that earns the most reward. This is how AI systems learned to master games like Go and how robots learn to walk.</p>
          <div class="callout"><strong>Training vs. using a model</strong><em>Training</em> is the expensive learning phase, often weeks on thousands of chips. <em>Inference</em> is when the finished model is used to answer your question. When you chat with an AI, you're doing inference; you are not teaching it in real time.</div>
          <h3>Data is everything</h3>
          <p>A model can only be as good as the data it learned from. If the data is incomplete, outdated, or unbalanced, the model will be too. Computer scientists sum this up as <strong>"garbage in, garbage out."</strong> You'll see why this matters a lot when we get to bias in the Ethics module.</p>`,
        takeaways: [
          "Machine learning learns rules from examples instead of being programmed with them.",
          "Supervised = labeled examples. Unsupervised = find patterns. Reinforcement = rewards for good actions.",
          "Model quality depends on data quality: garbage in, garbage out.",
        ],
      },
      {
        title: "Inside a Neural Network",
        minutes: 8,
        activity: "neuron",
        html: `
          <p>A <strong>neural network</strong> is a math system loosely inspired by the brain. It's built from simple units called <strong>artificial neurons</strong>, connected in layers.</p>
          <h3>One neuron, step by step</h3>
          <ol>
            <li><strong>Inputs.</strong> The neuron receives numbers, for example: how sunny it is, whether your homework is done, whether a friend is going.</li>
            <li><strong>Weights.</strong> Each input is multiplied by a <em>weight</em> that says how much it matters. A big positive weight means "this pushes toward yes." A negative weight pushes toward no.</li>
            <li><strong>Bias.</strong> A constant added at the end, like a default mood. A positive bias makes "yes" easier to reach.</li>
            <li><strong>Activation.</strong> The total is squeezed through an <em>activation function</em> into a final output, here a probability between 0% and 100%.</li>
          </ol>
          <p>In math form: <code>output = activation(w₁·x₁ + w₂·x₂ + w₃·x₃ + bias)</code>. That's it. Every giant AI model is made of millions or billions of these tiny calculations.</p>
          <h3>Layers make it powerful</h3>
          <p>One neuron can only make simple decisions. Stack them in layers (an <em>input layer</em>, one or more <em>hidden layers</em>, and an <em>output layer</em>) and the network can learn incredibly complex patterns. In an image model, early layers might detect edges, middle layers detect shapes like eyes or wheels, and later layers recognize "face" or "car."</p>
          <h3>So how does it <em>learn</em>?</h3>
          <p>At first the weights are random, so the network's answers are random. During training, it makes a prediction, measures how wrong it was (the <strong>loss</strong>), and then nudges every weight slightly in the direction that would have made it less wrong. <strong>Backpropagation</strong> calculates how the weights affect the error, and <strong>gradient descent</strong> uses that information to adjust them. Repeat it millions of times and the weights settle into values that work.</p>
          <div class="callout tip"><strong>Try it below</strong>In the activity, <em>you</em> play the role of training. Adjust the weights and bias by hand to make the neuron give the right answer. Real training does exactly this, automatically, for billions of weights.</div>`,
        takeaways: [
          "A neuron multiplies inputs by weights, adds a bias, and passes the result through an activation function.",
          "Layers of neurons let networks learn complex patterns, from edges up to whole objects.",
          "Training means adjusting weights to reduce error, over and over.",
        ],
      },
      {
        title: "How Chatbots Work: Large Language Models",
        minutes: 8,
        activity: "next-token",
        html: `
          <p>Chat assistants are powered by <strong>large language models (LLMs)</strong>: neural networks trained on enormous amounts of text from books, websites, and code. Their core skill sounds surprisingly simple:</p>
          <div class="callout"><strong>An LLM predicts the next token.</strong>Given some text, it calculates which small chunk of text (a <em>token</em>) is most likely to come next, adds it, and repeats.</div>
          <h3>Tokens</h3>
          <p>Models don't read whole words. They break text into <strong>tokens</strong>, which are common words or pieces of words. "Unbelievable" might become <code>un</code> + <code>believ</code> + <code>able</code>. A rough rule of thumb is that 100 tokens ≈ 75 English words.</p>
          <h3>From autocomplete to assistant</h3>
          <p>Your phone keyboard also predicts the next word, but it only looks at a few words. An LLM can weigh relationships among tokens within the context it can access using a mechanism called <strong>attention</strong>, part of the transformer design. Because it trained on so much text, predicting the next token well forces it to pick up grammar, facts, writing styles, and reasoning patterns. After pre-training, developers fine-tune models with human feedback so they follow instructions and respond helpfully and safely.</p>
          <h3>Temperature: creativity vs. predictability</h3>
          <p>The model doesn't always choose the single most likely token. A setting called <strong>temperature</strong> controls how adventurous it is. Low temperature means focused and repetitive. High temperature means more creative, and sometimes more random. You'll experiment with this in the activity below.</p>
          <h3>Why AI "hallucinates"</h3>
          <p>Here's the catch: an LLM is optimized to produce text that <em>sounds</em> right, not text that is verified to <em>be</em> right. It has no built-in fact database. When it doesn't know something, it may still produce a fluent, confident answer, like a made-up statistic or a book citation that doesn't exist. This is called a <strong>hallucination</strong>.</p>
          <div class="callout warn"><strong>Remember this for every assignment</strong>Fluent does not mean factual. Treat AI output as a first draft from a fast, well-read, but unreliable partner. You'll learn a verification workflow in Module 2.</div>
          <h3>Knowledge cutoff</h3>
          <p>A model's knowledge stops at its <strong>training cutoff</strong> date. Unless a tool connects it to web search, it may not know about recent events and may not realize that it doesn't know.</p>`,
        takeaways: [
          "LLMs generate text one token at a time by predicting what is most likely to come next.",
          "Temperature controls how predictable or creative the output is.",
          "Hallucinations happen because models optimize for plausible text, not verified truth.",
        ],
      },
    ],
    quiz: [
      { q: "Which statement best describes the relationship between AI, machine learning, and deep learning?", options: ["AI is a kind of deep learning, which is part of machine learning", "Machine learning is a kind of deep learning, which replaced AI", "Deep learning is a kind of machine learning, which is part of AI", "They are three different names for exactly the same technology"], answer: 2, explain: "They're nested: AI is the broad field, machine learning is AI that learns from data, and deep learning is ML using many-layered neural networks." },
      { q: "A model is trained on thousands of X-ray images, each labeled “fracture” or “no fracture.” What type of learning is this?", options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Rule-based programming"], answer: 0, explain: "Every example comes with a correct label (an answer key), which is what makes it supervised learning." },
      { q: "In an artificial neuron, what does a large negative weight on an input mean?", options: ["It makes the neuron completely ignore that input", "It marks that input as a mistake to delete", "It shuts the whole neuron off for good", "It pushes the neuron's output toward “no”"], answer: 3, explain: "Weights scale each input's influence. A negative weight means a higher input value lowers the output." },
      { q: "What is a large language model fundamentally trained to do?", options: ["Search the internet for the best answer", "Predict the next token in a piece of text", "Look up facts in a large verified database", "Copy whole sentences from popular websites"], answer: 1, explain: "LLMs generate text by repeatedly predicting the most likely next token. They don't look things up unless connected to a separate tool." },
      { q: "Why can an AI chatbot confidently state something false?", options: ["Its creators programmed it to mislead people on purpose", "It writes likely-sounding text without checking facts", "Its internet connection dropped in the middle", "It only happens on old, slow computer servers"], answer: 1, explain: "This is a hallucination. The model optimizes for text that sounds right, not text that has been checked." },
    ],
  },

  /* ======================================================================
     MODULE 2 — AI TOOLS & TECHNIQUES
     ====================================================================== */
  tools: {
    num: "02",
    title: "AI Tools & Techniques",
    region: "Promptforge Village",
    land: "Land II",
    story: "In Promptforge, smiths hammer words into powerful prompts. Learn to choose the right AI tool, craft prompts that work, and test every blade you forge.",
    trial: { name: "Trial of the Mimic Chest", intro: "In the village square sits a shiny chest that hands out free answers. Nobody checks them, and many are wrong, because it's a Mimic! \"Show me you can use AI tools wisely,\" says the Master Smith, \"and that Mimic will snap shut for good.\"",
      boss: { name: "Mimic Chest", miss: "The Mimic snaps its lid and dodges!", win: "The Mimic's lid clicks shut, and the fake answers blow away like ashes. The road to Integrity Peaks is open!", lose: "The Mimic is still handing out unchecked answers. Review the lessons and try again.",
        taunts: ["Free answers! No need to check them!", "A vague prompt? Delicious!", "Just copy what I say. Trust me.", "Who needs sources when you have ME?", "Every answer inside is 100% maybe-true!"] } },
    tagline: "The AI toolbox, prompting that gets results, studying smarter, and checking every answer.",
    outcomes: [
      "Choose the right kind of AI tool for a task",
      "Write clear prompts using the RTCF framework",
      "Use AI as a tutor that builds your skills instead of replacing them",
      "Verify AI output with a repeatable fact-checking workflow",
    ],
    lessons: [
      {
        title: "Your AI Toolbox",
        minutes: 6,
        html: `
          <p>"AI" isn't one tool. It's a whole toolbox, and different jobs need different tools. Here are the main categories you'll run into as a student. Specific products change fast, so focus on <em>what each category is good and bad at</em>.</p>
          <div class="table-wrap"><table class="compare-table">
            <thead><tr><th scope="col">Category</th><th scope="col">Good for</th><th scope="col">Watch out for</th></tr></thead>
            <tbody>
              <tr><th scope="row">Chat assistants</th><td>Explaining concepts, brainstorming, feedback on drafts, practice questions</td><td>Hallucinations; may not know recent events</td></tr>
              <tr><th scope="row">AI-powered search &amp; research tools</th><td>Finding sources, summarizing articles, answering with links you can check</td><td>Summaries can misrepresent the source, so always open the link</td></tr>
              <tr><th scope="row">Writing &amp; grammar assistants</th><td>Catching errors, improving clarity, adjusting tone</td><td>Can flatten your personal voice; may cross your teacher's line</td></tr>
              <tr><th scope="row">Image, audio &amp; video generators</th><td>Concept art, storyboards, presentation visuals</td><td>Copyright questions; must be labeled as AI-generated</td></tr>
              <tr><th scope="row">Coding assistants</th><td>Explaining errors, suggesting code, learning syntax</td><td>Code can look right but be buggy or insecure</td></tr>
              <tr><th scope="row">Study &amp; tutoring tools</th><td>Flashcards, quizzes, step-by-step hints</td><td>Easy to slip into answer-copying instead of learning</td></tr>
              <tr><th scope="row">Accessibility tools</th><td>Speech-to-text, text-to-speech, live captions, translation</td><td>Accuracy varies with accents, audio quality, and language</td></tr>
            </tbody></table></div>
          <h3>Before you open any AI tool, ask</h3>
          <ol>
            <li><strong>Is AI allowed for this assignment?</strong> Check your syllabus or ask your teacher. Policies differ by class.</li>
            <li><strong>What's my actual goal?</strong> To <em>learn</em> something, or just to <em>finish</em> something? AI can help with both, but only one helps on the test.</li>
            <li><strong>What am I sharing?</strong> Never paste personal info, passwords, or other people's private data into an AI tool.</li>
            <li><strong>Does this tool meet the age requirements?</strong> Many AI services set minimum ages in their terms of use, and some schools provide approved tools.</li>
          </ol>
          <div class="callout tip"><strong>Pro move</strong>The best AI users switch tools on purpose: chat to understand an idea, a search tool to find real sources, their own brain to write the final draft.</div>`,
        takeaways: [
          "Different AI tools are built for different jobs. Match the tool to the task.",
          "Every category has strengths and specific risks.",
          "Check the policy, your goal, and your privacy before you start.",
        ],
      },
      {
        title: "Prompting Fundamentals",
        minutes: 8,
        activity: "prompt-builder",
        html: `
          <p>A <strong>prompt</strong> is the instruction you give an AI. Vague prompts get vague answers. The skill of writing clear prompts is often called <strong>prompt engineering</strong>, and you can learn it in minutes.</p>
          <h3>The RTCF framework</h3>
          <p>Strong prompts usually cover four things:</p>
          <ul>
            <li><strong>R: Role.</strong> Who should the AI act as? <em>"Act as a patient chemistry tutor…"</em></li>
            <li><strong>T: Task.</strong> Exactly what do you want? Use an action verb. <em>"Explain…", "Quiz me on…", "Give feedback on…"</em></li>
            <li><strong>C: Context.</strong> Who you are and what you already know. <em>"I'm a 10th grader who understands atoms but is confused by moles."</em></li>
            <li><strong>F: Format.</strong> How the answer should look. <em>"Use 3 bullet points and one real-world example. Keep it under 150 words."</em></li>
          </ul>
          <div class="table-wrap"><table class="compare-table">
            <thead><tr><th scope="col">Weak prompt</th><th scope="col">Strong prompt</th></tr></thead>
            <tbody><tr>
              <td><code>explain photosynthesis</code></td>
              <td><code>Act as a biology tutor. Explain photosynthesis to a 9th grader who keeps mixing it up with cellular respiration. Compare the two in a short table, then ask me 2 questions to check my understanding.</code></td>
            </tr></tbody></table></div>
          <h3>Power techniques</h3>
          <ul>
            <li><strong>Give examples.</strong> Show the style you want ("Here's one flashcard I like, so make 10 more like it"). This is called <em>few-shot prompting</em>.</li>
            <li><strong>Ask for step-by-step reasoning.</strong> For math and logic, asking the AI to work through steps tends to produce more careful answers.</li>
            <li><strong>Set constraints.</strong> Word limits, reading level, "don't give me the final answer."</li>
            <li><strong>Iterate.</strong> Your first prompt is a starting point. Follow up: "Simpler," "Give a different example," "What did you assume?"</li>
            <li><strong>Ask it to ask you.</strong> "Before you answer, ask me any questions you need." This catches missing context.</li>
          </ul>
          <div class="callout warn"><strong>Prompting isn't magic</strong>A great prompt reduces errors. It doesn't eliminate them. Verification (Lesson 4) is still required.</div>`,
        takeaways: [
          "Use RTCF: Role, Task, Context, Format.",
          "Examples, constraints, and step-by-step requests improve results.",
          "Prompting is a conversation. Iterate and refine.",
        ],
      },
      {
        title: "AI as a Study Partner",
        minutes: 7,
        html: `
          <p>Research on learning keeps finding the same thing: you remember what you <em>struggle with and retrieve</em>, not what you passively read. AI can either supercharge that struggle or let you skip it entirely. Here's how to make it a coach, not a crutch.</p>
          <h3>Six study techniques that actually work</h3>
          <ol>
            <li><strong>The Socratic tutor.</strong> <code>Help me understand ___ by asking me questions one at a time. Don't give me the answer; give hints if I'm stuck.</code></li>
            <li><strong>Practice testing.</strong> <code>Make a 10-question practice quiz on ___ for a high school level. Mix multiple choice and short answer. Show answers only after I respond.</code> Retrieval practice is one of the most effective study strategies ever measured.</li>
            <li><strong>Explain it back.</strong> Write your own explanation of a concept and ask: <code>What did I get wrong or leave out?</code></li>
            <li><strong>Multiple explanations.</strong> <code>Explain ___ three different ways: with an analogy, with a diagram described in words, and with a real-world example.</code></li>
            <li><strong>Feedback, not rewriting.</strong> <code>Here is my essay draft. Point out the 3 weakest arguments and explain why, but do not rewrite it for me.</code></li>
            <li><strong>Study planning.</strong> <code>My exam is Friday and covers these 4 units. Build me a 5-day plan with 30-minute sessions that uses spaced review.</code></li>
          </ol>
          <h3>Crutch vs. coach</h3>
          <div class="table-wrap"><table class="compare-table">
            <thead><tr><th scope="col">Crutch (skips learning)</th><th scope="col">Coach (builds learning)</th></tr></thead>
            <tbody>
              <tr><td>"Solve problem 7."</td><td>"I got x = 4 on problem 7 but the key says 6. Where did my steps go wrong?"</td></tr>
              <tr><td>"Write my lab conclusion."</td><td>"Does my conclusion actually connect back to my hypothesis?"</td></tr>
              <tr><td>"Summarize chapter 5 so I don't have to read it."</td><td>"I read chapter 5. Quiz me on it to see what I missed."</td></tr>
            </tbody></table></div>
          <div class="callout tip"><strong>The test question</strong>After using AI, ask yourself: <em>"Could I do this on my own now?"</em> If the answer is no, you used a crutch.</div>`,
        takeaways: [
          "Use AI to question you, quiz you, and give feedback, not to do the work.",
          "Retrieval practice and explaining things back build real understanding.",
          "Ask yourself: could I do this without AI now?",
        ],
      },
      {
        title: "Trust, but Verify",
        minutes: 7,
        activity: "hallucination",
        html: `
          <p>Since AI can hallucinate, every fact, statistic, quote, or citation it gives you is a <em>claim to check</em>, not a truth to copy. Professional fact-checkers use a technique called <strong>lateral reading</strong>: instead of staying on one page and judging it, they open new tabs and see what <em>other</em> reliable sources say.</p>
          <h3>The V.E.R.I.F.Y. workflow</h3>
          <ul>
            <li><strong>V: View it as a draft.</strong> Assume AI output may contain errors.</li>
            <li><strong>E: Extract the claims.</strong> Pick out names, dates, numbers, quotes, and citations.</li>
            <li><strong>R: Read laterally.</strong> Search each claim in a new tab. Look for credible sources: .gov, .edu, established news, academic databases, your school library.</li>
            <li><strong>I: Inspect the citations.</strong> If AI names a book, article, or study, confirm it really exists and really says that. Fake citations are one of the most common hallucinations.</li>
            <li><strong>F: Find two sources.</strong> Important claims should be confirmed by at least two independent, reliable sources.</li>
            <li><strong>Y: Your judgment decides.</strong> You are the author. Keep what's verified, cut what isn't.</li>
          </ul>
          <h3>Red flags</h3>
          <ul>
            <li>Very precise numbers with no source ("73.4% of students…")</li>
            <li>Quotes attributed to famous people that you can't find anywhere else</li>
            <li>Citations with real-sounding authors but titles you can't locate</li>
            <li>Answers that change when you ask the same question again</li>
            <li>Claims about recent events (the model may be past its knowledge cutoff)</li>
          </ul>
          <div class="callout"><strong>Ask the AI, too</strong>Follow-ups like <em>"How confident are you in that?"</em> or <em>"What would make this wrong?"</em> can surface weak spots. But the AI's answer still needs checking. It can be confidently wrong about its own confidence.</div>`,
        takeaways: [
          "Treat AI facts, numbers, and citations as claims to check.",
          "Read laterally: confirm claims with independent, credible sources.",
          "Fake citations are common, so always confirm a source exists.",
        ],
      },
    ],
    quiz: [
      { q: "In the RTCF prompting framework, what does the “C” stand for?", options: ["Creativity", "Citation", "Code", "Context"], answer: 3, explain: "Context tells the AI who you are, what you already know, and what situation you're in." },
      { q: "Which prompt is most likely to help you actually learn the material?", options: ["“Quiz me one question at a time and give hints, not answers.”", "“Write my answer to question 4 so it sounds like me.”", "“Summarize the chapter so I don't have to read it.”", "“Rewrite my whole essay so it sounds smarter and more grown-up.”"], answer: 0, explain: "A Socratic, hints-only approach makes you do the thinking, and that's what builds understanding." },
      { q: "What is “lateral reading”?", options: ["Reading every line of a page slowly, left to right", "Asking the AI to carefully re-read its own answer", "Checking a claim by seeing what other sources say", "Skimming only the headings to save some time"], answer: 2, explain: "Fact-checkers leave the original source and verify claims across other independent, credible sources." },
      { q: "An AI gives you a citation for a study that sounds perfect for your paper. What should you do first?", options: ["Add it to your bibliography right away before you forget", "Ask the AI if it's sure, and trust whatever it says", "Use it, but only put it in a footnote to be safe", "Confirm the study exists and says what the AI claims"], answer: 3, explain: "AI frequently invents realistic-looking citations. Find the real source before you use it." },
      { q: "Before using AI on a school assignment, what should you check first?", options: ["Whether your friends are using it on theirs", "Your teacher's AI policy for that assignment", "Which AI tool has the most downloads this week", "Whether the AI can match your handwriting style"], answer: 1, explain: "AI policies vary by class and assignment. Always check what's allowed before you start." },
    ],
  },

  /* ======================================================================
     MODULE 3 — ETHICAL AI USE
     ====================================================================== */
  ethics: {
    num: "03",
    title: "Ethical AI Use",
    region: "Integrity Peaks",
    land: "Land III",
    story: "Only knights with honor can climb Integrity Peaks. Here you'll face the toughest questions: honesty, fairness, privacy, and the power of fakes.",
    trial: { name: "Trial of the Shapeshifter", intro: "Near the Summit Stone, a cloaked figure wears stolen faces and copies voices. It's a Shapeshifter, a living deepfake born from Glitchmaw's tricks. \"Answer with honesty and good judgment,\" says the Summit Sage, \"and its disguises will fall away.\"",
      boss: { name: "The Shapeshifter", miss: "The Shapeshifter flickers into a new face and slips away!", win: "The stolen masks crack and fall. The Shapeshifter fades into mist, and the gates of Glitchmaw's Keep unseal!", lose: "The Shapeshifter is still wearing its disguises. Review the lessons and try again.",
        taunts: ["Whose face am I wearing now?", "That voice on the phone? It was me.", "Just turn in my essay. No one will know.", "Share your password with me, friend.", "Seeing is believing... right?"] } },
    tagline: "Academic integrity, bias, privacy, and being a responsible citizen in an AI world.",
    outcomes: [
      "Apply the AI-use spectrum and disclose AI use properly",
      "Identify how bias enters AI systems and what to do about it",
      "Protect your own privacy and others' when using AI",
      "Recognize deepfakes and weigh AI's wider impacts on society",
    ],
    lessons: [
      {
        title: "Academic Integrity in the AI Era",
        minutes: 8,
        activity: "dilemmas",
        html: `
          <p><strong>Academic integrity</strong> means being honest about what work is yours. AI doesn't change that principle. It just creates new gray areas. The key question is no longer "Did you use AI?" but <strong>"How did you use it, was it allowed, and did you say so?"</strong></p>
          <h3>The AI-use spectrum</h3>
          <p>Many schools describe AI use as levels. Your teacher decides which level applies to each assignment.</p>
          <div class="table-wrap"><table class="compare-table">
            <thead><tr><th scope="col">Level</th><th scope="col">What it looks like</th></tr></thead>
            <tbody>
              <tr><th scope="row">0 · No AI</th><td>All work is your own. Common for tests, in-class writing, and skill checks.</td></tr>
              <tr><th scope="row">1 · AI for ideas</th><td>Brainstorming topics or getting a concept explained. The writing and work are 100% yours.</td></tr>
              <tr><th scope="row">2 · AI for feedback</th><td>AI critiques your draft or checks grammar. You make every change yourself.</td></tr>
              <tr><th scope="row">3 · AI as collaborator</th><td>AI helps draft or create pieces, and you edit, verify, and clearly disclose it.</td></tr>
              <tr><th scope="row">4 · AI as subject</th><td>The assignment is about using or evaluating AI itself.</td></tr>
            </tbody></table></div>
          <h3>Golden rules</h3>
          <ol>
            <li><strong>Follow the policy for that specific assignment.</strong> If it's unclear, ask before you start, not after.</li>
            <li><strong>Disclose your use.</strong> Say which tool you used, what you used it for, and how you changed the output.</li>
            <li><strong>Never submit AI output as your own words or ideas.</strong> That is plagiarism, even if no human wrote the original.</li>
            <li><strong>You are responsible for everything you submit,</strong> including any AI errors.</li>
          </ol>
          <h3>How to cite AI</h3>
          <p>Style guides now include formats for generative AI. Formats get updated, so check the latest guidance or ask your teacher. Here are common patterns:</p>
          <ul>
            <li><strong>MLA:</strong> <code>"Text of your prompt" prompt. <em>Name of AI Tool</em>, version, Company, Date of use, URL.</code></li>
            <li><strong>APA:</strong> <code>Company. (Year). <em>Name of AI tool</em> (Version) [Large language model]. URL</code>. In your text, describe the prompt you used.</li>
          </ul>
          <div class="callout"><strong>Sample disclosure statement</strong><em>"I used an AI chat assistant to brainstorm three possible thesis statements and to get feedback on my second paragraph's clarity. I chose and rewrote the thesis myself and made all revisions in my own words."</em></div>
          <div class="callout warn"><strong>About AI detectors</strong>Tools that claim to detect AI writing are known to make mistakes, including flagging human writing. That's another reason to save your drafts and notes: your process is your proof.</div>`,
        takeaways: [
          "Integrity = honesty about what's yours. Follow each assignment's AI policy.",
          "Disclose the tool, the purpose, and how you changed the output.",
          "You're responsible for every word you submit, including AI mistakes.",
        ],
      },
      {
        title: "Bias & Fairness",
        minutes: 7,
        html: `
          <p>AI learns from data created by people, and people's data reflects history, including unfairness. When a model absorbs those patterns, it can repeat them at massive scale. This is called <strong>algorithmic bias</strong>.</p>
          <h3>Where bias comes from</h3>
          <ul>
            <li><strong>Unrepresentative data.</strong> A facial-analysis system trained on unrepresentative data may perform worse on underrepresented groups. The <em>Gender Shades</em> project documented accuracy gaps in commercial gender-classification systems.</li>
            <li><strong>Historical bias.</strong> A hiring model trained on a company's past hires can learn to favor whoever was hired before, even if those decisions were unfair.</li>
            <li><strong>Labeling bias.</strong> Humans label training data, and their assumptions get baked in.</li>
            <li><strong>Proxy variables.</strong> Even if a model never sees race or gender, things like ZIP code or name can act as stand-ins.</li>
          </ul>
          <h3>Why it matters</h3>
          <p>AI is increasingly used in decisions that affect people's lives: loans, job screening, medical tools, school software, and policing. A small bias multiplied across millions of decisions becomes a big injustice, and because AI looks objective, it can be harder to notice and challenge.</p>
          <h3>Bias in everyday AI use</h3>
          <p>You might notice bias as a student too: an image generator that always shows "a scientist" or "a CEO" as the same type of person, or a chatbot that defaults to one cultural perspective. When you notice it, you can:</p>
          <ul>
            <li>Ask for diverse perspectives explicitly: <code>Give me viewpoints from at least three different cultural or regional perspectives.</code></li>
            <li>Question the defaults: "Who is missing from this answer?"</li>
            <li>Cross-check with sources written by people with lived experience of the topic.</li>
          </ul>
          <div class="callout tip"><strong>Fairness is a design choice</strong>Developers reduce bias by testing models across different groups, improving datasets, auditing results, and keeping humans in the loop for high-stakes decisions. Asking "fair for whom?" is part of building and using AI responsibly.</div>`,
        takeaways: [
          "AI can learn and amplify unfair patterns that exist in its training data.",
          "Bias comes from data, history, labeling, and proxy variables.",
          "Question defaults and ask for diverse perspectives.",
        ],
      },
      {
        title: "Privacy & Your Data",
        minutes: 6,
        html: `
          <p>Every prompt you type is data. Depending on the service and its settings, conversations may be stored, reviewed by people for safety, or used to improve future models. Smart AI users think before they paste.</p>
          <h3>Never share with an AI tool</h3>
          <ul>
            <li>Passwords, login codes, or account details</li>
            <li>Your full name combined with your address, phone number, school schedule, or birthday</li>
            <li>Private information about <em>other people</em>: friends' messages, classmates' grades, family health details</li>
            <li>Photos of other people without their permission</li>
            <li>Student ID numbers, Social Security numbers, financial information</li>
          </ul>
          <h3>Privacy habits</h3>
          <ol>
            <li><strong>Read the data settings.</strong> Many tools let you turn off chat history or opt out of training.</li>
            <li><strong>Anonymize.</strong> Replace real names with placeholders: "Student A," "my friend."</li>
            <li><strong>Use school-approved tools</strong> when available. Schools often have agreements that protect student data under laws like FERPA and COPPA.</li>
            <li><strong>Check age requirements</strong> in a tool's terms of service.</li>
            <li><strong>Assume permanence.</strong> If you wouldn't post it publicly, don't paste it into an AI.</li>
          </ol>
          <div class="callout warn"><strong>AI and scams</strong>Scammers use AI to write convincing phishing messages and even clone voices from short audio clips. If a message creates urgency ("Send this now!"), verify it through another channel, like calling the person directly.</div>`,
        takeaways: [
          "Prompts are data. They may be stored or reviewed.",
          "Never share passwords, personal identifiers, or other people's private info.",
          "Anonymize, check settings, and prefer school-approved tools.",
        ],
      },
      {
        title: "Deepfakes, Impact & Responsible Citizenship",
        minutes: 7,
        html: `
          <p>Generative AI can create realistic images, audio, and video of things that never happened. These are known as <strong>deepfakes</strong> or synthetic media. They can be used for art and entertainment, but also for misinformation, scams, and harassment.</p>
          <h3>Spotting synthetic media</h3>
          <p>Visual clues (odd hands, warped backgrounds, unnatural blinking, mismatched lighting) are getting harder to see as tools improve. So the most reliable checks are about <strong>context</strong>, not pixels:</p>
          <ul>
            <li><strong>Source:</strong> Who posted it first? Is it a credible outlet?</li>
            <li><strong>Corroboration:</strong> Are trusted news organizations reporting the same thing?</li>
            <li><strong>Emotion check:</strong> Is it designed to make you furious or shocked? That's a reason to slow down.</li>
            <li><strong>Reverse image search</strong> to find where an image first appeared.</li>
            <li><strong>Content credentials:</strong> Some platforms and cameras attach provenance labels showing how media was made.</li>
          </ul>
          <div class="callout warn"><strong>A hard line</strong>Creating or sharing fake sexual or humiliating images of real people is a serious form of harassment. In many places it's illegal, and schools treat it as a severe disciplinary issue. If it happens to you or someone you know, tell a trusted adult and report it.</div>
          <h3>The bigger picture</h3>
          <ul>
            <li><strong>Environment:</strong> Training and running large models uses significant electricity and water for data centers. Use AI when it adds real value.</li>
            <li><strong>Creators' rights:</strong> Many artists and writers are concerned about their work being used to train AI without permission or pay. Courts and lawmakers are still working this out.</li>
            <li><strong>Jobs &amp; skills:</strong> AI will change many careers. The people who thrive will combine AI skills with human strengths like judgment, creativity, communication, and ethics.</li>
            <li><strong>Accessibility:</strong> On the positive side, AI tools like live captions, image descriptions, and translation open doors for many people.</li>
          </ul>
          <h3>Your responsible-AI pledge</h3>
          <p>A responsible AI user is <strong>honest</strong> (discloses use), <strong>skeptical</strong> (verifies claims), <strong>respectful</strong> (protects others' privacy and dignity), <strong>fair</strong> (questions bias), and <strong>thoughtful</strong> (uses AI to grow, not to skip growing).</p>`,
        takeaways: [
          "Check context, source, and corroboration, not just visual glitches.",
          "Never create or share synthetic media that harms real people.",
          "Weigh AI's costs and benefits: environment, creators, jobs, and accessibility.",
        ],
      },
    ],
    quiz: [
      { q: "Your teacher allows AI “for feedback only” on an essay. Which use is appropriate?", options: ["Have AI write your conclusion, then read it over very carefully", "Paste your essay in and ask AI to rewrite the weak parts", "Ask AI to point out unclear sentences, then fix them yourself", "Ask AI to write a brand-new intro that copies your style"], answer: 2, explain: "Feedback-only means AI can critique your work, but every change must be made by you." },
      { q: "Which is the best way to disclose AI use on an assignment?", options: ["Name the tool, what you used it for, and how you changed it", "Write “AI was used” somewhere at the bottom of the page", "Skip it if the final work is good, since quality is what counts", "Only mention it later if your teacher happens to ask you"], answer: 0, explain: "Good disclosure is specific: which tool, for what purpose, and what you did with the result." },
      { q: "A hiring AI was trained on 10 years of a company's past hiring decisions. What is the main fairness risk?", options: ["It will be too slow to keep up with all the applicants", "It will refuse to recommend hiring anyone at all", "It may learn and repeat unfair patterns from the past", "None, because computers are always perfectly objective"], answer: 2, explain: "This is historical bias. The model learns from past decisions, including any unfairness in them." },
      { q: "Which of these is safest to paste into a public AI chatbot?", options: ["A paragraph you wrote, with names changed to “Student A”", "A screenshot of your friend's private group chat", "Your login code for the school portal, to get help", "Your home address and class schedule, to plan your week"], answer: 0, explain: "Anonymized content you wrote yourself is low risk. The others expose personal or other people's private data." },
      { q: "You see a shocking video of a celebrity that's going viral. What's the most reliable first step to check whether it's a deepfake?", options: ["Zoom in and look closely for weird blinking or blurry edges", "Share it and ask your followers whether they think it's real", "Trust it, because the video looks too realistic to be fake", "Find the original source and see if credible news reports it"], answer: 3, explain: "As fakes get more convincing, context checks like source and corroboration are more reliable than visual clues." },
    ],
  },
};

/* ==========================================================================
   FINAL BATTLE — Glitchmaw, the Hallucination Dragon
   Mixed review questions drawn from all three lands.
   ========================================================================== */
window.BOSS_DATA = {
  name: "Glitchmaw",
  title: "the Hallucination Dragon",
  taunts: [
    "87.3% of all facts are made up on the spot. I should know. I made that one up!",
    "Why check sources when I sound SO confident?",
    "Just copy my answer. Your teacher will never know! Mwahaha!",
    "Paste your password here, little knight. I'll keep it safe… in my belly.",
    "I wrote that citation myself. It's totally a real book. Probably.",
    "Deepfakes are harmless fun! Nobody gets hurt, right?",
    "My training data is perfectly fair. I only learned from people exactly like me!",
    "Tokens? Weights? You'll never understand how I work!",
    "Why disclose AI use? Secrets are so much more fun.",
    "Temperature up! Let's make everything a little more… creative.",
  ],
  questions: [
    { q: "Glitchmaw hands you a shocking statistic with no source. What do you do?", options: ["Use it, since it sounds official and very precise", "Check it against credible sources before using it", "Round it to a cleaner number so it looks better", "Ask Glitchmaw if it's sure, then trust the answer"], answer: 1, explain: "Unsourced numbers are a classic hallucination. Check them with independent, credible sources." },
    { q: "Which best describes deep learning?", options: ["Any computer program that can solve hard problems", "Machine learning that uses many-layered neural networks", "A giant database that the AI memorizes word for word, forever", "AI that truly thinks and feels exactly like a human"], answer: 1, explain: "Deep learning is a type of machine learning built on many-layered neural networks." },
    { q: "In an artificial neuron, what does the bias do?", options: ["Makes the AI treat some groups unfairly", "Stores a backup copy of all the training data", "Deletes the weakest inputs from the network", "Shifts how easily the neuron activates"], answer: 3, explain: "Bias is a constant added inside the neuron that shifts its output. Different from unfair bias!" },
    { q: "Turning up a language model's temperature makes its output…", options: ["More varied and less predictable", "More factual and more accurate", "Faster to generate, but much shorter", "Only written in formal language"], answer: 0, explain: "Higher temperature means more adventurous token choices: creative, but also more random." },
    { q: "Which prompt best follows the RTCF framework?", options: ["“History help. WWI. Make it good and make it long. Thanks in advance!”", "“Write my whole WWI essay for me so I can turn it in tomorrow morning, please.”", "“Act as a history tutor. Explain WWI's causes to a 10th grader in 4 bullets.”", "“Tell me absolutely everything about every war that ever happened.”"], answer: 2, explain: "It gives a Role, a Task, Context about the learner, and a Format." },
    { q: "Your teacher says “No AI” for an in-class essay. Glitchmaw offers to help. You…", options: ["Use it just for the intro paragraph", "Use it, but don't tell anyone", "Have a friend use it for you instead", "Write it entirely yourself"], answer: 3, explain: "Follow the policy for that assignment. No AI means no AI." },
    { q: "A face-recognition model trained mostly on one group performs worse on others. What is this?", options: ["A hallucination caused by low memory", "Algorithmic bias from unbalanced data", "A knowledge cutoff from old training", "A temperature setting that is too high"], answer: 1, explain: "When training data doesn't represent everyone, the model can be less accurate and unfair for some groups." },
    { q: "Which is safest to paste into a public AI chatbot?", options: ["Your login password, so it can fix your account", "A friend's private messages, to get some advice", "Your own paragraph, names swapped for “Student A”", "Your home address and schedule, to plan your week"], answer: 2, explain: "Anonymized work you wrote yourself is low risk. Never share passwords or other people's private info." },
    { q: "What is a token in a language model?", options: ["A small chunk of text, like part of a word", "A digital coin used to pay for each answer", "A secret password that unlocks the model", "A single artificial neuron inside the neural network"], answer: 0, explain: "Models read and write text in tokens, small pieces of words." },
    { q: "Reinforcement learning teaches an AI using…", options: ["Labeled examples with an answer key", "Only unlabeled data, with no feedback of any kind", "Rewards and penalties for its actions", "Copies of essays written by humans"], answer: 2, explain: "The agent tries actions and learns from rewards and penalties over many attempts." },
    { q: "A viral video shows a celebrity saying something outrageous. What's the best first check?", options: ["Find the original source and check credible news", "Look very closely for weird blinking and blurry edges", "Share it and ask your friends if it seems real", "Trust it, since it looks completely realistic"], answer: 0, explain: "Context checks (source and corroboration) beat visual clues as deepfakes improve." },
    { q: "A good AI-use disclosure includes…", options: ["Just the words “AI was used” somewhere at the very bottom", "Nothing at all, as long as the final work is good", "A list of every chat message you sent to the AI", "The tool, what you used it for, and what you changed"], answer: 3, explain: "Be specific and honest: tool, purpose, and what you did with the result." },
    { q: "Why shouldn't you fully trust AI-writing detectors?", options: ["They are always right, so there's nothing to worry about", "They can wrongly flag human writing as AI", "They only work on essays written in English", "They can't read anything longer than a page"], answer: 1, explain: "Detectors make mistakes. Saving your drafts and notes is the best proof of your process." },
    { q: "What does a model's knowledge cutoff mean?", options: ["It refuses to answer questions that are too long", "It may not know about events after a certain date", "It deletes all of its oldest training data every single year", "It shuts down every night at exactly midnight"], answer: 1, explain: "Training data ends at a date, so recent events may be unknown unless the tool can search the web." },
  ],
};

/* Glitchmaw Unbound: the harder rematch, unlocked by earning every badge. */
window.BOSS_DATA.hard = {
  name: "Glitchmaw Unbound",
  title: "the Dragon of a Thousand Shortcuts",
  taunts: [
    "I've learned new tricks, little knight. Shortcuts everywhere!",
    "Overfitting? I memorized the WHOLE test. Ha!",
    "Proxy variables are my secret weapon. Mwahaha!",
    "My accuracy is 99%… on the easy cases.",
    "That was your principal's voice? Nope. It was ME.",
    "I learned to spot snow, not wolves. Close enough!",
    "Human in the loop? Humans are SO slow.",
    "Cite me, cite me! My sources are… imaginary.",
    "Tick, tock, knight. Think fast!",
    "Summaries are my favorite. I leave out the boring true parts.",
  ],
  questions: [
    { q: "An AI tool summarizes a 30-page report in seconds. What's the smartest next step?", options: ["Trust it, since summarizing is what AI does best", "Ask the AI to summarize its own summary again", "Share it right away, since it saves everyone time", "Spot-check key claims against the original report"], answer: 3, explain: "AI summaries can drop or invent details. Check the important claims against the source." },
    { q: "A model scores 99% accuracy, but only 1% of cases are positive. Why be suspicious?", options: ["It could score 99% by always guessing “no”", "Accuracy above 95% always means it's broken", "Models can never truly score above 90%", "The test data must have been deleted"], answer: 0, explain: "When one answer is rare, a lazy model can look accurate by never predicting it. Look at how it does on the rare cases." },
    { q: "What does “overfitting” mean?", options: ["Using so many examples that learning becomes too slow", "Running a model on a computer that is far too small", "Memorizing training examples instead of general patterns", "Raising the temperature until answers get too creative"], answer: 2, explain: "An overfit model aces its training data but fails on new data, because it memorized instead of learning patterns." },
    { q: "You give a chatbot three example reviews, then ask it to write a fourth in the same style. This is…", options: ["Reinforcement learning", "Unsupervised training", "Lateral reading", "Few-shot prompting"], answer: 3, explain: "Showing a few examples in the prompt is called few-shot prompting." },
    { q: "Why might a loan-approval model be biased even if race is removed from the data?", options: ["Removing any column always makes a model more biased", "Other data, like ZIP code, can act as a proxy for it", "The computer secretly adds the removed column back in", "Loan models are never trained on real people's data"], answer: 1, explain: "Proxy variables such as ZIP code can carry the same information and sneak bias back in." },
    { q: "A classmate's essay is flagged “98% AI” by a detector, but they wrote it themselves. Best evidence?", options: ["A second detector with a lower score", "A promise from the student that it's real", "Their drafts, notes, and version history", "Their essay grade from the previous year"], answer: 2, explain: "Process evidence like drafts and version history shows how the work was really made." },
    { q: "Which task is the WORST fit for a language model without expert checking?", options: ["Giving exact dosage advice for a medicine", "Brainstorming names for a new school club", "Suggesting a theme for a birthday party", "Turning your notes into practice questions"], answer: 0, explain: "High-stakes facts like medical doses need an expert. A plausible-sounding mistake could hurt someone." },
    { q: "What does keeping a “human in the loop” mainly do?", options: ["Makes the AI run faster on cheaper computers", "Lets the AI make every decision without any human supervision", "Catches AI mistakes before high-stakes decisions", "Trains the AI on more data from people"], answer: 2, explain: "A person reviews or approves important AI decisions, so errors can be caught." },
    { q: "A chatbot says a law passed “last month,” but its knowledge cutoff was a year ago. What's going on?", options: ["It's likely guessing, so check a current source", "It updates itself nightly, so it must be right", "Cutoffs only apply to math and science topics", "Laws are the one topic models always know"], answer: 0, explain: "Without a search tool, a model can't know recent events. It may be filling the gap with a guess." },
    { q: "Content credentials on an image tell you…", options: ["Who owns the copyright to every pixel in it", "How many people have viewed and shared it", "Which camera settings make the best photos", "Where it came from and whether AI edited it"], answer: 3, explain: "Content credentials record an image's origin and edits, including AI use." },
    { q: "Which prompt change most reduces the harm of hallucinated citations?", options: ["Ask the AI to sound more confident, formal, and professional", "Ask for sources you can verify, then check each one", "Turn the temperature up so it tries harder", "Ask for twice as many sources as you need"], answer: 1, explain: "You can't make hallucinations impossible, but asking for verifiable sources and checking them catches the fakes." },
    { q: "In a transformer, “attention” lets the model…", options: ["Look only at the very last word that was typed", "Weigh how words in the text relate to each other", "Look up each word's meaning in a big online dictionary first", "Ignore any words it has never seen before"], answer: 1, explain: "Attention lets a model weigh relevant tokens in its available context, helping it track meaning across a sentence." },
    { q: "Your group uses AI to draft a slideshow. Who is responsible for errors in it?", options: ["The AI company, because their tool wrote it", "Nobody, since AI mistakes are no one's fault", "Only the person who typed in the prompt", "Your group, because you chose to present it"], answer: 3, explain: "If you present it, you own it. Check AI output before you share it." },
    { q: "A model meant to recognize wolves actually learned to spot snow in the background. This shows…", options: ["Models can learn shortcuts instead of the real idea", "Snow is the most important feature of every wolf", "Image models simply work better in the winter than the summer", "The model was trained with reinforcement learning"], answer: 0, explain: "Models latch onto any pattern that works on the training data, even the wrong one. Testing on varied data reveals it." },
    { q: "What's the main privacy risk of uploading a friend's photo to an AI app?", options: ["The photo will lose quality once it's uploaded", "AI apps can only safely handle photos of you, not of friends", "Their image may be stored or used without consent", "Your friend's phone will be hacked right away"], answer: 2, explain: "Uploaded images may be kept or used for training. Ask before sharing someone else's face or data." },
    { q: "Which is an example of unsupervised learning?", options: ["Learning to spot spam from thousands of labeled emails", "A robot learning to walk from rewards", "Following hand-written if-then rules", "Grouping songs by similarity with no labels"], answer: 3, explain: "Unsupervised learning finds groups or patterns in data that has no answer key." },
    { q: "Why does lowering temperature help when you need a precise definition?", options: ["It forces the model to search the internet", "It makes the model pick the likeliest words", "It removes all bias from the training data", "It makes the answer longer and more detailed"], answer: 1, explain: "Low temperature favors the most probable tokens, so output is steadier and less random." },
    { q: "A voice call sounds exactly like your principal asking for your password. Best move?", options: ["Give it, since the voice is clearly theirs", "Ask a quick personal question, then give it", "Hang up and verify through a trusted channel", "Text the password instead of saying it aloud"], answer: 2, explain: "Voices can be cloned. Verify through a channel you trust, and never share passwords." },
    { q: "Which shows the strongest academic integrity with AI?", options: ["Following the policy and disclosing your AI use", "Using AI only when nobody is likely to check", "Rewording AI text so detectors can't find it", "Skipping AI but copying a friend's work instead"], answer: 0, explain: "Integrity means following the rules and being honest about your process." },
    { q: "Weights in a neural network are…", options: ["Heavy servers that store the whole AI system", "Rules hand-written by engineers", "Numbers adjusted during training", "The amount of text in a prompt"], answer: 2, explain: "Training nudges each weight up or down until the network's outputs improve." },
  ],
};
