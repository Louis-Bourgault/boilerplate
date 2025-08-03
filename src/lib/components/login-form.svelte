<script lang="ts">
	import { Button } from "$lib/components/ui/button/index.js";
	import * as Card from "$lib/components/ui/card/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import { Label } from "$lib/components/ui/label/index.js";
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import LoaderCircleIcon from "@lucide/svelte/icons/loader-circle";

	import { authClient } from "$lib/auth-client"; //import the auth client
    import { goto } from "$app/navigation";

	let email = $state('')
	let password = $state('')
	let confirmPassword = $state('')
	let firstName = $state('')
	let lastName = $state('')
	let loading = $state(false)

	async function login() {

		const { data, error } = await authClient.signIn.email(
			{
				email: email,
				password: password
			},
			{
				onRequest: (ctx) => {
					loading = true;
				},
				onSuccess: (ctx) => {
					loading = false;
					goto("/dashboard");
				},
				onError: (ctx) => {
					// display the error message
					loading = false;
					alert(ctx.error.message);
				},
			},
		);
	}

	async function signup() {
		if (password !== confirmPassword) {
			alert("Passwords don't match");
			return;
		}

		const { data, error } = await authClient.signUp.email(
			{
				email: email,
				password: password,
				name: `${firstName} ${lastName}`.trim()
			},
			{
				onRequest: (ctx) => {
					loading = true;
				},
				onSuccess: (ctx) => {
					loading = false;
					goto("/dashboard");
				},
				onError: (ctx) => {
					// display the error message
					loading = false;
					alert(ctx.error.message);
				},
			},
		);
	}


	const id = $props.id();
</script>

<Card.Root class="mx-auto w-full max-w-sm">
	<Card.Header>
		<Card.Title class="text-2xl">Welcome</Card.Title>
		<Card.Description>
			Login to your account or create a new one
		</Card.Description>
	</Card.Header>
	<Card.Content>
		<Tabs.Root value="login" class="w-full">
			<Tabs.List class="grid w-full grid-cols-2">
				<Tabs.Trigger value="login">Login</Tabs.Trigger>
				<Tabs.Trigger value="signup">Sign Up</Tabs.Trigger>
			</Tabs.List>
			
			<Tabs.Content value="login" class="space-y-4 mt-4">
				<div class="grid gap-4">
					<div class="grid gap-2">
						<Label for="login-email-{id}">Email</Label>
						<Input
							id="login-email-{id}"
							type="email"
							placeholder="m@example.com"
							required
							bind:value={email}
							disabled={loading}
						/>
					</div>
					<div class="grid gap-2">
						<div class="flex items-center">
							<Label for="login-password-{id}">Password</Label>
							<a href="##" class="ml-auto inline-block text-sm underline">
								Forgot your password?
							</a>
						</div>
						<Input id="login-password-{id}" type="password" required bind:value={password} disabled={loading} />
					</div>
					<Button type="submit" class="w-full" onclick={login} disabled={loading}>
						{#if loading}
							<LoaderCircleIcon class="mr-2 h-4 w-4 animate-spin" />
						{/if}
						Login
					</Button>
					<Button variant="outline" class="w-full" disabled={loading} onclick={() => authClient.signIn.social({provider: 'google', callbackURL: '/dashboard'})}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="mr-2 h-4 w-4">
							<path
								d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
								fill="currentColor"
							/>
						</svg>
						Login with Google
					</Button>
					<Button variant="outline" class="w-full" disabled={loading} onclick={() => authClient.signIn.social({provider: 'github', callbackURL: '/dashboard'})}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="mr-2 h-4 w-4">
							<path
								d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.11.82-.26.82-.577v-2.234c-3.338.726-4.033-1.415-4.033-1.415-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.495.998.108-.775.418-1.305.76-1.605-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.468-2.382 1.236-3.222-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3-.404c1.02.005 2.045.137 3 .404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.243 2.873.12 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.807 5.625-5.48 5.922.43.37.81 1.102.81 2.222v3.293c0 .32.218.694.825.576C20.565 22.092 24 17.594 24 12.297c0-6.627-5.373-12-12-12"
								fill="currentColor"
							/>
						</svg>
						Login with Github
					</Button>

				</div>
			</Tabs.Content>
			
			<Tabs.Content value="signup" class="space-y-4 mt-4">
				<div class="grid gap-4">
					<div class="grid grid-cols-2 gap-4">
						<div class="grid gap-2">
							<Label for="signup-firstname-{id}">First name</Label>
							<Input
								id="signup-firstname-{id}"
								placeholder="John"
								required
								bind:value={firstName}
								disabled={loading}
							/>
						</div>
						<div class="grid gap-2">
							<Label for="signup-lastname-{id}">Last name</Label>
							<Input
								id="signup-lastname-{id}"
								placeholder="Doe"
								required
								bind:value={lastName}
								disabled={loading}
							/>
						</div>
					</div>
					<div class="grid gap-2">
						<Label for="signup-email-{id}">Email</Label>
						<Input
							id="signup-email-{id}"
							type="email"
							placeholder="m@example.com"
							required
							bind:value={email}
							disabled={loading}
						/>
					</div>
					<div class="grid gap-2">
						<Label for="signup-password-{id}">Password</Label>
						<Input id="signup-password-{id}" type="password" required bind:value={password} disabled={loading} />
					</div>
					<div class="grid gap-2">
						<Label for="signup-confirm-password-{id}">Confirm Password</Label>
						<Input id="signup-confirm-password-{id}" type="password" required bind:value={confirmPassword} disabled={loading} />
					</div>
					<Button type="submit" class="w-full" onclick={signup} disabled={loading}>
						{#if loading}
							<LoaderCircleIcon class="mr-2 h-4 w-4 animate-spin" />
						{/if}
						Create Account
					</Button>
					<Button variant="outline" class="w-full" disabled={loading}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="mr-2 h-4 w-4">
							<path
								d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
								fill="currentColor"
							/>
						</svg>
						Sign up with Google
					</Button>
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</Card.Content>
</Card.Root>
