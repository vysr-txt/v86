export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (url.pathname.startsWith("/images/")) {
            const imagePath = url.pathname.slice("/images/".length);
            const upstreamUrl = `https://i.copy.sh/${imagePath}${url.search}`;

            const upstream = await fetch(upstreamUrl, {
                method: request.method,
                headers: request.headers,
            });

            return new Response(upstream.body, {
                status: upstream.status,
                statusText: upstream.statusText,
                headers: upstream.headers,
            });
        }
        return env.ASSETS.fetch(request);
    },
};
