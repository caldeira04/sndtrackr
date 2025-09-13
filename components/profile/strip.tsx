import Buttons from "./buttons";

export function Strip({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-4">
            {children}
        </div>
    )
}
