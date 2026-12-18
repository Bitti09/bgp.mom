import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bgp-momp",
		compatibilityDate: "2025-12-17",
		observability: {
			enabled: true,
		},
		domains: [
			"bgp.mom",
		],
	},
});
