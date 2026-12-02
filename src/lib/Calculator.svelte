<script>
	import { add } from './add.js';

	let a = $state(null);
	let b = $state(null);
	let result = $state(null);

	function calculate() {
		result = add(Number(a), Number(b));
	}
</script>

<div class="mx-auto max-w-sm space-y-4 p-6">
	<div class="space-y-1">
		<label for="first" class="block">First number</label>
		<input id="first" type="number" bind:value={a} class="w-full" />
	</div>
	<div class="space-y-1">
		<label for="second" class="block">Second number</label>
		<input id="second" type="number" bind:value={b} class="w-full" />
	</div>
	<button onclick={calculate} class="rounded bg-blue-600 px-4 py-2 text-white">Calculate</button>

	{#if result !== null}
		<p data-testid="result">Result: {result}</p>
	{/if}
</div>
