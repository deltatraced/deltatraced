---
context_type: entry
tags:
- science
- epistemology
- math
- neural-nets
---

Parent: [lan/2026/main/entry/007 Thought Stream Weeks/007 Thought Stream Weeks](../007%20Thought%20Stream%20Weeks.md)

Spawned by: [lan/2026/main/entry/007 Thought Stream Weeks/entry/013 Talkbox 26 Wk 45](013%20Talkbox%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-d5cd27](013%20Talkbox%2026%20Wk%2045.md#spawn-entry-d5cd27)

# Is using neural networks in knowledge production scientific?

2026-11-02 Wk 45 Mon - 22:41 +03:00

I don't know. It probably depends.

There is research on neural network interpretability, and as tools they probably have applications in science since they're good predictors. For example, for classification tasks, or discovering structures as in the example of computer-aided drug discover which will come up below. So some scientific investigations might only require prediction in one aspect to focus on another.

Neural networks also are universal function approximators, which might be useful if it is only required that we have the function or something close to it. That they only approximate also needs to be taken into account.

Anyway here are some thoughts on their relation to knowledge production and verification.

Generally, neural networks are black boxes. We might get good *predictions* but it is hard to diagnose when things break and it is hard to meaningfully generalize those results.

When we understand how data is generated, this often buys us ability to express many possible worlds, indexed by constructions within our theories. These theories aren't directly downstream of data. They construct models that imply the observations, but allow us to then alter these models to consider alternative worlds where some variables are different.

A similar criticism of the idea that theories can be downstream of big data analysis is found in the book of why by Judea Pearl, where he emphasizes that inference with causal models is much more adaptable than inference through statistical learning in data.

So theories, and causal models, give us access to counterfactual reasoning and to reason about interventions. We can reason about how things could have been, through factors that can change. If something goes wrong, then we can point out to those conditions, and this has significance for policy work with scientific research, since we do not want to just observe the world, but intervene and change it!

These causal models allow us to also predict how the system will respond to wiggling a variable, which has implications for experiment and intervention design as well as robustness and response to errors and noise.

In mathematics, you could say that there is some value in having a counterexample, regardless of how this counterexample was created. But this seems to emphasize that the mere truth/falsity of a proposition is what is key in math.

But this 1-bit signal can communicate very little. If we however discover how to construct a difficult counterexample from first principles, we stand to understand the general structure of the problem much more.

In my case as a math student, certainly I would not want to simply just look up solutions to problems without making a serious attempt. Because I also understand that familiarity with the search space and the tools at my disposal is much more key than simply being able to use one more mathematical rule.

I've written similarly in [000 Note Taking Philosophy](../../../../../2025/post/000%20Note%20Taking%20Philosophy.md) earlier about my reflections of using LLMs with programming. It is often oriented towards results at the expense of processes. Towards answers at the expense of search. Even before these models existed, I could have simply copied the work of others, immediately looked at their answers, and gained nothing as a programmer. We could take the path of higher resistance, to consider the methods and not only the results then, and we can continue to do so now.

Anyway the title I picked for this talkbox, `Is using neural networks in knowledge production scientific?` is inspired by the following:

* https://critical.computer/
* -> https://olivia.science/anxiety/
  * Olivia Guest mentioning that even use of alphafold is not scientific
* -> https://cen.acs.org/pharmaceuticals/drug-discovery/AI-Chemist-trustworthy-LLMs-need/104/web/2026/06?sc=260617_sc_eng_bs_cen

Here the author reflects on use of AlphaFold during CADD (computer-aided drug discovery), and also "vibe CADDing".  And the same worry appears. Author mentions that scientists need to do extensive study and validation of the protein structures. Generating them with AlphaFold may seem efficient at first-glance, but AlphaFold is a black-box model and obscures facts about the discovery of that protein structure that are critical for validation.

The Protein Data Bank (PDB) entries used to train AlphaFold are also outdated and this will reflect in its predictions, exemplifying the brittleness of models being downstream of world states as in the discussion above via Judea Pearl, once the world changes (in this case, by updating our databases).

AlphaFold obscures how a protein structure is found. We can't track the assumptions it makes in making those determinations. The author continues to talk about the importance of audibility in science and being able to track assumptions across the entire pipeline of making a scientific inference (mapping observations and data to conclusions).

A lot of this mirrors Judea Pearl's criticism. To be able to track these assumptions throughout, is to be able to have a theory expressing countefactual worlds indexed by these assumptions. We obscure all of this with a neural net in science that is optimized to give a cleaned up signal only at the end. Exactness matters here, not simply certainty. Scientific investigation requires that we are rigorous about our errors.

Anyway this was cool to learn about. I hadn't thought about practicioners' interaction with AlphaFold before. The issue with "vibe CADDing" is a second-order extension of the same problem, now we're generating not just arbitrary structures with obscure methods of origin, but also plausible human text that's supposed to describe an equally obscure but plausible structure to which we use to solve problems.

The theme of efficiency is present in here, in the promises of data analysis accelerating science, and in promises of people using AI in programming to accelerate the field. In every case, results are prioritized over process. We get faster by making less effort, rather than discovering actually general techniques and new ways of thinking that are rigorous and precise.

Sometimes it is thought that Mathematics is about certainty, while science is more empirical, and open to using more fuzzy methods. That mathematicians play with logical worlds, and scientists use whatever works in order to make useful predictions. But as we've seen from the above example and others. Scientists care about rigour to be able to express many ways in which our natural world can differ.

Mathematicians too work in a lab. The errors we make in expressing mathematical ideas are very important, not simply the certainty of deductive inference for a proof that had already been given out of the experiments of many mathematicians with ideas and intuitions.

I guess this talkbox, is kinda just its own blog post! But hey I can ask exactly this question some other time. I guess I can with posts too by numbering them. I like talkboxes!

But you know this is a talkbox because I got more sorta related stuff to say.

In [010 TSW Resources 26 Wk 44](010%20TSW%20Resources%2026%20Wk%2044.md) I mentioned the Pterodactyl proof assistant project by Jon Sterling. Just as in the opaque counterexample that teaches little, Jon Sterling wants to develop a proof assistant where the termination argument can be explicitly given, so that we know *why* a certain program terminates, not just the mere fact that it does through an oracle search. This is pedagogically valuable. Explaining facts, not just obtaining them is important in math!

Okay bye!
