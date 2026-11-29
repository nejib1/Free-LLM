"""Chat with a PDF on free LLM APIs only.

Run:  streamlit run app.py
Env:  FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL (see ../README.md)

Retrieval is plain keyword scoring (no embedding model, no vector database),
so it runs anywhere and only the chat model needs an API.
"""
import math
import os
import re
from collections import Counter

import streamlit as st
from openai import OpenAI
from pypdf import PdfReader

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
CHUNK_WORDS = 220
TOP_K = 6

WORD = re.compile(r"\w{2,}", re.UNICODE)


def tokens(text: str) -> list[str]:
    return [w.lower() for w in WORD.findall(text)]


@st.cache_data(show_spinner="Reading the PDF…")
def load_chunks(data: bytes) -> list[dict]:
    import io

    reader = PdfReader(io.BytesIO(data))
    chunks = []
    for page_no, page in enumerate(reader.pages, start=1):
        words = (page.extract_text() or "").split()
        for i in range(0, len(words), CHUNK_WORDS - 40):  # 40-word overlap
            text = " ".join(words[i : i + CHUNK_WORDS])
            if text.strip():
                chunks.append({"page": page_no, "text": text, "tf": Counter(tokens(text))})
    return chunks


def search(chunks: list[dict], question: str, k: int = TOP_K) -> list[dict]:
    """BM25-style ranking: rare words that appear in the question count most."""
    n = len(chunks)
    avg = sum(sum(c["tf"].values()) for c in chunks) / max(n, 1)
    q = set(tokens(question))
    df = {w: sum(1 for c in chunks if w in c["tf"]) for w in q}

    def score(c):
        length = sum(c["tf"].values())
        s = 0.0
        for w in q:
            f = c["tf"].get(w, 0)
            if f:
                idf = math.log(1 + (n - df[w] + 0.5) / (df[w] + 0.5))
                s += idf * f * 2.2 / (f + 1.2 * (0.25 + 0.75 * length / avg))
        return s

    ranked = sorted(chunks, key=score, reverse=True)[:k]
    return sorted(ranked, key=lambda c: c["page"])


st.set_page_config(page_title="Chat with a PDF (free LLM)", page_icon="📄")
st.title("📄 Chat with a PDF")
st.caption(f"Free model: `{MODEL}` via `{client.base_url}`")

pdf = st.file_uploader("PDF file", type="pdf")
if not pdf:
    st.info("Upload a PDF to start. Nothing is stored: the file stays in this session.")
    st.stop()

chunks = load_chunks(pdf.getvalue())
if not chunks:
    st.error("No text found. Scanned PDFs need OCR first (for example `ocrmypdf in.pdf out.pdf`).")
    st.stop()

if st.session_state.get("pdf") != pdf.name:
    st.session_state.pdf = pdf.name
    st.session_state.history = []

for msg in st.session_state.history:
    st.chat_message(msg["role"]).markdown(msg["content"])

if question := st.chat_input("Ask something about the document"):
    st.chat_message("user").markdown(question)
    hits = search(chunks, question)
    context = "\n\n".join(f"[page {c['page']}] {c['text']}" for c in hits)
    messages = [
        {"role": "system", "content": "Answer from the document excerpts only. Cite pages like (p. 3). "
         "If the excerpts do not contain the answer, say so."},
        *st.session_state.history[-6:],
        {"role": "user", "content": f"Document excerpts:\n{context}\n\nQuestion: {question}"},
    ]
    with st.chat_message("assistant"):
        stream = client.chat.completions.create(model=MODEL, messages=messages, stream=True, temperature=0.2)
        answer = st.write_stream(
            chunk.choices[0].delta.content or "" for chunk in stream if chunk.choices
        )
        with st.expander("Excerpts used"):
            for c in hits:
                st.markdown(f"**Page {c['page']}** · {c['text'][:400]}…")
    st.session_state.history += [{"role": "user", "content": question}, {"role": "assistant", "content": answer}]
