import { readFileSync } from "node:fs";
import { afterAll, beforeAll, beforeEach, describe, it } from "vitest";
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, Timestamp, updateDoc } from "firebase/firestore";

let env: RulesTestEnvironment;
const valid = () => ({
  name: "Ada Test", email: "ada@example.com", company: "Example Co", projectType: "SaaS product or MVP",
  budget: "$25k–$75k", timeline: "1–3 months", message: "Hello", source: { utm_source: "news", referrer: "example.org" },
  createdAt: serverTimestamp(),
});

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-lunevista",
    firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 },
  });
});
afterAll(() => env.cleanup());
beforeEach(() => env.clearFirestore());

const db = () => env.unauthenticatedContext().firestore();
const leads = () => collection(db(), "leads");

describe("leads rules", () => {
  it("allows a valid create", () => assertSucceeds(addDoc(leads(), valid())));
  it("allows empty message and empty source", () => assertSucceeds(addDoc(leads(), { ...valid(), message: "", source: {} })));
  it("denies an extra key", () => assertFails(addDoc(leads(), { ...valid(), admin: true })));
  it("denies a missing key", () => { const rest: Record<string, unknown> = valid(); delete rest.company; return assertFails(addDoc(leads(), rest)); });
  it("denies an oversize message", () => assertFails(addDoc(leads(), { ...valid(), message: "x".repeat(2001) })));
  it("denies an oversize name", () => assertFails(addDoc(leads(), { ...valid(), name: "x".repeat(101) })));
  it("denies a wrong type", () => assertFails(addDoc(leads(), { ...valid(), name: 42 })));
  it("denies a value outside the budget list", () => assertFails(addDoc(leads(), { ...valid(), budget: "free" })));
  it("denies an unknown source key", () => assertFails(addDoc(leads(), { ...valid(), source: { path: "/x" } })));
  it("denies a client-chosen createdAt", () => assertFails(addDoc(leads(), { ...valid(), createdAt: Timestamp.fromDate(new Date()) })));
  it("denies create in another collection", () => assertFails(addDoc(collection(db(), "other"), valid())));

  it("denies read, list, update and delete (even for the owner path)", async () => {
    let id = "";
    await env.withSecurityRulesDisabled(async (ctx) => {
      const ref = doc(ctx.firestore(), "leads/l1");
      await setDoc(ref, { name: "x" });
      id = ref.id;
    });
    const ref = doc(db(), "leads", id);
    await assertFails(getDoc(ref));
    await assertFails(getDocs(leads()));
    await assertFails(updateDoc(ref, { name: "y" }));
    await assertFails(deleteDoc(ref));
  });
});
