import Footer from "@/components/footer";

export default function InAppLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    return (
        <div className="h-screen w-1/2 m-auto flex flex-col items-center">
            <header className="my-4">
                <h1 className="text-4xl">sndtrackr</h1>
                <p className="text-center opacity-50">beta</p>
            </header>
            {children}
            <Footer />
        </div>
    )
}
