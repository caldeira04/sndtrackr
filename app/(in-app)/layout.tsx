import ChangeLang from "@/components/change-lang";
import Footer from "@/components/footer";
import { version } from "@/lib/utils";

export default function InAppLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    return (
        <div className="h-screen p-3 lg:w-1/2 m-auto flex flex-col items-center">
            <header className="my-4 flex w-full justify-center items-center">
                <div className="flex flex-col items-center self-center w-full">
                    <h1 className="text-4xl">sndtrackr</h1>
                    <p className="text-center opacity-50">beta {version}</p>
                    <ChangeLang />
                </div>
            </header>
            {children}
            <Footer />
        </div>
    )
}
