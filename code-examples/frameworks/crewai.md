# CrewAI with free LLM APIs

> Last checked: November 29, 2026. Free tiers change often: the live list is on [free-llm.com](https://free-llm.com).

Run CrewAI on free models only: no credit card, no paid OpenAI key.

## Settings used below

| Variable | Free-LLM Router (recommended) | Or one free provider directly (Groq example) |
|:---|:---|:---|
| `FREE_LLM_BASE_URL` | `http://localhost:4000/v1` | `https://api.groq.com/openai/v1` |
| `FREE_LLM_API_KEY` | your router key (`fllm-…`, shown by `free-llm` at start) | your Groq key ([console.groq.com/keys](https://console.groq.com/keys), no card) |
| `FREE_LLM_MODEL` | `auto` (or `auto:coding`, `auto:fast`, `auto:smart`…) | `openai/gpt-oss-120b` |

With the [Free-LLM Router](../../router/README.md) (`npx github:nejib1/Free-LLM`), every free key you add is used in turn: when one provider hits its limit, the next one answers, so your app never stops. Pointing straight at one provider works too, but you will hit its rate limit sooner. Any provider from the [directory](../../README.md#provider-directory) with an OpenAI-compatible base URL can replace Groq.

```bash
export FREE_LLM_BASE_URL=http://localhost:4000/v1
export FREE_LLM_API_KEY=fllm-...
export FREE_LLM_MODEL=auto
```

## Install

```bash
pip install crewai
```

## Code

```python
import os
from crewai import Agent, Crew, LLM, Task

llm = LLM(
    model="openai/" + os.environ.get("FREE_LLM_MODEL", "auto"),   # "openai/" = OpenAI-compatible endpoint
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ["FREE_LLM_API_KEY"],
)

writer = Agent(role="Writer", goal="Write clear, short texts", backstory="A concise technical writer.", llm=llm)
task = Task(description="Write a 3-line summary of what an LLM router does.", expected_output="3 lines", agent=writer)
print(Crew(agents=[writer], tasks=[task]).kickoff())
```

## Notes

Multi-agent crews send many requests in a row: this is where the router helps most, because each request can land on a different free provider instead of exhausting one.

## Which free model?

With the router, `auto` picks the best free model available right now; use `auto:coding` for agents that call tools, `auto:fast` for quick steps, `auto:long` for long documents. Without the router, see [the best free picks](../../README.md#-start-here-the-best-free-picks-right-now).
