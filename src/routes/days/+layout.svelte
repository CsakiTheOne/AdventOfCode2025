<script>
    const { children } = $props();
</script>

<header>
    <a href="/">← Back to calendar</a>
</header>
{@render children()}

<style>
    header {
        background-color: black;
        padding: var(--spacing);
    }
</style>