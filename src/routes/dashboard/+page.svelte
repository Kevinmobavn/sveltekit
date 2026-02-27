<script lang="ts">
    import type { PageData } from './$types';

    export let data: PageData;
    $: ({ user } = data);
</script>
<h1>Welcome to the Dashboard, {user?.lastName || 'Guest'}!</h1>