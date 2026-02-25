<script lang="ts">
  import { createCounter } from "./count.svelte";

  import style from "./style.module.css";

  interface Props {
    lightness: number;
  }

  let { lightness }: Props = $props();
  const counter = createCounter();

  let hue = $derived.by<number>(() => {
    const steps = 12;
    return (counter.count % steps) * (360 / steps);
  });
</script>

<div class={style.counter} style:background-color={`hsl(${hue} 80% ${lightness}%)`}>
  <p>Count: {counter.count}</p>
  <button onclick={counter.increment}>Increment</button>
  <button onclick={counter.decrement}>Decrement</button>
</div>
