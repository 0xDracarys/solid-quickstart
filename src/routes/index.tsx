import { Title } from "solid-start";
import Counter from "~/components/Counter";

export default function Home() {
  return (
    <main>
      <Title>Solid Quickstart</Title>
      <section>
        <p class="eyebrow">SolidStart · Quickstart</p>
        <h1>Hello world, reactively.</h1>
        <p class="lede">
          A minimal SolidStart starter: file-based routing, server rendering
          and fine-grained reactivity — no virtual DOM. Try the counter, then
          visit{" "}
          <a href="https://start.solidjs.com" target="_blank" rel="noreferrer">
            start.solidjs.com
          </a>{" "}
          to learn how to build SolidStart apps.
        </p>
      </section>
      <section class="glass" aria-label="Interactive counter demo">
        <h2>Live signal demo</h2>
        <p>Every click updates one signal — and only the text that reads it.</p>
        <Counter />
      </section>
    </main>
  );
}
