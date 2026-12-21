"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowRight, X } from "lucide-react";
import { services } from "./content";
import { EnquiryForm } from "./EnquiryForm";

const topics: Record<string, string> = {
  contact: "Contact Our Team", project: "Start a Project", consultation: "Get a Free Consultation",
  callback: "Request a call", locations: "Ask about locations",
  team: "Connect with our team", careers: "Careers",
};
const articles: Record<string, { title: string; eyebrow: string; paragraphs: string[] }> = {
  work: {
    eyebrow: "Our work", title: "Inside the COSMIAN homepage",
    paragraphs: [
      "Explore AIMS2Health and two interface concepts in the Selected Work section. Each showcase describes its scope and identifies illustrative product imagery.",
    ],
  },
  blog: {
    eyebrow: "Engineering notes", title: "Finding the right first AI feature",
    paragraphs: [
      "Start with one recurring task. Collect examples of the input, the answer a person expects and the exceptions that need human judgment.",
      "Build a small evaluation set before choosing a model. Use it to compare answer quality, response time and cost against the way the task works today.",
      "Pilot the feature with the people who do the work. Give them a way to correct an answer, and use those corrections to decide what to improve next.",
    ],
  },
  privacy: {
    eyebrow: "Website information", title: "Privacy Policy",
    paragraphs: ["When you send an enquiry, this website stores your name, email address, message, enquiry topic and submission time on the server. These details are collected so COSMIAN can respond to your request.", "Use the contact form for questions about a previous submission."],
  },
  terms: {
    eyebrow: "Website information", title: "Terms & Conditions",
    paragraphs: ["The service descriptions on this website are provided for information. Sending a consultation enquiry starts a discussion about your project. Scope, pricing and delivery terms are agreed separately."],
  },
};

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export function DestinationDialog() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const dialog = useRef<HTMLDialogElement>(null);
  const service = services.find(item => item.id === hash);
  const topic = Object.hasOwn(topics, hash) ? topics[hash] : undefined;
  const article = Object.hasOwn(articles, hash) ? articles[hash] : undefined;
  const title = service?.title ?? topic ?? article?.title;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (!title) { node.close(); return; }
    if (!node.open) node.showModal();
    node.scrollTop = 0;
    document.body.classList.add("has-dialog");
    return () => document.body.classList.remove("has-dialog");
  }, [title]);

  function close() {
    history.replaceState(history.state, "", location.pathname + location.search);
    window.dispatchEvent(new Event("hashchange"));
  }

  return <dialog ref={dialog} className="destination" aria-labelledby="dialog-heading"
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) { const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close(); } }}>
    <button className="close-dialog" aria-label="Close dialog" onClick={close}><X size={21}/></button>
    <p className="eyebrow">{service ? "What we do" : article?.eyebrow ?? "Contact COSMIAN"}</p>
    <h2 id="dialog-heading">{title}</h2>
    {topic && <EnquiryForm key={hash} subject={topic}/>}
    {service && <><p>{service.description}</p><ul className="capabilities">{service.capabilities.map(item=><li key={item}>{item}</li>)}</ul></>}
    {article?.paragraphs.map(p=><p key={p}>{p}</p>)}
    {(article || service) && <a className="btn btn-primary dialog-action" href="#contact">Get in Touch <ArrowRight size={18}/></a>}
  </dialog>;
}
