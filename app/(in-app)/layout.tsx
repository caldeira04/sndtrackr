import Footer from "@/components/footer";

export default function InAppLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    return (
        <div className="h-screen p-3 lg:w-1/2 m-auto flex flex-col items-center">
            <header className="my-2 flex w-full justify-center items-center">
                <h1 className="text-start w-full text-primary font-bold text-2xl">sndtrackr</h1>
            </header>
            {children}
            <Footer />
        </div>
    )
}
