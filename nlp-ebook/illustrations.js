const illustrations = {
  "Queries, keys and values": `
    <figure class="lesson-figure">
      <figcaption><strong>Follow one attention query</strong>
        Each source position gets a scaled score for the same query. Softmax turns those three scores into weights. This illustration uses one number per value vector to keep the arithmetic visible.
      </figcaption>
      <div class="attention-grid">
        <div class="attention-card">
          <strong>Source position 1</strong>
          <span>Score 0 → weight 25%</span>
          <span class="weight-track" aria-hidden="true"><span style="width:25%"></span></span>
          <span>0.25 × value 2 = 0.5</span>
        </div>
        <div class="attention-card">
          <strong>Source position 2</strong>
          <span>Score ln 2 → weight 50%</span>
          <span class="weight-track" aria-hidden="true"><span style="width:50%"></span></span>
          <span>0.50 × value 6 = 3</span>
        </div>
        <div class="attention-card">
          <strong>Source position 3</strong>
          <span>Score 0 → weight 25%</span>
          <span class="weight-track" aria-hidden="true"><span style="width:25%"></span></span>
          <span>0.25 × value 2 = 0.5</span>
        </div>
      </div>
      <p>Exponentiating 0, ln 2, and 0 gives 1, 2, and 1. Dividing each by their sum, 4, gives the weights above. The weighted output is <strong>0.5 + 3 + 0.5 = 4</strong>. A different query can assign different weights to these same source positions.</p>
    </figure>`,
  "What ROUGE measures": `
    <figure class="lesson-figure">
      <figcaption><strong>ROUGE-1 and ROUGE-2 count different matches</strong>
        Use the same reference and candidate for both scores. Highlighted words match as unigrams.
      </figcaption>
      <dl class="token-lines">
        <dt>Reference</dt><dd><mark>the</mark> <mark>team</mark> <mark>won</mark> <span>today</span></dd>
        <dt>Candidate</dt><dd><mark>team</mark> <mark>won</mark> <mark>the</mark> <span>match</span></dd>
      </dl>
      <p><strong>ROUGE-1.</strong> “the,” “team,” and “won” match. Each text has four words, so precision and recall are both 3/4. F1 is <strong>0.75</strong>.</p>
      <p><strong>ROUGE-2.</strong> The reference pairs are “the team,” “team won,” and “won today.” The candidate pairs are “team won,” “won the,” and “the match.” Only “team won” appears in both lists, so precision and recall are both 1/3. F1 is <strong>0.33</strong> when rounded.</p>
    </figure>
    <figure class="lesson-figure">
      <figcaption><strong>ROUGE-L preserves order</strong>
        With the same texts, the longest shared subsequence is “team won.”
      </figcaption>
      <dl class="token-lines">
        <dt>Reference</dt><dd><span>the</span> <mark>team</mark> <mark>won</mark> <span>today</span></dd>
        <dt>Candidate</dt><dd><mark>team</mark> <mark>won</mark> <span>the</span> <span>match</span></dd>
      </dl>
      <p>“The” is shared, but it comes before “team won” in the reference and after it in the candidate. An in-order match cannot include all three words. The subsequence has length 2, so precision and recall are both 2/4 and F1 is <strong>0.50</strong>. On the project’s 0–100 scale, that would be 50.00.</p>
    </figure>`
};
