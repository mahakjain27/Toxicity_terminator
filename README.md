# 🛡️ Multi-Label Toxic Comment Classification 

An advanced NLP project to detect multiple types of toxic content in text.  
Given a comment, the model predicts the probability of categories such as:

- Toxic
- Severe Toxic
- Obscene
- Threat
- Insult
- Identity Hate

## 📌 Overview
This project fine-tunes a **`roberta-base`** transformer model on a multi-label toxic comment dataset (e.g., Jigsaw or Civil Comments).  
It can assign **multiple labels** to a single comment — for example, a comment might be both *obscene* and a *threat*.

**Example:**
```text
Input: "You're disgusting and I will hurt you."
Output:
{
  "toxic": 0.92,
  "threat": 0.88,
  "insult": 0.75,
  "obscene": 0.10,
  "identity_hate": 0.02,
  "severe_toxic": 0.65
}
