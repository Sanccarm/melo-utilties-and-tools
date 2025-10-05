export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <div className=" border-border border-t w-full bg-card">
            <div className="flex justify-center max-w-6xl mx-auto px-6 py-3 w-full">
                <a className="hover:underline hover:text-primary" href="https://paledusk.net/" rel="noopener" target="_blank">©  { currentYear } Carmelo Sanchez </a>
            </div>
        </div>
  )
}