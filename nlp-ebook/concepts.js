const concepts = {
  1: [
    ["Colab 1 · Preparing Text for an NLP Task",
      "Tokenization divides text into units a program can work with. An introductory tokenizer may split a sentence into words and punctuation. A Transformer tokenizer uses the vocabulary learned for that model and can split an unfamiliar word into several pieces. The resulting IDs identify vocabulary entries. They do not measure similarity.",
      "Lemmatization returns a dictionary form, such as “run” for “running.” Part-of-speech tagging identifies grammatical roles, while named entity recognition finds spans such as names and places. Removing common words can help some count-based methods, but a word such as “not” can reverse a claim. For summarization, I kept ordinary words in the model input."],
    ["How the Task Changes the Output",
      "The first Colab also runs pretrained pipelines. Classification returns a label, extractive question answering finds a span in supplied context, and summarization returns a shorter text. These outputs need different checks. A label can be counted as correct, while a summary can be worded differently and still preserve the article’s point.",
      "", "", ["Article text", "Tokens and IDs", "Task-specific output"]],
    ["Colab 2 · From Movie-Review Counts to Embeddings",
      "A bag-of-words vector has one entry per vocabulary word. Its entries count occurrences, so two reviews with the same counts get the same vector even if their order differs. The IMDb sentiment exercise uses this representation to connect words with review labels.",
      "An embedding assigns each word a dense vector. In fill-in-the-blank training, useful vectors help predict the missing word from context. The loss rewards the model for assigning probability to the correct target. Changing the objective changes which patterns the representations learn.",
      ["Cross-entropy for one target = −log p(correct token)", "\\mathcal L=-\\log p(y)", "ℒ is the loss for one target, y is the correct token, p(y) is the probability the model assigns it, and log is the natural logarithm."]],
    ["What Word Analogies Show",
      "Analogies investigate whether a vector difference can capture a relationship. Given A is to B as C is to what, the exercise searches near the vector for B − A + C. Nearness can be measured by cosine similarity, the dot product divided by the two vector lengths.",
      "An analogy result is a pattern in the learned representation. It depends on the data and neighborhood used in the search."]
  ],
  2: [
    ["Combining a Variable Number of Words",
      "A sentence can have any number of tokens. Averaging their embeddings gives a fixed-size vector, which makes it simple to pass sentences of different lengths to one classifier. The average is unchanged when the sentence is reordered.",
      "The notebook then adds one vector at a time with identity transitions. If each transition preserves the previous state as-is, the result is still just a sum. A loop alone does not make that sum sensitive to order.",
      ["Mean sentence vector = (e₁ + e₂ + … + eₜ) / t", "\\bar e=\\frac{1}{T}\\sum_{t=1}^{T} e_t", "ē is the average embedding, eₜ is the embedding at position t, T is the number of tokens, and Σ adds the embeddings."]],
    ["Learning How a State Changes",
      "A learned transition transforms the previous state before adding information from the current word. Earlier and later words can therefore have different effects on the final state. The same update is reused at every step, so the model can process longer and shorter sequences with the same parameters.",
      "A typical recurrent layer adds a nonlinearity after combining the current input and the previous state. The notebook develops this idea through simpler transition-matrix examples.",
      ["Typical RNN update: hₜ = tanh(Wₕhₜ₋₁ + Wₓxₜ + b)", "h_t=\\tanh(W_h h_{t-1}+W_x x_t+b)", "t is the current step, hₜ and hₜ₋₁ are the current and previous hidden states, and xₜ is the current input vector. Wₕ and Wₓ are learned weight matrices, b is a bias, and tanh squashes each value to between −1 and 1."]],
    ["Backpropagation through Time",
      "The forward pass produces a sequence of states. During training, prediction errors propagate backward through those state transitions, so an earlier word can affect a later loss. Because the transitions share weights, contributions from several steps update the same parameters.",
      "The small bAbI demonstration lets you inspect predictions and perplexity. Perplexity exponentiates average negative log-likelihood. Lower is better when comparing models on the same prediction task, tokenization, and evaluation data.",
      ["Perplexity = exp(mean negative log-likelihood)", "\\mathrm{PPL}=\\exp\\!\\left(-\\frac{1}{T}\\sum_{t=1}^{T}\\log p_t\\right)", "PPL is perplexity, T is the number of evaluated tokens, and pₜ is the probability of the correct token at position t. Σ adds the log probabilities, and exp raises e to the given power."]]
  ],
  3: [
    ["Following One Detail through a Sequence",
      "A reader can connect an organization named in the opening sentence with an event described paragraphs later. In a recurrent model, that connection depends on what survives in the state across the intervening tokens.",
      "This is a useful lens for the later notes on gates, attention, and truncation. Gates can help preserve a signal, and attention gives access to representations of visible positions. If preprocessing cuts a position away, neither can recover it from the input."]
  ],
  4: [
    ["Why Long Dependencies Are Hard",
      "Backpropagation through many recurrent steps multiplies a chain of derivatives. When the factors repeatedly shrink the gradient, distant positions receive a weak learning signal. Large factors can instead make the gradient unstable.",
      "Gates use values between zero and one to control how much information passes through. The notebook traces a single gated update numerically before comparing training curves and predictions."],
    ["LSTM · A Separate Cell State",
      "The forget gate f decides how much previous cell memory to keep. The input gate i controls how much candidate memory enters the cell. The output gate o controls how much of the updated memory appears in the hidden state. The multiplication symbol ⊙ means multiplying matching entries.",
      "An additive route through the cell state can preserve information if the forget gate remains near one. The hidden state is the exposed representation, and the cell state is the longer-lived memory.",
      ["cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ c̃ₜ     ·     hₜ = oₜ ⊙ tanh(cₜ)", "\\begin{aligned}c_t&=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t\\\\h_t&=o_t\\odot\\tanh(c_t)\\end{aligned}", "At step t, cₜ is the new cell memory, cₜ₋₁ is the previous memory, and c̃ₜ is the candidate memory. fₜ, iₜ and oₜ are the forget, input and output gates. hₜ is the hidden state, ⊙ multiplies matching entries, and tanh squashes each value to between −1 and 1."]],
    ["GRU · Updating One State",
      "The reset gate controls how much of the old state goes into the candidate calculation. The update gate mixes that candidate with the previous state. A GRU keeps a single hidden state and has fewer gates than an LSTM.",
      "A performance comparison depends on the task, its sequence lengths and the training settings. The prediction examples help judge whether each model kept the relevant detail."],
    ["Classical Attention",
      "A sequence-to-sequence decoder can compare its current state with several encoder states. The resulting weights create a context vector for the output step. Each step can use a different mixture, which reduces the dependence on a single fixed source vector.",
      "", ["Context = Σᵢ αᵢhᵢ, where α is normalized over source positions", "\\mathbf c=\\sum_{i=1}^{N}\\alpha_i\\mathbf h_i", "c is the context vector for one decoder step, hᵢ is the encoder state at source position i, and N is the number of source positions. The attention weights αᵢ across those positions add to one."]]
  ],
  5: [
    ["From Reading in Order to Comparing Positions",
      "A recurrent encoder passes information along a chain of states. Self-attention lets a token combine information directly from other positions in the same sequence. If a sentence uses a pronoun, its representation can incorporate signals from a likely earlier referent.",
      "The Colab’s weighted-sum demonstration shows that a larger attention weight makes a value vector contribute more to the result. The weights depend on the input and the current position."],
    ["How Order and Model Families Fit In",
      "A Transformer needs position information because the attention operation alone does not encode the order of the input. Different models provide position information in different ways. Encoder models are useful when representing an input, decoder-only models predict a continuation, and encoder–decoder models generate from a separate source.",
      "Pretraining gives the model general patterns from a large corpus. Fine-tuning adapts its weights for a narrower task. IndoSum uses a pretrained encoder–decoder model because a source article and its target summary play distinct roles.",
      "", ["Read the source", "Build context", "Predict output tokens"]]
  ],
  6: [
    ["Queries, Keys and Values",
      "The notebook starts with token and position embeddings, then projects them into Q, K and V. Think of a query as what a position is looking for, a key as what another position can match against, and a value as what it can contribute.",
      "Each query takes a dot product with every key. Dividing by the square root of the key width limits the size of the scores. Row-wise softmax turns each row into weights that add to one, and multiplying by V yields the weighted mixture.",
      ["Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V", "\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}\\!\\left(\\frac{QK^{\\mathsf T}}{\\sqrt{d_k}}\\right)V", "Q, K and V are the query, key and value matrices. Kᵀ is the transpose of K, and dₖ is each key’s width. Softmax normalizes each row of scores into weights that add to one."]],
    ["Building a Full Block",
      "Several attention heads compute different mixtures in parallel. The block combines their results, uses residual connections to carry information forward, and normalizes activations. The feed-forward network then transforms each position independently.",
      "The Colab’s small matrices make it possible to trace one result by hand. Our project uses mT5, whose position mechanism and block details differ from this teaching example."],
    ["Which Positions Can the Decoder See?",
      "A causal mask blocks future output positions, so a training prediction can use earlier target tokens without seeing the answer it must predict. Cross-attention uses queries from the decoder and keys and values from the encoder. A padding mask excludes padded positions from attention.",
      "During teacher forcing, earlier decoder positions come from the reference. During inference they come from the output generated so far. The article remains available through cross-attention."]
  ],
  7: [
    ["One Class for the Entire Text",
      "The emotion dataset attaches one label to each document. After tokenization, the encoder makes contextual representations. A classification head maps a sequence representation to one score, or logit, per label.",
      "Padding lets examples of different lengths share a batch, and the attention mask identifies which positions are real. Truncation can hide a decisive phrase. Fine-tuning updates the classification head and the trainable encoder weights.",
      ["Class probabilities = softmax(class logits)", "p_i=\\frac{e^{z_i}}{\\sum_{j=1}^{C}e^{z_j}}", "pᵢ is the probability of class i, zᵢ is its raw score, and C is the number of classes. The denominator adds the exponentiated scores for all classes j, using e as the base of the natural logarithm."]],
    ["Reading Scores and Errors",
      "A confusion matrix shows which true labels become which predictions. Precision asks how many items assigned to a class are correct. Recall asks how many items from that class were found. Macro F1 averages the F1 of each class equally, so a frequent label cannot dominate the average by itself.",
      "The Colab checks repeated text across splits and separates model selection from final testing. The project carries that practice into summarization with a broader duplicate audit across full articles.",
      ["F1 = 2 × precision × recall / (precision + recall)", "F_1=\\frac{2PR}{P+R}", "F₁ combines precision P and recall R. Precision is the fraction of predictions for the class that are correct, and recall is the fraction of true items in the class that are found. If both are zero, F₁ is taken as zero."]]
  ],
  9: [
    ["Entity Spans and IOB2",
      "NER identifies both where an entity appears and what type it is. IOB2 uses B to start a span, I to continue a span of the same type, and O for words outside an entity. For instance, two neighboring organizations begin two separate spans.",
      "WikiANN provides multilingual data. The Colab uses XLM-RoBERTa and moves from a single label per sequence to a label prediction at token positions.",
      "", ["Real → B-ORG", "Madrid → I-ORG", "announced → O"]],
    ["Aligning Words and Subwords",
      "The original labels belong to words, but the model can split a word into pieces. The notebook assigns supervision to the first piece of each word and masks later pieces and special tokens out of the training loss. This avoids counting one label multiple times because its word happens to split.",
      "Entity-level scoring requires the full span and its type to match. A prediction that identifies only part of a person’s name can still fail that entity match."],
    ["Transfer and Error Analysis",
      "Cross-language transfer asks whether supervision in one language helps predictions in another. The notebook compares language-specific and combined training setups. Shared subwords and multilingual pretraining can help, but languages differ in wording, scripts, and annotation distributions.",
      "Per-label losses, confusions, and difficult sentences expose errors hidden by an overall mean. I carried that kind of inspection into summarization by checking names, roles and the central event against the source."]
  ],
  10: [
    ["Extraction and Generation",
      "Lead-3 selects the opening sentences, which often carry key information in news. The notebook also compares a decoder-only continuation with encoder–decoder systems such as T5, BART and PEGASUS. Those models can combine or reword information while generating an output.",
      "The lab uses CNN/DailyMail and checks how different tokenizers represent the same article excerpt. The title or lead may fit while later details are clipped. For IndoSum, I supplied the same model-visible source text to both extractive baselines and mT5."],
    ["Training and Decoding Use Different Inputs",
      "T5 fine-tuning prepares source token IDs separately from target summary IDs. During training it predicts reference tokens one position at a time in the loss calculation. During generation it predicts from its own output prefix. An end marker may stop generation before the cap.",
      "For the project, beam search kept four candidate prefixes under the same scoring rules. A higher cap merely permits additional tokens. We measured the achieved length separately.",
      ["P(y | x) = ∏ₜ P(yₜ | y₍₁:ₜ₋₁₎, x)", "P(y\\mid x)=\\prod_{t=1}^{T}P(y_t\\mid y_{<t},x)", "x is the article, y is the output sequence, T is its token count, and yₜ is the token at step t. y₍<t₎ means the earlier output tokens. The vertical bar means “given,” and ∏ multiplies the successive conditional probabilities."]],
    ["What ROUGE Measures",
      "ROUGE-1 counts matching units, and ROUGE-2 counts matching adjacent pairs. ROUGE-L uses the longest common subsequence, which preserves order and can skip words. For a given overlap count, precision divides by the candidate count and recall divides by the reference count. The project reports their F1 multiplied by 100.",
      "The Colab also explores ROUGE-Lsum, which can depend on how summaries are split into sentences. In the IndoSum experiment I used ROUGE-L. The source review answered a separate question: does the article support each retained claim?",
      ["Overlap F1 = 2 × overlap / (candidate count + reference count)", "F_1=\\frac{2M}{C+R}", "M is the match count for the chosen ROUGE variant. C and R are the number of scoring units in the candidate and reference. For ROUGE-L, M is the longest common subsequence length and C and R count tokens."]]
  ],
  11: [
    ["Finding a Span or Writing an Answer",
      "In extractive question answering, the model receives a question and a context. It assigns start and end scores to token positions. A valid span respects the boundary order and comes from the context. The SubjQA exercises give a way to inspect where a span starts and ends.",
      "Generative QA conditions a decoder on the question and the provided context. It can express an answer in different words, but those words may go beyond the evidence.",
      ["Span score(i, j) = start score(i) + end score(j), with i ≤ j", "s(i,j)=a_i+b_j,\\qquad i\\le j", "i and j are the start and end token positions. aᵢ and bⱼ are their respective model scores, and s(i,j) is the combined score. The inequality keeps the end from falling before the start."]],
    ["Adding a Retriever",
      "A retriever searches a collection for documents likely to help. The notebook indexes document representations, runs a query, and passes selected results to a reader or generator. In RAG the retrieved text becomes part of what the generator can use.",
      "Exact match checks whether a normalized answer matches a reference. Token F1 gives credit for partial overlap. Recall@k measures whether the expected evidence is found among the top k retrieved results. Checking these stages separately helps locate failures.",
      "", ["Question", "Retrieve evidence", "Read or generate"]]
  ],
  12: [
    ["Checking the Full Split before Sampling",
      "Each five-word shingle is a sliding sequence of five consecutive words. Jaccard similarity compares unique shingles shared by two articles with all unique shingles in either article. Repeated IDs and exact normalized text are checked separately.",
      "The audit reports pairs and removals separately because several pair matches can belong to the same group. Keeping the test copy of a duplicate keeps that article out of training without moving it to a new split.",
      ["J(A, B) = |A ∩ B| / |A ∪ B|", "J(A,B)=\\frac{|A\\cap B|}{|A\\cup B|}", "A and B are the sets of distinct five-word shingles from the two articles. ∩ keeps shingles shared by both sets, ∪ combines the sets, and the bars count their elements. J is the resulting similarity."]],
    ["Three Lengths with Different Purposes",
      "The input cap governs how much source text the systems can see. The target cap governs how much of a training reference contributes to the learning task. The decoding caps only limit how many new tokens may be generated at evaluation time.",
      "Keeping those limits distinct helped me explain why training on targets capped at 160 does not prevent testing a 320-token generation cap."]
  ],
  13: [
    ["From Validation Loss to a Fixed Checkpoint",
      "Training updates model weights from article–summary pairs. Validation loss measures next-token prediction on a separate set and selects the checkpoint. The final run selected checkpoint 561 at validation loss 0.6265.",
      "For TextRank, sentences are graph nodes and shared words help determine edge weights. Sentence scores rise when linked to other important sentences. The chosen sentences are returned in source order. Lead-3 provides a simpler positional comparison."],
    ["Comparing Conditions on the Same Articles",
      "Each of the 300 test articles has a prediction under every tested condition. That makes comparisons paired. The bootstrap draws articles with replacement and recomputes mean score differences while keeping each article’s system outputs together.",
      "The interval describes how the results vary when resampling the tested articles. Different training seeds or folds would require additional runs.",
      ["Mean paired difference = (Σᵢ (score Aᵢ − score Bᵢ)) / n", "\\bar\\Delta=\\frac{1}{n}\\sum_{i=1}^{n}(A_i-B_i)", "Aᵢ and Bᵢ are the two conditions’ scores on the same article i, and n is the number of articles included. Σ adds the differences, and Δ̄ is their mean."]]
  ],
  14: [
    ["Coverage, Factual Support and Repetition",
      "A missing central event is an omission. An unsupported statement adds or changes a claim that the source cannot support. A readable sentence can have either problem. Repeating a phrase is another failure mode and can consume room that would otherwise carry information.",
      "I read low- and high-overlap examples to understand what the metric had captured. An exact match to a reference checks overlap perfectly. Claim support still depends on the supplied article."],
    ["Keeping the Review Tied to Its Checkpoint",
      "The review used nine capped settings for each of 33 articles. The previously reviewed outputs came from the earlier checkpoint, and the final training run produced some different text. I kept the exploratory review separate from the final test scores.",
      "A reviewer can follow the evidence for a flagged claim, but the review did not measure independent agreement. The 30 random articles and the extra examples serve different purposes in reporting."]
  ],
  15: [
    ["Choosing a Practical Output Limit",
      "The clearest change was between 80 and 160 tokens. From 160 to 320, average output length moved by about 0.45 tokens and ROUGE-L fell by 0.11 points. The paired 95% interval for that score difference was approximately −0.33 to 0.004.",
      "The result supports 160 as a practical choice among the tested caps. It does not establish that the larger caps are equivalent. The source limit also means the same later paragraphs remain invisible under every output cap."],
    ["Connecting the Course Back to the Project",
      "Tokenization set the budget, attention gave the decoder access to visible context, and the baselines provided a reference point for the fine-tuned model. Evaluation then separated overlap from factual support. Those choices explain both the gains and what remains uncertain."]
  ]
};
