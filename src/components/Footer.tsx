export default function Footer() {
    return (
        <footer className="border-t bg-white/50 py-10">
            <div className="container mx-auto px-4 text-center text-sm text-slate-500">
                Built with Next.js · Stripe‑inspired UI ✦ © {new Date().getFullYear()}
            </div>
        </footer>
    )
}